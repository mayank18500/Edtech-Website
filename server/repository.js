import { memoryServices,databaseServices } from './services.js';
import { pool } from './db/pool.js';
import { sampleProducts } from '../shared/catalog.js';
import { hashPassword } from './auth.js';
const mapProduct = (p,privateData=false) => ({id:Number(p.id),slug:p.slug,title:p.title,subtitle:p.subtitle,classLevel:p.class_level,subject:p.subject,subjectCode:p.subject_code,category:p.category,pricePaise:p.price_paise,color:p.color,description:p.description,features:p.features,session:p.session,isSample:p.is_sample,active:p.active,...(privateData?{fileKey:p.file_key||''}:{})});
const cleanUser = u => u ? ({id:Number(u.id),name:u.name,email:u.email,role:u.role,verified:!!u.verified}) : null;

async function demoRepo(){
 let users=[{id:1,name:'Demo Admin',email:'admin@nios.test',role:'admin',password_hash:await hashPassword('DemoStore!12345')}];
 let products=structuredClone(sampleProducts),sessions=new Map(),orders=[],nextUser=2,nextProduct=7,nextOrder=1;
 return {
  demo:true,...memoryServices(users,sessions,orders),
  async listProducts(all=false){return products.filter(p=>all||p.active).map(p=>({...p}));},
  async getProduct(slug){return products.find(p=>p.active&&p.slug===slug)||null;},
  async findUser(email){return users.find(u=>u.email===email)||null;},
  async createUser(name,email,password_hash){if(users.some(u=>u.email===email))throw Object.assign(new Error('Email already registered.'),{status:409});const u={id:nextUser++,name,email,password_hash,role:'customer'};users.push(u);return cleanUser(u);},
  async addSession(hash,userId){sessions.set(hash,{userId,expires:Date.now()+7*86400000});},
  async getSession(hash){const s=sessions.get(hash);return s&&s.expires>Date.now()?cleanUser(users.find(u=>u.id===s.userId)):null;},
  async deleteSession(hash){sessions.delete(hash);},
  async userOrders(userId){return orders.filter(o=>o.userId===userId).sort((a,b)=>b.id-a.id);},
  async createDemoOrder(userId,ids){const items=ids.map(id=>products.find(p=>p.id===id&&p.active));if(items.some(p=>!p))throw Object.assign(new Error('A resource is no longer available.'),{status:400});const order={id:nextOrder++,userId,status:'demo_complete',items:items.map(p=>({id:p.id,title:p.title,pricePaise:p.pricePaise})),totalPaise:items.reduce((a,p)=>a+p.pricePaise,0),createdAt:new Date().toISOString()};orders.push(order);return order;},
  async saveProduct(p,id){if(products.some(x=>x.slug===p.slug&&x.id!==id))throw Object.assign(new Error('A product with that slug already exists.'),{status:409});if(id){const index=products.findIndex(x=>x.id===id);if(index===-1)throw Object.assign(new Error('Product not found.'),{status:404});products[index]={...p,id};return products[index];}const item={...p,id:nextProduct++};products.push(item);return item;},
  async archiveProduct(id){const product=products.find(p=>p.id===id);if(!product)throw Object.assign(new Error('Product not found.'),{status:404});product.active=false;}
 };
}
function postgresRepo(db){
 return {
  demo:false,...databaseServices(db),
  async listProducts(all=false){return (await db.query('SELECT * FROM products '+(all?'':'WHERE active = true ')+'ORDER BY id')).rows.map(p=>mapProduct(p,all));},
  async getProduct(slug){const {rows}=await db.query('SELECT * FROM products WHERE active AND slug=$1',[slug]);return rows[0]?mapProduct(rows[0]):null;},
  async findUser(email){return (await db.query('SELECT * FROM users WHERE email=$1',[email])).rows[0]||null;},
  async createUser(name,email,password){try{return cleanUser((await db.query('INSERT INTO users(name,email,password_hash) VALUES($1,$2,$3) RETURNING id,name,email,role',[name,email,password])).rows[0]);}catch(e){if(e.code==='23505')throw Object.assign(new Error('Email already registered.'),{status:409});throw e;}},
  async addSession(hash,userId){await db.query("INSERT INTO sessions(token_hash,user_id,expires_at) VALUES($1,$2,now()+interval '7 days')",[hash,userId]);},
  async getSession(hash){return cleanUser((await db.query('SELECT u.id,u.name,u.email,u.role,u.verified FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=$1 AND s.expires_at>now()',[hash])).rows[0]);},
  async deleteSession(hash){await db.query('DELETE FROM sessions WHERE token_hash=$1',[hash]);},
  async userOrders(userId){const {rows}=await db.query(`SELECT o.id,o.status,o.total_paise,o.created_at,COALESCE(json_agg(json_build_object('id',i.product_id,'title',i.title,'pricePaise',i.unit_price_paise)) FILTER (WHERE i.product_id IS NOT NULL),'[]') items FROM orders o LEFT JOIN order_items i ON i.order_id=o.id WHERE o.user_id=$1 GROUP BY o.id ORDER BY o.created_at DESC`,[userId]);return rows.map(o=>({id:Number(o.id),status:o.status,totalPaise:Number(o.total_paise),createdAt:o.created_at,items:o.items}));},
  async saveProduct(p,id){const values=[p.slug,p.title,p.subtitle,p.classLevel,p.subject,p.subjectCode,p.category,p.pricePaise,p.color,p.description,JSON.stringify(p.features),p.session,p.isSample,p.active,p.fileKey||null];try{const sql=id?`UPDATE products SET slug=$1,title=$2,subtitle=$3,class_level=$4,subject=$5,subject_code=$6,category=$7,price_paise=$8,color=$9,description=$10,features=$11,session=$12,is_sample=$13,active=$14,file_key=$15 WHERE id=$16 RETURNING *`:`INSERT INTO products(slug,title,subtitle,class_level,subject,subject_code,category,price_paise,color,description,features,session,is_sample,active,file_key) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15) RETURNING *`;const {rows}=await db.query(sql,id?[...values,id]:values);if(!rows.length)throw Object.assign(new Error('Product not found.'),{status:404});return mapProduct(rows[0],true);}catch(e){if(e.code==='23505')throw Object.assign(new Error('A product with that slug already exists.'),{status:409});throw e;}},

  async createPendingOrder(userId,ids,checkFile,mode='test'){
   const client=await db.connect();
   try{await client.query('BEGIN');
    const {rows}=await client.query('SELECT id,title,price_paise,file_key FROM products WHERE active AND NOT is_sample AND price_paise>0 AND file_key IS NOT NULL AND id=ANY($1::bigint[]) FOR SHARE',[ids]);
    if(rows.length!==ids.length)throw Object.assign(new Error('One or more resources are sample, unavailable or missing a file.'),{status:400});
    await Promise.all(rows.map(p=>checkFile(p.file_key)));
    const total=rows.reduce((sum,p)=>sum+p.price_paise,0);
    const order=(await client.query("INSERT INTO orders(user_id,total_paise,payment_mode) VALUES ($1,$2,$3) RETURNING *",[userId,total,mode])).rows[0];
    for(const p of rows)await client.query('INSERT INTO order_items(order_id,product_id,title,unit_price_paise,file_key) VALUES ($1,$2,$3,$4,$5)',[order.id,p.id,p.title,p.price_paise,p.file_key]);
    await client.query('COMMIT');return order;
   }catch(e){await client.query('ROLLBACK');throw e;}finally{client.release();}
  },
  async linkPaymentOrder(id,providerId){await db.query("UPDATE orders SET razorpay_order_id=$2 WHERE id=$1 AND status='pending_payment'",[id,providerId]);},
  async cancelPendingOrder(id){await db.query("UPDATE orders SET status='cancelled' WHERE id=$1 AND status='pending_payment'",[id]);},
  async getPaymentOrderById(id,userId){return (await db.query('SELECT * FROM orders WHERE id=$1 AND user_id=$2',[id,userId])).rows[0]||null;},
  async getPaymentOrderByProvider(providerId){return (await db.query('SELECT * FROM orders WHERE razorpay_order_id=$1',[providerId])).rows[0]||null;},
  async markPaid(order,payment){const {rows}=await db.query("UPDATE orders SET status='paid',razorpay_payment_id=$3 WHERE id=$1 AND razorpay_order_id=$2 AND total_paise=$4 AND status='pending_payment' RETURNING id,status",[order.id,order.razorpay_order_id,payment.id,payment.amount]);if(rows.length)return rows[0];const existing=await this.getPaymentOrderByProvider(order.razorpay_order_id);return existing?.status==='paid'&&existing.razorpay_payment_id===payment.id?existing:null;},
  async getDownload(userId,productId,mode='test',orderId=null){return (await db.query("SELECT i.file_key,i.title FROM order_items i JOIN orders o ON o.id=i.order_id WHERE o.user_id=$1 AND i.product_id=$2 AND o.status='paid' AND o.payment_mode=$3 AND ($4::bigint IS NULL OR o.id=$4) AND i.file_key IS NOT NULL ORDER BY o.created_at DESC LIMIT 1",[userId,productId,mode,orderId])).rows[0]||null;},
  async archiveProduct(id){const {rowCount}=await db.query('UPDATE products SET active=false WHERE id=$1',[id]);if(!rowCount)throw Object.assign(new Error('Product not found.'),{status:404});}
 };
}
export async function makeRepository(){if(pool)return postgresRepo(pool);if(process.env.NODE_ENV==='production')throw new Error('DATABASE_URL is required in production.');return demoRepo();}
export {cleanUser, postgresRepo};
