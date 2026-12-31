import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {PGlite} from '@electric-sql/pglite';
import {postgresRepo} from '../repository.js';
import {hashPassword} from '../auth.js';
import {sampleProducts} from '../../shared/catalog.js';
test('PostgreSQL schema migrations are idempotent and enforce key constraints',async()=>{const db=new PGlite();try{const schema=await readFile(new URL('../db/schema.sql',import.meta.url),'utf8');await db.exec(schema);await db.exec(schema);const {rows}=await db.query("SELECT table_name FROM information_schema.tables WHERE table_schema='public'");for(const t of ['products','users','sessions','orders','order_items'])assert.ok(rows.some(r=>r.table_name===t));const adapter={query:async(...args)=>{const r=await db.query(...args);return {...r,rowCount:r.affectedRows}}};const repo=postgresRepo(adapter);const p=await repo.saveProduct(sampleProducts[0]);assert.ok(p.id);assert.equal((await repo.getProduct(p.slug)).title,p.title);await assert.rejects(repo.saveProduct(sampleProducts[0]),/already exists/);await assert.rejects(repo.saveProduct({...sampleProducts[1],classLevel:11}));const u=await repo.createUser('Test','test@example.test',await hashPassword('Example!123'));assert.equal(u.role,'customer');await assert.rejects(repo.createUser('Duplicate',u.email,'hash'),/already registered/);await repo.addSession('test_hash',u.id);assert.equal((await repo.getSession('test_hash')).email,u.email);await repo.deleteSession('test_hash');assert.equal(await repo.getSession('test_hash'),null);await repo.archiveProduct(p.id);assert.equal(await repo.getProduct(p.slug),null);assert.equal((await repo.listProducts(true)).length,1);assert.deepEqual(await repo.userOrders(u.id),[]);}finally{await db.close();}});

test('paid entitlements require owner, captured matching order and immutable file key',async()=>{
 const db=new PGlite();
 try{
  await db.exec(await readFile(new URL('../db/schema.sql',import.meta.url),'utf8'));
  const query=async(...args)=>{const r=await db.query(...args);return {...r,rowCount:r.affectedRows}};
  const repo=postgresRepo({query,connect:async()=>({query,release(){}})});
  const purchaser=await repo.createUser('Buyer','buyer@example.test','hash');
  const stranger=await repo.createUser('Stranger','stranger@example.test','hash');
  const product=await repo.saveProduct({...sampleProducts[0],isSample:false,fileKey:'resource-original.pdf'});
  await assert.rejects(repo.createPendingOrder(purchaser.id,[999],async()=>{}));
  let order=await repo.createPendingOrder(purchaser.id,[product.id],async key=>assert.equal(key,'resource-original.pdf'));
  assert.equal(Number(order.total_paise),14900);
  assert.equal(await repo.getDownload(purchaser.id,product.id),null);
  await repo.linkPaymentOrder(order.id,'order_mock1');order=await repo.getPaymentOrderByProvider('order_mock1');
  assert.equal(await repo.getPaymentOrderById(order.id,stranger.id),null);
  const payment={id:'pay_mock1',amount:14900};
  assert.ok(await repo.markPaid(order,payment));
  assert.ok(await repo.markPaid(order,payment));
  assert.equal(await repo.getDownload(stranger.id,product.id),null);
  assert.equal((await repo.getDownload(purchaser.id,product.id)).file_key,'resource-original.pdf');
  assert.equal(await repo.getDownload(purchaser.id,product.id,'live'),null);
  await repo.saveProduct({...product,fileKey:'new-file.pdf'},product.id);
  assert.equal((await repo.getDownload(purchaser.id,product.id)).file_key,'resource-original.pdf');
 }finally{await db.close()}
});
