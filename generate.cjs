const fs=require('fs')
let src=fs.readFileSync('server/engine.cjs','utf8').replace('module.exports=', 'const simulate=')
.replace("if(action==='fresh'){", "if(action==='report')return {available,effects,targetSize,eligible,connected,unitUp,route,neighbors,cost,mp,domain,supplied,members,catalog,gear,mods,industry,family,ability,passive,activeCosts,cooldown,buildCost,space,slots,e:econ(nation),de:de(nation)};if(action==='fresh'){")
fs.writeFileSync('public/sim.js',src)
