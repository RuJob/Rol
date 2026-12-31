const $=id=>document.getElementById(id),names=['Helion','Meridian','Varkhan','Axiom','Zephyr','Verdantia','Nacre','Obsidiana','Ferrum','Solarys','Umbra','Concordia','Atlas','Horizon','Phoenix'];const cfg={url:'https://ucfnuymxwbcgfmhrsraa.supabase.co',pub:'sb_publishable_iIHzLVMeQlhj9GKJ2l_IuA_d1Ia13qW'};let token='',id='',userKey='',v,hex=30,busy=false;const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));async function run(fn){try{$('status').textContent='';await fn();if(!$('status').textContent)$('status').textContent='Conectado'}catch(e){$('status').textContent=e.message}}async function login(signup){logout();await run(async()=>{sessionStorage.removeItem("twSession");let r=await fetch(cfg.url+'/auth/v1/'+(signup?'signup':'token?grant_type=password'),{method:'POST',headers:{apikey:cfg.pub,'Content-Type':'application/json'},body:JSON.stringify({email:$('email').value,password:$('password').value})});let d=await r.json();if(!r.ok)throw Error(d.msg||d.message||'Error de acceso');id=localStorage.getItem('twGame:'+d.user?.id)||'';userKey='twGame:'+d.user?.id;token=d.access_token||'';if(!token)throw Error('Confirma tu correo y después inicia sesión');$('password').value='';sessionStorage.twSession=JSON.stringify({token,userKey});lobby();if(id)await refresh()})}function logout(){demo=null;sessionStorage.removeItem('twSession');$('auth').hidden=false;$('lobby').hidden=true;$('invite').value='';token='';v=null;$('game').innerHTML=$('map').innerHTML=$('actions').innerHTML='';$('status').textContent='Sesión local cerrada'}async function api(action,extra={}){if(demo)return sandbox(action,extra);if(!token)throw Error('Inicia sesión');let session=token,gameId=id;let r=await fetch(cfg.url+'/functions/v1/trywin',{method:'POST',headers:{apikey:cfg.pub,Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({action,id,...extra})});let d=await r.json();if(session!==token||gameId!==id)throw Error('Sesión cambiada');if(r.status===401){logout();throw Error('Sesión vencida. Vuelve a entrar.')}if(!r.ok)throw Error(d.error||'Acceso rechazado');return d}async function create(){await run(async()=>{let d=await api('create',{title:$('title').value});v=null;id=d.id;localStorage.setItem(userKey,id);await refresh()})}async function join(){await run(async()=>{let d=await api('join',{invite:$('invite').value.trim()});v=null;id=d.id;localStorage.setItem(userKey,id);await refresh()})}async function refresh(){if(!demo&&(!token||!id)||busy)return;await run(async()=>{let next=await api('view');if(v&&v.revision>=next.revision&&v?.title===next.title)return;if(!v?.state&&next.state){hex=next.state.f[next.actor??0].capital;unitChoice='';panX=panY=0;}v=next;draw()})}async function issueOrder(action,args={},nation){if(busy)return;busy=true;try{await run(async()=>{await api(action,{args,nation,revision:v.revision,request:crypto.randomUUID()})})}finally{busy=false;let msg=$('status').textContent;await refresh();if(msg!=='Conectado')$('status').textContent=msg}}
let demo=null,role=0,rev=0,panel=0;
const phases=['','Liquidación','Noticias','Administración','Investigación','Diplomacia','Órdenes','Resolución','Cierre'];
const resources=['MAT','SUM','ENE','CRE'],families=['Materiales','Suministros','Energía','Comercio'];
function lobby(){
 $('auth').hidden=true;$('lobby').hidden=false;$('online').hidden=!!demo;
 $('tutorial').innerHTML=demo?'PRÁCTICA · Sin guardar <select aria-label="Rol" onchange="switchRole(+this.value)">'+['GM',...names].map((n,i)=>'<option value="'+(i-1)+'" '+((role??-1)===i-1?'selected':'')+'>'+n+'</option>').join('')+'</select>':'';
}
async function switchRole(i){role=i<0?null:i;v=null;panel=0;lobby();await refresh()}
async function practice(drill=false){demo=simulate(null,null,'fresh',{});if(drill){demo.phase=6;demo.h[32].owner=1;demo.f[0].units.forEach(a=>a.hex=31);demo.f[1].units[0].hex=32}await switchRole(0);if(drill){panel=2;focusHex(31)}}
function sandbox(action,x){
 if(action==='view')return {actor:role,gm:role===null,title:'Academia de soberanía',revision:rev,state:simulate(demo,role,'view',{}),taken:[0,1]};
 demo=simulate(demo,role,action,x.args);rev++;return {};
}
const button=(label,action,args={},disabled=false)=>'<button '+(disabled?'disabled':'')+' onclick="issueOrder(\''+action+'\','+esc(JSON.stringify(args))+')">'+esc(label)+'</button>';
let unitChoice='',panX=0,panY=0,zoom=1.55,moved=false,layer=false;
function focusHex(j){if(moved)return;hex=j;panX=panY=0;draw()}
function scaleBy(m){zoom=Math.min(4,Math.max(.6,zoom*m));draw()}
function draw(){
 const {state:s,actor:i,gm}=v;
 $('game').innerHTML='<h2>'+esc(v.title)+'</h2>';
 if(!s){$('map').innerHTML='';$('actions').innerHTML='<h2>Elige nación</h2>'+names.map((n,j)=>'<button '+(v.taken.includes(j)?'disabled':'')+' onclick="issueOrder(\'claim\',{},'+j+')">'+n+'</button>').join('');return}
 let f=s.f[i],h=s.h[hex],r=simulate(s,i,'report',{}),{catalog,e,ability,gear,mods}=r;
 $('game').innerHTML+='<small>'+ (gm?'DIRECCIÓN GM':names[i])+'　/　T'+s.turn+'　/　'+s.phase+' · '+phases[s.phase]+'　/　REV '+v.revision+'</small>';
 if(f)$('game').innerHTML+='<div class="stats">'+resources.map((n,j)=>'<article><small>'+n+'</small><b>'+f.r[j]+'</b>+'+e.p[j]+' / −'+e.u[j]+' · Saldo neto '+(e.p[j]-e.u[j])+'</article>').join('')+'</div><p>Desarrollo '+r.de.toFixed(2)+' · NT '+f.nt+' · '+f.units.length+' unidades · '+s.h.filter(x=>x.owner===i).length+' territorios</p>';
 const center=j=>[24+j%15*43+Math.floor(j/15)%2*21.5,26+Math.floor(j/15)*37];
 const [cx,cy]=center(hex),w=640/zoom,H=w*.8;
 const terrain={Mar:'#23475c',Bosque:'#395f4a','Montaña':'#746e60',Costa:'#93835a',Llanura:'#5b7954'};
 const flag=j=>'hsl('+((j*137.508+18)%360)+' 55% 53%)';
 const units=gm?s.f.flatMap((y,k)=>y.units.map(a=>({...a,nation:k}))):[...f.units.map(a=>({...a,nation:i})),...(s.contacts||[])];
 const view=()=>[cx-w/2+panX,cy-H/2+panY,w,H].join(' ');
 const tiles=s.h.map((x,j)=>{
 let stack=units.filter(a=>a.hex===j),n=stack.length,capital=s.f.some(a=>a.capital===j),color=x.owner==null?terrain[x.terrain]:flag(x.owner);
 const pattern=x.terrain==='Mar'?'∿':x.terrain==='Montaña'?'▲':x.terrain==='Bosque'?'♠':x.terrain==='Costa'?'≈':'';
 return '<g onclick="focusHex('+j+')" transform="translate('+center(j).join(' ')+')"><title>'+esc(x.name)+' · '+x.terrain+' · '+(names[x.owner]||'Neutral')+'</title><polygon points="0,-25 21.5,-12.5 21.5,12.5 0,25 -21.5,12.5 -21.5,-12.5" fill="'+(layer?terrain[x.terrain]:color)+'" stroke="'+(j===hex?'#fff1ad':x.owner!==null?color:'#182f39')+'" stroke-width="'+(j===hex?3:1.1)+'"/><path d="M-20 -10L0 -23L20 -10V11L0 23L-20 11Z" fill="url(#relief)"/><text y="-10">'+(capital?'★':pattern)+'</text><text y="5">'+(n?'':j)+'</text>'+(n?'<rect x="-16" y="-7" width="32" height="15" rx="2" fill="#10232a" stroke="'+flag(stack[0].nation)+'"/><text y="4">▣ '+n+'</text>':'')+'<text y="16" font-size="6">'+(capital?names[x.owner]:x.port?'⚓':x.base?'✦':'')+'</text></g>'
 }).join('');
 let lines=s.orders.map(o=>{
 let u=s.f[o.nation].units.find(a=>o.ids.includes(a.id));if(!u)return '';
 return '<polyline points="'+[u.hex,...o.path].map(j=>center(j).join(',')).join(' ')+'" fill="none" stroke="'+(o.attack?'#ff7959':'#ffe296')+'" stroke-dasharray="4 3" stroke-width="2.5" pointer-events="none"/>'
 }).join('');
 $('map').innerHTML='<div class="toolbar"><button onclick="focusHex('+(f?.capital??30)+')">★ Capital</button><button onclick="scaleBy(1.3)">＋</button><button onclick="scaleBy(.77)">−</button><button onclick="layer=!layer;draw()">'+(layer?'Fronteras':'Relieve')+'</button><button onclick="panX=panY=0;draw()">Centrar</button></div><svg id="atlas" viewBox="'+view()+'"><defs><linearGradient id="relief" x2=".35" y2="1"><stop stop-color="#eee" stop-opacity=".08"/><stop offset="1" stop-color="#02191d" stop-opacity=".62"/></linearGradient><pattern id="grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" stroke="#2c4248" fill="none" stroke-width=".5"/></pattern></defs><rect x="-2000" y="-2000" width="4000" height="4000" fill="url(#grid)"/>'+tiles+lines+'</svg><div class="place"><b>#'+hex+' · '+esc(h.name)+'</b>　'+h.terrain+' · '+(names[h.owner]||'Neutral')+(h.port?' · Puerto':'')+(h.base?' · Base':'')+'<br>'+h.build.map(([k,l])=>families[k]+' '+(l+1)).join(' · ')+'</div>';
 const svg=$('atlas');let drag;
 svg.onpointerdown=a=>{drag=[a.clientX,a.clientY,panX,panY];moved=false};
 svg.onpointermove=a=>{if(!drag||!a.buttons)return;let dx=a.clientX-drag[0],dy=a.clientY-drag[1];if(Math.hypot(dx,dy)<5)return;moved=true;svg.setPointerCapture(a.pointerId);let k=Math.max(w/svg.clientWidth,H/svg.clientHeight);panX=Math.max(-cx,Math.min(660-cx,drag[2]-dx*k));panY=Math.max(-cy,Math.min(510-cy,drag[3]-dy*k));svg.setAttribute('viewBox',view())};
 svg.onpointerup=svg.onpointercancel=()=>{drag=null;setTimeout(()=>moved=false,60)};
 svg.onwheel=a=>{a.preventDefault();scaleBy(a.deltaY<0?1.1:.91)};
 const reports='<details><summary>Partes de combate · '+(s.battles||[]).length+'</summary>'+(s.battles||[]).map(b=>'<p>T'+b.turn+' · #'+b.hex+' · '+esc(b.text)+'</p>').join('')+'</details>';
 let out=$('actions');
 if(gm){
 out.innerHTML='<h2>Consola del GM</h2>'+(demo?'Cambia el rol para dar órdenes de jugador.':'<details><summary>Invitación privada</summary>'+esc(v.invite)+'</details>')+'<p>'+v.taken.filter(x=>x>=0).length+' naciones asignadas · '+s.orders.length+' rutas</p><button class="gold" onclick="if(confirm(\'¿Avanzar a '+phases[s.phase%8+1]+'?\'))issueOrder(\'advance\')">Avanzar fase</button><details open><summary>Situación nacional</summary>'+s.f.map((a,j)=>'<p><button onclick="focusHex('+a.capital+')">'+names[j]+'</button> '+(v.taken.includes(j)?'Asignada':'Libre')+' · NT '+a.nt+' · '+a.units.length+' uds.<br>'+a.r.join(' / ')+'</p>').join('')+'</details><details><summary>Órdenes</summary>'+s.orders.map(o=>names[o.nation]+' · '+o.path.join(' → ')).join('<br>')+'</details><details><summary>Bitácora</summary>'+s.log.slice(0,40).map(esc).join('<br>')+'</details>';return
 }
 let content='',admin=s.phase===3,own=h.owner===i;
 if(panel===0){
 content='<h2>Industria · #'+hex+'</h2><p>Fase 3 · '+(own?'Espacio '+h.build.reduce((n,b)=>n+r.space[b[1]],0)+'/6':'Selecciona un territorio propio')+'</p>';
 function build(k,l,j=-1){let [m,c]=r.buildCost(k,l,j<0?-1:l-1);return button((j<0?'NT '+(l+1):'Ampliar a '+(l+1))+' · '+m+' MAT / '+c+' CRE','construct',{hex,k,l,j},!admin||!own||l>=f.nt)}
 h.build.forEach(([k,l],j)=>content+='<p>'+families[k]+' '+(l+1)+(l<3?build(k,l+1,j):'')+'</p>');
 content+=families.map((n,k)=>'<details><summary>'+n+'</summary>'+r.industry[k].map((_,l)=>build(k,l)).join('')+'</details>').join('')+button('Construir puerto o base','facility',{hex},!admin||!own)+button('Anexionar','annex',{hex},!admin)
 }
 if(panel===1)content='<h2>Reclutar · #'+hex+'</h2>Fase 3 · Costes base'+[1,2,3,4,5].map(nt=>'<details '+(nt===1?'open':'')+'><summary>Nivel '+nt+'</summary>'+catalog.map((c,j)=>c[2]===nt&&(!c[0].startsWith('NAC')||j===33+i)?button(c[1]+' · '+c[4]+' MAT / '+c[5]+' CRE','recruit',{i:j,hex},!admin||!own||nt>f.nt):'').join('')+'</details>').join('');
 if(panel===2){
 let a=f.units.find(x=>x.id===unitChoice)||f.units.find(x=>x.hex===hex)||f.units[0];
 if(a){
 unitChoice=a.id;
 const group=r.members(i,a.id);
 content='<h2>Estado mayor</h2><small>DESTINO　#'+hex+'</small><select id="unit" aria-label="Unidad" onchange="unitChoice=this.value;draw()">'+f.units.map(u=>'<option '+(u===a?'selected':'')+' value="'+esc(u.id)+'">'+esc(catalog[u.c][1])+' · #'+u.hex+' · '+esc(u.id)+'</option>').join('')+'</select><button onclick="focusHex('+a.hex+')">◎ Localizar</button><strong>'+esc(a.group)+' · '+group.length+' uds.</strong><p>Estado '+a.eo+'% · '+Math.min(...group.map(u=>r.mp(u,i)))+' PM · '+(r.supplied(i,a)?'Abastecida':'Aislada')+'</p><p>'+[...a.gear.map(j=>gear[j][0]),...a.mods.map(j=>mods[j][0])].map(esc).join(' · ')+'</p>'+button('Marchar','move',{unit:a.id,hex},s.phase!==6)+button('Asaltar','assault',{unit:a.id,hex},s.phase!==6)+button('Explorar','explore',{hex},s.phase!==6)+button('Ocupar','occupy',{hex},s.phase!==6)+'<p>Fase 6 · Elige una unidad, después toca la región de destino. El asalto exige frontera terrestre rival sin pacto.</p>'+s.orders.map(o=>'<p>'+(o.attack?'Asalto':'Marcha')+' · '+o.ids.length+' uds. → '+o.path.join(' → ')+'</p>').join('')+button('Cancelar órdenes','cancel',{},s.phase!==6)+'<details><summary>Organización · fase 3</summary><input id="group" placeholder="Agrupación"><button onclick="issueOrder(\'group\',{unit:unitChoice,group:$(\'group\').value})">Agrupar</button></details>'+[gear,mods].map((list,m)=>'<details><summary>'+(m?'Módulos':'Equipo')+' · precio base</summary>'+list.map((x,j)=>button(x[0]+' · NT '+x[1]+' · '+x[3]+' MAT / '+x[4]+' CRE','install',{unit:a.id,hex,i:j,mod:!!m},!admin)).join('')+'</details>').join('')
 }else content='Sin unidades disponibles';
 }
 if(panel===3)content='<h2>'+ability[i]+'</h2>'+esc(r.passive[i])+'<p>'+r.activeCosts[i].map((x,j)=>x+' '+resources[j]).join(' · ')+' · Recarga '+r.cooldown[i]+' turnos</p>'+button('Activar','activate')+button('Subir NT','tech',{},!admin||f.nt>=5)+'<p>Fase 4 · Investigación</p><input id="project" maxlength="80" placeholder="Proyecto"><button onclick="issueOrder(\'research\',{name:$(\'project\').value})">Investigar</button>'+f.research.map(x=>'<p>'+esc(JSON.stringify(x))+'</p>').join('');
 if(panel===4)content='<h2>Diplomacia</h2>Fase 5<select id="other">'+names.map((n,j)=>j===i?'':'<option value="'+j+'">'+n+'</option>').join('')+'</select><button onclick="issueOrder(\'treaty\',{other:+$(\'other\').value})">No agresión</button><button onclick="issueOrder(\'access\',{other:+$(\'other\').value})">Acceso bilateral</button>'+s.treaties.map(t=>'<p>'+names[t.a]+' → '+names[t.b]+' · '+esc(t.status)+(t.b===i&&t.status==='Propuesto'?button('Aceptar','accept',{i:t.index}):'')+'</p>').join('');
 out.innerHTML='<nav>'+['Industria','Reclutar','Fuerzas','Desarrollo','Diplomacia'].map((n,j)=>'<button class="'+(j===panel?'on':'')+'" onclick="panel='+j+';draw()">'+n+'</button>').join('')+'</nav>'+content+reports
}
setInterval(()=>{if(!demo&&!document.hidden&&v)refresh()},15000);
if(sessionStorage.twSession){({token,userKey}=JSON.parse(sessionStorage.twSession));id=localStorage.getItem(userKey);lobby();if(id)refresh()}
fetch(cfg.url+'/functions/v1/trywin').then(r=>r.json()).then(d=>$('health').textContent=d.ready?'● Servidor conectado':'Servidor sin confirmar').catch(()=>$('health').textContent='Sin conexión al servidor')