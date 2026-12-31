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
 if(i===3)for(const h of w.h.filter(x=>x.owner===null&&x.terrain!=='Mar').slice(-5)){h.owner=i;h.build=[[0,0],[1,0]]}
 const a=e(w,i,'activate',{});if(i===3)w=structuredClone(world)
 assert.equal(a.f[i].last,1)
 assert.deepEqual(a.f[i].r,f.r.map((n,j)=>n-p.price[j]))
 assert.throws(()=>e(a,i,'activate',{}))
 const r=report(a,i)
 assert.equal(report(w,i).targetSize(i),3)
 assert.equal(p.effect,r.effects[i])
 if(i===3)assert.equal(e(a,3,'tech',{}).f[3].r[3],540)
 if(i===4)assert.equal(r.mp(f.units[0],i),5)
 if(i===2||i===7||i===14)assert.equal(a.f[i].units[0].eo,i===14?80:70)
 const next=r.neighbors(f.capital).find(j=>w.h[j].terrain!=='Mar'&&w.h[j].owner===null)
 assert.notEqual(next,undefined)
 w.h[next].terrain='Llanura'
 const march=count=>e(w,i,'move',{unit:f.units[0].id,hex:next,count})
 assert.throws(()=>march(5))
 assert.equal(close(march(2)).h[next].owner,null)
 const after=close(march(3))
 assert.equal(after.h[next].owner,i)
 assert.equal(report(after,i).targetSize(i),i===13?3:4)
 assert.equal(after.f[i].units.filter(u=>u.hex===next).length,3)
}
console.log('PASS all 15 profiles, activation costs, cooldown locks, neutral thresholds and split marches')
