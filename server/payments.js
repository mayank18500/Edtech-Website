import { createHmac, timingSafeEqual } from 'node:crypto';
export const paymentConfig=()=>{
 const keyId=process.env.RAZORPAY_KEY_ID,keySecret=process.env.RAZORPAY_KEY_SECRET,webhookSecret=process.env.RAZORPAY_WEBHOOK_SECRET;
 if(!keyId||!keySecret||!webhookSecret)return null;
 if(keyId.startsWith('rzp_live_')&&process.env.ENABLE_LIVE_PAYMENTS!=='true')return null;
 if(keyId.startsWith('rzp_test_')&&process.env.NODE_ENV==='production'&&process.env.ENABLE_TEST_PAYMENTS!=='true')return null;
 if(!/^rzp_(test|live)_/.test(keyId))return null;
 return {keyId,keySecret,webhookSecret,mode:keyId.startsWith('rzp_test_')?'test':'live'};
};
export function signatureMatches(secret,body,provided){
 if(typeof provided!=='string'||!/^[a-f0-9]{64}$/i.test(provided))return false;
 const expected=createHmac('sha256',secret).update(body).digest();
 return timingSafeEqual(expected,Buffer.from(provided,'hex'));
}
export function checkoutSignatureMatches(secret,orderId,paymentId,signature){return signatureMatches(secret,orderId+'|'+paymentId,signature);}
export function capturedMatches(payment,order){return payment&&payment.status==='captured'&&payment.order_id===order.razorpay_order_id&&payment.currency==='INR'&&Number(payment.amount)===Number(order.total_paise)&&/^pay_[A-Za-z0-9]+$/.test(payment.id);}
async function razorpay(config,path,options={}){
 const res=await fetch('https://api.razorpay.com/v1/'+path,{method:options.method||'GET',headers:{Authorization:'Basic '+Buffer.from(config.keyId+':'+config.keySecret).toString('base64'),'Content-Type':'application/json'},...(options.body?{body:JSON.stringify(options.body)}:{}),signal:AbortSignal.timeout(10000)});
 if(!res.ok)throw Object.assign(new Error('Payment provider is temporarily unavailable.'),{status:503});return res.json();
}
export const createProviderOrder=(config,order)=>razorpay(config,'orders',{method:'POST',body:{amount:Number(order.total_paise),currency:'INR',receipt:'nios_'+order.id}});
export const fetchProviderPayment=(config,id)=>razorpay(config,'payments/'+encodeURIComponent(id));
