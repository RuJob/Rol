const simulate=function(state,actor,action,args){
const localStorage={getItem:()=>null,setItem:()=>{}}; const fields={}; const document={getElementById:id=>fields[id]??={innerHTML:"",textContent:"",value:""}}; const alert=m=>{throw Error(m)};

const names=['Helion','Meridian','Varkhan','Axiom','Zephyr','Verdantia','Nacre','Obsidiana','Ferrum','Solarys','Umbra','Concordia','Atlas','Horizon','Phoenix'];const colors=names.map((_,i)=>`hsl(${i*137.508%360} 45% 48%)`);const catalog=[["CON-01", "Compañía regular", 1, 100, 30, 100, 4, 0, 5, 2], ["CON-02", "Guardia territorial", 1, 80, 20, 80, 3, 0, 4, 1], ["CON-03", "Compañía móvil", 2, 100, 60, 160, 5, 3, 8, 4], ["CON-04", "Compañía pesada", 2, 100, 90, 200, 6, 2, 10, 2], ["CON-05", "Compañía avanzada", 3, 80, 130, 280, 6, 4, 14, 3], ["CON-06", "Cuerpo mecanizado", 4, 80, 220, 450, 8, 8, 22, 3], ["ESP-01", "Exploradores", 1, 25, 25, 90, 2, 0, 5, 3], ["ESP-02", "Ingenieros", 1, 30, 40, 110, 2, 0, 6, 2], ["ESP-03", "Equipo sanitario", 1, 20, 25, 100, 3, 0, 5, 2], ["ESP-04", "Comunicaciones", 2, 20, 50, 140, 2, 2, 8, 3], ["ESP-05", "Recuperación", 2, 30, 60, 160, 3, 2, 8, 2], ["ESP-06", "Inteligencia", 2, 15, 45, 180, 2, 2, 10, 3], ["ESP-07", "Especialistas avanzados", 3, 40, 100, 300, 4, 3, 15, 3], ["ESP-08", "Equipo científico", 3, 20, 90, 280, 3, 4, 14, 3], ["TER-01", "Explorador terrestre", 1, 5, 50, 100, 1, 2, 5, 5], ["TER-02", "Transporte terrestre", 1, 5, 60, 120, 1, 3, 6, 4], ["TER-03", "Blindado ligero", 2, 8, 100, 220, 2, 5, 10, 4], ["TER-04", "Blindado medio", 3, 10, 180, 380, 2, 8, 18, 3], ["TER-05", "Blindado pesado", 3, 15, 300, 600, 3, 12, 28, 2], ["TER-06", "Fortaleza terrestre", 4, 40, 650, 1200, 6, 25, 55, 1], ["TER-07", "Plataforma trascendente", 5, 25, 900, 1800, 5, 35, 80, 3], ["AER-01", "Aeronave exploradora", 2, 4, 100, 220, 1, 6, 12, 7], ["AER-02", "Aeronave de intervención", 2, 5, 160, 350, 2, 10, 18, 6], ["AER-03", "Transporte aéreo", 3, 12, 240, 500, 3, 15, 25, 6], ["AER-04", "Dirigible estratégico", 3, 30, 400, 850, 5, 20, 40, 4], ["AER-05", "Aeronave avanzada", 4, 8, 550, 1100, 3, 25, 50, 8], ["AER-06", "Plataforma celeste", 5, 40, 1000, 2200, 8, 45, 95, 5], ["NAV-01", "Patrullera", 1, 15, 90, 180, 2, 4, 9, 4], ["NAV-02", "Transporte marítimo", 1, 20, 120, 240, 3, 5, 12, 3], ["NAV-03", "Escolta naval", 2, 35, 220, 450, 4, 9, 22, 4], ["NAV-04", "Crucero industrial", 3, 70, 450, 900, 8, 18, 45, 3], ["NAV-05", "Nave capital", 4, 120, 800, 1600, 14, 30, 80, 2], ["NAV-06", "Plataforma oceánica", 5, 160, 1300, 2800, 20, 50, 120, 2], ["NAC-01", "TITAN", 2, 30, 90, 200, 3, 3, 10, 2], ["NAC-02", "ARGOS", 2, 10, 90, 180, 2, 4, 9, 4], ["NAC-03", "BASTION", 2, 100, 100, 220, 6, 2, 11, 2], ["NAC-04", "ORACLE", 3, 20, 140, 350, 3, 6, 18, 3], ["NAC-05", "TEMPEST", 2, 6, 110, 220, 2, 5, 11, 6], ["NAC-06", "CERES", 2, 25, 70, 160, 3, 2, 8, 3], ["NAC-07", "AUREUS", 2, 15, 60, 200, 2, 2, 10, 3], ["NAC-08", "NOX", 3, 40, 160, 350, 5, 4, 18, 3], ["NAC-09", "LEGION", 2, 8, 90, 190, 2, 4, 9, 4], ["NAC-10", "HELIOS", 3, 12, 160, 320, 2, 5, 16, 3], ["NAC-11", "SPECTRE", 2, 15, 70, 220, 2, 3, 11, 4], ["NAC-12", "HARMONIA", 2, 15, 50, 180, 2, 1, 9, 3], ["NAC-13", "COLOSSUS", 3, 20, 220, 420, 4, 9, 20, 3], ["NAC-14", "ODYSSEY", 2, 25, 80, 200, 3, 3, 10, 4], ["NAC-15", "REBIRTH", 2, 30, 90, 200, 3, 3, 10, 2]];const buildings=[['Materiales',60,120,0,15],['Suministros',60,120,1,15],['Energía',80,150,2,20],['Créditos',80,160,3,40]];function fresh(){let h=Array.from({length:150},(_,i)=>({id:i,owner:null,terrain:i%11===0?'Montaña':i%7===0?'Bosque':'Llanura',build:[]}));let f=names.map((name,i)=>{let x=(i%5)*3,y=Math.floor(i/5)*3;let ids=[y*15+x,y*15+x+1,(y+1)*15+x,(y+1)*15+x+1];ids.forEach(j=>h[j].owner=i);return {name,r:[600,400,300,1000],nt:1,units:Array.from({length:4},(_,j)=>({id:`${i}-${j}`,c:0,hex:ids[0],group:'I Cuerpo',eo:100})),capital:ids[0]}});return {turn:1,h,f,orders:[],treaties:[],log:['Partida fundada'],seq:100}}let s;try{s=JSON.parse(localStorage.getItem('trywin061'))||fresh()}catch{s=fresh()}let nation=0,selected=s.f[0].capital,tab='Nación';const $=id=>document.getElementById(id);function save(){localStorage.setItem('trywin061',JSON.stringify(s))}function note(t){s.log.unshift(`T${s.turn}: ${t}`)}function commit(t){note(t);save()}function econ(i){let p=[60,60,60,200],u=[0,9,30,30];s.h.filter(h=>h.owner===i).forEach(h=>h.build.forEach(b=>{p[buildings[b][3]]+=buildings[b][4];u[2]+=b===2?0:5}));s.f[i].units.forEach(a=>{let c=catalog[a.c];u[1]+=c[6];u[2]+=c[7];u[3]+=c[8]});return {p,u}}function spend(mat,cre,extra=[0,0,0]){let f=s.f[nation],u=econ(nation).u;if(f.r[0]<mat||f.r[1]<u[1]+extra[0]||f.r[2]<u[2]+extra[1]||f.r[3]-cre<u[3]+extra[2])return false;f.r[0]-=mat;f.r[3]-=cre;return true}function build(i){let h=s.h[selected],b=buildings[i];if(h.owner!==nation||h.build.length>=4||!spend(b[1],b[2],[0,i===2?0:5,0]))return alert('Orden no válida: propiedad, espacio o reservas');h.build.push(i);commit('Construcción: '+b[0])}function recruit(i){let f=s.f[nation],c=catalog[i],cap=400+150*s.h.filter(h=>h.owner===nation).length;if(s.h[selected].owner!==nation||f.nt<c[2]||f.units.reduce((a,u)=>a+catalog[u.c][3],0)+c[3]>cap||!spend(c[4],c[5],c.slice(6,9)))return alert('Requisitos insuficientes');f.units.push({id:String(++s.seq),c:i,hex:selected,group:'Reserva',eo:100});commit('Reclutamiento: '+c[1])}function adj(a,b){return neighbors(a).includes(b)}function treaty(){let other=Number($('other').value);if(other===nation)return;s.treaties.push({a:nation,b:other,status:'Propuesto'});commit('Pacto de no agresión propuesto')}function accept(i){let t=s.treaties[i];if(t.kind==='sale'||t.b!==nation||t.status!=='Propuesto')return;t.status='Aceptado';commit('Pacto aceptado')}function group(){let u=s.f[nation].units.find(u=>u.id===$('unit').value);let g=$('group').value.trim();if(s.orders.some(o=>o.ids.includes(u?.id)))throw Error('Retira primero la orden pendiente');if(!u||!g)return;u.group=g.slice(0,40);commit('Agrupación actualizada')}
const industry=[[[100,180,30,5],[240,420,75,12],[450,800,130,22],[850,1500,240,40]],[[80,160,30,5],[200,380,75,12],[380,720,130,22],[720,1350,240,40]],[[90,180,30,0],[220,420,75,0],[420,800,130,0],[800,1500,240,0]],[[100,220,25,5],[240,500,60,12],[460,900,100,22],[880,1650,180,40]]];const family=['CEX','CAB','EEN','DCO'],space=[1,2,3,5],dev=[25,60,100,180];
const ability=['Fundiciones de Helion','Liga de puertos','Muralla continental','Institutos de cálculo','Motores de viento','Cultivos simbióticos','Banca de inversión','Academias de élite','Utillaje de precisión','Red heliotérmica','Observatorios de frontera','Consejo de embajadas','Trenes de abastecimiento','Cartas de frontera','Hospitales de campaña'];
const passive=[
'Industria · +15 % MAT. El gasto base e industrial de ENE sube un 20 %.',
'Comercio · +5 % ingresos CRE. Los contratos directos de 20 MAT se ofrecen a 45 CRE. Las compañías convencionales gastan un 15 % más CRE por turno.',
'Defensa · +15 % de fuerza al defender. Las compañías y los vehículos terrestres pierden 1 PM, mínimo 1.',
'Tecnología · Las licencias cuestan un 15 % menos CRE. Las industrias ligeras requieren un 10 % más MAT.',
'Movilidad · +1 PM para todas las unidades. Las industrias pesadas y colosales cuestan un 15 % más CRE.',
'Biología · +20 % SUM por cultivos adaptados. La producción de MAT baja un 15 %.',
'Finanzas · +10 % ingresos CRE. Las industrias de materiales y energía requieren un 15 % más MAT.',
'Especialistas · +15 % fuerza de especialistas. Reclutar compañías y especialistas cuesta un 20 % más CRE.',
'Ingeniería · El equipo personal requiere un 10 % menos MAT. Los módulos desde NT 3 requieren un 15 % más MAT.',
'Energía · +20 % ENE. La producción de SUM baja un 15 %.',
'Inteligencia · Detecta contactos hasta dos regiones de tus unidades. La administración cuesta 3 CRE más por turno.',
'Diplomacia · Con uno o más pactos aceptados ahorras 10 CRE por turno. Sin pacto pagas 5 CRE más.',
'Logística · Las unidades aisladas pierden 10 puntos de estado en vez de 20 antes de recuperarse. Las obras industriales cuestan un 10 % más CRE.',
'Exploración · Conquista con una unidad menos, mínimo 3. Ampliar una industria cuesta un 15 % más CRE.',
'Medicina · Sin déficit, recuperas 15 puntos de estado por turno en vez de 10. Construir industrias pesadas o colosales directamente cuesta un 10 % más CRE.'
];
const oldFresh=fresh;fresh=function(){let v=oldFresh();v.version=61;v.f.forEach((f,i)=>{let hs=v.h.filter(h=>h.owner===i);hs.forEach((h,j)=>h.build=[[j,0],[j,0]]);f.research=[];f.units.forEach(u=>{u.gear=[];u.mods=[]})});return v};if(s.version!==61)s=fresh();
function de(i){return (s.layout==="distritos-1"?1:0)+s.h.filter(h=>h.owner===i).reduce((n,h)=>n+h.build.reduce((a,b)=>a+dev[b[1]],0),0)/100}
const gearNames=[['Kit de protección','Equipo de reconocimiento','Herramientas industriales','Armamento estándar'],['Protección reforzada','Comunicaciones mejoradas','Equipo de movilidad','Armamento mejorado'],['Protección compuesta','Sistema de sensores','Sistema de coordinación','Armamento avanzado'],['Protección automatizada','Sensores integrados','Soporte autónomo','Armamento superior'],['Protección trascendente','Sensor de la antigua era','Núcleo de coordinación','Armamento singular']];const gearPrices=[[[30,60],[20,50],[25,50],[30,70]],[[60,120],[40,100],[50,110],[60,140]],[[100,220],[80,180],[70,160],[110,240]],[[180,380],[140,300],[160,340],[200,420]],[[300,650],[250,550],[280,600],[350,750]]];const gear=gearNames.flatMap((a,l)=>a.map((n,j)=>[n,l+1,j,...gearPrices[l][j],[0,1,2,4,6][l],[2,4,7,12,20][l]]));
const mods=[['Protección adicional',2,2,60,100,1,3],['Propulsión mejorada',2,2,70,140,2,4],['Sensores',2,1,40,80,1,2],['Comunicaciones',2,1,30,70,1,2],['Transporte',2,2,50,90,1,3],['Soporte operativo',3,2,80,160,2,4],['Reparación',3,2,90,180,2,5],['Núcleo energético',3,2,100,220,-3,5],['Módulo de potencia',3,2,120,240,3,6],['Protección avanzada',4,3,180,350,3,8],['Propulsión avanzada',4,3,200,400,4,9],['Núcleo singular',5,4,350,700,6,15]];const slots={'TER-03':3,'TER-04':6,'TER-05':8,'TER-06':12,'TER-07':14,'AER-03':4,'AER-04':6,'AER-05':8,'AER-06':12,'NAV-03':4,'NAV-04':8,'NAV-05':12,'NAV-06':16};
function unitUp(a,i){let c=catalog[a.c],g=(a.gear||[]).map(j=>gear[j]),m=(a.mods||[]).map(j=>mods[j]);return [c[6],Math.max(Math.ceil(c[7]/2),c[7]+m.reduce((n,x)=>n+x[5],0))+g.reduce((n,x)=>n+x[5],0),Math.ceil(c[8]*(i===1&&c[0].startsWith('CON')?1.15:1))+g.reduce((n,x)=>n+x[6],0)+m.reduce((n,x)=>n+x[6],0)]}
econ=function(i){let core=s.layout==="distritos-1"?30:0,p=[core,core,core,Math.round(de(i)*100)],u=[0,9,core/2,30];s.h.filter(h=>h.owner===i).forEach(h=>h.build.forEach(([k,l])=>{let b=industry[k][l];if(k<3)p[k]+=b[2];u[2]+=b[3]}));if(i===0){p[0]*=1.15;u[2]*=1.2}if(i===5){p[0]*=.85;p[1]*=1.2}if(i===9){p[1]*=.85;p[2]*=1.2}if(i===6)p[3]*=1.1;if(i===1)p[3]*=1.05;
if(i===10)u[3]+=3;
if(i===11)u[3]+=s.treaties.some(t=>t.status==='Aceptado'&&[t.a,t.b].includes(i))?-10:5;s.f[i].units.forEach(a=>unitUp(a,i).forEach((v,j)=>u[j+1]+=v));const cap=1200+100*s.h.filter(h=>h.owner===i).length;
const gross=p.map(v=>Math.floor(v+1e-9)),upkeep=u.map(v=>Math.ceil(v-1e-9));
const received=gross.map((x,j)=>s.version>=80&&j<3?Math.min(x,upkeep[j]+Math.max(0,cap-s.f[i].r[j])):x);
return {p:received,u:upkeep,gross,cap:s.version>=80?cap:null}};
function buildCost(k,l,prev=-1){let b=industry[k][l],old=prev<0?[0,0,0,0]:industry[k][prev],m=0,c=0;if(nation===3&&l===0)m+=.1;if(nation===6&&(k===0||k===2))m+=.15;if(nation===4&&l>=2)c+=.15;if(nation===12)c+=.1;if(nation===13&&prev>=0)c+=.15;if(nation===14&&l>=2&&prev<0)c+=.1;return [Math.ceil((b[0]-old[0])*(1+m)),Math.ceil((b[1]-old[1])*(1+c)),Math.ceil((b[3]-old[3])*(nation===0?1.2:1))]}
function construct(k,l,j=-1){let h=s.h[selected],f=s.f[nation],prev=j<0?-1:h.build[j]?.[1];if(h.owner!==nation||f.nt<l+1||j>=0&&!h.build[j]||j>=0&&(h.build[j][0]!==k||l!==prev+1)||h.build.reduce((n,b)=>n+space[b[1]],0)+space[l]-(prev<0?0:space[prev])>6)return alert('Propiedad, NT o espacio insuficiente');let [m,c,e]=buildCost(k,l,prev);if(!spend(m,c,[0,e,0]))return alert('Reservas insuficientes');if(j<0)h.build.push([k,l]);else h.build[j]=[k,l];commit('Industria '+family[k]+' nivel '+(l+1))}
recruit=function(i){let f=s.f[nation],c=catalog[i];if(s.h[selected].owner!==nation||f.nt<c[2]||c[0].startsWith('NAV')||c[0].startsWith('NAC')&&i-33!==nation||f.units.reduce((n,a)=>n+catalog[a.c][3],0)+c[3]>400+150*s.h.filter(h=>h.owner===nation).length)return alert('Requisitos insuficientes; naval deshabilitado en este mapa');let a={id:String(++s.seq),c:i,hex:selected,group:'Reserva',eo:100,gear:[],mods:[]};if(!spend(c[4],Math.ceil(c[5]*(nation===7&&/^(CON|ESP)/.test(c[0])?1.2:1)),unitUp(a,nation)))return alert('Reservas insuficientes');f.units.push(a);commit('Reclutamiento '+c[1])};
function tech(){let f=s.f[nation],n=f.nt;if(n>=5||f.techTurn===s.turn||de(nation)<[0,4,7,11,16][n])return alert('Requisitos de tecnología');if(!spend(0,Math.ceil([0,600,1000,1600,2400][n]*(nation===3?.85:1))))return alert('Créditos insuficientes');f.nt++;f.techTurn=s.turn;commit('NT-'+f.nt)}
function research(){let f=s.f[nation];if(f.researchTurn===s.turn)return alert('Una investigación por turno');let n=$('researchName').value.trim();if(!n)return;let roll=1+Math.floor(Math.random()*10),q=roll+3*(f.nt-1);f.research.push({n:n.slice(0,80),q,roll});f.researchTurn=s.turn;commit('Investigación '+n+' calidad '+q+'; pendiente de aprobación GM')}
function equipmentCost(x,isMod){return nation!==8?x[3]:Math.ceil(x[3]*(isMod?(x[1]>=3?1.15:1):.9))}
function install(j,isMod){let f=s.f[nation],a=f.units.find(a=>a.id===$('unit').value),x=(isMod?mods:gear)[j];if(!a||a.hex!==selected||s.h[selected].owner!==nation||f.nt<x[1])return alert('Requisitos insuficientes');let list=isMod?a.mods:a.gear;if(list.includes(j))return alert('Ya instalado');if(isMod){if(list.reduce((n,k)=>n+mods[k][2],0)+x[2]>(slots[catalog[a.c][0]]||0)||[0,9].every(k=>k===j||list.includes(k))&&[0,9].includes(j)||[1,10].every(k=>k===j||list.includes(k))&&[1,10].includes(j))return alert('Espacio o incompatibilidad')}else if(!/^(CON|ESP)/.test(catalog[a.c][0])||list.length>=2||list.some(k=>gear[k][2]===x[2]))return alert('Espacio o familia incompatible');let before=unitUp(a,nation);list.push(j);let after=unitUp(a,nation);list.pop();let m=equipmentCost(x,isMod),c=x[4];if(!spend(m,c,after.map((v,k)=>Math.max(0,v-before[k]))))return alert('Reservas insuficientes');list.push(j);commit('Instalado '+x[0])}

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
function mp(a,i){return Math.max(1,catalog[a.c][9]+(i===4?1:0)-(i===2&&/^(CON|TER)/.test(catalog[a.c][0])?1:0)+(a.mods.includes(1)?1:0)+(a.mods.includes(10)?2:0))}
function route(i,d,from,to){let dist={[from]:0},prev={},q=[from];while(q.length){q.sort((a,b)=>dist[a]-dist[b]);let a=q.shift();if(a===to){let p=[];while(a!==from){p.unshift(a);a=prev[a]}return p}for(let b of neighbors(a)){if(!pass(i,d,s.h[b])||s.h[b].occupation!==null&&s.h[b].occupation!==i)continue;let n=dist[a]+cost(s.h[b],d);if(n<(dist[b]??Infinity)){dist[b]=n;prev[b]=a;if(!q.includes(b))q.push(b)}}}return null}
function members(i,id){let f=s.f[i],a=f.units.find(u=>u.id===id);return !a?[]:a.group==='Reserva'?[a]:f.units.filter(u=>u.group===a.group&&u.hex===a.hex&&domain(u)===domain(a))}
function available(i,id){
 const a=s.f[i].units.find(u=>u.id===id);
 if(!a||!eligible(a))return [];
 const pool=s.f[i].units.filter(u=>u.hex===a.hex&&eligible(u)&&!s.orders.some(o=>o.ids.includes(u.id)));
 return pool.includes(a)?[a,...pool.filter(u=>u!==a)]:[]
}
function orderMove(id,to){let a=members(nation,id);
 if(args.count!=null){
  const pool=available(nation,id);
  a=pool.slice(0,integer(args.count,1,pool.length))
 }
if(!a.length||a.some(u=>locked(u.id)||u.eo<20||s.orders.some(o=>o.ids?.includes(u.id))))return false;let d=domain(a[0]),p=route(nation,d,a[0].hex,to);if(!p?.length)return false;if(d==='air'&&(!s.h[to].base||s.h[to].owner!==nation||p.length>Math.min(...a.map(u=>mp(u,nation)))))return false;s.orders.push({nation,ids:a.map(u=>u.id),path:p,domain:d});commit('Ruta registrada');return true}
function canShop(a,b){return a===b||s.treaties.some(t=>t.status==='Aceptado'&&t.kind!=='sale'&&[t.a,t.b].includes(a)&&[t.a,t.b].includes(b))}
function friends(a,b){return s.treaties.some(t=>t.kind!=='market'&&t.status==='Aceptado'&&((t.a===a&&t.b===b)||(t.a===b&&t.b===a)))}
function assault(id,target){
 const h=s.h[target],team=members(nation,id),u=team[0],enemy=h.owner??h.occupation;
 if(s.fronts?.some(b=>b.hex===target||b.hex===u?.hex||b.sides.some(x=>unitsOf(x).some(a=>a.hex===target)))||team.some(a=>locked(a.id)))throw Error('Hay un combate pendiente en esta posición');
 if(!u||domain(u)!=='land'||!adj(u.hex,target)||h.terrain==='Mar'||enemy==null||enemy===nation||friends(nation,enemy)||s.h[u.hex].owner===enemy||team.some(a=>a.eo<40||s.orders.some(o=>o.ids.includes(a.id))))throw Error('Asalto no válido. Requiere grupo terrestre libre, EO ≥ 40 y frontera rival sin pacto.');
 s.orders.push({nation,ids:team.map(a=>a.id),path:[target],domain:'land',attack:true,enemy,origin:u.hex});
 commit('Asalto en reserva')
}
// Renacimiento. A front stores references, never extra copies of live units.
function locked(id){
 return s.fronts?.some(b=>b.sides.some(x=>x.ids.includes(id)))
}
function unitsOf(side){
 return s.f[side.i].units.filter(u=>side.ids.includes(u.id))
}
function battlefield(b){
 const h=s.h[b.hex]
 return b.sides.map(x=>{
  const team=unitsOf(x)
  const power=team.reduce((n,u)=>{
   const c=catalog[u.c]
   const gearPower=Math.min(3,u.gear.reduce((v,k)=>v+([1,.4,.25,1.25][gear[k][2]]||.5),0)+u.mods.length*.5)
   const base=c[0].startsWith('TER')?6:c[0].startsWith('NAC')?6:c[0].startsWith('ESP')?4:5
   return n+(base+gearPower)*u.eo/100*(supplied(x.i,u)?1:.7)*(x.i===7&&c[0].startsWith('ESP')?1.15:1)
  },0)
  const def=x.i===b.defender
  const terrain=def?({Montaña:4,Bosque:2}[h.terrain]||0)+(s.f[x.i].capital===b.hex?4:0):0
  return {i:x.i,base:Math.round((power*(def&&x.i===2?1.15:1)+terrain)*10)/10,terrain}
 })
}
function decide(b){
 const scores=battlefield(b).map(x=>{
  const order=b.orders[x.i]
  if(!order&&args.absent!==true)throw Error('Faltan órdenes. Confirma las ausencias para resolver.')
  const grade=order?integer(args.grades?.[x.i],0,10):0
  const retreat=order?.intent==='Retirada'
  const score=retreat?0:Math.round(x.base*(80+grade*4))/100
  return {...x,grade,score,retreat,absent:!order}
 })
 const sorted=scores.filter(x=>!x.retreat&&x.score>0).sort((a,b)=>b.score-a.score)
 const winner=sorted.length&&sorted[0].score!==sorted[1]?.score?sorted[0].i:b.defender
 const end=args.finish===true||b.round>=3||scores.some(x=>x.retreat)||sorted.length<2
 const capture=end&&winner!==b.defender&&s.f[b.defender].capital!==b.hex
 const result=!end?'Continúa el conflicto':capture?'Control de '+names[winner]:winner!==b.defender?'Incursión repelida por la protección de la capital':'Se mantiene el control de '+names[b.defender]
 const spent={}
 for(const x of scores)spent[x.i]=x.retreat?5:x.i===winner?5:15
 return {scores,winner,end,capture,result,spent}
}
function archive(b,result){
 const summary='C'+b.id+' · #'+b.hex+' · '+result
 ;(s.publicReports??=[]).unshift({turn:s.turn,hex:b.hex,text:summary})
 s.publicReports.length=Math.min(60,s.publicReports.length)
 ;(s.battles??=[]).unshift({turn:s.turn,hex:b.hex,participants:b.sides.map(x=>x.i),text:summary})
 s.battles.length=Math.min(60,s.battles.length)
 s.fronts=s.fronts.filter(x=>x.id!==b.id)
 note(summary)
}
function brief(b){
 const h=s.h[b.hex]
 return {id:b.id,turn:s.turn,round:b.round,hex:b.hex,terrain:h.terrain,defender:b.defender,capital:s.f[b.defender].capital===b.hex,
 sides:battlefield(b).map((x,j)=>({...x,name:names[x.i],order:b.orders[x.i],units:unitsOf(b.sides[j]).map(u=>({unit:catalog[u.c][1],eo:u.eo,supplied:supplied(x.i,u),gear:u.gear.map(k=>gear[k][0]),modules:u.mods.map(k=>mods[k][0])}))}))}
}
function frontAction(){
 const b=s.fronts?.find(x=>x.id===args.id)
 if(!b||b.round!==args.round)throw Error('La ronda ya cambió')
 if(action==='strategy'){
  if(actor===null||!b.sides.some(x=>x.i===actor))throw Error('No participas en esta batalla')
  if(b.orders[actor])throw Error('Orden ya enviada')
  const text=typeof args.text==='string'?args.text.trim():''
  if(!['Disputar','Mantener','Retirada','Otra acción'].includes(args.intent)||!text||text.length>1800)throw Error('Escribe entre 1 y 1800 caracteres')
  b.orders[actor]={text,intent:args.intent}
  return s
 }
 if(actor!==null)throw Error('Solo el GM puede arbitrar')
 if(action==='requestVerdict'){
  if(!args.code||b.review||b.sides.some(x=>!b.orders[x.i]))throw Error('Comprueba las órdenes y la solicitud pendiente')
  b.review={code:args.code,brief:brief(b)}
  return s
 }
 if(action==='discardVerdict'){delete b.review;return s}
 const outcome=decide(b)
 if(action==='previewBattle')return outcome
 const reason=typeof args.reason==='string'?args.reason.trim():''
 if(!reason||reason.length>800)throw Error('Justifica la decisión en un máximo de 800 caracteres')
 const {end,capture,result,winner,spent}=outcome
 const h=s.h[b.hex]
 if((h.owner??h.occupation)!==b.defender)throw Error('Ha cambiado el control de la región')
 const bulletin=typeof args.bulletin==='string'?args.bulletin.trim():''
 if(bulletin.length>450)throw Error('Máximo 450 caracteres para la crónica')
 const entry={advice:b.review?.proposal,bulletin,id:b.id,hex:b.hex,round:b.round,turn:s.turn,orders:b.orders,reason,...outcome}
 ;(s.arbitration??=[]).unshift(entry)
 for(const side of b.sides){
  const team=unitsOf(side)
  for(const u of team)u.eo=Math.max(0,u.eo-spent[side.i])
  if(capture&&side.i===winner)for(const u of team)u.hex=b.hex
  const f=s.f[side.i]
  const own=outcome.scores.find(x=>x.i===side.i)
  ;(f.combatLog??=[]).unshift({id:b.id,round:b.round,turn:s.turn,hex:b.hex,result,grade:own.grade,loss:spent[side.i],order:b.orders[side.i],absent:own.absent})
  f.combatLog.length=Math.min(40,f.combatLog.length)
  record(side.i,'C'+b.id+' · R'+b.round+' · '+result+' · −'+spent[side.i]+' de estado por unidad')
 }
 if(capture){
  const f=s.f[b.defender]
  const displaced=f.units.filter(u=>u.hex===b.hex)
  s.orders=s.orders.filter(o=>!displaced.some(u=>o.ids.includes(u.id)))
  for(const u of displaced)u.hex=f.capital
  h.owner=winner;h.occupation=null;h.tension=0
 }
 if(end)archive(b,result+(bulletin?' · '+bulletin:''))
 else{
  if(bulletin){
   ;(s.publicReports??=[]).unshift({turn:s.turn,hex:b.hex,text:'C'+b.id+' · R'+b.round+' · '+bulletin})
   s.publicReports.length=Math.min(60,s.publicReports.length)
  }
  delete b.review;b.round++;b.orders={}
 }
 return s
}

function battles(attacks){
 const losses=new Map(),moves=[],targets=[...new Set(attacks.map(o=>o.path[0]))].sort((a,b)=>a-b);
 const ids=new Set(attacks.flatMap(o=>o.ids));
 const strength=(i,list)=>list.reduce((n,u)=>n+Math.max(1,Math.round((4+catalog[u.c][2]+Math.min(2,u.gear.length+u.mods.length))*u.eo/100*(supplied(i,u)?1:.7)*(i===7&&catalog[u.c][0].startsWith('ESP')?1.15:1))),0);
 for(const j of targets){
   const h=s.h[j],d=h.owner??h.occupation;
   const sides=[{i:d,list:s.f[d].units.filter(a=>a.hex===j&&domain(a)==='land'&&a.eo>=20&&!ids.has(a.id)&&!s.orders.some(o=>o.ids.includes(a.id)))}];
   for(const o of attacks.filter(x=>x.path[0]===j&&x.enemy===d&&!friends(x.nation,d))){
     let side=sides.find(x=>x.i===o.nation);
     if(!side){side={i:o.nation,list:[]};sides.push(side)}
     side.list.push(...s.f[o.nation].units.filter(a=>o.ids.includes(a.id)&&a.hex===o.origin));
   }
   if(sides.length<2)continue;
   if(s.fronts&&sides[0].list.length){
    const b={id:s.nextBattle=(s.nextBattle||0)+1,turn:s.turn,hex:j,defender:d,round:1,orders:{},sides:sides.map(x=>({i:x.i,ids:x.list.map(a=>a.id)}))}
    s.fronts.push(b)
    for(const side of sides)record(side.i,'Batalla C'+b.id+' · #'+j+' · envía tu estrategia')
    continue
   }
   for(const x of sides){
    x.base=Math.round(strength(x.i,x.list)*(x.i===d&&x.i===2?1.15:1))+(x.i===d?({Montaña:4,Bosque:2}[h.terrain]||0)+(s.f[d].capital===j?4:0):0);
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
function supplied(i,a){return connected(i,a.hex)||neighbors(a.hex).some(j=>connected(i,j))}
function targetSize(i){
 const n=s.h.filter(h=>h.owner===i).length;
 return Math.max(3,2+n-(i===13?1:0))
}
function eligible(a){return a.eo>=40&&/^(CON|ESP|NAC)/.test(catalog[a.c][0])}
function expand(){
 const awards=[];
 for(const f of s.f)f.territorial={turn:s.turn,results:{}};
 function report(i,h,text){s.f[i].territorial.results[h.id]=text;record(i,text)}
 for(const h of s.h){
  if(h.owner!==null||h.rebel!=null||h.terrain==='Mar')continue;
  const candidates=[];
  s.f.forEach((f,i)=>{
   if(f.inactive||h.occupation!=null&&h.occupation!==i)return;
   const count=f.units.filter(a=>a.hex===h.id&&eligible(a)&&!s.orders.some(o=>o.nation===i&&o.ids.includes(a.id))).length;
   if(!count&&!f.units.some(a=>a.hex===h.id&&domain(a)==='land'&&!s.orders.some(o=>o.ids.includes(a.id))))return;
   const need=targetSize(i);
   if(count<need)report(i,h,'#'+h.id+' · '+count+'/'+need+' aptas. Faltan '+(need-count)+' para conquistar');
   else candidates.push(i)
  });
  if(candidates.length===1)awards.push([h,candidates[0]]);
  else for(const i of candidates)report(i,h,'#'+h.id+' · disputa entre fuerzas suficientes, sigue neutral')
 }
 for(const [h,i] of awards){
  h.owner=i;h.occupation=null;delete h.occupiedTurn;
  report(i,h,'Conquistada #'+h.id+' · '+names[i])
 }
}
function explore(){let h=s.h[selected],f=s.f[nation];if(h.explored.includes(nation)||!f.units.some(a=>a.hex===selected&&a.eo>=20&&/^(ESP-01|ESP-08|NAC-14|TER-01|AER-01)$/.test(catalog[a.c][0])))return alert('Explorador presente requerido');h.explored.push(nation);f.r[0]+=20;if(h.terrain==='Ruinas')f.r[3]+=40;commit('Descubrimiento en '+h.name)}
function visible(i,id){return s.h[id].owner===i||s.f[i].units.some(a=>a.hex===id||adj(a.hex,id)||i===10&&neighbors(a.hex).some(j=>adj(j,id)))}
const recruit61=recruit;recruit=function(i){let c=catalog[i],h=s.h[selected],f=s.f[nation];if(!c)return;if(!/^(NAV|AER)/.test(c[0]))return recruit61(i);if(h.owner!==nation||f.nt<c[2]||(c[0].startsWith('NAV')?!h.port:!h.base)||f.units.reduce((n,a)=>n+catalog[a.c][3],0)+c[3]>400+150*s.h.filter(h=>h.owner===nation).length)return alert('Puerto o base, NT y personal requeridos');let a={id:String(++s.seq),c:i,hex:selected,group:'Reserva',eo:100,gear:[],mods:[]};if(!spend(c[4],c[5],unitUp(a,nation)))return alert('Reservas insuficientes');f.units.push(a);commit('Reclutamiento '+c[1])};
function facility(){let h=s.h[selected];if(h.owner!==nation||h.base||s.f[nation].nt<2||!spend(100,200))return alert('Requisitos de base aérea');h.base=true;commit('Base aérea construida')}
function accessTreaty(){let b=+$('other').value;if(b===nation)return;s.treaties.push({a:nation,b,status:'Propuesto',kind:'access'});commit('Acceso bilateral propuesto')}


s=state?structuredClone(state):fresh(); nation=actor??0; selected=s.f[nation].capital;  save=()=>{};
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
 if(f.inactive)return;const [action,label,reward]=pool[(s.turn-1)%4];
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
function publishNews(migration=false){
  missions();
  const pool=deck.filter(x=>x[0]!==s.bulletin?.title);
  const [title,story,...options]=pool[migration?s.turn%pool.length:Math.floor(Math.random()*pool.length)];
  s.bulletin={turn:s.turn,title,story,options};
  note('Boletín · '+title)
}
function settle(){
 for(const [i,f] of s.f.entries()){if(f.inactive)continue;
  for(const a of f.units)if(!supplied(i,a))a.eo=Math.max(0,a.eo-(i===12?10:20))
 }
 for(const h of s.h)if(h.occupation!==null&&!s.f[h.occupation].units.some(a=>a.hex===h.id&&catalog[a.c].at(0).startsWith('CON')))h.occupation=null;
 const accounts=s.f.map((f,i)=>econ(i));
 for(const [i,f] of s.f.entries()){if(f.inactive)continue;
  const {p,u}=accounts[i],short=f.r.some((v,j)=>v+p[j]<u[j]);
  f.arrears=short?(f.arrears||0)+1:0;
  f.settlement={turn:s.turn,before:[...f.r],production:p,upkeep:u};
  f.r=f.r.map((v,j)=>Math.max(0,v+p[j]-u[j]));
  f.settlement.after=[...f.r];
  for(const a of f.units)a.eo=Math.max(0,Math.min(100,a.eo+(short?-10:i===14?15:10)));
  delete f.ready
 }
 s.treaties=s.treaties.filter(t=>t.kind!=='sale');
 delete s.drill;
 note('Turno cerrado · movimientos, conflictos y liquidación');
 for(const b of s.fronts||[])delete b.review
 s.turn++;
}
function closeTurn(){
 for(const o of s.market||[])s.f[o.seller].r[o.k]+=o.qty;
 s.market=[];
 s.f.forEach((f,i)=>{
  const c=f.crisis;
  if(c?.turn===s.turn&&!c.done)unrest(i,c.hex)
 });
 // A revolt or a treaty signed later can invalidate a previously legal assault.
 const attacks=s.orders.filter(o=>o.attack&&(s.h[o.path[0]].owner??s.h[o.path[0]].occupation)===o.enemy&&!friends(o.nation,o.enemy));
 s.orders=s.orders.filter(o=>!o.attack);
 for(const b of [...(s.fronts||[])]){
  if((s.h[b.hex].owner??s.h[b.hex].occupation)!==b.defender||b.sides.some(x=>unitsOf(x).some(u=>u.hex!==b.hex&&!adj(u.hex,b.hex)))||b.sides.some(x=>x.i!==b.defender&&friends(x.i,b.defender)))archive(b,'Combate cancelado por cambio territorial o acuerdo')
 }
 resolveRoutes();battles(attacks);expand();
 settle();publishNews()
}
// Project old saves deterministically until their next successful write.
const legacy=s.phase;
delete s.phase;
if(state&&legacy!=null){
 if(legacy>=4)for(const f of s.f)if(f.crisis?.turn===s.turn)f.crisis.done=true;
 if(legacy>=7)settle();
 if(s.bulletin?.turn!==s.turn)publishNews(true)
}
if(action==='profiles'&&!state)return names.map((name,j)=>({name,passive:passive[j],ability:ability[j],special:catalog[33+j].slice(1,6)}));
if(action==='report')return {brief,battlefield,available,equipmentCost,targetSize,eligible,connected,unitUp,route,neighbors,cost,mp,domain,supplied,members,catalog,gear,mods,industry,family,ability,passive,buildCost,space,slots,e:econ(nation),de:de(nation)};if(action==='fresh'){if(args.narrative===true)s.fronts=[];if(state||actor!==null)throw Error('Inicio reservado');publishNews();return s;}
if(action==='view'){let v=structuredClone(s);if(actor===null)return v;
 delete v.arbitration
 for(const b of v.fronts||[])delete b.review
 if(v.fronts)v.fronts=v.fronts.filter(b=>b.sides.some(x=>x.i===actor)).map(b=>({...b,sides:b.sides.map(x=>x.i===actor?x:{i:x.i}),orders:b.orders[actor]?{[actor]:b.orders[actor]}:{}}))
 v.market=(s.market||[]).filter(o=>canShop(actor,o.seller));v.f=v.f.map((f,i)=>i===actor?f:{name:f.name,inactive:f.inactive,capital:f.capital,units:[],r:[0,0,0,0],nt:1,research:[]});v.h=v.h.map(h=>({...h,build:h.owner===actor?h.build:[],explored:h.explored.filter(i=>i===actor)}));v.orders=v.orders.filter(o=>o.nation===actor);v.treaties=v.treaties.flatMap((t,i)=>t.a===actor||t.b===actor?[{...t,index:i}]:[]);v.log=[];v.battles=(s.battles||[]).filter(b=>b.participants.includes(actor));v.contacts=s.f.flatMap((f,i)=>i===actor?[]:f.units.filter(a=>visible(actor,a.hex)).map(a=>({hex:a.hex,nation:i})));return v;}
const integer=(v,min,max)=>{if(!Number.isInteger(v)||v<min||v>max)throw Error('Argumento inválido');return v};
if(['strategy','judgeBattle','previewBattle','requestVerdict','discardVerdict'].includes(action))return frontAction();
if(action==='review'){
 if(actor!==null)throw Error('Solo GM');
 const f=s.f[integer(args.faction,0,s.f.length-1)],x=f.research[integer(args.project,0,f.research.length-1)];
 if(x.status||typeof args.approve!=='boolean')throw Error('Revisión inválida');
 x.status=args.approve?'Aprobado':'Rechazado';record(args.faction,x.status+' · '+x.n);return s
}
if(action==='closeTurn'){
 if(actor!==null)throw Error('Solo GM');
 if(args.turn!==s.turn)throw Error('El turno ya cambió');
 closeTurn();return s
}
if(action==='advance')throw Error('Actualiza la página para usar turnos abiertos');
if(actor===null)throw Error('Selecciona nación de jugador');
selected=integer(args.hex??selected,0,s.h.length-1); fields.unit={value:String(args.unit??'')};fields.group={value:String(args.group??'').slice(0,40)};fields.other={value:String(integer(args.other??0,0,s.f.length-1))};fields.researchName={value:String(args.name??'').slice(0,80)};
if(s.f[+fields.other.value].inactive&&args.other!=null)throw Error('Nación ausente');
if(['access','treaty','market'].includes(action)&&s.treaties.some(t=>(t.kind||'treaty')===action&&[t.a,t.b].includes(nation)&&[t.a,t.b].includes(+fields.other.value)))throw Error('Acuerdo existente o pendiente');
if(['install','group'].includes(action)&&locked(fields.unit.value))throw Error('Unidad comprometida en combate')
if(action==='recruit'&&s.fronts?.some(b=>b.hex===selected))throw Error('No se puede reclutar durante el combate local')
let before=JSON.stringify(s);switch(action){
case 'market':{
 const b=+fields.other.value;
 if(b===nation||canShop(nation,b))throw Error('Ya tienes acceso');
 s.treaties.push({a:nation,b,kind:'market',status:'Propuesto'});break
}
case 'listLot':{
 const k=integer(args.k,0,2),qty=integer(args.qty,1,99999),price=integer(args.price,1,99999);
 s.market??=[];
 if(s.market.filter(o=>o.seller===nation).length>=10)throw Error('Máximo 10 ofertas abiertas');
 const cost=[0,0,0,0];cost[k]=qty;payRelief(s.f[nation],cost);
 s.lotId=(s.lotId||0)+1;
 s.market.push({id:s.lotId,seller:nation,k,qty,price});
 record(nation,'Lote publicado #'+s.lotId);break
}
case 'unlistLot':
case 'takeLot':{
 const o=s.market?.find(x=>x.id===args.id);
 if(!o||!canShop(nation,o.seller)||(action==='unlistLot')!==(nation===o.seller))throw Error('Lote no disponible');
 if(action==='takeLot'){
  payRelief(s.f[nation],[0,0,0,o.price]);s.f[o.seller].r[3]+=o.price;
  record(o.seller,'Lote #'+o.id+' vendido a '+names[nation]+' · +'+o.price+' CRE');
  delete s.f[o.seller].ready
 }
 s.f[nation].r[o.k]+=o.qty;s.market=s.market.filter(x=>x!==o);
 record(nation,'Lote #'+o.id+' · +'+o.qty+' '+['MAT','SUM','ENE'][o.k]+(action==='takeLot'?' · −'+o.price+' CRE':' recuperados'));break
}
case 'ready':s.f[nation].ready=!s.f[nation].ready;break;
case 'relief':{
 const f=s.f[nation],c=f.crisis;
 if(!c||c.turn!==s.turn||c.done)throw Error('Crisis cerrada');
 payRelief(f,args.choice===1?[0,20,0,0]:[0,0,0,45]);
 c.done=true;s.h[c.hex].tension=0;record(nation,'Acuerdo en #'+c.hex);break
}
case 'restore':{
 const h=s.h[selected];
 if(h.rebel!==nation||!neighbors(selected).some(j=>connected(nation,j)))throw Error('Requiere frontera conectada');
 payRelief(s.f[nation],[0,25,0,60]);delete h.rebel;h.owner=nation;record(nation,'Reintegración de #'+selected);break
}
case 'offer':{
 const b=+fields.other.value;
 if(b===nation||!s.treaties.some(t=>t.kind==='access'&&t.status==='Aceptado'&&[t.a,t.b].includes(b)&&[t.a,t.b].includes(nation)))throw Error('Se requiere acceso bilateral');
 if(s.treaties.some(t=>t.kind==='sale'&&t.turn===s.turn&&t.a===nation&&t.b===b))throw Error('Una oferta por socio y turno');
 s.treaties.push({a:nation,b,turn:s.turn,kind:'sale',status:'Propuesto',price:nation===1?45:40});break
}
case 'buy':{
 const t=s.treaties[integer(args.i,0,s.treaties.length-1)];
 if(t.b!==nation||t.turn!==s.turn||t.status!=='Propuesto'||t.kind!=='sale'||s.f[t.a].r[0]<20)throw Error('Oferta no disponible');
 payRelief(s.f[nation],[0,0,0,t.price]);s.f[nation].r[0]+=20;s.f[t.a].r[0]-=20;s.f[t.a].r[3]+=t.price;t.status='Liquidada';record(nation,'Compra de 20 MAT a '+names[t.a]);break
}
case 'respond':{
 const b=s.bulletin,f=s.f[nation];
 if(!b||b.turn!==s.turn||f.decision?.turn===s.turn)throw Error('Decisión cerrada');
 const [label,delta]=b.options[integer(args.choice,0,1)],reserve=econ(nation).u;
 if(delta.some((x,j)=>x<0&&f.r[j]+x<reserve[j]))throw Error('Faltan reservas libres');
 f.r=f.r.map((x,j)=>x+delta[j]);
 f.decision={turn:s.turn,label,delta};commit(names[nation]+' · '+b.title+' · '+label);break
}
case 'cancelOne':{
 
 const o=s.orders.find(x=>x.nation===nation&&x.ids.includes(fields.unit.value));
 if(!o)throw Error('Orden no encontrada');
 s.orders=s.orders.filter(x=>x!==o);commit('Orden retirada');break
}
case 'assault':assault(fields.unit.value,selected);break;case 'construct':construct(integer(args.k,0,3),integer(args.l,0,3),integer(args.j??-1,-1,5));break;case 'recruit':recruit(integer(args.i,0,47));break;case 'tech':tech();break;case 'activate':throw Error('Las habilidades nacionales ya son automáticas');case 'research':research();break;case 'install':install(integer(args.i,0,args.mod===true?11:19),args.mod===true);break;case 'group':group();break;case 'move':if(!orderMove(fields.unit.value,selected))throw Error('Ruta inválida');break;case 'occupy':case 'annex':throw Error('La conquista es automática al cerrar. Actualiza la página.');case 'explore':explore();break;case 'facility':facility();break;case 'treaty':treaty();break;case 'access':accessTreaty();break;case 'accept':accept(integer(args.i,0,s.treaties.length-1));break;case 'cancel':s.orders=s.orders.filter(o=>o.nation!==nation);break;default:throw Error('Acción no admitida');}if(JSON.stringify(s)===before)throw Error('Sin cambios');
if(action!=='ready')delete s.f[nation].ready;
const m=s.f[nation].mission;
if(m?.turn===s.turn&&!m.done&&action===m.action){m.done=true;s.f[nation].r[3]+=m.reward;record(nation,m.label+' · +'+m.reward+' CRE')}
return s;
};