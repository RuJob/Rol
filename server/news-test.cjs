const assert=require('node:assert/strict'),engine=require('./engine.cjs')
let s=engine(null,null,'fresh',{size:15})
const original=s.bulletin.title
const changed=engine(s,0,'respond',{choice:0})
assert.deepEqual(changed.f[0].r,s.f[0].r.map((v,j)=>v+s.bulletin.options[0][1][j]))
assert.throws(()=>engine(changed,0,'respond',{choice:1}))
assert.throws(()=>engine(s,1,'respond',{choice:2}))
assert.equal(engine(changed,1,'view',{}).f[0].decision,undefined)
assert.equal(engine(engine(changed,null,'closeTurn',{turn:1}),1,'respond',{choice:0}).f[1].decision.turn,2)
let poor=structuredClone(s)
poor.bulletin.options[1][1]=[0,0,0,-1]
poor.f[0].r[3]=0
assert.throws(()=>engine(poor,0,'respond',{choice:1}),/reservas/)
delete s.bulletin
s=engine(s,null,'closeTurn',{turn:s.turn})
assert.equal(s.bulletin.turn,s.turn)
const title=s.bulletin.title
s=engine(s,null,'closeTurn',{turn:s.turn})
assert.notEqual(s.bulletin.title,title)
const units=s.f[0].units
units.forEach(u=>u.group='Reserva')
const dest=require('vm').runInNewContext(require('fs').readFileSync('docs/sim.js','utf8')+';simulate',{structuredClone})(s,0,'report',{}).neighbors(units[0].hex).find(j=>s.h[j].terrain!=='Mar'&&s.h[j].owner===null)
for(let i=0;i<2;i++)s=engine(s,0,'move',{hex:dest,unit:units[i].id})
assert.throws(()=>engine(s,1,'cancelOne',{unit:units[0].id}))
s=engine(s,0,'cancelOne',{unit:units[0].id})
assert.deepEqual(s.orders.map(o=>o.ids),[[units[1].id]])
console.log('PASS bulletins, private decisions, costs, deadlines, legacy state and selective cancellation')
