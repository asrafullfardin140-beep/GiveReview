import fs from 'node:fs';
const businesses = JSON.parse(fs.readFileSync(new URL('../businesses.json',import.meta.url)));
const escape = s => s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export default async function handler(req,res) {
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST') {res.setHeader('Allow','POST');return res.status(405).json({error:'Method not allowed'});}
  if(!String(req.headers['content-type']||'').startsWith('application/json')) return res.status(415).json({error:'JSON required'});
  const origin=req.headers.origin;
  if(origin) {try {if(new URL(origin).host!==req.headers.host)return res.status(403).json({error:'Invalid origin'});}catch{return res.status(403).json({error:'Invalid origin'});}}
  let body;try{body=typeof req.body==='string'?JSON.parse(req.body):req.body;}catch{return res.status(400).json({error:'Invalid input'});}
  const {biz_id,rating,name,phone='',complaint,website='',submission_id}=body||{};
  const biz=Object.hasOwn(businesses,biz_id||'')?businesses[biz_id]:null;
  if(!biz||!Number.isInteger(rating)||rating<1||rating>5||typeof name!=='string'||!name.trim()||name.length>100||typeof phone!=='string'||phone.length>40||typeof complaint!=='string'||complaint.trim().length<5||complaint.length>4000||typeof submission_id!=='string'||!/^[a-f0-9-]{36}$/.test(submission_id))return res.status(400).json({error:'Please check your name, rating and feedback (5–4,000 characters).'});
  if(website)return res.status(400).json({error:'Unable to submit this form.'});
  const recipient=biz.notify_email||(biz_id==='bambu'?process.env.BAMBU_NOTIFY_EMAIL:null);
  if(!recipient||!process.env.RESEND_API_KEY||!process.env.FROM_EMAIL)return res.status(503).json({error:'Private feedback is not available yet. Please contact the restaurant directly.'});
  try {
    const response=await fetch('https://api.resend.com/emails',{method:'POST',signal:AbortSignal.timeout(12000),headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,'Content-Type':'application/json','Idempotency-Key':`${biz_id}-${submission_id}`},body:JSON.stringify({from:process.env.FROM_EMAIL,to:[recipient],subject:`${biz.name}: ${rating}/5 private feedback`,text:`Rating: ${rating}/5\nName: ${name.trim()}\nPhone: ${phone.trim()||'Not provided'}\n\n${complaint.trim()}`,html:`<h2>${escape(biz.name)} — private feedback</h2><p>Rating: ${rating}/5</p><p>Name: ${escape(name.trim())}</p><p>Phone: ${escape(phone.trim()||'Not provided')}</p><p style="white-space:pre-wrap">${escape(complaint.trim())}</p>`})});
    if(!response.ok)return res.status(502).json({error:'Your feedback could not be sent. Please try again shortly.'});
    return res.status(200).json({success:true});
  } catch {return res.status(502).json({error:'Your feedback could not be sent. Please try again shortly.'});}
}
