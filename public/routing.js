export function ratingDestination(rating,bizId,googleUrl){
 if(!Number.isInteger(rating)||rating<1||rating>5)throw new Error('Invalid rating');
 if(rating>=4){const url=new URL(googleUrl);if(url.protocol!=='https:')throw new Error('Invalid review URL');return url.href;}
 return `/feedback?biz=${encodeURIComponent(bizId)}&rating=${rating}`;
}
// A business's own custom domain wins; on shared hosts the ?biz= value picks the business, defaulting to Bambu.
export function resolveBusinessId(configs,host,bizParam){
 const hostId=Object.keys(configs).find(id=>configs[id].hosts.includes(host));
 const id=hostId||bizParam||((host==='localhost'||host==='127.0.0.1'||host.endsWith('.vercel.app'))?'bambu':null);
 return id&&Object.hasOwn(configs,id)?id:null;
}
