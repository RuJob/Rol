const simulate=function(state,actor,action,args){
const localStorage={getItem:()=>null,setItem:()=>{}}; const fields={}; const document={getElementById:id=>fields[id]??={innerHTML:"",textContent:"",value:""}}; const alert=m=>{throw Error(m)};

const names=['Helion','Meridian','Varkhan','Axiom','Zephyr','Verdantia','Nacre','Obsidiana','Ferrum','Solarys','Umbra','Concordia','Atlas','Horizon','Phoenix'];const colors=names.map((_,i)=>`hsl(${i*137.508%360} 45% 48%)`);const catalog=[["CON-01", "Compañía regular", 1, 100, 30, 100, 4, 0, 5, 2], ["CON-02", "Guardia territorial", 1, 80, 20, 80, 3, 0, 4, 1], ["CON-03", "Compañía móvil", 2, 100, 60, 160, 5, 3, 8, 4], ["CON-04", "Compañía pesada", 2, 100, 90, 200, 6, 2, 10, 2], ["CON-05", "Compañía avanzada", 3, 80, 130, 280, 6, 4, 14, 3], ["CON-06", "Cuerpo mecanizado", 4, 80, 220, 450, 8, 8, 22, 3], ["ESP-01", "Exploradores", 1, 25, 25, 90, 2, 0, 5, 3], ["ESP-02", "Ingenieros", 1, 30, 40, 110, 2, 0, 6, 2], ["ESP-03", "Equipo sanitario", 1, 20, 25, 100, 3, 0, 5, 2], ["ESP-04", "Comunicaciones", 2, 20, 50, 140, 2, 2, 8, 3], ["ESP-05", "Recuperación", 2, 30, 60, 160, 3, 2, 8, 2], ["ESP-06", "Inteligencia", 2, 15, 45, 180, 2, 2, 10, 3], ["ESP-07", "Especialistas avanzados", 3, 40, 100, 300, 4, 3, 15, 3], ["ESP-08", "Equipo científico", 3, 20, 90, 280, 3, 4, 14, 3], ["TER-01", "Explorador terrestre", 1, 5, 50, 100, 1, 2, 5, 5], ["TER-02", "Transporte terrestre", 1, 5, 60, 120, 1, 3, 6, 4], ["TER-03", "Blindado ligero", 2, 8, 100, 220, 2, 5, 10, 4], ["TER-04", "Blindado medio", 3, 10, 180, 380, 2, 8, 18, 3], ["TER-05", "Blindado pesado", 3, 15, 300, 600, 3, 12, 28, 2], ["TER-06", "Fortaleza terrestre", 4, 40, 650, 1200, 6, 25, 55, 1], ["TER-07", "Plataforma trascendente", 5, 25, 900, 1800, 5, 35, 80, 3], ["AER-01", "Aeronave exploradora", 2, 4, 100, 220, 1, 6, 12, 7], ["AER-02", "Aeronave de intervención", 2, 5, 160, 350, 2, 10, 18, 6], ["AER-03", "Transporte aéreo", 3, 12, 240, 500, 3, 15, 25, 6], ["AER-04", "Dirigible estratégico", 3, 30, 400, 850, 5, 20, 40, 4], ["AER-05", "Aeronave avanzada", 4, 8, 550, 1100, 3, 25, 50, 8], ["AER-06", "Plataforma celeste", 5, 40, 1000, 2200, 8, 45, 95, 5], ["NAV-01", "Patrullera", 1, 15, 90, 180, 2, 4, 9, 4], ["NAV-02", "Transporte marítimo", 1, 20, 120, 240, 3, 5, 12, 3], ["NAV-03", "Escolta naval", 2, 35, 220, 450, 4, 9, 22, 4], ["NAV-04", "Crucero industrial", 3, 70, 450, 900, 8, 18, 45, 3], ["NAV-05", "Nave capital", 4, 120, 800, 1600, 14, 30, 80, 2], ["NAV-06", "Plataforma oceánica", 5, 160, 1300, 2800, 20, 50, 120, 2], ["NAC-01", "TITAN", 2, 30, 90, 200, 3, 3, 10, 2], ["NAC-02", "ARGOS", 2, 10, 90, 180, 2, 4, 9, 4], ["NAC-03", "BASTION", 2, 100, 100, 220, 6, 2, 11, 2], ["NAC-04", "ORACLE", 3, 20, 140, 350, 3, 6, 18, 3], ["NAC-05", "TEMPEST", 2, 6, 110, 220, 2, 5, 11, 6], ["NAC-06", "CERES", 2, 25, 70, 160, 3, 2, 8, 3], ["NAC-07", "AUREUS", 2, 15, 60, 200, 2, 2, 10, 3], ["NAC-08", "NOX", 3, 40, 160, 350, 5, 4, 18, 3], ["NAC-09", "LEGION", 2, 8, 90, 190, 2, 4, 9, 4], ["NAC-10", "HELIOS", 3, 12, 160, 320, 2, 5, 16, 3], ["NAC-11", "SPECTRE", 2, 15, 70, 220, 2, 3, 11, 4], ["NAC-12", "HARMONIA", 2, 15, 50, 180, 2, 1, 9, 3], ["NAC-13", "COLOSSUS", 3, 20, 220, 420, 4, 9, 20, 3], ["NAC-14", "ODYSSEY", 2, 25, 80, 200, 3, 3, 10, 4], ["NAC-15", "REBIRTH", 2, 30, 90, 200, 3, 3, 10, 2]];const buildings=[['Materiales',60,120,0,15],['Suministros',60,120,1,15],['Energía',80,150,2,20],['Créditos',80,160,3,40]];function fresh(){let h=Array.from({length:150},(_,i)=>({id:i,owner:null,terrain:i%11===0?'Montaña':i%7===0?'Bosque':'Llanura',build:[]}));let f=names.map((name,i)=>{let x=(i%5)*3,y=Math.floor(i/5)*3;let ids=[y*15+x,y*15+x+1,(y+1)*15+x,(y+1)*15+x+1];ids.forEach(j=>h[j].owner=i);return {name,r:[600,400,300,1000],nt:1,units:Array.from({length:4},(_,j)=>({id:`${i}-${j}`,c:0,hex:ids[0],group:'I Cuerpo',eo:100})),capital:ids[0]}});return {turn:1,phase:3,h,f,orders:[],treaties:[],log:['Partida fundada'],seq:100}}let s;try{s=JSON.parse(localStorage.getItem('trywin061'))||fresh()}catch{s=fresh()}let nation=0,selected=s.f[0].capital,tab='Nación';const $=id=>document.getElementById(id);function save(){localStorage.setItem('trywin061',JSON.stringify(s))}function note(t){s.log.unshift(`T${s.turn}: ${t}`)}function commit(t){note(t);save();render()}function econ(i){let p=[60,60,60,200],u=[0,9,30,30];s.h.filter(h=>h.owner===i).forEach(h=>h.build.forEach(b=>{p[buildings[b][3]]+=buildings[b][4];u[2]+=b===2?0:5}));s.f[i].units.forEach(a=>{let c=catalog[a.c];u[1]+=c[6];u[2]+=c[7];u[3]+=c[8]});return {p,u}}function spend(mat,cre,extra=[0,0,0]){let f=s.f[nation],u=econ(nation).u;if(f.r[0]<mat||f.r[1]<u[1]+extra[0]||f.r[2]<u[2]+extra[1]||f.r[3]-cre<u[3]+extra[2])return false;f.r[0]-=mat;f.r[3]-=cre;return true}function admin(){return s.phase===3}function build(i){let h=s.h[selected],b=buildings[i];if(!admin()||h.owner!==nation||h.build.length>=4||!spend(b[1],b[2],[0,i===2?0:5,0]))return alert('Orden no válida: fase, propiedad, espacio o reservas');h.build.push(i);commit('Construcción: '+b[0])}function recruit(i){let f=s.f[nation],c=catalog[i],cap=400+150*s.h.filter(h=>h.owner===nation).length;if(!admin()||s.h[selected].owner!==nation||f.nt<c[2]||f.units.reduce((a,u)=>a+catalog[u.c][3],0)+c[3]>cap||!spend(c[4],c[5],c.slice(6,9)))return alert('Requisitos insuficientes');f.units.push({id:String(++s.seq),c:i,hex:selected,group:'Reserva',eo:100});commit('Reclutamiento: '+c[1])}function adj(a,b){return neighbors(a).includes(b)}function move(){let id=$('unit').value,u=s.f[nation].units.find(u=>u.id===id);if(s.phase!==6||!u||!adj(u.hex,selected)||s.orders.some(o=>o.id===id)||u.eo<20)return alert('Selecciona hexágono vecino y unidad disponible en fase 6');let h=s.h[selected];if(h.owner!==null&&h.owner!==nation)return alert('Tránsito extranjero no implementado');let cost=h.terrain==='Montaña'?3:h.terrain==='Bosque'?2:1;if(cost>catalog[u.c][9])return alert('Movimiento insuficiente');s.orders.push({nation,id,to:selected});commit('Orden de movimiento registrada')}function advance(){if(s.phase===6){s.orders.forEach(o=>{let u=s.f[o.nation].units.find(u=>u.id===o.id);if(u)u.hex=o.to});s.orders=[];note('Movimientos resueltos; no cambian soberanía')}if(s.phase===8){s.turn++;s.phase=1;s.f.forEach((f,i)=>{let {p,u}=econ(i),short=f.r.some((r,j)=>r+p[j]<u[j]);f.r=f.r.map((r,j)=>Math.max(0,r+p[j]-u[j]));f.units.forEach(a=>a.eo=Math.max(0,Math.min(100,a.eo+(short?-10:10))))})}else s.phase++;commit('Fase '+s.phase)}function treaty(){if(s.phase!==5)return alert('Disponible en fase 5');let other=Number($('other').value);if(other===nation)return;s.treaties.push({a:nation,b:other,status:'Propuesto'});commit('Pacto de no agresión propuesto')}function accept(i){let t=s.treaties[i];if(s.phase!==5||t.kind==='sale'||t.b!==nation||t.status!=='Propuesto')return;t.status='Aceptado';commit('Pacto aceptado')}function group(){let u=s.f[nation].units.find(u=>u.id===$('unit').value);let g=$('group').value.trim();if(s.orders.some(o=>o.ids.includes(u?.id)))throw Error('Retira primero la orden pendiente');if(!admin()||!u||!g)return;u.group=g.slice(0,40);commit('Agrupación actualizada')}function esc(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}function render(){let f=s.f[nation],e=econ(nation),h=s.h[selected];$('top').innerHTML=`Turno ${s.turn} · Fase ${s.phase} / 8 <select onchange="nation=+this.value;selected=s.f[nation].capital;render()">${names.map((n,i)=>`<option value=${i} ${i===nation?'selected':''}>${n}</option>`)}</select><div class=stats>${['MAT','SUM','ENE','CRE'].map((n,i)=>`<div class=stat>${n}<h2>${f.r[i]}</h2><small>+${e.p[i]} / −${e.u[i]}</small></div>`).join('')}</div>`;$('nav').innerHTML=['Nación','Industria','Fuerzas','Diplomacia','GM'].map(n=>`<button onclick="tab='${n}';render()">${n}</button>`).join('');$('map').innerHTML=`<svg viewBox="0 0 680 390">${s.h.map((h,i)=>{let x=24+i%15*43+Math.floor(i/15)%2*21.5,y=26+Math.floor(i/15)*37;let n=f.units.filter(u=>u.hex===i).length;return `<g transform="translate(${x},${y})" onclick="selected=${i};render()"><polygon points="0,-25 21.5,-12.5 21.5,12.5 0,25 -21.5,12.5 -21.5,-12.5" fill="${h.owner===null?'#52625d':colors[h.owner]}" style="${selected===i?'stroke:#fff;stroke-width:3':''}"/><text pointer-events="none" text-anchor="middle" y="4" fill="white" font-size="10">${n?'⚑'+n:h.terrain==='Montaña'?'▲':h.terrain==='Bosque'?'♣':i+1}</text></g>`}).join('')}</svg>`;$('hex').textContent=`HEX-${selected+1} · ${h.terrain} · ${h.owner===null?'Neutral':names[h.owner]} · Instalaciones nuevas ${h.build.length}/4`;let unitSelect=`<select id=unit>${f.units.map(u=>`<option value="${u.id}">${catalog[u.c][1]} · HEX-${u.hex+1} · ${esc(u.group)}</option>`).join('')}</select>`;let content={Nación:`<p>NT-${f.nt} · ${s.h.filter(h=>h.owner===nation).length} regiones · ${f.units.length} unidades</p><p>Personal asignado: ${f.units.reduce((a,u)=>a+catalog[u.c][3],0)}</p><p>Selecciona un hexágono para administrar su contenido.</p>`,Industria:buildings.map((b,i)=>`<p>${b[0]} · ${b[1]} MAT / ${b[2]} CRE <button onclick="build(${i})">Construir</button></p>`).join(''),Fuerzas:catalog.map((c,i)=>`<p>${c[1]} · NT-${c[2]} · ${c[4]} MAT / ${c[5]} CRE <button onclick="recruit(${i})">Reclutar</button></p>`).join('')+unitSelect+'<input id=group placeholder="Nombre agrupación"><button onclick="group()">Asignar grupo</button><button onclick="move()">Orden al hexágono seleccionado</button>',Diplomacia:`<select id=other>${names.map((n,i)=>`<option value=${i}>${n}</option>`)}</select><button onclick="treaty()">Proponer pacto</button>`+s.treaties.map((t,i)=>t.a===nation||t.b===nation?`<p>${names[t.a]} / ${names[t.b]} · ${t.status} ${t.b===nation&&t.status==='Propuesto'?`<button onclick="accept(${i})">Aceptar</button>`:''}</p>`:'').join(''),GM:`<p>Control local sin autenticación</p><button onclick="advance()">Avanzar fase</button><button onclick="s.f[nation].nt=Math.min(5,s.f[nation].nt+1);commit('NT ajustado por GM')">Elevar NT de prueba</button><button onclick="exportGame()">Exportar partida</button><input type=file accept=".json" onchange="importGame(this)"><button onclick="if(confirm('¿Reiniciar partida?')){s=fresh();selected=s.f[nation].capital;commit('Reinicio')}">Reiniciar</button>`};$('panel').innerHTML='<h2>'+tab+'</h2>'+content[tab];$('log').innerHTML=s.log.slice(0,20).map(l=>`<p>${esc(l)}</p>`).join('')}function exportGame(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(s)],{type:'application/json'}));a.download='trywin-partida.json';a.click();URL.revokeObjectURL(a.href)}async function importGame(el){try{let v=JSON.parse(await el.files[0].text());if(v.version!==62||!Array.isArray(v.h)||v.h.length!==210||v.f?.length!==15||!Array.isArray(v.log)||!Array.isArray(v.orders)||!Array.isArray(v.treaties))throw Error();s=v;commit('Partida importada')}catch{alert('Archivo incompatible')}}
const industry=[[[100,180,30,5],[240,420,75,12],[450,800,130,22],[850,1500,240,40]],[[80,160,30,5],[200,380,75,12],[380,720,130,22],[720,1350,240,40]],[[90,180,30,0],[220,420,75,0],[420,800,130,0],[800,1500,240,0]],[[100,220,25,5],[240,500,60,12],[460,900,100,22],[880,1650,180,40]]];const family=['CEX','CAB','EEN','DCO'],space=[1,2,3,5],dev=[25,60,100,180];
const ability=['Movilización industrial','Corredor mercantil','Bastión inexpugnable','Proyecto de ruptura','Marcha del horizonte','Cosecha extraordinaria','Fondo de inversión','Protocolo de excelencia','Fabricación en serie','Sobrecarga controlada','Red de observación','Cumbre de cooperación','Puente logístico','Gran expedición','Renacimiento nacional'];
const passive=['+15% MAT; +20% energía industrial','+25% comercio; +15% mantenimiento monetario de combate','+15% defensa; −1 MOV','−15% coste NT; +10% MAT industria ligera','+1 MOV; +15% CRE industria pesada/colosal','+15% SUM; −15% MAT','+10% ingresos; +15% MAT CEX/EEN','+15% especialistas; +20% CRE reclutamiento','−10% MAT equipo; +15% MAT módulos avanzados','+15% ENE; −15% SUM','+15% inteligencia; −10% administración','−10% administración con tratados; penalización estabilidad','+20% logística; +10% CRE industria','−15% MAT expansión; +15% CRE modernización','−20% reparación; +10% CRE industria pesada/colosal'];
const activeCosts=[[0,0,0,60],[0,0,0,40],[60,40,0,0],[0,0,30,100],[0,30,60,0],[0,0,20,30],[0,0,0,40],[0,30,0,80],[0,0,40,0],[40,0,0,0],[0,0,20,80],[0,0,0,60],[0,0,0,40],[0,60,30,0],[0,0,0,40]], cooldown=[4,5,4,4,4,3,5,4,4,3,4,5,5,4,4];
const implemented=[0,3,4,5,6,8,9];
const oldFresh=fresh;fresh=function(){let v=oldFresh();v.version=61;v.f.forEach((f,i)=>{let hs=v.h.filter(h=>h.owner===i);hs.forEach((h,j)=>h.build=[[j,0],[j,0]]);f.last=-100;f.uses=0;f.research=[];f.units.forEach(u=>{u.gear=[];u.mods=[]})});return v};if(s.version!==61)s=fresh();
function de(i){return (s.layout==="distritos-1"?1:0)+s.h.filter(h=>h.owner===i).reduce((n,h)=>n+h.build.reduce((a,b)=>a+dev[b[1]],0),0)/100}
function active(i){return s.f[i].last===s.turn}
const gearNames=[['Kit de protección','Equipo de reconocimiento','Herramientas industriales','Equipo operativo estándar'],['Protección reforzada','Comunicaciones mejoradas','Equipo de movilidad','Equipo operativo mejorado'],['Protección compuesta','Sistema de sensores','Sistema de coordinación','Equipo operativo avanzado'],['Protección automatizada','Sensores integrados','Soporte autónomo','Equipo operativo superior'],['Protección trascendente','Sensor de la antigua era','Núcleo de coordinación','Equipo operativo singular']];const gearPrices=[[[30,60],[20,50],[25,50],[30,70]],[[60,120],[40,100],[50,110],[60,140]],[[100,220],[80,180],[70,160],[110,240]],[[180,380],[140,300],[160,340],[200,420]],[[300,650],[250,550],[280,600],[350,750]]];const gear=gearNames.flatMap((a,l)=>a.map((n,j)=>[n,l+1,j,...gearPrices[l][j],[0,1,2,4,6][l],[2,4,7,12,20][l]]));
const mods=[['Protección adicional',2,2,60,100,1,3],['Propulsión mejorada',2,2,70,140,2,4],['Sensores',2,1,40,80,1,2],['Comunicaciones',2,1,30,70,1,2],['Transporte',2,2,50,90,1,3],['Soporte operativo',3,2,80,160,2,4],['Reparación',3,2,90,180,2,5],['Núcleo energético',3,2,100,220,-3,5],['Módulo de potencia',3,2,120,240,3,6],['Protección avanzada',4,3,180,350,3,8],['Propulsión avanzada',4,3,200,400,4,9],['Núcleo singular',5,4,350,700,6,15]];const slots={'TER-03':3,'TER-04':6,'TER-05':8,'TER-06':12,'TER-07':14,'AER-03':4,'AER-04':6,'AER-05':8,'AER-06':12,'NAV-03':4,'NAV-04':8,'NAV-05':12,'NAV-06':16};
function unitUp(a,i){let c=catalog[a.c],g=(a.gear||[]).map(j=>gear[j]),m=(a.mods||[]).map(j=>mods[j]);return [c[6],Math.max(Math.ceil(c[7]/2),c[7]+m.reduce((n,x)=>n+x[5],0))+g.reduce((n,x)=>n+x[5],0),Math.ceil(c[8]*(i===1&&c[0].startsWith('CON')?1.15:1))+g.reduce((n,x)=>n+x[6],0)+m.reduce((n,x)=>n+x[6],0)]}
econ=function(i){let core=s.layout==="distritos-1"?30:0,p=[core,core,core,Math.round(de(i)*100)],u=[0,9,core/2,30];s.h.filter(h=>h.owner===i).forEach(h=>h.build.forEach(([k,l])=>{let b=industry[k][l];if(k<3)p[k]+=b[2];u[2]+=b[3]}));if(i===0){p[0]*=1.15;u[2]*=1.2}if(i===5){p[0]*=.85;p[1]*=active(i)?1.4:1.15}if(i===9){p[1]*=.85;p[2]*=active(i)?1.4:1.15}if(i===6)p[3]*=1.1;s.f[i].units.forEach(a=>unitUp(a,i).forEach((v,j)=>u[j+1]+=v));const cap=1200+100*s.h.filter(h=>h.owner===i).length;
const gross=p.map(v=>Math.floor(v+1e-9)),upkeep=u.map(v=>Math.ceil(v-1e-9));
const received=gross.map((x,j)=>s.version>=80&&j<3?Math.min(x,upkeep[j]+Math.max(0,cap-s.f[i].r[j])):x);
return {p:received,u:upkeep,gross,cap:s.version>=80?cap:null}};
function buildCost(k,l,prev=-1){let b=industry[k][l],old=prev<0?[0,0,0,0]:industry[k][prev],m=0,c=0;if(nation===0&&active(0)&&s.f[0].uses<3)m-=.2;if(nation===6&&active(6)&&s.f[6].uses<3)c-=.2;if(nation===3&&l===0)m+=.1;if(nation===6&&(k===0||k===2))m+=.15;if(nation===4&&l>=2)c+=.15;if(nation===12)c+=.1;if(nation===13&&prev>=0)c+=.15;if(nation===14&&l>=2&&prev<0)c+=.1;return [Math.ceil((b[0]-old[0])*(1+m)),Math.ceil((b[1]-old[1])*(1+c)),Math.ceil((b[3]-old[3])*(nation===0?1.2:1))]}
function construct(k,l,j=-1){let h=s.h[selected],f=s.f[nation],prev=j<0?-1:h.build[j]?.[1];if(!admin()||h.owner!==nation||f.nt<l+1||j>=0&&!h.build[j]||j>=0&&(h.build[j][0]!==k||l!==prev+1)||h.build.reduce((n,b)=>n+space[b[1]],0)+space[l]-(prev<0?0:space[prev])>6)return alert('Fase, propiedad, NT o espacio insuficiente');let [m,c,e]=buildCost(k,l,prev);if(!spend(m,c,[0,e,0]))return alert('Reservas insuficientes');if(j<0)h.build.push([k,l]);else h.build[j]=[k,l];if([0,6].includes(nation)&&active(nation))f.uses++;commit('Industria '+family[k]+' nivel '+(l+1))}
recruit=function(i){let f=s.f[nation],c=catalog[i];if(!admin()||s.h[selected].owner!==nation||f.nt<c[2]||c[0].startsWith('NAV')||c[0].startsWith('NAC')&&i-33!==nation||f.units.reduce((n,a)=>n+catalog[a.c][3],0)+c[3]>400+150*s.h.filter(h=>h.owner===nation).length)return alert('Requisitos insuficientes; naval deshabilitado en este mapa');let a={id:String(++s.seq),c:i,hex:selected,group:'Reserva',eo:100,gear:[],mods:[]};if(!spend(c[4],Math.ceil(c[5]*(nation===7&&/^(CON|ESP)/.test(c[0])?1.2:1)),unitUp(a,nation)))return alert('Reservas insuficientes');f.units.push(a);commit('Reclutamiento '+c[1])};
function tech(){let f=s.f[nation],n=f.nt;if(!admin()||n>=5||f.techTurn===s.turn||de(nation)<[0,4,7,11,16][n])return alert('Requisitos de tecnología');if(!spend(0,Math.ceil([0,600,1000,1600,2400][n]*(nation===3?.85:1))))return alert('Créditos insuficientes');f.nt++;f.techTurn=s.turn;commit('NT-'+f.nt)}
function activate(){let f=s.f[nation],cost=activeCosts[nation],e=econ(nation);if(!implemented.includes(nation)||s.turn<f.last+cooldown[nation]||s.phase!==({3:4,4:6}[nation]||3)||f.r.some((r,j)=>r-cost[j]<e.u[j]))return alert('No disponible');f.r=f.r.map((r,j)=>r-cost[j]);f.last=s.turn;f.uses=0;commit(ability[nation])}
function research(){let f=s.f[nation];if(s.phase!==4||f.researchTurn===s.turn)return alert('Una investigación por turno, fase 4');let n=$('researchName').value.trim();if(!n)return;let roll=1+Math.floor(Math.random()*10),q=roll+3*(f.nt-1)+(nation===3&&active(3)?2:0);f.research.push({n:n.slice(0,80),q,roll});f.researchTurn=s.turn;commit('Investigación '+n+' calidad '+q+'; pendiente de aprobación GM')}
function install(j,isMod){let f=s.f[nation],a=f.units.find(a=>a.id===$('unit').value),x=(isMod?mods:gear)[j];if(!admin()||!a||a.hex!==selected||s.h[selected].owner!==nation||f.nt<x[1])return alert('Requisitos insuficientes');let list=isMod?a.mods:a.gear;if(list.includes(j))return alert('Ya instalado');if(isMod){if(list.reduce((n,k)=>n+mods[k][2],0)+x[2]>(slots[catalog[a.c][0]]||0)||[0,9].every(k=>k===j||list.includes(k))&&[0,9].includes(j)||[1,10].every(k=>k===j||list.includes(k))&&[1,10].includes(j))return alert('Espacio o incompatibilidad')}else if(!/^(CON|ESP)/.test(catalog[a.c][0])||list.length>=2||list.some(k=>gear[k][2]===x[2]))return alert('Espacio o familia incompatible');let before=unitUp(a,nation);list.push(j);let after=unitUp(a,nation);list.pop();let m=x[3],c=x[4];if(nation===8)m=Math.ceil(m*(isMod?(x[1]>=3?1.15:1):active(8)&&f.uses<5?.7:.9));if(!spend(m,c,after.map((v,k)=>Math.max(0,v-before[k]))))return alert('Reservas insuficientes');list.push(j);if(nation===8&&!isMod&&active(8))f.uses++;commit('Instalado '+x[0])}
const baseAdvance=advance;advance=function(){if(s.phase===8){let es=s.f.map((_,i)=>econ(i));s.turn++;s.phase=1;s.f.forEach((f,i)=>{let {p,u}=es[i],short=f.r.some((r,j)=>r+p[j]<u[j]);f.r=f.r.map((r,j)=>Math.max(0,r+p[j]-u[j]));f.units.forEach(a=>a.eo=Math.max(0,Math.min(100,a.eo+(short?-10:10))))});commit('Liquidación');return}baseAdvance()};
const baseRender=render;render=function(){let t=tab; if(!['Nación','Industria','Fuerzas','Diplomacia','GM'].includes(tab))tab='Nación';baseRender();tab=t;let f=s.f[nation],h=s.h[selected];$('nav').innerHTML=['Nación','Industria','Fuerzas','Mercado','Taller','Tecnología','Habilidades','Diplomacia','GM'].map(n=>`<button onclick="tab='${n}';render()">${n}</button>`).join('');$('hex').textContent=`HEX-${selected+1} · ${h.terrain} · ${h.owner===null?'Neutral':names[h.owner]} · Espacio ${h.build.reduce((n,b)=>n+space[b[1]],0)}/6`;let us=`<select id="unit">${f.units.map(a=>`<option value="${a.id}">${catalog[a.c][1]} · HEX-${a.hex+1} · ${esc(a.group)}</option>`).join('')}</select>`;let out='';if(t==='Industria')out=industry.map((a,k)=>`<h3>${family[k]}</h3>`+a.map((b,l)=>{let c=buildCost(k,l);return `<p>Clase ${l+1} · ${c[0]} MAT / ${c[1]} CRE · ${space[l]} espacios <button onclick="construct(${k},${l})">Construir</button></p>`}).join('')).join('')+'<h3>Instalaciones de la región</h3>'+h.build.map(([k,l],j)=>`<p>${family[k]} ${l+1} ${l<3?`<button onclick="construct(${k},${l+1},${j})">Modernizar</button>`:''}</p>`).join('');if(t==='Fuerzas')out=us+'<input id="group" placeholder="Agrupación"><button onclick="group()">Asignar</button><button onclick="move()">Mover unidad</button>'+catalog.map((c,i)=>i>=33&&i!==33+nation?'':`<p>${c[0]} · ${c[1]} · NT-${c[2]} · ${c[4]}/${c[5]} MAT/CRE · ${c[3]} PD · ${c.slice(6,9).join('/')} mantenimiento <button onclick="recruit(${i})" ${c[0].startsWith('NAV')?'disabled':''}>Reclutar</button></p>`).join('');if(t==='Mercado'||t==='Taller')out=us+(t==='Mercado'?gear:mods).map((x,j)=>`<p>${x[0]} · NT-${x[1]} · ${x[3]}/${x[4]} MAT/CRE ${t==='Taller'?'· '+x[2]+' espacios':''}<button onclick="install(${j},${t==='Taller'})">Instalar</button></p>`).join('')+'<h3>Inventario instalado</h3>'+f.units.map(a=>`<p>${catalog[a.c][1]} ${a.id}: ${[...a.gear.map(j=>gear[j][0]),...a.mods.map(j=>mods[j][0])].join(', ')||'Estándar'}</p>`).join('');if(t==='Tecnología')out=`<p>DE ${de(nation).toFixed(2)} · NT-${f.nt}</p><button onclick="tech()">Adquirir siguiente NT</button><p>Umbrales DE: 4 / 7 / 11 / 16; CRE: 600 / 1200 / 2400 / 4000</p><input id="researchName" placeholder="Proyecto"><button onclick="research()">Investigar</button>`+f.research.map(r=>`<p>${esc(r.n)} · calidad ${r.q} · pendiente GM</p>`).join('');if(t==='Habilidades')out=`<h3>${ability[nation]}</h3><p>${passive[nation]}</p><p>Coste MAT/SUM/ENE/CRE: ${activeCosts[nation].join('/')} · reutilización ${cooldown[nation]}</p><p>${implemented.includes(nation)?'Activa parcialmente integrada':'Pendiente de motor especializado'}</p><button onclick="activate()" ${implemented.includes(nation)?'':'disabled'}>Activar</button>`;if(out)$('panel').innerHTML='<h2>'+t+'</h2>'+out;else if(t==='Nación')$('panel').innerHTML+=`<p>DE ${de(nation).toFixed(2)}</p><p>${passive[nation]}</p>`};
const oldMove=move;move=function(){let a=s.f[nation].units.find(a=>a.id===$('unit').value);if(!a||/^(AER|NAV)/.test(catalog[a.c][0]))return alert('Movimiento aéreo/naval pendiente');let c=catalog[a.c],orig=c[9];c[9]=Math.max(1,orig+(nation===4?1+(active(4)?2:0):nation===2&&/^(CON|TER)/.test(c[0])?-1:0)+(a.mods.includes(1)?1:0)+(a.mods.includes(10)?2:0));try{oldMove()}finally{c[9]=orig}};

// Strategic world extension, version 62.
const borders=[[204,170,201],[2,13,12,11,159,185,180],[1,174,3,14,13,180],[2,5,4,16,15,14,174],[3,5,17,16],[3,4,6,17,174,177],[5,7,19,18,17,177,179],[6,8,20,19,179,186],[7,164,21,20,186],[10,22,171,187,168],[9,152,24,23,22,168,166],[1,12,26,25,152,159],[1,11,13,28,26],[1,2,12,14,28],[2,3,13,15,30,28],[3,14,16,32,31,30],[3,4,15,17,208,32],[4,5,6,16,18,208],[6,17,19,35,34,208],[6,7,18,20,35],[7,8,19,21,37,36,35],[8,20,37,164,38],[9,10,23,42,171],[10,22,24,44,43,42],[10,23,152,25,44],[11,24,152,26,27,45,44],[11,12,25,28,27],[25,26,28,29,206,45],[12,13,14,26,27,30,29],[27,28,30,48,46,206],[14,15,28,29,31,48],[15,30,32,33,48],[15,16,31,208,33],[31,32,208,34,49,63,48],[18,33,208,35,50,49],[18,19,20,34,36,51,50],[20,35,37,52,51],[20,21,36,38,53,52],[21,37,39,53,164,157],[38,40,54,53,157,158],[39,55,54,158,188,173],[171,42,43,56,71,172],[22,23,41,43,171],[23,41,42,44,58,57,56],[23,24,25,43,45,58],[25,27,44,206,59,58],[29,48,47,61,206],[46,48,63,62,61],[29,30,31,33,46,47,63],[33,34,50,64,63],[34,35,49,51,66,65,82,64],[35,36,50,52,67,66],[36,37,51,53,67],[37,38,39,52,54,69,67],[39,40,53,55,70,86,69],[40,54,70,173,178],[41,43,57,72,71],[43,56,58,73,72],[43,44,45,57,59,74,73],[45,58,206,60,75,74],[59,206,61,76,75],[46,47,60,206,62,76],[47,61,63,78,77,76],[33,47,48,49,62,64,80,78],[49,50,63,82,80],[50,66,83,209,82],[50,51,65,67,83],[51,52,53,66,69,68,83],[67,69,86,85,83],[53,54,67,68,86],[54,55,156,86,178],[41,56,72,88,190,172],[56,57,71,73,90,88],[57,58,72,74,91,90],[58,59,73,75,91],[59,60,74,76,94,93,91],[60,61,62,75,77,95,94],[62,76,78,79,96,95],[62,63,77,80,79],[77,78,80,97,96],[63,64,78,79,82,81,97],[80,82,98,112,97],[50,64,65,80,81,209,98],[65,66,67,68,85,84,209],[83,85,102,101,100,209],[68,83,84,86,102],[54,68,69,70,85,156,103,102],[88,89,105,181,190],[71,72,87,90,89,190],[87,88,90,107,106,105],[72,73,88,89,91,107],[73,74,75,90,93,92,107],[91,93,109,108,107],[75,91,92,94,109],[75,76,93,95,110,109],[76,77,94,96,111,110],[77,79,95,97,207,125,111],[79,80,81,96,112,207],[81,82,209,99,112],[98,209,100,113,112],[84,99,209,101,115,114,113],[84,100,102,116,115],[84,85,86,101,103,116],[86,102,156,104,117,116],[103,184,117,156,193],[87,89,106,118,155,181],[89,105,107,119,133,118],[89,90,91,92,106,108,119],[92,107,109,121,120,119],[92,93,94,108,110,121],[94,95,109,111,124,122,121],[95,96,110,125,124],[81,97,98,99,113,128,127,207],[99,100,112,114,128],[100,113,128,115,130,129],[100,101,114,116,132,130],[101,102,103,115,117,132],[103,104,116,132,184,160],[105,106,133,162,155],[106,107,108,120,134,133],[108,119,121,136,135,134],[108,109,110,120,122,136],[110,121,124,123,136],[122,136,124,125,137,146],[110,111,122,123,125],[96,111,123,124,207,126,137],[125,207,127,138,137],[112,126,207,128,139,138],[112,113,114,127,129,140,139],[114,128,130,131,150,140],[114,115,129,132,131],[129,130,132,142,141,150],[115,116,117,130,131,160,153,142],[106,118,119,134,144,143,163,162],[119,120,133,135,144],[120,134,144,136,146,145],[120,121,122,123,135,146],[123,125,126,138,147,146],[126,127,137,147,139,148,161],[127,128,138,140,149,148],[128,129,139,150,149],[131,150,142,151,154,183],[131,132,141,153,151],[133,163,144,182,189],[133,134,135,143,145,182],[135,144,146,176,182],[123,135,136,137,145,147,194,176],[137,138,146,161,194],[138,139,161,149,175,191],[139,140,148,150,175],[129,131,140,141,149,183,175],[141,142,154,153,165],[10,11,24,25,166,159],[132,142,151,160,165],[141,151,183,165,192],[105,118,181,162,195],[70,86,103,104,178,193],[38,39,158,164,167,169],[39,40,157,169,170,188],[1,11,152,166,198,185],[117,132,153,165,184,196],[138,147,148,191,194],[118,133,155,163,195],[133,143,162,195,189,197,200],[8,21,38,157,167,186,201],[151,153,154,160,192,196,202,199],[10,152,159,168,198],[157,164,169,201],[9,10,166,198,187,203,205],[157,158,167,170,201],[0,158,169,204,188,201],[9,22,41,42,187,172],[41,71,171,190],[40,55,178,188],[2,3,5,177,180],[148,149,150,191,183],[145,146,182,194],[5,6,174,179],[55,70,156,173,193],[6,7,177,186],[1,2,174,185],[87,105,155,190,195],[143,144,145,176,189],[141,150,154,175,192],[104,117,160,196,193],[1,159,180,198],[7,8,164,179,201],[9,168,171,203],[40,158,170,173,204],[143,163,182,197],[71,87,88,172,181],[148,161,175,194],[154,165,183,199],[104,156,178,184],[146,147,161,176,191],[155,162,163,181,200],[160,165,184,202],[163,189,200],[159,166,168,185,205],[165,192,202],[163,195,197],[0,164,167,169,170,186],[165,196,199],[168,187,205],[0,170,188],[168,198,203],[27,29,45,46,59,60,61],[96,97,112,125,126,127],[16,17,18,32,33,34],[65,82,83,84,98,99,100]];
const priority=[80,62,97,78,63,81,77,82,61,47,79,96,60,95,49,98,112,65,111,66,76,59,110,48,64,33,94,124,34,46,99,29,93,50,45,127,67,31,83,113,128,122,51,32,121,58,100,74,75,30,109,28,125,68,123,92,18,52,44,69,101,114,136,15,139,16,120,57,84,53,129,35,108,91,107,27,19,140,73,43,126,115,12,85,14,13,17,116,54,4,23,26,56,135,130,36,134,119,25,3,146,89,137,102,131,86,149,24,90,42,37,39,72,6,20,106,41,138,150,148,7,1,5,22,144,55,145,117,70,105,132,2,103,11,38,141,40,133,142,71,118,87,8,10,88,21,143,104,147,9];
const previousFresh=fresh;
fresh=function(){
 const size=args?.size??15;
 if(!Number.isInteger(size)||size<11||size>15)throw Error('Elige entre 11 y 15 plazas');
 const v=previousFresh(),land=new Set(priority.slice(0,size*10));
 v.version=80;v.layout='distritos-1';v.f=v.f.slice(0,size);
 const peaks=new Set([9,10,11,23,24,40,41,42,57,72,86,102,103,117,131,132,52,66,80,95]);
 const dry=new Set([68,69,81,82,83,96,97,98,111,112,113,114,126,127,128,129,142,143]);
 const ruins=new Set([18,31,48,60,73,88,104,119,124,138]);
 const roots=['Aguja','Bruma','Campos','Dorna','Estelas','Faro','Galeras','Hornos','Iria','Juncos','Linde','Minas','Noria','Orla','Puente'];
 const zones=['del Alba','de Cobalto','de Arce','del Riel','del Viento','de Cristal','de Sal','del Paso','del Ocaso','de Ámbar'];
 v.h=borders.map((near,id)=>{
 const ocean=near.some(j=>!land.has(j)&&j<206);
 const terrain=!land.has(id)?'Mar':ocean?'Costa':ruins.has(id)?'Ruinas':peaks.has(id)?'Montaña':dry.has(id)?'Árida':Math.sin(id*.48)+Math.cos(id*.13)>.44?'Bosque':'Llanura';
 const name=terrain==='Mar'?(id>=206?'Lago ':'Sector marítimo ')+id:roots[id%15]+' '+zones[Math.floor((id-1)/15)];
 return {id,name,terrain,owner:null,build:[],base:false,port:terrain==='Costa',occupation:null,explored:[]}
 });
 const choices=[...land].filter(j=>borders[j].filter(k=>land.has(k)).length>=2);
 for(let j=choices.length-1;j>0;j--){
 const k=Math.floor(Math.random()*(j+1));[choices[j],choices[k]]=[choices[k],choices[j]]
 }
 const starts=[];
 for(const spacing of [2,1,0]){
 for(const j of choices){
 if(starts.length===size)break;
 if(starts.some(k=>k===j||spacing>0&&borders[k].includes(j)||spacing>1&&borders[k].some(x=>borders[x].includes(j))))continue;
 starts.push(j)
 }}
 v.f.forEach((f,i)=>{
 const j=starts[i],h=v.h[j];f.capital=j;f.seen=[];f.units.forEach(u=>u.hex=j);
 h.owner=i;h.base=true;h.name='Capital de '+names[i];h.build=[[0,0],[1,0],[2,0],[3,0]]
 });
 return v
};
function around(j,w,n){let a=Math.floor(j/w)%2?1:-1;return [j-1,j+1,j-w,j+w,j-w+a,j+w+a].filter(x=>x>=0&&x<n&&Math.abs(x%w-j%w)<=1)}
function neighbors(j){if(s.layout==="distritos-1")return borders[j];return around(j,s.h.length===304?16:15,s.h.length)}
save=function(){localStorage.setItem('trywin062',JSON.stringify(s))};
function domain(a){return catalog[a.c][0].startsWith('NAV')?'sea':catalog[a.c][0].startsWith('AER')?'air':'land'}
function access(i,h){return h.owner===null||h.owner===i||s.treaties.some(t=>t.status==='Aceptado'&&t.kind==='access'&&((t.a===i&&t.b===h.owner)||(t.b===i&&t.a===h.owner)))}
function pass(i,d,h){return h.rebel==null&&access(i,h)&&(d==='air'||(d==='sea'?(h.terrain==='Mar'||h.port||h.canal):h.terrain!=='Mar'))}
function cost(h,d){return d!=='land'?1:h.terrain==='Montaña'?3:['Bosque','Ruinas','Árida'].includes(h.terrain)?2:1}
function mp(a,i){return Math.max(1,catalog[a.c][9]+(i===4?1+(active(i)?2:0):0)-(i===2&&/^(CON|TER)/.test(catalog[a.c][0])?1:0)+(a.mods.includes(1)?1:0)+(a.mods.includes(10)?2:0))}
function route(i,d,from,to){let dist={[from]:0},prev={},q=[from];while(q.length){q.sort((a,b)=>dist[a]-dist[b]);let a=q.shift();if(a===to){let p=[];while(a!==from){p.unshift(a);a=prev[a]}return p}for(let b of neighbors(a)){if(!pass(i,d,s.h[b])||s.h[b].occupation!==null&&s.h[b].occupation!==i)continue;let n=dist[a]+cost(s.h[b],d);if(n<(dist[b]??Infinity)){dist[b]=n;prev[b]=a;if(!q.includes(b))q.push(b)}}}return null}
function members(i,id){let f=s.f[i],a=f.units.find(u=>u.id===id);return !a?[]:a.group==='Reserva'?[a]:f.units.filter(u=>u.group===a.group&&u.hex===a.hex&&domain(u)===domain(a))}
function orderMove(id,to){let a=members(nation,id);if(s.phase!==6||!a.length||a.some(u=>u.eo<20||s.orders.some(o=>o.ids?.includes(u.id))))return false;let d=domain(a[0]),p=route(nation,d,a[0].hex,to);if(!p?.length)return false;if(d==='air'&&(!s.h[to].base||s.h[to].owner!==nation||p.length>Math.min(...a.map(u=>mp(u,nation)))))return false;s.orders.push({nation,ids:a.map(u=>u.id),path:p,domain:d});commit('Ruta registrada');return true}
move=function(){if(!orderMove($('unit').value,selected))alert('Ruta o agrupación no válida')};
function friends(a,b){return s.treaties.some(t=>t.status==='Aceptado'&&((t.a===a&&t.b===b)||(t.a===b&&t.b===a)))}
function assault(id,target){
 const h=s.h[target],team=members(nation,id),u=team[0],enemy=h.owner??h.occupation;
 if(s.phase!==6||!u||domain(u)!=='land'||!adj(u.hex,target)||h.terrain==='Mar'||enemy==null||enemy===nation||friends(nation,enemy)||s.h[u.hex].owner===enemy||team.some(a=>a.eo<40||s.orders.some(o=>o.ids.includes(a.id))))throw Error('Asalto no válido. Requiere grupo terrestre libre, EO ≥ 40 y frontera rival sin pacto.');
 s.orders.push({nation,ids:team.map(a=>a.id),path:[target],domain:'land',attack:true,enemy,origin:u.hex});
 commit('Asalto en reserva')
}
function battles(attacks){
 const losses=new Map(),moves=[],targets=[...new Set(attacks.map(o=>o.path[0]))].sort((a,b)=>a-b);
 const ids=new Set(attacks.flatMap(o=>o.ids));
 const strength=(i,list)=>list.reduce((n,u)=>n+Math.max(1,Math.round((4+catalog[u.c][2]+Math.min(2,u.gear.length+u.mods.length))*u.eo/100*(supplied(i,u)?1:.7))),0);
 for(const j of targets){
   const h=s.h[j],d=h.owner??h.occupation;
   const sides=[{i:d,list:s.f[d].units.filter(a=>a.hex===j&&domain(a)==='land'&&a.eo>=20&&!ids.has(a.id))}];
   for(const o of attacks.filter(x=>x.path[0]===j&&x.enemy===d&&!friends(x.nation,d))){
     let side=sides.find(x=>x.i===o.nation);
     if(!side){side={i:o.nation,list:[]};sides.push(side)}
     side.list.push(...s.f[o.nation].units.filter(a=>o.ids.includes(a.id)&&a.hex===o.origin));
   }
   if(sides.length<2)continue;
   for(const x of sides){
    x.base=strength(x.i,x.list)+(x.i===d?({Montaña:4,Bosque:2}[h.terrain]||0)+(s.f[d].capital===j?4:0):0);
    x.die=x.list.length?1+Math.floor(Math.random()*6):0;x.score=x.base+x.die
   }
   sides.sort((a,b)=>b.score-a.score);
   const winner=sides[0].score===sides[1].score?d:sides[0].i;
   const capture=winner!==d&&s.f[d].capital!==j;
   for(const x of sides)for(const a of x.list)losses.set(a,x.i===winner?10:35);
   if(capture)moves.push({h,winner,d,team:sides[0].list});
   const result=capture?'Control de '+names[winner]:winner===d?'Defensa mantiene la región':'Capital protegida · incursión';
   const report={turn:s.turn,hex:j,participants:sides.map(x=>x.i),text:result+' · '+sides.map(x=>names[x.i]+' '+x.base+' + '+x.die+' = '+x.score).join(' / ')};
   (s.battles??=[]).unshift(report);s.battles.length=Math.min(60,s.battles.length);note('#'+j+' '+report.text)
 }
 for(const [u,n] of losses)u.eo=Math.max(0,u.eo-n);
 for(const {h,winner} of moves){h.owner=winner;h.tension=0;h.occupation=null}
 for(const {h,winner,d,team} of moves){
   for(const a of s.f[d].units.filter(x=>x.hex===h.id))a.hex=s.f[d].capital;
   for(const a of team)a.hex=h.id
 }
}

function resolveRoutes(){let pending=[];for(let o of s.orders){let a=s.f[o.nation].units.filter(u=>o.ids?.includes(u.id));if(!a.length)continue;if(a.some(u=>u.eo<20||u.hex!==a[0].hex))continue;
let budget=Math.min(...a.map(u=>mp(u,o.nation)));while(o.path.length){let h=s.h[o.path[0]],c=cost(h,o.domain);if(!adj(a[0].hex,h.id)||!pass(o.nation,o.domain,h)||h.occupation!==null&&h.occupation!==o.nation){o.path=[];break}c-=o.paid||0;
if(c>budget){o.paid=(o.paid||0)+budget;break}
delete o.paid;budget-=c;a.forEach(u=>u.hex=h.id);o.path.shift()}if(o.path.length)pending.push(o)}s.orders=pending}
function connected(i,id){let h=s.h[id];if(h.owner!==i)return false;let q=[s.f[i].capital],seen=new Set(q);while(q.length){let a=q.shift();if(a===id)return true;for(let b of neighbors(a))if(!seen.has(b)&&s.h[b].owner===i&&s.h[b].occupation===null){seen.add(b);q.push(b)}}return false}
function supplied(i,a){return connected(i,a.hex)||neighbors(a.hex).some(j=>connected(i,j))||active(i)&&i===12}
function occupy(){let h=s.h[selected],f=s.f[nation];if(s.phase!==6||h.rebel!=null||h.owner!==null||h.terrain==='Mar'||h.occupation!==null||!f.units.some(a=>a.hex===selected&&catalog[a.c][0].startsWith('CON')&&a.eo>=40))return alert('Requiere compañía operativa en región neutral');h.occupation=nation;h.occupiedTurn=s.turn;commit('Ocupación neutral')}
function annex(){let h=s.h[selected];if(!admin()||h.owner!==null||h.occupation!==nation||h.occupiedTurn>=s.turn||!neighbors(selected).some(j=>connected(nation,j))||!s.f[nation].units.some(a=>a.hex===selected&&catalog[a.c][0].startsWith('CON')))return alert('Ocupación, conexión y presencia requeridas');let n=s.h.filter(h=>h.owner===nation).length;if(!spend(80+20*Math.max(0,n-(s.layout==="distritos-1"?1:4)),120+30*Math.max(0,n-(s.layout==="distritos-1"?1:4)),[40,0,0]))return alert('Reservas insuficientes');s.f[nation].r[1]-=40;h.owner=nation;h.occupation=null;commit('Administración territorial incorporada')}
function explore(){let h=s.h[selected],f=s.f[nation];if(s.phase!==6||h.explored.includes(nation)||!f.units.some(a=>a.hex===selected&&a.eo>=20&&/^(ESP-01|ESP-08|NAC-14|TER-01|AER-01)$/.test(catalog[a.c][0])))return alert('Explorador presente requerido');h.explored.push(nation);f.r[0]+=nation===13&&active(13)?40:20;if(h.terrain==='Ruinas')f.r[3]+=40;commit('Descubrimiento en '+h.name)}
function visible(i,id){return s.h[id].owner===i||s.f[i].units.some(a=>a.hex===id||adj(a.hex,id)||i===10&&active(i)&&neighbors(a.hex).some(j=>adj(j,id)))}
const recruit61=recruit;recruit=function(i){let c=catalog[i],h=s.h[selected],f=s.f[nation];if(!c)return;if(!/^(NAV|AER)/.test(c[0]))return recruit61(i);if(!admin()||h.owner!==nation||f.nt<c[2]||(c[0].startsWith('NAV')?!h.port:!h.base)||f.units.reduce((n,a)=>n+catalog[a.c][3],0)+c[3]>400+150*s.h.filter(h=>h.owner===nation).length)return alert('Puerto o base, NT y personal requeridos');let a={id:String(++s.seq),c:i,hex:selected,group:'Reserva',eo:100,gear:[],mods:[]};if(!spend(c[4],c[5],unitUp(a,nation)))return alert('Reservas insuficientes');f.units.push(a);commit('Reclutamiento '+c[1])};
function facility(){let h=s.h[selected];if(!admin()||h.owner!==nation||h.base||s.f[nation].nt<2||!spend(100,200))return alert('Requisitos de base aérea');h.base=true;commit('Base aérea construida')}
const advance61=advance;advance=function(){if(s.phase===6){const attacks=s.orders.filter(o=>o.attack);s.orders=s.orders.filter(o=>!o.attack);resolveRoutes();battles(attacks);s.phase=7;commit('Rutas resueltas');return}if(s.phase===8){for(let [i,f] of s.f.entries())for(let a of f.units)if(!supplied(i,a))a.eo=Math.max(0,a.eo-20);for(let h of s.h)if(h.occupation!==null&&!s.f[h.occupation].units.some(a=>a.hex===h.id&&catalog[a.c][0].startsWith('CON')))h.occupation=null}advance61()};
const activate61=activate;activate=function(){if(implemented.includes(nation))return activate61();let f=s.f[nation],c=activeCosts[nation],phase=({1:5,2:6,7:6,10:6,11:5,12:6,13:6,14:3})[nation];if(s.phase!==phase||s.turn<f.last+cooldown[nation]||f.r.some((r,j)=>r-c[j]<econ(nation).u[j]))return alert('Habilidad no disponible');if([2,7,14].includes(nation)&&!f.units.some(a=>a.eo<100))return alert('No hay unidades desgastadas');f.r=f.r.map((r,j)=>r-c[j]);f.last=s.turn;f.uses=0;if([2,7,14].includes(nation))f.units.forEach(a=>a.eo=Math.min(100,a.eo+([2,7].includes(nation)?10:20)));commit(ability[nation]+' (efecto provisional)')};
function accessTreaty(){if(s.phase!==5)return alert('Fase 5');let b=+$('other').value;if(b===nation)return;s.treaties.push({a:nation,b,status:'Propuesto',kind:'access'});commit('Acceso bilateral propuesto')}
function trade(){let b=+$('other').value,f=s.f[nation],g=s.f[b],qty=20,price=nation===1&&active(1)?50:40;if(s.phase!==5||b===nation||!g||f.r[0]<qty||g.r[3]-price<econ(b).u[3]||!s.treaties.some(t=>t.kind==='access'&&t.status==='Aceptado'&&[t.a,t.b].includes(b)&&[t.a,t.b].includes(nation)))return alert('Requiere acuerdo de acceso y reservas');if(nation===11&&active(11))price+=5;if(g.r[3]-price<econ(b).u[3])return alert('Reservas insuficientes');f.r[0]-=qty;g.r[0]+=qty;g.r[3]-=price;f.r[3]+=price;commit('Intercambio autorizado por pacto local')}
const render61=render;render=function(){render61();let h=s.h[selected],f=s.f[nation];$('map').innerHTML=`<svg viewBox="0 0 690 545">${s.h.map((h,i)=>{let x=24+i%15*43+Math.floor(i/15)%2*21.5,y=26+Math.floor(i/15)*37,n=f.units.filter(a=>a.hex===i).length,foreign=visible(nation,i)?s.f.reduce((z,g,j)=>z+(j===nation?0:g.units.filter(a=>a.hex===i).length),0):0;return `<g transform="translate(${x},${y})" onclick="selected=${i};render()"><title>${esc(h.name)}</title><polygon points="0,-25 21.5,-12.5 21.5,12.5 0,25 -21.5,12.5 -21.5,-12.5" fill="${h.terrain==='Mar'?'#234d68':h.owner===null?'#65745e':colors[h.owner]}" style="${selected===i?'stroke:white;stroke-width:3':''}"/><text pointer-events="none" text-anchor="middle" y="4" fill="white" font-size="10">${n?'⚑'+n:foreign?'?'+foreign:h.base?'★':h.port?'≈':h.terrain==='Montaña'?'▲':h.terrain==='Mar'?'·':i+1}</text></g>`}).join('')}</svg>`;$('hex').innerHTML=`<b>${esc(h.name)}</b> · HEX-${h.id+1} · ${h.terrain} · ${h.owner===null?'Neutral':names[h.owner]} · ${h.occupation===null?'Sin ocupación':'Ocupación: '+names[h.occupation]}<p>${connected(nation,selected)?'Conectado a capital':'Sin conexión propia'} · ${h.base?'Base aérea · ':''}${h.port?'Puerto · ':''}${visible(nation,selected)?'Observado':'Niebla de guerra'}</p><button onclick="occupy()">Ocupar</button><button onclick="annex()">Administrar</button><button onclick="explore()">Explorar</button><button onclick="facility()">Construir base aérea</button>`;if(tab==='Fuerzas'){$('panel').innerHTML=$('panel').innerHTML.replaceAll('disabled','').replace('Mover unidad','Ordenar ruta de agrupación')+`<h3>Rutas pendientes</h3>${s.orders.filter(o=>o.nation===nation).map(o=>`<p>${o.ids.length} unidades · ${o.path.map(j=>esc(s.h[j].name)).join(' → ')}</p>`).join('')}<button onclick="s.orders=s.orders.filter(o=>o.nation!==nation);commit('Rutas canceladas')">Cancelar rutas propias</button>`}if(tab==='Habilidades')$('panel').innerHTML=$('panel').innerHTML.replace('Pendiente de motor especializado','Efecto provisional estratégico').replace('disabled','');if(tab==='Diplomacia')$('panel').innerHTML+='<button onclick="accessTreaty()">Proponer acceso bilateral</button><button onclick="trade()">Vender 20 MAT según pacto</button>';if(tab==='Industria'&&!visible(nation,selected))$('panel').innerHTML='<h2>Industria</h2><p>Información no observada.</p>'};


s=state?structuredClone(state):fresh(); nation=actor??0; selected=s.f[nation].capital; render=()=>{}; save=()=>{};
// Each bulletin is drawn once by the authority. Only its public text is shared.
const deck=[
 ['El tren sin bandera','Un convoy de la antigua red ofrece su carga a las capitales.', ['Descargar acero',[25,0,0,0]],['Distribuir víveres',[0,30,0,0]]],
 ['Luces de la Ruptura','Los colectores del norte vuelven a emitir corriente. Los talleres solicitan acceso.', ['Cargar acumuladores',[0,0,30,0]],['Vender la concesión',[0,0,0,45]]],
 ['Grúas de madrugada','Los muelles recuperan una partida de maquinaria sumergida.', ['Reciclar piezas',[15,0,10,0]],['Restaurar motores',[-10,0,45,0]]],
 ['La línea del pan','Una cooperativa solicita transporte para su cosecha antes de las lluvias.', ['Aceptar la donación',[0,15,0,0]],['Financiar el transporte',[0,50,0,-25]]],
 ['El mercado del cobre','Una subasta de cables de telégrafo reúne a los gremios industriales.', ['Cobrar tasas',[0,0,0,30]],['Comprar el lote',[40,0,0,-20]]],
 ['Brigadas de invierno','Los refugiados del valle ofrecen trabajo a cambio de refugio.', ['Abrir cocinas',[0,20,0,0]],['Alojar a las brigadas',[35,-10,0,10]]]
];
// National records are redacted with the rest of the faction in view().
function record(i,text){
 const f=s.f[i];(f.journal??=[]).unshift('T'+s.turn+' · '+text);note(names[i]+' · '+text)
}
function missions(){
 const pool=[['construct','Ampliar o construir una industria',25],['research','Registrar una investigación',30],['recruit','Reclutar una unidad',35],['explore','Explorar un territorio nuevo',55]];
 s.f.forEach((f,i)=>{
 const [action,label,reward]=pool[(s.turn-1)%4];
 f.mission={action,label,reward,turn:s.turn,done:false};
 if(s.turn%4===0||f.arrears){
 const h=s.h.find(h=>h.owner===i&&h.id!==f.capital)||s.h[f.capital];
 f.crisis={turn:s.turn,hex:h.id,title:f.arrears?'Huelga por impagos':'El consejo exige autonomía'};
 record(i,'Crisis en #'+h.id)
 }
 })
}
function unrest(i,j){
 const f=s.f[i],h=s.h[j];
 if(h.owner!==i)return;
 h.tension=(h.tension||0)+1;
 if(h.tension<2){record(i,'Protestas en #'+j);return}
 h.tension=0;
 if(j===f.capital){
 f.units.forEach(u=>u.eo=Math.max(0,u.eo-15));record(i,'Paro general · −15 de estado operativo');return
 }
 h.owner=null;h.occupation=null;h.rebel=i;
 const withdrawn=f.units.filter(u=>u.hex===j);
 s.orders=s.orders.filter(o=>o.nation!==i||!withdrawn.some(u=>o.ids.includes(u.id)));
 withdrawn.forEach(u=>u.hex=f.capital);
 
 record(i,'Rebelión en #'+j+' · guarnición retirada e industrias suspendidas')
}
function payRelief(f,cost){
 const reserve=econ(nation).u;
 if(cost.some((x,j)=>x&&f.r[j]-x<reserve[j]))throw Error('Faltan reservas libres');
 f.r=f.r.map((x,j)=>x-cost[j])
}
function publishNews(){
  missions();
  const pool=deck.filter(x=>x[0]!==s.bulletin?.title);
  const [title,story,...options]=pool[Math.floor(Math.random()*pool.length)];
  s.bulletin={turn:s.turn,title,story,options};
  note('Boletín · '+title)
}
if(action==='report')return {unitUp,route,neighbors,cost,mp,domain,supplied,members,catalog,gear,mods,industry,family,ability,passive,activeCosts,cooldown,buildCost,space,slots,e:econ(nation),de:de(nation)};if(action==='fresh'){if(state||actor!==null)throw Error('Inicio reservado');publishNews();return s;}
if(action==='view'){let v=structuredClone(s);if(actor===null)return v;v.f=v.f.map((f,i)=>i===actor?f:{name:f.name,capital:f.capital,units:[],r:[0,0,0,0],nt:1,research:[]});v.h=v.h.map(h=>({...h,build:h.owner===actor?h.build:[],explored:h.explored.filter(i=>i===actor)}));v.orders=v.orders.filter(o=>o.nation===actor);v.treaties=v.treaties.flatMap((t,i)=>t.a===actor||t.b===actor?[{...t,index:i}]:[]);v.log=[];v.battles=(s.battles||[]).filter(b=>b.participants.includes(actor));v.contacts=s.f.flatMap((f,i)=>i===actor?[]:f.units.filter(a=>visible(actor,a.hex)).map(a=>({hex:a.hex,nation:i})));return v;}
const integer=(v,min,max)=>{if(!Number.isInteger(v)||v<min||v>max)throw Error('Argumento inválido');return v};
if(action==='review'){
 if(actor!==null)throw Error('Solo GM');
 const f=s.f[integer(args.faction,0,s.f.length-1)],x=f.research[integer(args.project,0,f.research.length-1)];
 if(x.status||typeof args.approve!=='boolean')throw Error('Revisión inválida');
 x.status=args.approve?'Aprobado':'Rechazado';record(args.faction,x.status+' · '+x.n);return s
}
if(action==='advance'){
 if(actor!==null)throw Error('Solo GM');
 if(s.phase===3)s.f.forEach((f,i)=>{
  const c=f.crisis;if(c?.turn===s.turn&&!c.done)unrest(i,c.hex)
 });
 if(s.phase===5)s.treaties=s.treaties.filter(t=>t.kind!=='sale');
 const deficits=s.phase===8?s.f.map((f,i)=>{const {p,u}=econ(i);return f.r.some((x,k)=>x+p[k]<u[k])}):null;
 advance();
 if(deficits)s.f.forEach((f,i)=>{f.arrears=deficits[i]?(f.arrears||0)+1:0});
 if(s.phase===2){
  publishNews()
 }
 return s;
}
if(actor===null)throw Error('Selecciona nación de jugador');
selected=integer(args.hex??selected,0,s.h.length-1); fields.unit={value:String(args.unit??'')};fields.group={value:String(args.group??'').slice(0,40)};fields.other={value:String(integer(args.other??0,0,s.f.length-1))};fields.researchName={value:String(args.name??'').slice(0,80)};
if(['access','treaty'].includes(action)&&s.treaties.some(t=>(t.kind||'treaty')===action&&[t.a,t.b].includes(nation)&&[t.a,t.b].includes(+fields.other.value)))throw Error('Acuerdo existente o pendiente');
let before=JSON.stringify(s);switch(action){
case 'relief':{
 const f=s.f[nation],c=f.crisis;
 if(!c||c.turn!==s.turn||c.done||![2,3].includes(s.phase))throw Error('Crisis cerrada');
 payRelief(f,args.choice===1?[0,20,0,0]:[0,0,0,45]);
 c.done=true;s.h[c.hex].tension=0;record(nation,'Acuerdo en #'+c.hex);break
}
case 'restore':{
 const h=s.h[selected];
 if(!admin()||h.rebel!==nation||!neighbors(selected).some(j=>connected(nation,j)))throw Error('Requiere frontera conectada y fase 3');
 payRelief(s.f[nation],[0,25,0,60]);delete h.rebel;h.owner=nation;record(nation,'Reintegración de #'+selected);break
}
case 'offer':{
 const b=+fields.other.value;
 if(s.phase!==5||b===nation||!s.treaties.some(t=>t.kind==='access'&&t.status==='Aceptado'&&[t.a,t.b].includes(b)&&[t.a,t.b].includes(nation)))throw Error('Se requiere acceso bilateral y fase 5');
 if(s.treaties.some(t=>t.kind==='sale'&&t.turn===s.turn&&t.a===nation&&t.b===b))throw Error('Una oferta por socio y turno');
 s.treaties.push({a:nation,b,turn:s.turn,kind:'sale',status:'Propuesto',price:nation===1&&active(1)?50:nation===11&&active(11)?45:40});break
}
case 'buy':{
 const t=s.treaties[integer(args.i,0,s.treaties.length-1)];
 if(s.phase!==5||t.b!==nation||t.turn!==s.turn||t.status!=='Propuesto'||t.kind!=='sale'||s.f[t.a].r[0]<20)throw Error('Oferta no disponible');
 payRelief(s.f[nation],[0,0,0,t.price]);s.f[nation].r[0]+=20;s.f[t.a].r[0]-=20;s.f[t.a].r[3]+=t.price;t.status='Liquidada';record(nation,'Compra de 20 MAT a '+names[t.a]);break
}
case 'respond':{
 const b=s.bulletin,f=s.f[nation];
 if(!b||b.turn!==s.turn||![2,3].includes(s.phase)||f.decision?.turn===s.turn)throw Error('Decisión cerrada');
 const [label,delta]=b.options[integer(args.choice,0,1)],reserve=econ(nation).u;
 if(delta.some((x,j)=>x<0&&f.r[j]+x<reserve[j]))throw Error('Faltan reservas libres');
 f.r=f.r.map((x,j)=>x+delta[j]);
 f.decision={turn:s.turn,label,delta};commit(names[nation]+' · '+b.title+' · '+label);break
}
case 'cancelOne':{
 if(s.phase!==6)throw Error('Solo durante órdenes');
 const o=s.orders.find(x=>x.nation===nation&&x.ids.includes(fields.unit.value));
 if(!o)throw Error('Orden no encontrada');
 s.orders=s.orders.filter(x=>x!==o);commit('Orden retirada');break
}
case 'assault':assault(fields.unit.value,selected);break;case 'construct':construct(integer(args.k,0,3),integer(args.l,0,3),integer(args.j??-1,-1,5));break;case 'recruit':recruit(integer(args.i,0,47));break;case 'tech':tech();break;case 'activate':activate();break;case 'research':research();break;case 'install':install(integer(args.i,0,args.mod===true?11:19),args.mod===true);break;case 'group':group();break;case 'move':if(!orderMove(fields.unit.value,selected))throw Error('Ruta inválida');break;case 'occupy':occupy();break;case 'annex':annex();break;case 'explore':explore();break;case 'facility':facility();break;case 'treaty':treaty();break;case 'access':accessTreaty();break;case 'accept':accept(integer(args.i,0,s.treaties.length-1));break;case 'cancel':if(s.phase!==6)throw Error('Fase incorrecta');s.orders=s.orders.filter(o=>o.nation!==nation);break;default:throw Error('Acción no admitida');}if(JSON.stringify(s)===before)throw Error('Sin cambios');
const m=s.f[nation].mission;
if(m?.turn===s.turn&&!m.done&&action===m.action){m.done=true;s.f[nation].r[3]+=m.reward;record(nation,m.label+' · +'+m.reward+' CRE')}
return s;
};
