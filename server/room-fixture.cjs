// Local fixture used only by browser.py. Identity and persistence are simulated.
let handler,row
global.Deno={env:{get:()=> 'mock'},serve:fn=>handler=fn};
global.fetch=async (url,opts)=>{
 if(url.endsWith('/user'))return Response.json({id:opts.headers.Authorization.slice(7)});
 const body=opts.body&&JSON.parse(opts.body);
 if(opts.method==='POST')row={...body,id:crypto.randomUUID(),invite:crypto.randomUUID(),members:{},receipts:{},revision:0};
 if(opts.method==='PATCH')Object.assign(row,body);
 return Response.json(row?[row]:[]);
};
(async()=>{
 await import('../edge.mjs')
 for await(const line of require('readline').createInterface({input:process.stdin})){
 const {token,body}=JSON.parse(line)
 const r=await handler(new Request('https://mock',{method:'POST',body,headers:{authorization:token}}))
 console.log(JSON.stringify({status:r.status,body:await r.text()}))
 }
})()
