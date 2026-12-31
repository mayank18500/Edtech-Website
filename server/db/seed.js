import { sampleProducts } from '../../shared/catalog.js';
import { requireDb } from './pool.js';
const db=requireDb();
try{
 for(const p of sampleProducts) await db.query(`INSERT INTO products (slug,title,subtitle,class_level,subject,subject_code,category,price_paise,color,description,features,session,is_sample)
 VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,true) ON CONFLICT (slug) DO NOTHING`,[p.slug,p.title,p.subtitle,p.classLevel,p.subject,p.subjectCode,p.category,p.pricePaise,p.color,p.description,JSON.stringify(p.features),p.session]);
 console.log('Sample catalog seeded. Samples cannot be purchased.');
}finally{await db.end();}
