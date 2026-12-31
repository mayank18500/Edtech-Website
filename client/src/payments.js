let scriptPromise;
function loadCheckout(){
 if(window.Razorpay)return Promise.resolve();
 if(!scriptPromise)scriptPromise=new Promise((resolve,reject)=>{
  const script=document.createElement('script');script.src='https://checkout.razorpay.com/v1/checkout.js';script.async=true;
  script.onload=()=>window.Razorpay?resolve():reject(new Error('Checkout could not load.'));
  script.onerror=()=>{scriptPromise=null;script.remove();reject(new Error('Unable to load secure checkout.'));};
  document.head.appendChild(script);
 });
 return scriptPromise;
}
export async function openCheckout(order,user){
 await loadCheckout();
 return new Promise((resolve,reject)=>{
  const checkout=new window.Razorpay({key:order.keyId,amount:order.amount,currency:order.currency,order_id:order.providerOrderId,name:'NIOS Study Store',description:'Digital learning resources',prefill:{name:user.name,email:user.email},theme:{color:'#7358eb'},handler:resolve,modal:{ondismiss:()=>reject(new Error('Checkout closed. No payment was confirmed.'))}});
  checkout.on('payment.failed',()=>reject(new Error('Payment failed or was cancelled. Check your orders before retrying.')));
  checkout.open();
 });
}
