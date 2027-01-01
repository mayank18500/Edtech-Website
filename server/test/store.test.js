import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { randomUUID, createHmac } from 'node:crypto';
import pg from 'pg';
import { PGlite } from '@electric-sql/pglite';
import { makeApp } from '../app.js';
import { postgresRepo } from '../repository.js';
import { worksheet } from '../sample.js';
import { sampleProducts } from '../../shared/catalog.js';

test('private PDF checkout, admissions, account links and order review', async (t) => {
  const path = await mkdtemp('/tmp/nios-');
  t.after(() => rm(path, { recursive: true, force: true }));
  const schema = await readFile(
    new URL('../db/schema.sql', import.meta.url),
    'utf8',
  );
  let db;
  if (process.env.TEST_DATABASE_URL) {
    const name = 'qa_' + randomUUID().replaceAll('-', '');
    db = new pg.Pool({
      connectionString: process.env.TEST_DATABASE_URL,
      options: '-c search_path=' + name,
    });
    await db.query('CREATE SCHEMA ' + name);
    t.after(async () => {
      await db.query('DROP SCHEMA ' + name + ' CASCADE');
      await db.end();
    });
    await db.query(schema);
    await db.query(schema);
  } else {
    const local = new PGlite();
    t.after(() => local.close());
    await local.exec(schema);
    const query = (...args) => local.query(...args);
    db = { query, connect: async () => ({ query, release() {} }) };
  }
  Object.assign(process.env, {
    NODE_ENV: 'test',
    PRIVATE_FILES_DIR: path,
    RAZORPAY_KEY_ID: 'rzp_test_mock',
    RAZORPAY_KEY_SECRET: 'mock',
    RAZORPAY_WEBHOOK_SECRET: 'mock-hook',
    LOCAL_MAIL_PREVIEW: 'true',
  });
  const repo = postgresRepo(db);
  const server = (await makeApp(repo)).listen(0, '127.0.0.1');
  await new Promise((r) => server.once('listening', r));
  t.after(() => new Promise((r) => server.close(r)));
  const base = 'http://127.0.0.1:' + server.address().port + '/api/';
  const request = global.fetch;
  const payment = {
    id: 'pay_test',
    order_id: 'order_example',
    amount: 14900,
    currency: 'INR',
    status: 'captured',
  };
  t.mock.method(global, 'fetch', async (url) => {
    if (url === 'https://api.razorpay.com/v1/orders')
      return Response.json({
        id: payment.order_id,
        amount: 14900,
        currency: 'INR',
      });
    assert.equal(url, 'https://api.razorpay.com/v1/payments/pay_test');
    return Response.json(payment);
  });
  async function call(
    route,
    cookie,
    body,
    status = 200,
    method = body ? 'POST' : 'GET',
    extra = {},
  ) {
    const pdf = Buffer.isBuffer(body);
    const response = await request(base + route, {
      method,
      headers: {
        cookie: cookie || '',
        'content-type': pdf ? 'application/pdf' : 'application/json',
        ...extra,
      },
      body: method === 'GET' ? undefined : pdf ? body : JSON.stringify(body),
    });
    assert.equal(response.status, status, route);
    if (response.headers.get('content-type').includes('application/pdf'))
      return Buffer.from(await response.arrayBuffer());
    return {
      ...(await response.json()),
      cookie: response.headers.get('set-cookie')?.split(';')[0],
    };
  }
  const register = async (name) =>
    (
      await call(
        'auth/register',
        null,
        { name, email: name + '@example.test', password: 'sample-password' },
        201,
      )
    ).cookie;
  const buyer = await register('buyer'),
    admin = await register('staff'),
    other = await register('other');
  await db.query("UPDATE users SET role='admin' WHERE name='staff'");
  for (const route of ['admin/admissions', 'admin/orders', 'admin/products'])
    await call(route, buyer, null, 403);
  const bytes = worksheet('Practice');
  await call('admin/files', buyer, bytes, 403);
  await call('admin/files', admin, Buffer.from('wrong'), 400);
  const { fileKey } = await call('admin/files', admin, bytes, 201);
  const { product } = await call(
    'admin/products',
    admin,
    { ...sampleProducts[0], fileKey, isSample: false },
    201,
  );
  assert.ok(!JSON.stringify(await call('products')).includes(fileKey));
  const cart = { productIds: [product.id] };
  await call('orders/checkout', buyer, cart, 403);
  await call('orders/demo', buyer, cart, 503);
  const token = (await call('auth/verify', buyer, {})).demoLink.split('=')[1];
  await call(
    'auth/confirm',
    null,
    { purpose: 'reset', password: 'new-password', token },
    400,
  );
  await call('auth/confirm', null, { purpose: 'verify', token });
  await call('auth/confirm', null, { purpose: 'verify', token }, 400);
  const topic = { level: 12, topic: 'Subject choices' };
  await call('admissions', buyer, { ...topic, level: 11 }, 400);
  await call('admissions', buyer, topic, 201);
  await call('admissions', buyer, topic, 409);
  assert.deepEqual((await call('admissions', other)).rows, []);
  const row = (await call('admin/admissions', admin)).rows[0];
  await call(
    'admin/admissions/' + row.id,
    admin,
    { status: 'Contacted' },
    200,
    'PATCH',
  );
  assert.equal((await call('admissions', buyer)).rows[0].status, 'Contacted');
  const { orderId } = await call('orders/checkout', buyer, cart, 201);
  const download = 'downloads/' + product.id;
  await call(download, buyer, null, 403);
  const sign = (key, body) =>
    createHmac('sha256', key).update(body).digest('hex');
  const proof = {
    orderId,
    razorpay_order_id: payment.order_id,
    razorpay_payment_id: payment.id,
    razorpay_signature: sign('mock', payment.order_id + '|' + payment.id),
  };
  await call('orders/verify', other, proof, 400);
  await call(
    'orders/verify',
    buyer,
    { ...proof, razorpay_signature: 'wrong' },
    400,
  );
  await call('orders/verify', buyer, proof);
  const hook = {
    event: 'payment.captured',
    payload: { payment: { entity: payment } },
  };
  await call('payments/webhook', null, hook, 400);
  await call('payments/webhook', null, hook, 200, 'POST', {
    'x-razorpay-signature': sign('mock-hook', JSON.stringify(hook)),
  });
  await call(download, other, null, 403);
  await call(download, null, null, 401);
  assert.deepEqual(await call(download + '?order=' + orderId, buyer), bytes);
  await call(download + '?order=' + (orderId + 1), buyer, null, 403);
  await call(
    'admin/orders/' + orderId,
    admin,
    { status: 'paid' },
    400,
    'PATCH',
  );
  await call(
    'admin/orders/' + orderId,
    admin,
    { reviewed: true },
    200,
    'PATCH',
  );
  assert.equal((await call('admin/orders', admin)).rows[0].reviewed, true);
  const email = 'buyer@example.test';
  const recover = async () =>
    (await call('auth/recover', null, { email })).demoLink.split('=')[1];
  const reset = (token) => ({
    purpose: 'reset',
    token,
    password: 'changed-password',
  });
  const stale = await recover(),
    fresh = await recover();
  await call('auth/confirm', null, reset(stale), 400);
  await call('auth/confirm', null, reset(fresh));
  await call('auth/confirm', null, reset(fresh), 400);
  await call('orders', buyer, null, 401);
  await call('auth/login', null, { email, password: 'changed-password' });
});

test('production mail relay receives the link while clients see only acknowledgements', async (t) => {
  Object.assign(process.env, {
    NODE_ENV: 'production',
    APP_ORIGIN: 'https://study.example.test',
    MAIL_ENDPOINT: 'https://relay.example.test',
    MAIL_TOKEN: 'mock',
    LOCAL_MAIL_PREVIEW: 'true',
    RAZORPAY_KEY_ID: '',
  });
  const user = { id: 9, email: 'learner@example.test' };
  const stored = [],
    sent = [];
  const repo = {
    demo: false,
    async getSession() {
      return user;
    },
    async findUser(email) {
      if (email === user.email) return user;
    },
    async issue(id, purpose, digest) {
      stored.push({ id, purpose, digest });
    },
  };
  const http = global.fetch;
  t.mock.method(global, 'fetch', async (url, options) => {
    assert.equal(url, 'https://relay.example.test');
    assert.equal(options.headers.Authorization, 'Bearer mock');
    sent.push(JSON.parse(options.body));
    return Response.json({ ok: true });
  });
  const server = (await makeApp(repo)).listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));
  async function post(route, email) {
    const res = await http(
      'http://127.0.0.1:' + server.address().port + '/api/auth/' + route,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          cookie: 'nios_session=' + 'a'.repeat(64),
        },
        body: JSON.stringify({ email }),
      },
    );
    assert.deepEqual(await res.json(), { ok: true });
  }
  await post('verify');
  await post('recover', user.email);
  await post('recover', 'unknown@example.test');
  assert.deepEqual(
    sent.map((x) => x.purpose),
    ['verify', 'reset'],
  );
  for (const [i, message] of sent.entries()) {
    assert.equal(message.to, user.email);
    assert.ok(
      message.link.startsWith(
        process.env.APP_ORIGIN + '/access#' + message.purpose + '=',
      ),
    );
    assert.notEqual(stored[i].digest, message.link.split('=')[1]);
  }
});
