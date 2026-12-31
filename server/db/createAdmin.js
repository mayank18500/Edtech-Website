import { requireDb } from './pool.js';
import { hashPassword } from '../auth.js';
const db=requireDb();
try{
 const email=process.env.ADMIN_EMAIL?.trim().toLowerCase();
 const password=process.env.ADMIN_PASSWORD;
 if(!email||!email.includes('@')||!password||password.length<12)throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (minimum 12 characters) in your local .env.');
 await db.query("INSERT INTO users(name,email,password_hash,role) VALUES ('Store Admin',$1,$2,'admin') ON CONFLICT(email) DO NOTHING",[email,await hashPassword(password)]);
 console.log('Admin create command completed. Existing accounts were not modified.');
}finally{await db.end();}
