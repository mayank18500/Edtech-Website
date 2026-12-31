import { randomBytes, scrypt as cbScrypt, timingSafeEqual, createHash } from 'node:crypto';
import { promisify } from 'node:util';
const scrypt=promisify(cbScrypt);
export const sessionHash=token=>createHash('sha256').update(token).digest('hex');
export const newToken=()=>randomBytes(32).toString('hex');
export async function hashPassword(password){const salt=randomBytes(16).toString('hex');return salt+':'+(await scrypt(password,salt,64)).toString('hex');}
export async function verifyPassword(password,encoded){if(typeof encoded!=='string')return false; const [salt,raw]=encoded.split(':'); if(!salt||!raw||raw.length!==128)return false; const candidate=await scrypt(password,salt,64);const stored=Buffer.from(raw,'hex');return stored.length===candidate.length&&timingSafeEqual(candidate,stored);}
export function cookieToken(req){const token=(req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('nios_session='))?.slice('nios_session='.length)||'';return /^[a-f0-9]{64}$/.test(token)?token:null;}
export async function createSession(res,repo,userId){const token=newToken();await repo.addSession(sessionHash(token),userId);res.cookie('nios_session',token,{httpOnly:true,sameSite:'strict',secure:process.env.NODE_ENV==='production',maxAge:7*86400000,path:'/'});}
