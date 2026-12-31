// Reproducible pilot with the production handler and isolated in-memory storage.
const assert=require('node:assert/strict'),{randomUUID}=require('node:crypto')
let seed=904,handler,row,count=0
Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
global.Deno={env:{get:()=> 'mock'},serve:fn=>handler=fn}
global.fetch=async(url,o)=>{
 if(url.endsWith('/user'))return Response.json({id:o.headers.Authorization.slice(7)})
 const body=o.body&&JSON.parse(o.body)
 if(o.method==='POST')row={...body,id:randomUUID(),invite:randomUUID(),members:{},receipts:{},revision:0}
 if(o.method==='PATCH'){
  if(!url.endsWith('revision=eq.'+row.revision))return Response.json([])
  Object.assign(row,body)
 }
 return Response.json([row])
}
;(async()=>{
 await import('../edge.mjs')
 const gm=randomUUID(),users=Array.from({length:15},()=>randomUUID())
 async function call(uid,action,args={},extra={},expected=200){
  const response=await handler(new Request('https://test.invalid',{method:'POST',headers:{authorization:'Bearer '+uid},body:JSON.stringify({action,args,id:row?.id,revision:row?.revision,request:randomUUID(),...extra})}))
  const result=await response.json();count++
  assert.equal(response.status,expected,action+' '+result.error);return result
 }
 const {invite}=await call(gm,'create',{},{size:15})
 for(const [nation,user] of users.entries()){await call(user,'join',{},{invite});await call(user,'claim',{},{nation})}
 const adj=JSON.parse(require('fs').readFileSync(__dirname+'/engine.cjs','utf8').match(/const borders=(.*);/)[1])
 for(let turn=1;turn<=50;turn++){
  for(const [i,user] of users.entries()){
   const f=row.state.f[i]
   if(turn===1){
    const dest=adj[f.capital].find(j=>row.state.h[j].owner===null&&row.state.h[j].terrain!=='Mar')
    await call(user,'move',{unit:f.units[0].id,hex:dest})
    await call(user,'construct',{k:i%4,l:0,hex:f.capital})
    await call(user,'recruit',{i:0,hex:f.capital})
   }
   if(turn===2&&i===0)await call(user,'access',{other:1})
   if(turn===2&&i===1)await call(user,'accept',{i:0})
   if(turn%4===0&&i%2===0)await call(user,'relief',{choice:0})
   if(turn%3===1)await call(user,'research',{name:'Ensayo '+turn})
   if(turn%2===1)await call(user,'respond',{choice:0})
   await call(user,'ready')
  }
  const v=await call(users[0],'view');assert(v.state.orders.every(o=>o.nation===0));assert.equal(v.state.f[1].units.length,0)
  assert(row.state.f.every(f=>f.ready))
  const request=randomUUID(),revision=row.revision
  await call(gm,'closeTurn',{turn},{request})
  assert((await call(gm,'closeTurn',{turn},{request,revision})).duplicate)
  await call(gm,'closeTurn',{turn},{revision},409)
  assert.equal(row.state.turn,turn+1)
  for(const f of row.state.f){
   assert(!f.ready);assert.equal(f.settlement.turn,turn)
   assert(f.r.every((v,j)=>Number.isFinite(v)&&v===Math.max(0,f.settlement.before[j]+f.settlement.production[j]-f.settlement.upkeep[j])))
  }
 }
 console.log('PASS 15 simulated players + GM, 50 turns, '+count+' handler calls, 750 settlements')
})().catch(e=>{console.error(e);process.exitCode=1})
