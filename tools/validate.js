const path=require('path');const ROOT=path.join(__dirname,'..')+'/';
global.window = {};

require(ROOT+'js/registry.js'); global.PHYSIO = window.PHYSIO;
const fs=require('fs');
const html=fs.readFileSync(ROOT+'index.html','utf8');
const files=[...html.matchAll(/<script src="(content\/[^"]+)"/g)].map(m=>m[1]);
files.forEach(f=>require(ROOT+f));
let errs=0;
const ids=new Set();
for(const t of PHYSIO.topics){
  if(!PHYSIO.subjects.find(s=>s.id===t.subject)){console.log('bad subject',t.id);errs++}
  t.quiz.forEach((q,i)=>{ if(!(q.a>=0&&q.a<q.o.length)){console.log('bad answer',t.id,i);errs++} if(new Set(q.o).size!==q.o.length){console.log('dup opt',t.id,q.q);errs++} });
  const qs=t.cards.map(c=>c[0]); if(new Set(qs).size!==qs.length){console.log('dup card',t.id);errs++}
  t.cards.forEach(c=>{if(c.length!==2||!c[0]||!c[1]){console.log('bad card',t.id,c);errs++}});
  // answer position distribution
}
const dist=[0,0,0,0,0];PHYSIO.topics.forEach(t=>t.quiz.forEach(q=>dist[q.a]++));
console.log('topics',PHYSIO.topics.length,'cards',PHYSIO.topics.reduce((a,t)=>a+t.cards.length,0),'quiz',PHYSIO.topics.reduce((a,t)=>a+t.quiz.length,0),'oral',PHYSIO.topics.reduce((a,t)=>a+t.oral.length,0),'answerdist',dist,'errors',errs);
const words=PHYSIO.topics.reduce((a,t)=>a+t.body.split(/\s+/).length,0);console.log('body words',words);
PHYSIO.subjects.forEach(s=>{const n=PHYSIO.topics_(s.id).length; if(n) console.log(s.id,n);});
if(errs) process.exit(1);
