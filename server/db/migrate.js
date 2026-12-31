import { readFile } from 'node:fs/promises';
import { requireDb } from './pool.js';
const db=requireDb();
try {await db.query(await readFile(new URL('./schema.sql',import.meta.url),'utf8')); console.log('Database schema ready.');}finally{await db.end();}
