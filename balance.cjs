const fs=require('fs'),vm=require('vm'),e=require('./server/engine.cjs'),assert=require('assert/strict')
const sim=vm.runInNewContext(fs.readFileSync('docs/sim.js','utf8')+';simulate',{structuredClone})
const labels=['Industria','Expansión','Militar','Tecnología','Equilibrio','Comercio','Recuperación','Adversidad']
const rows=['plan,turno,mat,sum,ene,cre,brutaMAT,brutaSUM,brutaENE,brutaCRE,netaMAT,netaSUM,netaENE,netaCRE,gastoMAT,gastoSUM,gastoENE,gastoCRE,DE,NT,regiones,edificios,unidades,activos,acciones,perdidaCRE,extraMAT,extraSUM,extraENE,extraCRE,consumoMAT,consumoSUM,consumoENE,consumoCRE']
for(let k=0;k<8;k++){
 let seed=Number(process.argv[2]||824)
 Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 let s=e(null,null,'fresh',{size:15}),start=s.f[0].capital,levels=[1],lost=0,rebuilt='—',peak=0
 const f=()=>s.f[0],report=()=>sim(s,0,'report',{}),owned=()=>s.h.filter(h=>h.owner===0)
 for(let t=1;t<=25;t++){
 const opening=f().r.slice();let spend=[0,0,0,0],calls=0,loss=0
 const act=(a,x={},i=0)=>{
 const old=f().r,m=f().mission?.done
 try{s=e(s,i,a,x)}catch(err){if(!/insuficiente|Requisitos|presencia|inválida|disponible|espacio|Faltan/.test(err.message))throw err;return false}
 if(i===0){calls++;old.forEach((v,j)=>spend[j]+=Math.max(0,v-f().r[j]+(j===3&&!m&&f().mission?.done?f().mission.reward:0)))}
 return true
 }
 while(s.phase!==8){
 if(s.phase===3){
 if(k===6&&t===7){peak=report().de;lost=owned().flatMap(h=>h.build).length;for(const h of owned())if(h.id!==start)h.build=[];s.h[start].build.splice(4);loss=Math.min(f().r[3],300)}
 if(k===7&&t%3===0)loss=Math.min(f().r[3],120)
 f().r[3]-=loss
 if(f().crisis?.turn===t)act('relief',{choice:1})
 act('respond',{choice:0})
 const level=()=>{if(f().nt<5&&report().de>=[0,4,7,11,16][f().nt]&&act('tech'))levels.push(t)}
 const annex=()=>{for(const h of s.h.filter(x=>x.occupation===0))act('annex',{hex:h.id})}
 if(k===3)level()
 if(k!==0)annex()
 if(k===2&&f().units.length<12)act('recruit',{hex:start,i:0})
 if(k!==3&&k!==0)level()
 const cap=[4,1,1,2,2,2,2,2][k]
 for(let n=0;n<cap;n++){
 const r=report(),h=owned().find(x=>x.build.reduce((z,b)=>z+r.space[b[1]],0)<6)
 if(!h)break
 const free=6-h.build.reduce((z,b)=>z+r.space[b[1]],0)
 const kind=r.e.u[2]+15>r.e.p[2]?2:r.e.u[1]+10>r.e.p[1]?1:k===5&&t%2===0?3:0
 let built=false
 for(let l=Math.min(3,f().nt-1);l>=0;l--){
 if(r.space[l]>free)continue
 if(act('construct',{hex:h.id,k:kind,l})){built=true;break}
 }
 if(!built)break
 }
 if(k===0){annex();level()}
 if(lost&&rebuilt==='—'&&report().de>=peak)rebuilt=t-7
 }
 if(s.phase===4)act('research',{name:'P'+t})
 if(s.phase===5&&k===5){
 if(t===1){act('access',{other:1});act('accept',{i:0},1)}
 if(act('offer',{other:1}))act('buy',{i:s.treaties.length-1},1)
 }
 if(s.phase===6){
 const r=report()
 for(const u of f().units.slice(0,4)){
 const pos=s.h[u.hex]
 if(pos.owner===null&&pos.occupation===null){act('occupy',{hex:pos.id});continue}
 if(pos.owner!==0||s.orders.some(o=>o.ids.includes(u.id)))continue
 const target=r.neighbors(pos.id).find(j=>s.h[j].owner===null&&s.h[j].occupation===null&&s.h[j].terrain!=='Mar'&&s.h[j].rebel==null&&!s.orders.some(o=>o.path.includes(j)))
 if(target!==undefined)act('move',{unit:u.id,hex:target})
 }
 }
 s=e(s,null,'advance',{})
 }
 const r=report(),b=owned().flatMap(h=>h.build),value=b.reduce((z,[i,l])=>z+r.industry[i][l][1],0)+f().units.reduce((z,u)=>z+r.catalog[u.c][5],0)
 assert(f().r.every(x=>x>=0&&Number.isFinite(x)))
 rows.push([labels[k],t,...f().r,...r.e.gross,...r.e.p.map((x,j)=>x-r.e.u[j]),...spend,r.de,f().nt,owned().length,b.length,f().units.length,value,calls,loss,...f().r.map((x,j)=>x-opening[j]+spend[j]+(j===3?loss:0)),...r.e.u].join(','))
 if(t===25)console.log(labels[k],levels.join('/'),r.de,owned().length,f().units.length,value,f().r.join('/'),rebuilt)
 s=e(s,null,'advance',{})
 }
}
fs.writeFileSync(process.argv[3]||'docs/balance.csv',rows.join('\n')+'\n')
