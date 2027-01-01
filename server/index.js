import 'dotenv/config';
import { makeApp } from './app.js';
const port=Number(process.env.PORT)||5000;
const app=await makeApp();
app.listen(port,process.env.NODE_ENV==='production'?'0.0.0.0':'127.0.0.1',()=>console.log('NIOS API listening on port '+port));
