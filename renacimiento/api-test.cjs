const assert=require('node:assert/strict'),{randomUUID}=require('node:crypto')
const engine=require('../server/engine.cjs')
let handle,row
const gm=randomUUID(),first=randomUUID(),second=randomUUID()
global.Deno={env:{get:()=> 'mock'},serve:fn=>handle=fn}
global.fetch=async(url,o)=>{
 if(url.endsWith('/user'))return Response.json({id:o.headers.Authorization.slice(7)})
 const data=o.body&&JSON.parse(o.body)
 if(o.method==='POST')row={...data,id:randomUUID(),invite:randomUUID(),members:{},receipts:{},revision:0}
 if(o.method==='PATCH'){
  if(!url.endsWith('revision=eq.'+row.revision))return Response.json([])
  Object.assign(row,data)
 }
 return Response.json([row])
}
;(async()=>{
 await import('../edge.mjs')
 async function call(uid,action,extra={},status=200){
  const response=await handle(new Request('https://mock.invalid',{method:'POST',headers:{Authorization:'Bearer '+uid},body:JSON.stringify({action,id:row?.id,revision:row?.revision,narrative:true,request:randomUUID(),...extra})}))
  const body=await response.json()
  assert.equal(response.status,status,action+' '+body.error)
  return body
 }
 const {invite}=await call(gm,'create',{size:11})
 await call(first,'join',{invite,narrative:false},409)
 for(const [i,uid] of [first,second].entries()){
  await call(uid,'join',{invite});await call(uid,'claim',{nation:i})
 }
 await call(gm,'start')
 await call(gm,'view',{narrative:false},409)
 const map=row.state
 const near=JSON.parse(require('fs').readFileSync('server/engine.cjs','utf8').match(/const borders=(.*);/)[1])
 const hex=near[map.f[0].capital].find(j=>map.h[j].owner===null&&map.h[j].terrain!=='Mar')
 map.h[hex].owner=1;map.f[1].units.forEach(a=>a.hex=hex)
 await call(first,'assault',{args:{hex,unit:map.f[0].units[0].id}})
 await call(gm,'closeTurn',{args:{turn:1}})
 const args={id:1,round:1,intent:'Mantener',text:'PRIVATE ONE'}
 const old=row.revision
 await call(first,'strategy',{args})
 await call(second,'strategy',{args,revision:old},409)
 assert(!JSON.stringify(await call(second,'view')).includes(args.text))
 await call(second,'strategy',{args:{...args,text:'PRIVATE TWO'}})
 const result={args:{id:1,round:1,finish:true,grades:{0:9,1:6},reason:'private evaluation',bulletin:'El consejo publica un comunicado.'},request:randomUUID()}
 await call(first,'judgeBattle',result,400)
 await call(gm,'previewBattle',result,400)
 await call(gm,'judgeBattle',result)
 assert((await call(gm,'judgeBattle',result)).duplicate)
 const v=await call(first,'view')
 assert.equal(v.state.fronts.length,0)
 assert(!JSON.stringify(v).includes('PRIVATE TWO'))
 assert(!JSON.stringify(v).includes('private evaluation'))
 assert(v.state.publicReports[0].text.includes('consejo'))
 assert.equal(row.state.arbitration.length,1)
 console.log('PASS simulated GM + 2 players, edition isolation, conflict, replay, privacy and publication')
})().catch(e=>{console.error(e);process.exitCode=1})
