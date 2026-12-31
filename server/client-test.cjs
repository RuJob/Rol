const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const fields={},ctx=vm.createContext({structuredClone,crypto,sessionStorage:{removeItem(){}},document:{getElementById:id=>fields[id]??={}},setInterval(){},fetch:async()=>Response.json({ready:true})});
const run=s=>vm.runInContext(s,ctx);
for(const file of ['sim','client'])run(fs.readFileSync('docs/'+file+'.js','utf8'));
(async()=>{
run("practice()");await new Promise(r=>setImmediate(r));
assert.equal(fields.status.textContent,'Conectado');
assert.equal(fields.map.innerHTML.match(/<polygon/g).length,304);
for(let j=0;j<5;j++)run('panel='+j+';draw()');
await run("issueOrder('recruit',{i:0,hex:132})");
assert.match(fields.game.innerHTML,/5 unidades/);
run('switchRole(-1)');await new Promise(r=>setImmediate(r));
await run("issueOrder('advance')");
assert.match(fields.game.innerHTML,/Investigación/);
run('logout()');assert.equal(fields.map.innerHTML,'');
await run("practice(true)");assert.equal(run("hex"),132);await run("issueOrder('assault',{unit:unitChoice,hex:133})");await run("switchRole(-1)");await run("issueOrder('advance')");assert.equal(run("v.state.h[133].owner"),0);assert.match(fields.actions.innerHTML,/Partes de combate · 1/);
console.log('PASS: client dashboard, 304 hexes, actions, roles and phase change');
})();
