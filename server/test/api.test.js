import {test,before,after} from 'node:test';
import assert from 'node:assert/strict';
Object.assign(process.env,{DATABASE_URL:'',NODE_ENV:'test',APP_ORIGIN:'http://localhost:5173'});
const {makeApp}=await import('../app.js');
import { hashPassword, verifyPassword } from '../auth.js';
let server,base,customerCookie,adminCookie,orderId;
before(async()=>{server=(await makeApp()).listen(0,'127.0.0.1');await new Promise(r=>server.once('listening',r));base='http://127.0.0.1:'+server.address().port;});
after(()=>new Promise(r=>server.close(r)));
async function req(path,{method='GET',body,cookie,origin}={}){const r=await fetch(base+'/api'+path,{method,headers:{'Content-Type':'application/json',...(cookie?{Cookie:cookie}:{}),...(origin?{Origin:origin}:{})},...(body?{body:JSON.stringify(body)}:{})});return {status:r.status,data:await r.json(),cookie:r.headers.get('set-cookie')?.split(';')[0]};}
test('health reports demo mode and disables live payments',async()=>{const r=await req('/health');assert.equal(r.status,200);assert.deepEqual(r.data,{ok:true,mode:'demo',paymentsEnabled:false});});
test('six sample products and one detail route',async()=>{const r=await req('/products');assert.equal(r.data.products.length,6);assert.ok(r.data.products.every(p=>p.isSample));const p=r.data.products[0];const d=await req('/products/'+p.slug);assert.equal(d.data.product.title,p.title);assert.equal((await req('/products/not-real')).status,404);});
test('password hash and verification',async()=>{const h=await hashPassword('secure-example');assert.notEqual(h,'secure-example');assert.ok(await verifyPassword('secure-example',h));assert.ok(!await verifyPassword('wrong',h));});
test('reject invalid registration and unauthenticated order access',async()=>{assert.equal((await req('/auth/register',{method:'POST',body:{name:'',email:'invalid',password:'123'}})).status,400);assert.equal((await req('/orders')).status,401);});
test('registration creates an authenticated customer session, duplicate rejected',async()=>{const payload={name:'Demo Student',email:'student@example.test',password:'Example!123'};const r=await req('/auth/register',{method:'POST',body:payload});assert.equal(r.status,201);assert.equal(r.data.user.role,'customer');assert.ok(!Object.hasOwn(r.data.user,'password_hash'));customerCookie=r.cookie;assert.ok(customerCookie);assert.equal((await req('/auth/me',{cookie:customerCookie})).data.user.name,'Demo Student');assert.equal((await req('/auth/register',{method:'POST',body:payload})).status,409);});
test('wrong password and foreign origin rejected',async()=>{assert.equal((await req('/auth/login',{method:'POST',body:{email:'student@example.test',password:'WRONG'}})).status,401);assert.equal((await req('/auth/logout',{method:'POST',cookie:customerCookie,origin:'https://untrusted.test'})).status,403);});
test('customer cannot access admin or archive products',async()=>{assert.equal((await req('/admin/products',{cookie:customerCookie})).status,403);assert.equal((await req('/admin/products/1',{method:'DELETE',cookie:customerCookie})).status,403);});
test('demo checkout derives totals from product records and deduplicates items',async()=>{const r=await req('/orders/demo',{method:'POST',cookie:customerCookie,body:{productIds:[1,2,1],totalPaise:1}});assert.equal(r.status,201);assert.equal(r.data.order.status,'demo_complete');assert.equal(r.data.order.totalPaise,34800);assert.equal(r.data.order.items.length,2);orderId=r.data.order.id;assert.equal((await req('/orders/demo',{method:'POST',cookie:customerCookie,body:{productIds:[99999]}})).status,400);});
test('orders appear only for their owner',async()=>{const history=await req('/orders',{cookie:customerCookie});assert.equal(history.data.orders[0].id,orderId);const other=await req('/auth/register',{method:'POST',body:{name:'Other Student',email:'other@example.test',password:'Another!123'}});assert.deepEqual((await req('/orders',{cookie:other.cookie})).data.orders,[]);});
test('demo admin can create, edit and archive mock products',async()=>{const a=await req('/auth/login',{method:'POST',body:{email:'admin@nios.test',password:'DemoStore!12345'}});assert.equal(a.status,200);assert.equal(a.data.user.role,'admin');adminCookie=a.cookie;let p={slug:'example-study-guide',title:'Example Study Guide',subtitle:'Preview',classLevel:10,subject:'Science',subjectCode:'212',category:'notes',pricePaise:9900,color:'mint',description:'Example guide.',features:['Test'],session:'Sample edition',active:true,isSample:true};const created=await req('/admin/products',{method:'POST',cookie:adminCookie,body:p});assert.equal(created.status,201);const id=created.data.product.id;assert.equal((await req('/admin/products',{method:'POST',cookie:adminCookie,body:p})).status,409);assert.equal((await req('/admin/products/'+id,{method:'PUT',cookie:adminCookie,body:{...p,pricePaise:10900}})).status,200);assert.equal((await req('/products/'+p.slug)).data.product.pricePaise,10900);assert.equal((await req('/admin/products/'+id,{method:'DELETE',cookie:adminCookie})).status,200);assert.equal((await req('/products/'+p.slug)).status,404);});
test('logout invalidates session server-side',async()=>{assert.equal((await req('/auth/logout',{method:'POST',cookie:customerCookie})).status,200);assert.equal((await req('/auth/me',{cookie:customerCookie})).data.user,null);});
test('bad JSON, missing ownership and malformed admin inputs fail safely',async()=>{
 const response=await fetch(base+'/api/auth/register',{method:'POST',headers:{'content-type':'application/json'},body:'{"password":broken'})
 assert.equal(response.status,400)
 assert.deepEqual(await response.json(),{error:'Invalid JSON.'})
 assert.equal((await req('/downloads/1',{cookie:adminCookie})).status,403)
 assert.equal((await req('/admin/admissions/1',{method:'PATCH',cookie:adminCookie,body:{status:'invalid'}})).status,400)
 assert.equal((await req('/admin/products',{method:'POST',cookie:adminCookie,body:{pricePaise:null}})).status,400)
})
test('production refuses missing origin and database',async()=>{
 process.env.NODE_ENV='production'
 try{
 await assert.rejects(makeApp(),/APP_ORIGIN/)
 process.env.APP_ORIGIN='https://example.test'
 await assert.rejects(makeApp(),/DATABASE_URL/)
 }finally{process.env.NODE_ENV='test'}
})
