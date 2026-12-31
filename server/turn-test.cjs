const assert=require('node:assert/strict'),e=require('./engine.cjs');
const world=e(null,null,'fresh',{size:15}),cap=world.f[0].capital;
const adj=JSON.parse(require('fs').readFileSync(__dirname+'/engine.cjs','utf8').match(/const borders=(.*);/)[1]);
const hex=adj[cap].find(x=>world.h[x].terrain!=='Mar'&&world.h[x].owner===null);
world.h[hex].terrain='Llanura';
const unit=world.f[0].units[0].id;
const close=s=>e(s,null,'closeTurn',{turn:s.turn})
assert.equal(world.phase,undefined)
for(const order of [['move','research','construct','recruit','treaty'],['treaty','recruit','construct','research','move']]){
 let s=world
 for(const a of order)s=e(s,0,a,{move:{hex,unit},construct:{hex:cap,k:0,l:0},research:{name:'Solar'},recruit:{i:0},treaty:{other:1}}[a])
 assert.equal(s.turn,1);assert.equal(s.f[0].units[0].hex,cap)
 assert.throws(()=>e(s,0,'research',{name:'Otra'}))
 s=e(s,0,'ready',{});assert(s.f[0].ready)
 s=e(s,0,'respond',{choice:0});assert(!s.f[0].ready)
 assert.throws(()=>e(s,0,'closeTurn',{turn:1}))
 const t=close(s)
 assert.equal(t.f[0].units[0].hex,hex);assert.equal(t.turn,2)
 assert.deepEqual(t.f[0].settlement.before,s.f[0].r)
 assert.throws(()=>e(t,null,'closeTurn',{turn:1}))
 assert.throws(()=>e(t,null,'advance',{}))
 const u=e(t,0,'occupy',{hex});assert.throws(()=>e(u,0,'annex',{hex}))
 assert.equal(e(close(u),0,'annex',{hex}).h[hex].owner,0)
}
for(let phase=1;phase<=8;phase++){
 const legacy={...world,phase}
 const a=e(legacy,0,'view',{}),b=e(legacy,0,'view',{})
 assert.deepEqual(a,b);assert.equal(a.turn,phase>=7?2:1)
 assert.equal(a.phase,undefined)
 const saved=e(legacy,0,'ready',{})
 assert.deepEqual(saved.f[0].r,a.f[0].r);assert.equal(saved.turn,a.turn)
 assert.deepEqual(e(saved,0,'view',{}).f[0].r,a.f[0].r)
}
console.log('PASS free action sequence, one settlement, occupation, duplicate close, eight legacy positions')
