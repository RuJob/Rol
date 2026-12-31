const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const fields={},ctx=vm.createContext({structuredClone,crypto,sessionStorage:{removeItem(){}},document:{getElementById:id=>fields[id]??={}},setInterval(){},fetch:async()=>Response.json({ready:true})});
const run=s=>vm.runInContext(s,ctx);
for(const file of ['provinces','atlas','sim','client'])run(fs.readFileSync('docs/'+file+'.js','utf8'));
(async()=>{
run("practice()");await new Promise(r=>setImmediate(r));
assert.equal(fields.status.textContent,'Conectado');
assert.equal(fields.map.innerHTML.match(/data-region=/g).length,210);
for(let j=0;j<5;j++)run('panel='+j+';draw()');
await run("issueOrder('recruit',{i:0,hex:v.state.f[0].capital})");
assert.match(fields.game.innerHTML,/5 unidades/);
run('switchRole(-1)');await new Promise(r=>setImmediate(r));
await run("issueOrder('closeTurn',{turn:v.state.turn})");
assert.match(fields.game.innerHTML,/T2/);
run('logout()');assert.equal(fields.map.innerHTML,'');
await run("practice(true)");run("const fixture=demo.drill");assert.equal(run("hex"),run("demo.f[0].capital"));await run("issueOrder('assault',{unit:unitChoice,hex:demo.drill})");await run("switchRole(-1)");await run("issueOrder('closeTurn',{turn:v.state.turn})");assert.equal(run("v.state.h[fixture].owner"),0);assert.match(fields.actions.innerHTML,/Partes de combate · 1/);
console.log('PASS: client dashboard, 210 regions, actions, roles and turn close');
})();
