const assert=require('node:assert/strict'),e=require('./engine.cjs'),vm=require('vm'),fs=require('fs')
const sim=vm.runInNewContext(fs.readFileSync('public/sim.js','utf8')+';simulate',{structuredClone})
const world=e(null,null,'fresh',{}),profiles=e(null,null,'profiles',{})
assert.equal(profiles.length,15)
assert.equal(new Set(profiles.map(p=>p.special[0])).size,15)
const report=(s,i)=>sim(s,i,'report',{})
const close=s=>e(s,null,'closeTurn',{turn:s.turn})
for(let i=0;i<15;i++){
 let w=structuredClone(world),f=w.f[i],p=profiles[i]
 f.units[0].eo=60
 assert.throws(()=>e(w,i,'activate',{}),/automáticas/)
 const r=report(w,i)
 assert.equal(r.targetSize(i),3)
 assert.equal(r.passive[i],p.passive)
 assert.equal(p.price,undefined)
 assert.equal(p.delay,undefined)
 assert.equal(r.mp(f.units[0],i),i===4?3:i===2?1:2)
 if(i===3){
  const lab=structuredClone(w)
  for(const h of lab.h.filter(h=>h.owner==null&&h.terrain!=='Mar').slice(-5)){h.owner=i;h.build=[[0,0],[1,0]]}
  assert.equal(e(lab,i,'tech',{}).f[i].r[3],490)
 }
 if(i===5)assert.equal(r.e.p[1],72)
 if(i===9)assert.equal(r.e.p[2],72)
 if(i===14)assert.equal(close(w).f[i].units[0].eo,75)
 const next=r.neighbors(f.capital).find(j=>w.h[j].terrain!=='Mar'&&w.h[j].owner===null)
 assert.notEqual(next,undefined)
 w.h[next].terrain='Llanura'
 const march=count=>e(w,i,'move',{unit:f.units[0].id,hex:next,count})
 assert.throws(()=>march(5))
 assert.equal(close(march(2)).h[next].owner,null)
 const after=close(march(3))
 assert.equal(after.h[next].owner,i)
 assert.match(after.f[i].territorial.results[next],/Conquistada/)
 assert.equal(e(after,(i+1)%15,'view',{}).f[i].territorial,undefined)
 const unit=after.f[i].units[0].id
 let returned=close(e(JSON.parse(JSON.stringify(after)),i,'move',{unit,hex:f.capital,count:3}))
 while(returned.orders.length&&returned.turn<6)returned=close(returned)
 assert.equal(returned.f[i].units.filter(u=>u.hex===next).length,0)
 assert.equal(returned.h[next].owner,i)
 assert.equal(e(returned,i,'view',{}).h[next].owner,i)
 assert.equal(report(after,i).targetSize(i),i===13?3:4)
 assert.equal(after.f[i].units.filter(u=>u.hex===next).length,3)
}
console.log('PASS all 15 profiles, automatic traits, retained ownership after withdrawal, neutral thresholds and split marches')

const test=structuredClone(world),r=report(test,0)
const remote=test.h.find(x=>x.owner==null&&x.terrain!=='Mar'&&!r.neighbors(x.id).includes(test.f[0].capital))
for(const u of test.f[0].units)u.hex=remote.id
assert.equal(close(test).h[remote.id].owner,0)
for(const u of test.f[1].units)u.hex=remote.id
const conflict=close(test)
assert.equal(conflict.h[remote.id].owner,null)
assert.match(conflict.f[0].territorial.results[remote.id],/disputa/)
console.log('PASS disconnected conquest, neutral dispute')
