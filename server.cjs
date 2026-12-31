const http=require('node:http'),fs=require('node:fs');
const url=process.env.SUPABASE_URL,pub=process.env.SUPABASE_PUBLISHABLE_KEY;
if(!url||!pub?.startsWith('sb_publishable_'))throw Error('Revisa URL y clave pública');
const endpoint=url+'/functions/v1/trywin';
const headers={apikey:pub,'Content-Type':'application/json'};
http.createServer(async(req,res)=>{
  const send=(status,body,type='application/json')=>{
    res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY'});
    res.end(body);
  };
  try{
    const path=req.url.split('?')[0];
    if(req.method==='GET'){
      if(path==='/volna.webp')return send(200,fs.readFileSync(__dirname+'/public/volna.webp'),'image/webp');
      if(path==='/config')return send(200,JSON.stringify({url,pub}));
      if(['/client.js','/sim.js','/style.css'].includes(path))return send(200,fs.readFileSync(__dirname+'/public'+path),path.endsWith('.css')?'text/css':'text/javascript; charset=utf-8');
      if(path==='/'||path==='/local.html')return send(200,fs.readFileSync(__dirname+'/public/'+(path==='/'?'index.html':'local.html')),'text/html; charset=utf-8');
    }
    if(req.method!=='POST'||path!=='/api')return send(404,'{}');
    let body='';
    req.setEncoding('utf8');
    for await(const chunk of req){body+=chunk;if(body.length>16000)return send(413,'{}')}
    const r=await fetch(endpoint,{method:'POST',headers:{...headers,Authorization:req.headers.authorization||''},body,signal:AbortSignal.timeout(20000)});
    return send(r.status,JSON.stringify(await r.json()));
  }catch{return send(502,'{"error":"Servicio temporalmente inaccesible"}')}
}).listen(process.env.PORT||8080,'0.0.0.0');
async function check(){
  const ready=await fetch(endpoint,{headers});
  const denied=await fetch(endpoint,{method:'POST',headers,body:'{}'});
  console.log('TRYWIN DB',ready.status,(await ready.json()).ready,'anonymous',denied.status);
}
check().catch(()=>console.warn('Verificar conexión con Supabase'));
