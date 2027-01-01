import pathlib,sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.webkit.launch() if sys.argv[1]=='webkit' else p.chromium.launch(executable_path=sys.argv[1],args=['--no-sandbox'])
 for w,h in [(390,844),(1366,900)]:
  t=b.new_page(viewport={'width':w,'height':h},is_mobile=w<500,has_touch=True)
  t.set_default_timeout(3000)
  errors=[]
  t.on('pageerror',lambda e:errors.append(str(e)))
  t.on('dialog',lambda d:d.accept())
  t.route('**/*',lambda r:r.continue_() if r.request.url.startswith('file:') else r.abort())
  t.goto(pathlib.Path('docs/renacimiento/index.html').resolve().as_uri())
  def tap(n):
   t.get_by_role('button',name=n,exact=True).tap()
   assert not errors, errors
   assert t.evaluate('document.body.scrollWidth<=innerWidth')
  t.evaluate("""() => {
   window.requests=[]
   window.fetch=async(url,opts)=>{
    const body=JSON.parse(opts.body)
    requests.push([url,body.action,body.invite,body.narrative])
    const data=url.includes('/token?')?{access_token:'mock',expires_in:3600,user:{id:'test'}}:
     body.action==='join'?{error:'Invitación caducada'}:{}
    return new Response(JSON.stringify(data),{status:data.error?400:200})
   }
   pendingInvite=parseInvite(gameURL+'#invite=11111111-1111-1111-1111-111111111111')
   $('email').value='test@example.invalid'
   $('password').value='prueba-local'
  }""")
  t.evaluate('login(true)')
  assert t.evaluate('new URL(requests[0][0]).searchParams.get("redirect_to")===gameURL')
  t.evaluate('login(false)')
  assert t.evaluate('requests[2][1]==="join" && requests[2][2]===pendingInvite && requests[2][3]===true')
  t.evaluate('logout()')
  t.reload()
  tap('Ensayar una batalla')
  for player,n in [('Helion','Meridian'),('Meridian','GM')]:
   t.locator('.war textarea').fill('Secreto '+player)
   tap('Enviar estrategia')
   tap('Continuar como '+n)
   if n!='GM':assert 'Secreto Helion' not in t.locator('#actions').inner_text()
  tap('Consultar a ASTRA · IA local')
  t.wait_for_function("document.querySelector('#astra').textContent.length>0")
  assert 'no disponible' in t.locator('#astra').inner_text()
  t.evaluate("""window.LanguageModel={availability:async()=>'available',create:async()=>({prompt:async()=>JSON.stringify({bandos:[0,1].map(i=>({notas:[1,1,2,2,1],motivo:'<b>simulado</b>'}))}),destroy(){}})}""")
  tap('Consultar a ASTRA · IA local')
  t.wait_for_function("document.querySelector('#astra').textContent.includes('7/10')")
  assert '7/10' in t.locator('#astra').inner_text() and not t.locator('#astra b').count()
  tap('Revisar notas locales')
  assert t.locator('#applyBattle').count()==1 and t.evaluate('demo.fronts.length')==1
  t.evaluate('showBattle(1)')
  assert t.get_by_label('Evaluación de Helion').input_value()=='7'
  t.get_by_text('Ensayar consulta a Astra').tap()
  t.get_by_label('Propuesta JSON').fill('{"grades":{"0":9,"1":3},"reason":"Dictamen de prueba","bulletin":"Provisional","finish":true}')
  tap('Usar como borrador')
  assert t.locator('#applyBattle').count()==1 and t.evaluate('demo.fronts.length')==1
  t.get_by_label('Evaluación de Meridian').fill('10')
  assert not t.locator('#applyBattle').count()
  t.get_by_label('Evaluación de Helion').fill('0')
  t.get_by_label('Justificación del GM · privada').fill('Evaluación privada del GM')
  t.get_by_label('Crónica pública opcional').fill('Cae el telón')
  tap('Previsualizar resolución')
  assert t.evaluate('demo.fronts.length')==1
  tap('Confirmar resolución')
  assert t.evaluate('demo.fronts.length')==0
  assert 'Se mantiene' in t.locator('.war').inner_text()
  assert 'Cae el telón' in t.locator('.war').inner_text()
  print('PASS',w,'private strategies, GM, fallback + simulated model, preview, resolution',flush=True)
  t.close()
