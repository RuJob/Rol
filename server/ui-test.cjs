const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--no-sandbox']});
try{
for(const width of [390,1280]){
const p=await b.newPage({viewport:{width,height:840}});p.setDefaultTimeout(2500);
const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.route('https://**',r=>r.fulfill({json:{ready:true}}));
await p.goto('file://'+require('path').resolve('docs/index.html'));
const click=name=>p.getByRole('button',{name,exact:true}).click();
await click('Probar una partida');console.log(await p.locator('#status').innerText(),errors);
assert.equal(await p.locator('[data-region]').count(),210);
await click('Reclutar');await p.locator('#actions details button').first().click();
assert.match(await p.locator('#game').textContent(),/5 unidades/);
for(let n of ['Fuerzas','Desarrollo','Diplomacia','Industria'])await click(n);
await p.locator('#tutorial select').selectOption('-1');p.on('dialog',d=>d.accept());await click('Avanzar fase');
assert.match(await p.locator('#game').textContent(),/Investigación/i);
assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
await click('Salir');assert.deepEqual(errors,[]);console.log('PASS',width)
}
}finally{await b.close()}
})()
