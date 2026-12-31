const $=id=>document.getElementById(id),names=['Helion','Meridian','Varkhan','Axiom','Zephyr','Verdantia','Nacre','Obsidiana','Ferrum','Solarys','Umbra','Concordia','Atlas','Horizon','Phoenix'];const cfg={url:'https://ucfnuymxwbcgfmhrsraa.supabase.co',pub:'sb_publishable_iIHzLVMeQlhj9GKJ2l_IuA_d1Ia13qW'};let token='',id='',userKey='',v,hex=30,busy=false;const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));async function run(fn){try{$('status').textContent='';await fn();if(!$('status').textContent)$('status').textContent='Conectado';$('status').hidden=$('status').textContent==='Conectado'}catch(e){$('status').hidden=false;$('status').textContent=e.message}}async function login(signup){logout();await run(async()=>{sessionStorage.removeItem("twSession");let r=await fetch(cfg.url+'/auth/v1/'+(signup?'signup':'token?grant_type=password'),{method:'POST',headers:{apikey:cfg.pub,'Content-Type':'application/json'},body:JSON.stringify({email:$('email').value,password:$('password').value})});let d=await r.json();if(!r.ok)throw Error(d.msg||d.message||'Error de acceso');id=localStorage.getItem('twGame:'+d.user?.id)||'';userKey='twGame:'+d.user?.id;token=d.access_token||'';if(!token)throw Error('Confirma tu correo y después inicia sesión');$('password').value='';sessionStorage.twSession=JSON.stringify({token,userKey});lobby();if(id)await refresh()})}function logout(){overview=opened=false;$('rail').innerHTML='';$('actions').hidden=false;if(typeof window!=='undefined')window.onresize=null;demo=null;sessionStorage.removeItem('twSession');$('auth').hidden=false;$('lobby').hidden=true;$('invite').value='';token='';v=null;$('game').innerHTML=$('map').innerHTML=$('actions').innerHTML='';$('status').textContent='Sesión local cerrada'}async function api(action,extra={}){if(demo)return sandbox(action,extra);if(!token)throw Error('Inicia sesión');let session=token,gameId=id;let r=await fetch(cfg.url+'/functions/v1/trywin',{method:'POST',headers:{apikey:cfg.pub,Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({action,id,...extra})});let d=await r.json();if(session!==token||gameId!==id)throw Error('Sesión cambiada');if(r.status===401){logout();throw Error('Sesión vencida. Vuelve a entrar.')}if(!r.ok)throw Error(d.error||'Acceso rechazado');return d}async function create(){await run(async()=>{let d=await api('create',{title:$('title').value});v=null;id=d.id;localStorage.setItem(userKey,id);await refresh()})}async function join(){await run(async()=>{let d=await api('join',{invite:$('invite').value.trim()});v=null;id=d.id;localStorage.setItem(userKey,id);await refresh()})}async function refresh(){if(!demo&&(!token||!id)||busy)return;await run(async()=>{let next=await api('view');if(v&&v.revision>=next.revision&&v?.title===next.title)return;if(v?.state&&next.state&&v.revision!==next.revision&&next.actor!==null&&next.state.phase!==v.state.phase){panel=({3:0,4:3,5:4,6:2,7:2})[next.state.phase]??panel}if(!v?.state&&next.state){opened=next.gm;overview=false;hex=next.state.f[next.actor??0].capital;unitChoice='';panX=panY=0;}v=next;draw()})}async function issueOrder(action,args={},nation){if(busy)return;busy=true;try{await run(async()=>{await api(action,{args,nation,revision:v.revision,request:crypto.randomUUID()})})}finally{busy=false;let msg=$('status').textContent;await refresh();if(msg!=='Conectado'){$('status').hidden=false;$('status').textContent=msg}}}
let demo=null,role=0,rev=0,panel=0;
const phases=['','Liquidación','Noticias','Administración','Investigación','Diplomacia','Órdenes','Resolución','Cierre'];
const resources=['MAT','SUM','ENE','CRE'],families=['Materiales','Suministros','Energía','Comercio'];
function lobby(){
 $('auth').hidden=true;$('lobby').hidden=false;$('online').hidden=!!demo;
 $('tutorial').innerHTML=demo?'PRÁCTICA · Sin guardar <select aria-label="Rol" onchange="switchRole(+this.value)">'+['GM',...names].map((n,i)=>'<option value="'+(i-1)+'" '+((role??-1)===i-1?'selected':'')+'>'+n+'</option>').join('')+'</select>':'';
}
async function switchRole(i){overview=false;opened=i<0;role=i<0?null:i;v=null;panel=0;lobby();await refresh()}
async function practice(drill=false){demo=simulate(null,null,'fresh',{});if(drill){demo.phase=6;demo.h[133].owner=1;demo.f[0].units.forEach(a=>a.hex=132);demo.f[1].units[0].hex=133}await switchRole(0);if(drill){panel=2;opened=true;focusHex(132)}}
function sandbox(action,x){
 if(action==='view')return {actor:role,gm:role===null,title:'Academia de soberanía',revision:rev,state:simulate(demo,role,'view',{}),taken:[0,1]};
 demo=simulate(demo,role,action,x.args);rev++;return {};
}
const button=(label,action,args={},disabled=false)=>'<button '+(disabled?'disabled':'')+' onclick="issueOrder(\''+action+'\','+esc(JSON.stringify(args))+')">'+esc(label)+'</button>';
let overview=false,opened=false;
function togglePanel(j){opened=j===undefined?!opened:!(opened&&panel===j);if(j!==undefined)panel=j;draw()}
let unitChoice='',panX=0,panY=0,zoom=1.55,moved=false,layer=false;
function focusHex(j){if(moved)return;overview=false;hex=j;panX=panY=0;draw()}
function scaleBy(m){overview=false;zoom=Math.min(4,Math.max(.6,zoom*m));draw()}
function draw(){
 const {state:s,actor:i,gm}=v;
 $('game').innerHTML='<h2>'+esc(v.title)+'</h2>';
 if(!s){$('rail').innerHTML='';$('actions').hidden=false;$('map').innerHTML='';$('actions').innerHTML='<h2>Elige nación</h2>'+names.map((n,j)=>'<button '+(v.taken.includes(j)?'disabled':'')+' onclick="issueOrder(\'claim\',{},'+j+')">'+n+'</button>').join('');return}
 let f=s.f[i],h=s.h[hex],r=simulate(s,i,'report',{}),{catalog,e,ability,gear,mods}=r;
 $('game').innerHTML+='<small>'+ (gm?'DIRECCIÓN GM':names[i])+'　/　T'+s.turn+'　/　'+s.phase+' · '+phases[s.phase]+'　·　R'+v.revision+'</small>';
 if(f)$('game').innerHTML+='<div class="stats">'+resources.map((n,j)=>'<article><small>'+n+'</small><b>'+f.r[j]+'</b>+'+e.p[j]+' / −'+e.u[j]+'</article>').join('')+'</div><p>Desarrollo '+r.de.toFixed(2)+' · NT '+f.nt+' · '+f.units.length+' unidades · '+s.h.filter(x=>x.owner===i).length+' territorios</p>';
 const modern=s.h.length===304,cols=modern?16:15,rows=modern?19:14;
 const dx=43.30127,dy=37.5,mw=(cols+.5)*dx,mh=(rows-1)*dy+50;
 const center=j=>[dx*(.5+j%cols+.5*(Math.floor(j/cols)%2)),25+Math.floor(j/cols)*dy];
 const [cx,cy]=center(hex),palette=['#ce6633','#326697','#9e3546','#427d64','#9363a8','#ad8331','#027c8c','#a24e6d','#716242','#69803b','#5951a1','#2c8384','#8d5742','#536692','#a34331'];
 const units=gm?s.f.flatMap((y,k)=>y.units.map(a=>({...a,nation:k}))):[...f.units.map(a=>({...a,nation:i})),...(s.contacts||[])];
 const verts=[[0,-25],[dx/2,-12.5],[dx/2,12.5],[0,25],[-dx/2,12.5],[-dx/2,-12.5]];
 const mini=[],edges=[],labels=[];
 const tiles=s.h.map((x,j)=>{
 const stack=units.filter(a=>a.hex===j),n=stack.length,capital=s.f.findIndex(a=>a.capital===j),[X,Y]=center(j),land=x.terrain!=='Mar';
 const owner=x.occupation??x.owner,color=palette[owner],odd=Math.floor(j/cols)%2;
 const surf=({Mar:'#20506b',Bosque:'#5c8166',Costa:'#c1b47a','Montaña':'#958575',Llanura:'#91a675'})[x.terrain];
 const marker=x.canal?'⇅':x.port?'⚓':x.terrain==='Montaña'?'▲':x.terrain==='Bosque'?'♠':'';
 if(land)mini.push('<circle cx="'+X+'" cy="'+Y+'" r="24" fill="'+surf+'"/>');if(color){
 const nb=[j-cols+odd,j+1,j+cols+odd,j+cols+odd-1,j-1,j-cols+odd-1];
 nb.forEach((k,l)=>{if(Math.abs(j%cols-k%cols)<2&&(s.h[k]?.occupation??s.h[k]?.owner)===owner)return;
 const [a,b]=verts[l],[c,d]=verts[(l+1)%6];edges.push('<path d="M'+(X+a)+' '+(Y+b)+'l'+(c-a)+' '+(d-b)+'" stroke="'+color+'" stroke-width="1.7"/>')});
 mini.push('<circle cx="'+X+'" cy="'+Y+'" r="18" fill="'+color+'"/>')
 }
 const txt=capital>=0?'★ '+names[capital]:x.canal?'Canal':marker;
 if(txt||n)labels.push('<g transform="translate('+X+' '+Y+')">'+(n?'<rect x="-13" y="-8" width="26" height="13" rx="2" fill="#102328" stroke="#ffe4a5"/><path d="M-10 -5h9v7h-9zM-10 -5l9 7m0 -7l-9 7" fill="none" stroke="#e6cf9d" stroke-width=".85"/><text x="6" y="1.5" fill="white" font-size="8">'+n+'</text>':'')+(txt?'<text class="label" y="'+(n?14:3)+'" font-size="'+(capital>=0?9:8)+'">'+txt+'</text>':'')+'</g>');
 return '<g onclick="focusHex('+j+')" transform="translate('+X+' '+Y+')"><title>'+esc(x.name)+' · '+x.terrain+' · '+(names[owner]||'Neutral')+'</title><polygon points="'+verts.join(' ')+'" fill="'+(color&&!layer?color:surf)+'" fill-opacity="'+1+'" stroke="#203d40" stroke-opacity="'+(layer?.15:.38)+'" stroke-width=".55"/>'+(zoom>2&&!n&&!txt?'<text y="3" font-size="7">'+j+'</text>':'')+'</g>'
 }).join('');
 let lines=s.orders.map(o=>{
 let u=s.f[o.nation].units.find(a=>o.ids.includes(a.id));if(!u)return '';
 const path=[u.hex,...o.path].map(j=>center(j).join(',')).join(' ');
 return '<polyline points="'+path+'" fill="none" stroke="#122b30" stroke-width="4"/><polyline points="'+path+'" fill="none" stroke="'+(o.attack?'#fb6340':'#ffdc77')+'" stroke-dasharray="5 2" stroke-width="2.6"/>'
 }).join('');
 const bg='<rect width="'+mw+'" height="'+mh+'" fill="#14364c"/>';
 const region=names[h.occupation??h.owner]||'Neutral';
 const controls='<button onclick="focusHex('+(f?.capital??s.f[0].capital)+')">★ Capital</button><button onclick="overview=true;draw()">Mundo</button><button aria-label="Acercar" onclick="scaleBy(1.3)">＋</button><button aria-label="Alejar" onclick="scaleBy(.77)">−</button><button onclick="layer=!layer;draw()">'+(layer?'Político':'Relieve')+'</button><button onclick="focusHex(hex)">Centrar</button>';
 const focus='<path d="M'+verts.map(([x,y])=>[cx+x,cy+y].join(' ')).join('L')+'Z" stroke="#172628" stroke-width="3" fill="none"/>';
 $('map').innerHTML='<div class="toolbar">'+controls+'</div><svg id="atlas" xmlns="http://www.w3.org/2000/svg" aria-label="Mapa de campaña">'+bg+tiles+'<g pointer-events="none">'+edges.join('')+lines+focus+focus.replace('#172628','#ffe07e').replace('width="3"','width="1.8"')+labels.join('')+'</g></svg><div class="place"><small>REGIÓN '+hex+'　/　'+region+'</small><b>'+esc(h.name)+'</b>'+h.terrain+(h.port?' · Puerto':'')+(h.base?' · Base aérea':'')+(h.canal?' · Paso interoceánico':'')+'<div>'+h.build.map(([k,l])=>families[k]+' '+(l+1)).join(' · ')+'</div></div><svg id="mini" aria-label="Minimapa" viewBox="0 0 '+mw+' '+mh+'">'+bg+mini.join('')+'<rect id="lens" fill="#fff4bf22" stroke="#17292a" stroke-width="10"/><circle cx="'+cx+'" cy="'+cy+'" r="15" stroke="white" stroke-width="8" fill="#1d2727"/></svg>';
 const svg=$('atlas');let drag,ratio;
 function camera(){
 const width=svg.clientWidth||900,height=svg.clientHeight||600;
 ratio=overview?Math.max(mw/width,mh/height):Math.min(565/width,425/height)*1.55/zoom;
 const w=width*ratio,H=height*ratio,X=(overview?mw/2:cx+panX)-w/2,Y=(overview?mh/2:cy+panY)-H/2;
 svg.setAttribute?.('viewBox',[X,Y,w,H].join(' '));
 Object.entries({x:X,y:Y,width:w,height:H}).forEach(([k,v])=>$('lens').setAttribute?.(k,v))
 }
 camera();if(typeof window!=='undefined')window.onresize=camera;
 $('mini').onclick=a=>{const b=$('mini').getBoundingClientRect();const X=(a.clientX-b.left)*mw/b.width,Y=(a.clientY-b.top)*mh/b.height;let best=0,min=Infinity;for(let j=0;j<s.h.length;j++){let [x,y]=center(j),d=Math.hypot(x-X,y-Y);if(d<min){min=d;best=j}}focusHex(best)};
 svg.onpointerdown=a=>{drag=[a.clientX,a.clientY,panX,panY];moved=false};
 svg.onpointermove=a=>{if(!drag||!a.buttons||overview)return;let dx=a.clientX-drag[0],dy=a.clientY-drag[1];if(Math.hypot(dx,dy)<5)return;moved=true;svg.setPointerCapture(a.pointerId);panX=Math.max(-cx,Math.min(mw-cx,drag[2]-dx*ratio));panY=Math.max(-cy,Math.min(mh-cy,drag[3]-dy*ratio));camera()};
 svg.onpointerup=svg.onpointercancel=()=>{drag=null;setTimeout(()=>moved=false,60)};
 svg.onwheel=a=>{a.preventDefault();scaleBy(a.deltaY<0?1.12:.89)};
 const reports='<details><summary>Partes de combate · '+(s.battles||[]).length+'</summary>'+(s.battles||[]).map(b=>'<p><button onclick="focusHex('+b.hex+')">T'+b.turn+' · #'+b.hex+'</button> '+esc(b.text)+'</p>').join('')+'</details>';
 let out=$('actions');out.hidden=!opened;
 const tabs=gm?['Consola GM']:['Industria','Reclutar','Fuerzas','Desarrollo','Diplomacia'];
 const icons=gm?['M4 19h16M5 16V9l4 3 3-8 3 8 4-3v7Z']:['M3 20V9l6 4V9l6 4V4h4l2 16ZM7 17h2m3 0h2','M12 3v18M3 12h18M4 4h16v16H4Z','M4 4l8 5 8-5v6l-8 5-8-5ZM4 15l8 5 8-5','M9 3h6m-5 1v6L4 20h16l-6-10V4M8 15h8','M12 2a10 10 0 1 0 .01 0ZM2 12h20M12 2Q3 12 12 22Q21 12 12 2'];
 $('rail').innerHTML=tabs.map((n,j)=>'<button class="'+(opened&&(gm||j===panel)?'on':'')+'" onclick="togglePanel('+(gm?'':j)+')"><svg viewBox="0 0 24 24"><path d="'+icons[j]+'"/></svg>'+n+'</button>').join('');
 const close='<button class="close" aria-label="Cerrar panel" onclick="togglePanel()">×</button>';
 if(gm){
 out.innerHTML=close+'<h2>Consola del GM</h2>'+(demo?'Cambia el rol para dar órdenes de jugador.':'<details><summary>Invitación privada</summary>'+esc(v.invite)+'</details>')+'<p>'+v.taken.filter(x=>x>=0).length+' naciones asignadas · '+s.orders.length+(s.orders.length===1?' orden':' órdenes')+'</p><button class="gold" onclick="if(confirm(\'¿Avanzar a '+phases[s.phase%8+1]+'?\'))issueOrder(\'advance\')">Avanzar fase</button>'+reports+'<details open><summary>Situación nacional</summary>'+s.f.map((a,j)=>'<p><button onclick="focusHex('+a.capital+')">'+names[j]+'</button> '+(v.taken.includes(j)?'Asignada':'Libre')+' · NT '+a.nt+' · '+a.units.length+' uds.<br>'+a.r.join(' / ')+'</p>').join('')+'</details><details><summary>Órdenes</summary>'+s.orders.map(o=>names[o.nation]+' · '+(o.attack?'Asalto':'Marcha')+' · '+o.path.join(' → ')).join('<br>')+'</details><details><summary>Bitácora</summary>'+s.log.slice(0,40).map(esc).join('<br>')+'</details>';return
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
 out.innerHTML=close+content+reports
}
setInterval(()=>{if(!demo&&!document.hidden&&v)refresh()},15000);
if(sessionStorage.twSession){({token,userKey}=JSON.parse(sessionStorage.twSession));id=localStorage.getItem(userKey);lobby();if(id)refresh()}
fetch(cfg.url+'/functions/v1/trywin').then(r=>r.json()).then(d=>$('health').textContent=d.ready?'● Servidor conectado':'Servidor sin confirmar').catch(()=>$('health').textContent='Sin conexión al servidor')