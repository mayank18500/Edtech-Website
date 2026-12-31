import 'dotenv/config';
import { makeApp } from './app.js';
const port=Number(process.env.PORT)||5000;
const app=await makeApp();
app.listen(port,'0.0.0.0',()=>console.log('NIOS API listening on port '+port));
