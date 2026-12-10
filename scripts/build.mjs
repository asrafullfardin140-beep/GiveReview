import fs from 'node:fs';
const businesses = JSON.parse(fs.readFileSync('businesses.json'));
fs.mkdirSync('public',{recursive:true});
fs.writeFileSync('public/businesses.json',JSON.stringify(Object.fromEntries(Object.entries(businesses).map(([id,b])=>[id,{name:b.name,google_review_url:b.google_review_url,hosts:b.hosts,brand:b.brand}]))));
