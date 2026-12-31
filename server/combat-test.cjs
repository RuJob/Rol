const e=require('./engine.cjs'),a=require('node:assert/strict');
let s=e(null,null,'fresh',{});s.phase=6;
const u=s.f[0].units;
const near=JSON.parse(require('fs').readFileSync(__dirname+'/engine.cjs','utf8').match(/const borders=(.*);/)[1]);
const target=near[s.f[0].capital].find(j=>s.h[j].terrain!=='Mar');
s.h[target].owner=1;
const attack=t=>e(t,0,'assault',{hex:target,unit:u[0].id});
a.throws(()=>attack({...s,phase:3}));
a.throws(()=>attack({...s,treaties:[{a:0,b:1,status:'Aceptado'}]}));
let t=attack(s);a.throws(()=>attack(t));
a.equal(e(t,1,'view',{}).orders.length,0);
let r=e(t,null,'advance',{});
a.equal(r.h[target].owner,0);a.equal(r.f[0].units[0].eo,90);
a.equal(e(r,2,'view',{}).battles.length,0);a.equal(e(r,1,'view',{}).battles.length,1);
r.phase=6;const cap=near[target].find(k=>r.h[k].terrain!=='Mar'&&k!==s.f[0].capital);r.f[1].capital=cap;r.h[cap].owner=1;r.f[1].units=[];r=e(r,0,'assault',{hex:cap,unit:u[0].id});r=e(r,null,'advance',{});
a.equal(r.h[cap].owner,1);
console.log('PASS combat, fog, pacts, reserved forces and capitals')
