const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
let handler,row;
global.Deno={env:{get:()=> 'mock'},serve:fn=>handler=fn};
global.fetch=async (url,opts)=>{
 if(url.endsWith('/user'))return Response.json({id:opts.headers.Authorization.slice(7)});
 const body=opts.body&&JSON.parse(opts.body);
 if(opts.method==='POST')row={...body,id:crypto.randomUUID(),invite:crypto.randomUUID(),members:{},receipts:{},revision:0};
 if(opts.method==='PATCH')Object.assign(row,body);
 return Response.json([row]);
};
function client(){
 const uid=crypto.randomUUID(),fields={},ctx=vm.createContext({structuredClone,crypto,localStorage:{getItem(){},setItem(){}},sessionStorage:{removeItem(){}},document:{getElementById:id=>fields[id]??={}},setInterval(){},fetch:async(url,o)=>url.includes('/auth/')?Response.json({user:{id:uid},access_token:uid}):handler(new Request(url,o))});
 const run=s=>vm.runInContext(s,ctx);
 for(const f of ['provinces','atlas','sim','client'])run(fs.readFileSync('docs/'+f+'.js','utf8'));
 run("$('email').value='qa@example.invalid';$('password').value='test-pass'");return run
}
(async()=>{
 await import(process.cwd()+'/edge.mjs');
 const gm=client(),player=client();
 await gm('login(false)');await gm('create()');assert(gm('v.gm'));
 await player('login(false)');await player("$('invite').value='"+row.invite+"';join()");
 await player("issueOrder('claim',{},0)");assert.equal(player('v.actor'),0);
 await gm('refresh()');await gm("issueOrder('start')");await player('refresh()');
 await player("issueOrder('recruit',{hex:v.state.f[0].capital,i:0})");await gm('refresh()');
 assert.equal(gm('v.state.f[0].units.length'),5);
 await gm("issueOrder('closeTurn',{turn:v.state.turn})");await player('refresh()');assert.equal(player('v.state.turn'),2);
 console.log('PASS two simulated clients through edge handler');
})()
