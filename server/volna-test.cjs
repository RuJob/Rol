const e=require('./engine.cjs'),a=require('node:assert/strict'),s=e(null,null,'fresh',{});
const sea=s.h.filter(h=>h.terrain==='Mar'),land=s.h.filter(h=>h.terrain!=='Mar');
a.equal(sea.length,154);a.equal(land.length,150);a.equal(land.filter(h=>h.owner===null).length,90);
function adj(x,y){let r=Math.floor(x/16),dy=Math.abs(r-Math.floor(y/16)),dx=y%16-x%16;return dy===0?Math.abs(dx)===1:dy===1&&(dx===0||dx===(r%2?1:-1))}
function visit(start,list){let set=new Set([start]);for(const j of set)for(const h of list)if(adj(j,h.id))set.add(h.id);return set}
s.f.forEach((f,i)=>{
 let homes=land.filter(h=>h.owner===i),ports=homes.filter(h=>h.port);
 a.equal(homes.length,4);a.equal(visit(f.capital,homes).size,4);a.equal(ports.length,1);a.ok(sea.some(h=>adj(ports[0].id,h.id)));
 a.equal(homes.flatMap(h=>h.build).length,8);
});
a.equal(visit(300,[...sea,s.h[151]]).size,155);
a.ok(!visit(300,sea).has(8));
a.ok(!visit(132,land.filter(h=>!h.canal)).has(153));
a.ok(visit(132,land).has(153));
console.log('PASS VOLNA: 15 connected starts with ports, 90 neutral regions, dual canal and continuous sea');
