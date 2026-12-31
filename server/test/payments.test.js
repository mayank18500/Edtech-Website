import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHmac} from 'node:crypto';
import {signatureMatches,checkoutSignatureMatches,capturedMatches} from '../payments.js';
import {fileKeyValid} from '../files.js';
test('reject altered checkout and webhook signatures',()=>{
 const secret='test-fixture-secret',order='order_abc',payment='pay_xyz';
 const sig=createHmac('sha256',secret).update(order+'|'+payment).digest('hex');
 assert.ok(checkoutSignatureMatches(secret,order,payment,sig));
 assert.ok(!checkoutSignatureMatches(secret,'order_other',payment,sig));
 assert.ok(!checkoutSignatureMatches(secret,order,'pay_other',sig));
 const raw=Buffer.from('{"event":"payment.captured"}');
 const webhook=createHmac('sha256',secret).update(raw).digest('hex');
 assert.ok(signatureMatches(secret,raw,webhook));
 assert.ok(!signatureMatches(secret,Buffer.from('{"event": "payment.captured"}'),webhook));
 assert.ok(!signatureMatches(secret,raw,'invalid'));
});
test('payment must be captured with exact provider order, currency and price',()=>{
 const order={razorpay_order_id:'order_abc',total_paise:15900};
 const payment={id:'pay_xyz',order_id:'order_abc',status:'captured',currency:'INR',amount:15900};
 assert.ok(capturedMatches(payment,order));for(const patch of [{status:'authorized'},{order_id:'order_other'},{currency:'USD'},{amount:1}])assert.ok(!capturedMatches({...payment,...patch},order));
});
test('file key must be a PDF basename, never a filesystem path',()=>{
 assert.ok(fileKeyValid('7c0dcbb4-resource.pdf'));
 for(const key of ['../../secret.pdf','/tmp/file.pdf','file.js','foo\\bar.pdf','https://host/file.pdf'])assert.ok(!fileKeyValid(key));
});
