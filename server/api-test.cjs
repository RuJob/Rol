const assert=require('node:assert/strict'),{randomUUID}=require('node:crypto');
let handler,row,owner=randomUUID(),player=randomUUID(),other=randomUUID();
global.Deno={env:{get:()=> 'mock'},serve:fn=>handler=fn};
global.fetch=async (url,opts)=>{
  if(url.endsWith('/user'))return Response.json({id:opts.headers.Authorization.slice(7)});
  const body=opts.body&&JSON.parse(opts.body);
  if(opts.method==='POST')row={...body,id:randomUUID(),invite:randomUUID(),members:{},receipts:{},revision:0};
  if(opts.method==='PATCH'){
    if(!url.endsWith('revision=eq.'+row.revision))return Response.json([]);
    Object.assign(row,body);
  }
  return Response.json([row]);
};
(async()=>{
 await import('../edge.mjs');
 const call=async(uid,action,status,params={})=>{
   const res=await handler(new Request('https://example.test',{method:'POST',headers:uid?{Authorization:'Bearer '+uid}:{},body:JSON.stringify({action,id:row?.id,revision:row?.revision,request:randomUUID(),...params})}));
   const data=await res.json();assert.equal(res.status,status,action+' '+data.error);return data;
 };
 await call(null,'create',401);
 const {invite}=await call(owner,'create',200);
 await call(other,'view',403);
 await call(player,'join',200,{invite});
 await call(player,'claim',200,{nation:0});
 await call(other,'join',200,{invite});
 await call(other,'claim',403,{nation:0});
 await call(player,'start',403);
 await call(player,'recruit',409,{args:{i:0}});
 await call(owner,'start',200);
 await call(player,'fresh',400);
 await call(player,'closeTurn',400,{args:{turn:1}});
 await call(player,'tech',409,{revision:0});
 const request=randomUUID();
 await call(player,'recruit',200,{request,args:{i:0}});
 assert.ok((await call(player,'recruit',200,{request,args:{i:0}})).duplicate);
 const v=await call(player,'view',200);
 assert.equal(v.invite,undefined);assert.equal(v.state.f[0].units.length,5);assert.equal(v.state.f[1].units.length,0);
 await call(owner,'closeTurn',200,{args:{turn:1}});
 assert.equal(row.state.turn,2);
 for(const size of [11,12,13,14,15]){
  const game=await call(owner,'create',200,{size});
  const layout=JSON.stringify(row.state.h);
  const players=Array.from({length:size},()=>randomUUID());
  for(const uid of players)await call(uid,'join',200,{invite:game.invite});

  await call(players[0],'claim',403,{nation:15});
  for(let i=size-1;i>=0;i--)await call(players[i],'claim',200,{nation:i===0?14:i-1});
  await call(randomUUID(),'join',409,{invite:game.invite});
  assert.equal(JSON.stringify(row.state.h),layout);
  await call(owner,'start',200);
  assert.equal(row.state.h.filter(h=>h.owner!==null).length,size);
  assert.equal(row.state.h[row.state.f[14].capital].owner,14);
  await call(randomUUID(),'join',409,{invite:game.invite});
  assert.equal(new Set(Object.values(row.members)).size,size);
 }
 console.log('PASS: mock API, roles, claims, isolation, conflict and retry');
})().catch(e=>{console.error(e);process.exitCode=1});
