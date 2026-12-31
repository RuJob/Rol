const engine=require('./engine.cjs'), assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const ctx=vm.createContext({structuredClone});
for(const file of ['provinces','sim'])vm.runInContext(fs.readFileSync('docs/'+file+'.js','utf8'),ctx)
const loops=vm.runInContext('provinces.loops',ctx),sim=vm.runInContext('simulate',ctx);
const adj=loops.map(edges=>loops.flatMap((other,j)=>edges.some(e=>other.includes(-e))?[j]:[]));
const starts=new Set();
for(let size=11;size<=15;size++){
 for(let t=0;t<40;t++){
 let s=engine(null,null,'fresh',{size});
 let capitals=s.f.map(f=>f.capital);
 starts.add(capitals.join(','));
 assert.equal(s.f.length,size);assert.equal(new Set(capitals).size,size);
 assert.equal(s.h.filter(h=>h.owner!==null).length,size);
 assert.equal(s.h.filter(h=>h.terrain!=='Mar').length,size*10);
 assert.equal(new Set(s.h.map(h=>h.terrain)).size,7);
 for(const [i,f] of s.f.entries()){
 const h=s.h[f.capital];assert.notEqual(h.terrain,'Mar');assert.equal(h.owner,i);
 assert.equal(h.build.length,4);assert.ok(f.units.every(u=>u.hex===h.id));
 assert.ok(adj[h.id].some(k=>s.h[k].owner===null&&s.h[k].terrain!=='Mar'));
 assert.ok(adj[h.id].every(k=>s.h[k].owner===null));
 }
 if(t)continue;
 const r=sim(s,0,'report',{});
 assert.equal(r.de,2);assert.equal(r.e.u[2],36);
 for(let i=0;i<210;i++)assert.deepEqual([...r.neighbors(i)].sort(),[...adj[i]].sort());
 const start=s.f[0].capital,target=adj[start].find(j=>s.h[j].terrain!=='Mar');
 s.phase=6;
 s=engine(s,0,'move',{hex:target,unit:s.f[0].units[0].id});
 s=engine(s,null,'advance',{});
 if(s.orders.length){assert.equal(s.orders[0].paid,2);assert.equal(s.f[0].units[0].hex,start);for(let k=0;k<8;k++)s=engine(s,null,"advance",{})}assert.equal(s.f[0].units[0].hex,target);
 for(let j=0;j<16;j++)s=engine(s,null,'advance',{});
 assert.deepEqual(s.f.map(f=>f.capital),capitals)
 }
}
assert.ok(starts.size>190);
console.log('PASS 200 starts, one land capital each, seven terrains, shared edges, movement and persistence')
{
 let s=engine(null,null,'fresh',{size:15}),u=s.f[0].units[0],start=u.hex;
 const target=adj[start].find(j=>s.h[j].terrain!=='Mar'&&s.h[j].owner===null);
 s.h[target].terrain='Montaña';s.phase=6;
 s=engine(s,0,'move',{unit:u.id,hex:target});
 s=engine(s,null,'advance',{});
 assert.equal(s.orders[0].paid,2);
 assert.equal(s.f[0].units[0].hex,start);
 for(let j=0;j<7;j++)s=engine(s,null,'advance',{});
 const cancelled=engine(s,0,'cancel',{});
 assert.equal(cancelled.orders.length,0);
 assert.equal(cancelled.f[0].units[0].hex,start);
 s=engine(s,null,'advance',{});
 assert.equal(s.f[0].units[0].hex,target);
 assert.equal(s.orders.length,0);
 console.log('PASS mountain in two turns, partial progress and cancellation')
}
