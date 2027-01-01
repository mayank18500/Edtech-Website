import { newToken, sessionHash, hashPassword } from './auth.js';
const fail = (message, status = 400) => {
  throw Object.assign(new Error(message), { status });
};
export function serviceRoutes(app, repo, auth, admin, limit) {
  const { APP_ORIGIN, MAIL_ENDPOINT, MAIL_TOKEN } = process.env;
  const mailReady = !!(
    APP_ORIGIN?.startsWith('https://') &&
    MAIL_ENDPOINT?.startsWith('https://') &&
    MAIL_TOKEN
  );
  async function issue(user, purpose, local) {
    const token = newToken();
    await repo.issue(user.id, purpose, sessionHash(token));
    const link = '/access#' + purpose + '=' + token;
    if (local) return link;
    const response = await fetch(MAIL_ENDPOINT, {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(8000),
      headers: {
        Authorization: 'Bearer ' + MAIL_TOKEN,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        to: user.email,
        purpose,
        link: APP_ORIGIN + link,
        expiresInMinutes: 30,
      }),
    });
    if (!response.ok) throw new Error('Delivery failed');
  }
  function localPreview(req) {
    return (
      process.env.NODE_ENV !== 'production' &&
      (repo.demo ||
        (process.env.NODE_ENV === 'test' &&
          process.env.LOCAL_MAIL_PREVIEW === 'true')) &&
      ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(
        req.socket.remoteAddress,
      ) &&
      ['localhost', '127.0.0.1', '[::1]'].includes(req.hostname)
    );
  }
  app.post('/api/auth/recover', limit, async (req, res) => {
    const email = req.body?.email;
    if (
      typeof email !== 'string' ||
      email.length > 254 ||
      !/^\S+@\S+\.\S+$/.test(email)
    )
      fail('Enter a valid email.');
    const local = localPreview(req);
    if (!local && (!mailReady || repo.demo))
      fail('Email delivery is unavailable.', 503);
    const deliver = async () => {
      const user = await repo.findUser(email.trim().toLowerCase());
      if (user) return issue(user, 'reset', local);
    };
    if (local) return res.json({ demoLink: await deliver(), preview: true });
    res.status(202).json({ ok: true });
    deliver().catch(() => console.error('Recovery delivery failed'));
  });
  app.post('/api/auth/verify', limit, auth, async (req, res) => {
    const local = localPreview(req);
    if (!local && (!mailReady || repo.demo))
      fail('Email delivery is unavailable.', 503);
    try {
      res.json({ demoLink: await issue(req.user, 'verify', local), ok: true });
    } catch {
      fail('Could not deliver verification. Try again.', 503);
    }
  });
  app.post('/api/auth/confirm', limit, async (req, res) => {
    const { purpose, token, password } = req.body || {};
    if (
      !['verify', 'reset'].includes(purpose) ||
      typeof token !== 'string' ||
      !/^[a-f0-9]{64}$/.test(token)
    )
      fail('Invalid link.');
    if (
      purpose === 'reset' &&
      (typeof password !== 'string' ||
        password.length < 8 ||
        password.length > 128)
    )
      fail('Use 8–128 characters.');
    if (
      !(await repo.consume(
        purpose,
        sessionHash(token),
        purpose === 'reset' ? await hashPassword(password) : null,
      ))
    )
      fail('Link expired or already used. Request another link.');
    res.json({ ok: true });
  });
  app.get('/api/admissions', auth, async (req, res) =>
    res.json({ rows: await repo.requests(req.user.id) }),
  );
  app.post('/api/admissions', auth, limit, async (req, res) => {
    const { level, topic } = req.body || {};
    if (
      ![10, 12].includes(level) ||
      !['Subject choices', 'Application steps', 'Document checklist'].includes(
        topic,
      )
    )
      fail('Choose a class and topic.');
    if (!repo.demo && !req.user.verified)
      fail('Verify your email in My account first.', 403);
    if (!(await repo.request(req.user.id, level, topic)))
      fail('This request is already open.', 409);
    res.status(201).json({ ok: true });
  });
  app.get('/api/admin/admissions', auth, admin, async (req, res) =>
    res.json({ rows: await repo.requests() }),
  );
  app.get('/api/admin/orders', auth, admin, async (req, res) =>
    res.json({ rows: await repo.allOrders() }),
  );
  for (const path of ['orders', 'admissions'])
    app.patch('/api/admin/' + path + '/:id', auth, admin, async (req, res) => {
      const id = Number(req.params.id),
        status = path === 'orders' ? null : req.body?.status;
      if (
        !Number.isSafeInteger(id) ||
        id < 1 ||
        (path === 'orders'
          ? req.body?.reviewed !== true
          : !['Contacted', 'Closed'].includes(status))
      )
        fail('Invalid update.');
      if (!(await repo.update(id, status))) fail('Record unavailable.', 404);
      res.json({ ok: true });
    });
}
