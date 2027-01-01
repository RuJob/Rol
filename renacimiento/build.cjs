const fs=require('node:fs')
const read=p=>fs.readFileSync(p,'utf8')
const out='docs/renacimiento/'
fs.mkdirSync(out,{recursive:true})
const write=(p,s)=>fs.writeFileSync(out+p,s)
const inject=(s,a,b)=>{if(!s.includes(a))throw Error('Integration point missing: '+a);return s.replace(a,b)}
let src=read('server/engine.cjs').replace('module.exports=','const simulate=')
const exportLine=read('generate.cjs').match(/if\(action==='report'\)return \{[^}]+\};/)[0]
write('sim.js',inject(src,"if(action==='fresh'){",exportLine.replace('available,','brief,battlefield,available,')+"if(action==='fresh'){"))
const page=read('public/index.html')
 .replace('id="size">','id="size"><option value="5">5 naciones · Piloto</option>')
 .replaceAll('v=093','v=r104').replace('src="atlas','src="../atlas').replace('src="provinces','src="../provinces')
 .replace('ALPHA 0.9.3','RENACIMIENTO · COMBATE 03').replace('La Era de las<br>Soberanías','Sala de<br>combate')
 .replace(/<\/h1><p>.*?<\/p>/,'</h1><p>Dos naciones disputan una provincia. Escribe una estrategia por bando y revisa el resultado como GM. El ejercicio es privado, sin cuenta y sin guardado.</p><button class="gold" onclick="practice(true)">Ensayar una batalla</button>')
 .replace('<button onclick="practice(true)">Ejercicio de combate</button>','')
 .replace('class="gold" onclick="practice()"','onclick="practice()"')
write('index.html',page)
write('style.css',read('public/style.css')+'\n'+read('renacimiento/combat.css'))
let client=read('public/client.js').replaceAll('twGame:','twCombat:').replaceAll('twInvite','twCombatInvite').replaceAll('twSession','twCombatSession')
 .replace("https://rujob.github.io/Rol/","https://rujob.github.io/Rol/renacimiento/")
for(const [a,b] of [
 ["+' Las decisiones sin responder caducan.'", "+' Las decisiones sin responder caducan.'+reviewWarning(s)"],
 ['function logout(){','function logout(){drafts.clear();'],
 ['{action,id,...extra}','{action,id,...extra,narrative:true}'],
 ['{size:drill?', '{narrative:true,size:drill?'],
 ['demo.drill=b;demo.f[1].units[0].hex=b;demo.h[b].occupation=1',read('renacimiento/drill.js')],
 ['panel=2;opened=true;focusHex(demo.f[0].capital)','showBattle(1)'],
 ["['group','other','commodity','qty','price']", "['group','other','commodity','qty','price',...Array.from(document.querySelectorAll('#actions [data-draft]'),el=>el.id)]"],
 ['const close=\'<button class="close"', 'const close=\'<button class="close"'],
 ["[6,'Región']", "[6,'Región'],[17,'Combates']"],
 ["[14,'Marítimo']", "[14,'Marítimo'],[17,'Combates']"],
 ["if(panel===6){out.innerHTML", "if(panel===17){out.innerHTML=close+combatPanel(s,i,r,gm);return}\n if(panel===6){out.innerHTML"],
 ["const advice=gm?'':", "const advice=(s.fronts?.length?'<button class=\"warNotice\" onclick=\"showBattle()\">Combates · '+s.fronts.length+'</button>':'')+(gm?'':"],
 ["+'<"+"/div>';\n const controls=", "+'</div>');\n const controls="],
 ["'<h2>Consola del GM</h2><details>", "'<h2>Consola del GM</h2><button onclick=\"showBattle()\">Combates · '+(s.fronts||[]).length+'</button><details>"],
 ["'Combate resuelto · consulta Partes de combate'", "demo.fronts.length?'Batalla abierta · entra en Combates':'Consulta Partes de combate'"]
])client=inject(client,a,b)
write('client.js',client+'\n'+read('renacimiento/combat.js'))
