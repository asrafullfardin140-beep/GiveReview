import {ratingDestination} from './routing.js';
const $=id=>document.getElementById(id);
let submissionId=crypto.randomUUID();
async function init(){
 const response=await fetch('/businesses.json');if(!response.ok)throw new Error('Business configuration unavailable. Please try again shortly.');
 const configs=await response.json(), params=new URLSearchParams(location.search),host=location.hostname;
 const hostId=Object.keys(configs).find(id=>configs[id].hosts.includes(host));
 const bizId=hostId||params.get('biz')||((host==='localhost'||host==='127.0.0.1'||host.endsWith('.vercel.app'))?'bambu':null);
 if(!bizId||!Object.hasOwn(configs,bizId))throw new Error('Business not found. Please check your QR code.');
 const biz=configs[bizId];
 if($('stars')){
  document.title=`${biz.name} · How was your visit?`;
  for(let value=1;value<=5;value++){
   const button=document.createElement('button');button.type='button';button.className='star';button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.5 2.94 5.96 6.58.96-4.76 4.64 1.12 6.55L12 17.52l-5.88 3.09 1.12-6.55-4.76-4.64 6.58-.96Z"/></svg>';button.setAttribute('aria-label',`${value} ${value===1?'star':'stars'}`);
   const highlight=()=>{[...$('stars').children].forEach((b,i)=>b.classList.toggle('selected',i<value));};button.onmouseenter=highlight;button.onfocus=highlight;
   button.onclick=()=>{highlight();$('rating-label').textContent=value>=4?'Opening Google Reviews…':'Opening private feedback…';location.assign(ratingDestination(value,bizId,biz.google_review_url));};$('stars').append(button);
  }
  return;
 }
 const rating=Number(params.get('rating'));
 if(!Number.isInteger(rating)||rating<1||rating>3){location.replace(`/r?biz=${encodeURIComponent(bizId)}`);return;}
 document.title=`${biz.name} · Private feedback`;
 $('back').href=`/r?biz=${encodeURIComponent(bizId)}`;$('rating-label').textContent=`Your experience: ${rating} / 5`;
 $('feedback').addEventListener('input',()=>{submissionId=crypto.randomUUID();});
 $('feedback').onsubmit=async event=>{event.preventDefault();$('error').textContent='';const button=$('submit');button.disabled=true;button.textContent='Sending…';try{const response=await fetch('/api/submit-review',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({biz_id:bizId,rating,submission_id:submissionId,...Object.fromEntries(new FormData(event.target))})});const data=await response.json();if(!response.ok)throw new Error(data.error||'Unable to send. Please try again.');$('experience').hidden=true;$('thanks').hidden=false;$('thanks').setAttribute('tabindex','-1');$('thanks').focus();window.scrollTo({top:0,behavior:'smooth'});}catch(error){$('error').textContent=error.message||'Connection failed. Please try again.';}finally{button.disabled=false;button.textContent='Send private feedback →';}};
}
init().catch(error=>{$('experience').textContent=error.message;});
