// Runs the app's own prFlag() code against made-up sets. No packages needed: node tests/pr-badge.mjs
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import assert from 'node:assert';
const html=fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)),'..','index.html'),'utf8');
const src=html.split('\n').find(l=>l.startsWith('function prFlag('));assert(src,'prFlag not found');
const make=(kindName,best)=>new Function('isC','bests','S','kind','e1rm',src+';return prFlag')(()=>kindName==='cardio',()=>best,{active:{start:0}},()=>kindName,(w,r)=>w*(1+r/30));
const e={ex:'x'};let f=make('wr',{rm:200,reps:0});
const s={t:'N',w:200,r:5};f(e,s);assert.equal(s.pr,true,'beats the record');
s.w=100;f(e,s);assert.equal(s.pr,false,'badge clears when the weight is corrected down');
s.w=200;s.t='W';f(e,s);assert.equal(s.pr,false,'a warm-up is never a record');
f=make('wr',{rm:0,reps:0});const first={t:'N',w:100,r:5};f(e,first);assert.equal(first.pr,false,'first time ever is not a record');
f=make('br',{rm:0,reps:10});const b={t:'N',r:11};f(e,b);assert.equal(b.pr,true);b.r=10;f(e,b);assert.equal(b.pr,false);
// the badge must be recalculated from both edit paths
assert(/if\(s\.done\)prFlag\(/.test(html),'editing a ticked set recalculates');assert(/if\(x\.done\)prFlag\(e,x\)/.test(html),'changing set type recalculates');
console.log('PR badge: all checks pass');
