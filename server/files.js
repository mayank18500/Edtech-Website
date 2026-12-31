import { mkdir, writeFile, stat, realpath } from 'node:fs/promises';
import { resolve,dirname,basename } from 'node:path';
import { randomUUID } from 'node:crypto';
export function fileKeyValid(key){return typeof key==='string'&&/^[a-zA-Z0-9_-]{1,100}\.pdf$/.test(key);}
export function fileStorageReady(){return !!process.env.PRIVATE_FILES_DIR;}
async function rootDir(){
 if(!fileStorageReady())throw Object.assign(new Error('Private PDF storage is not configured.'),{status:503});
 const root=resolve(process.env.PRIVATE_FILES_DIR);
 const publicDirs=[resolve('dist'),resolve('client/public')];const exposed=path=>publicDirs.some(pub=>path===pub||path.startsWith(pub+'/'));if(exposed(root))throw Object.assign(new Error('Private files must be stored outside the public build.'),{status:503});
 await mkdir(root,{recursive:true,mode:0o700});const actual=await realpath(root);if(exposed(actual))throw Object.assign(new Error('Private files cannot be served publicly.'),{status:503});return actual;
}
export async function storePDF(body){
 if(!Buffer.isBuffer(body)||body.length<5||body.subarray(0,5).toString()!=='%PDF-')throw Object.assign(new Error('Upload a valid PDF file.'),{status:400});
 const root=await rootDir(),key=randomUUID()+'.pdf';await writeFile(resolve(root,key),body,{flag:'wx',mode:0o600});return key;
}
export async function privateFilePath(key){
 if(!fileKeyValid(key))throw Object.assign(new Error('Resource file is unavailable.'),{status:404});
 const root=await rootDir(),path=resolve(root,key);
 try{const actual=await realpath(path);if(dirname(actual)!==root||!(await stat(actual)).isFile())throw new Error('Not a private file');return actual;}catch{throw Object.assign(new Error('Resource file is unavailable.'),{status:404});}
}
