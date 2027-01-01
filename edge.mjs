import engine from './server/engine.cjs';
const url=Deno.env.get('SUPABASE_URL'),key=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'),pub=Deno.env.get('SUPABASE_ANON_KEY');
async function db(path,method='GET',body){let r=await fetch(url+'/rest/v1/trywin_games'+path,{method,headers:{apikey:key,...(key.startsWith('eyJ')?{Authorization:'Bearer '+key}:{}),'Content-Type':'application/json',Prefer:'return=representation'},body:body===undefined?undefined:JSON.stringify(body)});if(!r.ok)throw Error('Error de persistencia');return r.json()}
const uuid=v=>typeof v==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);

const send=(status,data)=>Response.json(data,{status,headers:{'Cache-Control':'no-store','Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'authorization,apikey,content-type','Access-Control-Allow-Methods':'GET, POST, OPTIONS'}});
Deno.serve(async req=>{
try{
if(req.method==='OPTIONS')return send(200,{});
if(req.method==='GET'){await db('?select=revision&limit=0');return send(200,{ready:true})}
if(req.method!=='POST')return send(405,{});
let token=req.headers.get('authorization');
if(!token?.startsWith('Bearer '))return send(401,{});
let auth=await fetch(url+'/auth/v1/user',{headers:{apikey:pub,Authorization:token}});
if(!auth.ok)return send(401,{});
let user=await auth.json();
if(!uuid(user.id)||user.is_anonymous)return send(403,{});
let raw=await req.text();
if(raw.length>16000)return send(413,{});

let b=JSON.parse(raw),uid=user.id;

if(typeof b?.action!=='string'||['fresh','profiles','previewBattle','report'].includes(b.action)) return send(400,{error:'Orden inválida'});

if(b.action==='create'){if(b.size!=null&&(!Number.isInteger(b.size)||(b.size<11&&!(b.narrative===true&&b.size===5))||b.size>15))return send(400,{error:'Plazas inválidas'});let g=(await db('','POST',{owner:uid,title:String(b.title||'Trywin').slice(0,80),state:{...engine(null,null,'fresh',{size:15,narrative:b.narrative===true}),waiting:true,slots:b.size??15}}))[0];
return send(200,{id:g.id,invite:g.invite})}if(b.action==='join'){if(!uuid(b.invite))return send(400,{});
let g=(await db('?invite=eq.'+b.invite))[0];
if(!g)return send(404,{});
if(!!g.state.fronts!==(b.narrative===true))return send(409,{error:'Abre el enlace en la edición de origen'});
if(g.owner===uid||Object.hasOwn(g.members,uid))return send(200,{id:g.id});
if(g.state.waiting===false)return send(409,{error:'La partida ya empezó'});
if(Object.values(g.members).filter(x=>x>=0).length>=(g.state.slots||g.state.f.length))return send(409,{error:'Partida llena'});
let members={...g.members,[uid]:-1};
let rows=await db('?id=eq.'+g.id+'&revision=eq.'+g.revision,'PATCH',{members,revision:g.revision+1});
return send(rows.length?200:409,rows.length?{id:g.id}:{error:'Reintenta'})}if(!uuid(b.id))return send(400,{});
let g=(await db('?id=eq.'+b.id))[0];
if(!g||g.owner!==uid&&!Object.hasOwn(g.members,uid))return send(403,{});
if(!!g.state.fronts!==(b.narrative===true))return send(409,{error:'Partida de otra edición'});
let gm=g.owner===uid,actor=gm?null:g.members[uid];
if(b.action==='view')return send(200,{revision:g.revision,gm,actor,waiting:g.state.waiting,slots:g.state.slots,size:g.state.f.length,title:g.title,invite:gm?g.invite:undefined,taken:Object.values(g.members),state:g.state.waiting||actor===-1?null:engine(g.state,actor,'view',{})});
if(!uuid(b.request))return send(400,{error:'ID de operación requerido'});
let receipt=uid+':'+b.request;
if(Object.hasOwn(g.receipts,receipt))return send(200,{ok:true,duplicate:true});
if(b.revision!==g.revision)return send(409,{error:'Estado cambiado, actualiza'});
let patch={revision:g.revision+1,receipts:{...g.receipts,[receipt]:true}};
if(b.action==='start'){
 if(!gm||!g.state.waiting)return send(403,{error:'Inicio no disponible'});
 const active=Object.values(g.members).filter(i=>i>=0);
 if(!active.length)return send(400,{error:'Falta al menos una nación'});
 const s=engine(null,null,'fresh',{size:15,narrative:!!g.state.fronts});
 s.slots=g.state.slots;s.waiting=false;
 s.f.forEach((f,i)=>{
  if(active.includes(i))return;
  const h=s.h[f.capital];Object.assign(h,{owner:null,base:false,build:[],name:'Distrito '+h.id});
  f.inactive=true;f.units=[];f.r=[0,0,0,0];f.capital=null;delete f.mission
 });
 patch.state=s;
}else if(b.action==='claim'){
 if(g.state.waiting===false||Object.values(g.members).filter(x=>x>=0).length>=(g.state.slots||g.state.f.length))return send(409,{error:'Selección cerrada'});
 if(gm||actor!==-1||!Number.isInteger(b.nation)||b.nation<0||b.nation>=g.state.f.length||Object.values(g.members).includes(b.nation))return send(403,{error:'Nación no disponible'});
patch.members={...g.members,[uid]:b.nation}}else{if(g.state.waiting)return send(409,{error:'El GM todavía no ha iniciado la partida'});if(actor===-1)return send(403,{});
patch.state=engine(g.state,actor,b.action,b.action==='requestVerdict'?{...b.args,code:crypto.randomUUID()}:b.args||{})}let rows=await db('?id=eq.'+g.id+'&revision=eq.'+g.revision,'PATCH',patch);
return send(rows.length?200:409,rows.length?{ok:true}:{error:'Conflicto de versión, actualiza'})
}catch(e){return send(400,{error:e instanceof TypeError?'Solicitud inválida':String(e.message).slice(0,160)})}
});
