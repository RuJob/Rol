const e=require('./engine.cjs'),a=require('node:assert/strict');
for(let size=11;size<=15;size++){
const s=e(null,null,'fresh',{size});
const sea=s.h.filter(h=>h.terrain==='Mar'),land=s.h.filter(h=>h.terrain!=='Mar');
a.equal(sea.length,210-size*10);a.equal(land.length,size*10);a.equal(land.filter(h=>h.owner===null).length,size*6);
function adj(x,y){let r=Math.floor(x/15),dy=Math.abs(r-Math.floor(y/15)),dx=y%15-x%15;return dy===0?Math.abs(dx)===1:dy===1&&(dx===0||dx===(r%2?1:-1))}
function visit(start,list){let set=new Set([start]);for(const j of set)for(const h of list)if(adj(j,h.id))set.add(h.id);return set}
s.f.forEach((f,i)=>{
 let homes=land.filter(h=>h.owner===i),ports=homes.filter(h=>h.port);
 a.equal(homes.length,4);a.equal(visit(f.capital,homes).size,4);a.equal(ports.length,1);a.ok(sea.some(h=>adj(ports[0].id,h.id)));
 a.equal(homes.flatMap(h=>h.build).length,8);
});

a.equal(visit(sea[0].id,sea).size,sea.length);a.equal(visit(land[0].id,land).size,land.length);
for(const f of s.f){
const near=land.filter(h=>h.owner===null&&s.h.some(k=>k.owner===s.f.indexOf(f)&&adj(k.id,h.id)));
a.ok(near.length>=2)
}
let t=s; for(let j=0;j<16;j++)t=e(t,null,'advance',{});
a.deepEqual(t.f.map(x=>x.capital),s.f.map(x=>x.capital))
}
console.log('PASS 11–15 players, land and sea connectivity, ports, neutral frontiers, capital stability')
