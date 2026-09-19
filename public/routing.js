export function ratingDestination(rating,bizId,googleUrl){
 if(!Number.isInteger(rating)||rating<1||rating>5)throw new Error('Invalid rating');
 if(rating>=4){const url=new URL(googleUrl);if(url.protocol!=='https:')throw new Error('Invalid review URL');return url.href;}
 return `/feedback?biz=${encodeURIComponent(bizId)}&rating=${rating}`;
}
