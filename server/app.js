import {serviceRoutes} from './routes.js';
import {worksheet} from './sample.js';
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { hashPassword, verifyPassword, createSession, cookieToken, sessionHash } from './auth.js';
import { makeRepository, cleanUser } from './repository.js';
import { paymentConfig, checkoutSignatureMatches, signatureMatches, capturedMatches, createProviderOrder, fetchProviderPayment } from './payments.js';
import { fileKeyValid, privateFilePath, fileStorageReady, storePDF } from './files.js';
const bad=(message,status=400)=>Object.assign(new Error(message),{status});
const text=(v,max=200)=>typeof v==='string'?v.trim().slice(0,max):'';
const validEmail=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)&&e.length<=254;
const productInput=b=>{
 const p={slug:text(b.slug,100),title:text(b.title,120),subtitle:text(b.subtitle,120),classLevel:Number(b.classLevel),subject:text(b.subject,100),subjectCode:text(b.subjectCode,12),category:text(b.category,20),pricePaise:Number(b.pricePaise),color:text(b.color,20),description:text(b.description,3000),features:Array.isArray(b.features)?b.features.map(x=>text(x,160)).filter(Boolean).slice(0,8):[],session:text(b.session,100),isSample:b.isSample!==false,active:b.active!==false,fileKey:text(b.fileKey,110)};
 if(!Number.isInteger(b.pricePaise)||!Number.isInteger(b.classLevel)||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug)||!p.title||!p.subject||!p.subjectCode||!p.description||!p.session||![10,12].includes(p.classLevel)||!['tma','practical','notes','revision'].includes(p.category)||!['violet','mint','peach','sky','rose','indigo'].includes(p.color)||!Number.isSafeInteger(p.pricePaise)||p.pricePaise<0||p.pricePaise>10000000||(p.fileKey&&!fileKeyValid(p.fileKey)))throw bad('Please enter valid product details.');
 return p;
};
export async function makeApp(repository){
 if(process.env.NODE_ENV==='production'&&(!process.env.APP_ORIGIN?.startsWith('https://')||new URL(process.env.APP_ORIGIN).origin!==process.env.APP_ORIGIN))throw new Error('Set an exact HTTPS APP_ORIGIN.');
 const repo=repository||await makeRepository();
 const app=express();app.disable('x-powered-by');
 const payments=repo.demo?null:paymentConfig();
 const paymentReady=Boolean(payments&&fileStorageReady());
 app.use(helmet({contentSecurityPolicy:{directives:{defaultSrc:["'self'"],scriptSrc:["'self'","https://checkout.razorpay.com"],styleSrc:["'self'","'unsafe-inline'"],imgSrc:["'self'","data:","https://*.razorpay.com"],fontSrc:["'self'","data:"],connectSrc:["'self'","https://*.razorpay.com"],frameSrc:["https://*.razorpay.com"]}}}));
 app.post('/api/payments/webhook',express.raw({type:'application/json',limit:'256kb'}),async(req,res)=>{
  if(!payments||!Buffer.isBuffer(req.body)||!signatureMatches(payments.webhookSecret,req.body,req.get('x-razorpay-signature')))return res.status(400).json({error:'Invalid webhook signature.'});
  let event;try{event=JSON.parse(req.body.toString('utf8'));}catch{return res.status(400).json({error:'Invalid webhook payload.'});}
  if(!['payment.captured','order.paid'].includes(event?.event))return res.json({ok:true});
  const payment=event.payload?.payment?.entity;
  if(!payment?.order_id)return res.status(400).json({error:'Missing order.'});
  const order=await repo.getPaymentOrderByProvider(payment.order_id);
  if(!order||order.payment_mode!==payments.mode||!capturedMatches(payment,order))return res.status(400).json({error:'Payment does not match order.'});
  if(!await repo.markPaid(order,payment))throw bad('Payment reconciliation failed.',409);res.json({ok:true});
 });
 app.use(express.json({limit:'64kb'}));
 app.use('/api',(req,res,next)=>{
  res.setHeader('Cache-Control','no-store');
  const origin=req.get('origin');
  const allowed=[process.env.APP_ORIGIN||'http://localhost:5173'];
  if(process.env.NODE_ENV!=='production') allowed.push('http://localhost:5000','http://127.0.0.1:5173','http://127.0.0.1:5000');
  if(!['GET','HEAD','OPTIONS'].includes(req.method)&&origin&&!allowed.includes(origin))return res.status(403).json({error:'Invalid request origin.'});
  next();
 });
 const authLimit=rateLimit({windowMs:15*60*1000,limit:30,standardHeaders:'draft-7',legacyHeaders:false,message:{error:'Too many sign-in attempts. Try again later.'}});
 async function current(req){const token=cookieToken(req);return token?repo.getSession(sessionHash(token)):null;}
 async function auth(req,res,next){req.user=await current(req);if(!req.user)return res.status(401).json({error:'Sign in to continue.'});next();}
 function admin(req,res,next){if(req.user.role!=='admin')return res.status(403).json({error:'Admin access required.'});next();}
 serviceRoutes(app,repo,auth,admin,authLimit);
 app.get('/api/health',(req,res)=>res.json({ok:true,mode:repo.demo?'demo':'postgresql',paymentsEnabled:paymentReady,...(paymentReady?{paymentMode:payments.mode}:{})}));
 app.get('/api/products',async(req,res)=>res.json({products:await repo.listProducts(),demo:repo.demo,paymentsEnabled:paymentReady,paymentMode:paymentReady?payments.mode:null}));
 app.get('/api/products/:slug',async(req,res)=>{const p=await repo.getProduct(req.params.slug);if(!p)throw bad('Resource not found.',404);res.json({product:p,demo:repo.demo});});
 app.get('/api/auth/me',async(req,res)=>res.json({user:await current(req),demo:repo.demo}));
 app.post('/api/auth/register',authLimit,async(req,res)=>{
  const b=req.body||{};const name=text(b.name,100),email=text(b.email,255).toLowerCase(),password=b.password;
  if(!name||!validEmail(email)||typeof password!=='string'||password.length<8||password.length>128)throw bad('Provide a name, valid email and password (8–128 characters).');
  const user=await repo.createUser(name,email,await hashPassword(password));await createSession(res,repo,user.id);res.status(201).json({user});
 });
 app.post('/api/auth/login',authLimit,async(req,res)=>{
  const b=req.body||{};const email=text(b.email,255).toLowerCase(),password=b.password;
  if(!validEmail(email)||typeof password!=='string'||password.length>128)throw bad('Invalid email or password.',401);
  const u=await repo.findUser(email);
  if(!u||!await verifyPassword(password,u.password_hash))throw bad('Invalid email or password.',401);
  const user=cleanUser(u);await createSession(res,repo,user.id);res.json({user});
 });
 app.post('/api/auth/logout',async(req,res)=>{const token=cookieToken(req);if(token)await repo.deleteSession(sessionHash(token));res.clearCookie('nios_session',{path:'/',sameSite:'strict',secure:process.env.NODE_ENV==='production'});res.json({ok:true});});
 app.get('/api/orders',auth,async(req,res)=>res.json({orders:await repo.userOrders(req.user.id)}));
 app.post('/api/orders/demo',auth,async(req,res)=>{
  if(!repo.demo)throw bad('Live payments are not configured. No money has been charged.',503);
  const ids=req.body?.productIds;if(!Array.isArray(ids)||!ids.length||ids.length>30||ids.some(i=>!Number.isSafeInteger(i)||i<1))throw bad('Choose valid cart items.');
  res.status(201).json({order:await repo.createDemoOrder(req.user.id,[...new Set(ids)])});
 });
 app.post('/api/orders/checkout',auth,async(req,res)=>{
  if(!paymentReady)throw bad('Live payments are not configured. No money has been charged.',503);
  const ids=req.body?.productIds;if(!Array.isArray(ids)||!ids.length||ids.length>30||ids.some(i=>!Number.isSafeInteger(i)||i<1))throw bad('Choose valid cart items.');
  if(!req.user.verified)throw bad('Verify your email in My account first.',403);
  const order=await repo.createPendingOrder(req.user.id,[...new Set(ids)],privateFilePath,payments.mode);
  try{
   const provider=await createProviderOrder(payments,order);
   if(!/^order_[A-Za-z0-9]+$/.test(provider.id)||provider.currency!=='INR'||Number(provider.amount)!==Number(order.total_paise))throw bad('Provider order mismatch.',503);
   await repo.linkPaymentOrder(order.id,provider.id);
   res.status(201).json({orderId:Number(order.id),providerOrderId:provider.id,amount:Number(order.total_paise),currency:'INR',keyId:payments.keyId,mode:payments.mode});
  }catch(e){await repo.cancelPendingOrder(order.id);throw e;}
 });
 app.post('/api/orders/verify',auth,async(req,res)=>{
  if(!paymentReady)throw bad('Payments unavailable.',503);
  const b=req.body||{},id=Number(b.orderId),paymentId=b.razorpay_payment_id,signature=b.razorpay_signature;
  if(!Number.isSafeInteger(id)||id<1||typeof paymentId!=='string'||!/^pay_[A-Za-z0-9]+$/.test(paymentId||''))throw bad('Invalid payment reference.');
  const order=await repo.getPaymentOrderById(id,req.user.id);
  if(!order||order.payment_mode!==payments.mode||order.razorpay_order_id!==b.razorpay_order_id||!checkoutSignatureMatches(payments.keySecret,order.razorpay_order_id,paymentId,signature))throw bad('Payment signature could not be verified.',400);
  const payment=await fetchProviderPayment(payments,paymentId);
  if(payment?.id!==paymentId||!capturedMatches(payment,order))return res.status(202).json({status:'pending_payment',orderId:id});
  const result=await repo.markPaid(order,payment);
  if(!result)throw bad('Payment status could not be reconciled. Contact support.',409);
  res.json({status:'paid',orderId:id});
 });
 app.get('/api/downloads/:id',auth,async(req,res)=>{

  const id=Number(req.params.id);if(!Number.isSafeInteger(id)||id<1)throw bad('Invalid product id.');
  const orderId=req.query.order===undefined?null:Number(req.query.order);
  if(orderId!==null&&(!Number.isSafeInteger(orderId)||orderId<1))throw bad('Invalid order id.');
  if(repo.demo){
   const item=(await repo.userOrders(req.user.id)).filter(o=>!orderId||o.id===orderId).flatMap(o=>o.items).find(i=>i.id===id);
   if(!item)throw bad('Demo purchase required.',403);
   return res.attachment('demo-worksheet.pdf').send(worksheet(item.title));
  }
  const item=await repo.getDownload(req.user.id,id,payments?.mode||'live',orderId);if(!item)throw bad('Purchased resource required.',403);
  const path=await privateFilePath(item.file_key);res.setHeader('Cache-Control','private, no-store');res.download(path,(item.title.replace(/[^a-zA-Z0-9 _-]/g,'').slice(0,85)||'resource')+'.pdf');
 });
 app.post('/api/admin/files',auth,admin,express.raw({type:'application/pdf',limit:'25mb'}),async(req,res)=>{
  if(repo.demo)throw bad('Private uploads are disabled in demo mode.',503);
  res.status(201).json({fileKey:await storePDF(req.body)});
 });
 async function listing(body){
  const p=productInput(body||{});
  if(repo.demo){p.fileKey='';p.isSample=true}
  else if(p.active&&!p.isSample){
   if(!p.pricePaise||!p.fileKey)throw bad('Attach a PDF and set a positive price before publishing.');
   await privateFilePath(p.fileKey);
  }
  return p;
 }
 app.get('/api/admin/products',auth,admin,async(req,res)=>res.json({products:await repo.listProducts(true)}));
 app.post('/api/admin/products',auth,admin,async(req,res)=>res.status(201).json({product:await repo.saveProduct(await listing(req.body))}));
 app.put('/api/admin/products/:id',auth,admin,async(req,res)=>{const id=Number(req.params.id);if(!Number.isSafeInteger(id)||id<1)throw bad('Invalid product id.');res.json({product:await repo.saveProduct(await listing(req.body),id)});});
 app.delete('/api/admin/products/:id',auth,admin,async(req,res)=>{const id=Number(req.params.id);if(!Number.isSafeInteger(id)||id<1)throw bad('Invalid product id.');await repo.archiveProduct(id);res.json({ok:true});});
 app.use('/api',(req,res)=>res.status(404).json({error:'API route not found.'}));
 const dist=fileURLToPath(new URL('../dist/',import.meta.url));
 if(existsSync(dist+'index.html')){app.use(express.static(dist));app.get(/.*/,(req,res)=>res.sendFile(dist+'index.html'));}
 app.use((err,req,res,next)=>{if(err.type==='entity.parse.failed')return res.status(400).json({error:'Invalid JSON.'});if(err.code==='23505')return res.status(409).json({error:'Record already exists.'});if(err.status>=400&&err.status<500||err.status===503)return res.status(err.status).json({error:err.message});console.error('Request failed:',err.message);res.status(500).json({error:'Something went wrong. Please try again.'});});
 return app;
}
