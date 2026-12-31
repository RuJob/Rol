const landTypes={
 Llanura:['Llanura','#c7d49b','1 PM · Terreno abierto'],
 Bosque:['Bosque','#79a082','2 PM · Defensa +2'],
 Montaña:['Montaña','#b8aaa2','3 PM · Defensa +4'],
 Árida:['Tierras áridas','#e0b979','2 PM · Terreno seco'],
 Ruinas:['Ruinas de la Gran Ruptura','#aa9cc4','2 PM · Explorar da 40 CRE adicionales'],
 Costa:['Costa','#ebd49f','1 PM · Conexión marítima'],
 Mar:['Mar','#408aa5','Solo tránsito naval o aéreo']
};
function kind(h){return h.terrain==='Mar'&&h.name.startsWith('Lago ')?'Lago':landTypes[h.terrain][0]}
const outlines=(()=>{
 const parts=provinces.vertices.map(([x,y,u,v],idx)=>{
 const len=Math.hypot(u-x,v-y),n=Math.max(1,Math.floor(len/2.3)),points=[];
 let seed=idx+11;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296-.5);
 const bend=rand()*3.2;
 for(let k=0;k<=n;k++){
 const t=k/n,z=(x===u&&(x===0||x===720)||y===v&&(y===0||y===560))?0:
 Math.min(1,len/24)*Math.sin(t*Math.PI)*(bend+rand()*1.75+Math.sin(10*t)*.78);
 points.push([(x+(u-x)*t-(v-y)*z/len).toFixed(2),(y+(v-y)*t+(u-x)*z/len).toFixed(2)].join(','))
 }
 return points
 });
 return provinces.loops.map(edges=>'M'+edges.flatMap(n=>(n<0?[...parts[-n-1]].reverse():parts[n-1]).slice(0,-1)).join('L')+'Z')
})();
function provincePanel(s,h,near,center){
 const [x,y]=center(h.id);
 const directions=['E','SE','S','SO','O','NO','N','NE'];
 const d=j=>{const [u,v]=center(j);return (Math.round(Math.atan2(v-y,u-x)*4/Math.PI)+8)%8};
 const links=[...near].sort((a,b)=>d(a)-d(b)).map(j=>{
 const b=s.h[j],t=landTypes[b.terrain];
 return '<button data-neighbor="'+j+'" onclick="focusHex('+j+')" title="'+esc(b.name)+' · '+t[2]+'"><i style="background:'+t[1]+'"></i>'+directions[d(j)]+' · '+j+' '+(b.terrain==='Ruinas'?'Ruinas':kind(b))+'</button>'
 }).join('');
 return '<div class="vicinity"><div>'+landTypes[h.terrain][2]+'</div><small>REGIONES VECINAS · '+near.length+'</small><div class="links">'+links+'</div></div>'
}
function mapProvince(x,j,{s,center,palette,units,neighbors,mini,edges,labels}){
 const [X,Y]=center(j),sea=x.terrain==='Mar',owner=x.occupation??x.owner;
 const capital=s.f.findIndex(y=>y.capital===j),n=units.filter(a=>a.hex===j).length;
 const near=neighbors.includes(j)&&!overview,selected=j===hex;
 const fill=x.rebel!=null?'#b94248':sea?(x.name.startsWith('Lago')?'#4688a2':'#286786'):owner!=null&&!layer?palette[owner]:layer?landTypes[x.terrain][1]:['#f4edd9','#eee8d4','#ede4ca','#f7f0dc'][j%4];
 const ink=owner!=null&&!layer||sea?'#fff7db':'#25363c';
 const path=outlines[j];
 if(!sea)mini.push('<path d="'+path+'" fill="'+(palette[owner]||'#e3d8b5')+'" stroke="#485a59" stroke-width=".7"/>');
 if(near)edges.push('<path d="'+path+'" fill="#ffdf7726" stroke="#986f31" stroke-width="1.15"/>');
 const pin=x.rebel!=null?'! '+j:capital>=0?'★ '+j:owner!=null&&owner===v.actor?'⚑ '+j:''+j;
 const terrain=x.terrain==='Ruinas'?'Ruinas':x.terrain==='Árida'?'Árida':kind(x);
 let label='<text y="3" fill="'+ink+'" font-size="'+(capital>=0?9:8)+'">'+pin+'</text>';
 if((near||selected)&&!overview)label+='<text y="11" class="label" font-size="6">'+terrain+'</text>';
 if(n)label+='<rect x="-10" y="-13" width="20" height="9" rx="2" fill="#13292c" stroke="#ffdf80" stroke-width=".6"/><text fill="#fff" y="-6" font-size="6">▣ '+n+'</text>';
 else if(layer&&!sea&&!overview)label+='<g transform="translate(0,-8) scale(.45)">'+decoration(x,j)+'</g>';
 if(capital>=0&&!overview&&!near)label+='<text class="label" y="'+(selected?19:12)+'" font-size="7">'+names[capital]+'</text>';
 if(demo?.drill===j)label+='<circle r="15" fill="none" stroke="#ec6148" stroke-dasharray="3 1"/>';
 labels.push('<g transform="translate('+X+' '+Y+')">'+label+'</g>');
 return '<g data-region="'+j+'" onclick="focusHex('+j+')"><title>'+esc(x.name)+' · '+kind(x)+' · '+(names[owner]||'Neutral')+'</title><path d="'+path+'" fill="'+fill+'" stroke="'+(sea?'#49829a':'#334549')+'" stroke-width="'+(sea?.45:1)+'" stroke-linejoin="round"/></g>'
}
