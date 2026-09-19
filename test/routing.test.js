import test from 'node:test';
import assert from 'node:assert/strict';
import {ratingDestination} from '../public/routing.js';
const google='https://g.page/r/CR4nZdxkWzKJEAE/review';
test('4 and 5 stars go straight to the real Google review URL',()=>{for(const rating of [4,5])assert.equal(ratingDestination(rating,'bambu',google),google);});
test('1, 2 and 3 stars open the private feedback page',()=>{for(const rating of [1,2,3])assert.equal(ratingDestination(rating,'bambu',google),`/feedback?biz=bambu&rating=${rating}`);});
test('invalid ratings cannot route',()=>{for(const rating of [0,6,NaN,1.5,'4'])assert.throws(()=>ratingDestination(rating,'bambu',google));});
