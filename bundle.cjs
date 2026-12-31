const fs=require('node:fs');
const read=p=>fs.readFileSync(p,'utf8');
process.stdout.write('const engine='+read('server/engine.cjs').replace('module.exports=','')+';\n'+read('edge.mjs').split('\n').slice(1).join('\n'));
