from playwright.sync_api import sync_playwright
import pathlib,sys,re
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=sys.argv[1] if len(sys.argv)>1 else None,args=['--no-sandbox'])
 for w,h in [(390,844),(1366,900)]:
  t=b.new_page(viewport={'width':w,'height':h},is_mobile=w<500,has_touch=True)
  t.set_default_timeout(2200)
  errors=[]
  t.on('pageerror',lambda e:errors.append(str(e)))
  t.on('dialog',lambda d:d.accept())
  t.route('**/*',lambda r:r.continue_() if r.request.url.startswith('file:') else r.abort())
  t.add_init_script('let seedTest=824;Math.random=()=>((seedTest=(Math.imul(1664525,seedTest)+1013904223)>>>0)/4294967296)')
  t.goto(pathlib.Path('docs/index.html').resolve().as_uri())
  def check():
   assert not errors,errors
   if t.locator('#status').is_visible(): assert not t.locator('#status').inner_text(),t.locator('#status').inner_text()
   assert t.evaluate('document.body.scrollWidth<=innerWidth')
  def tap(s):
   if s=='Fuerzas':
    if t.locator('.place').is_visible():s='Mover tropas'
    else:
     summary('Mis unidades');t.locator('#actions details').first.locator('button').first.tap();check();return
   if isinstance(s,str) and s in ['Industria','Economía','Territorios','Mi nación','Reclutamiento','Equipamiento','Vehículos','Aviación','Marítimo','Diplomacia','Comercio','Mercado','Habilidades nacionales','Consola GM']:
    if not t.locator('#drawer').is_visible():t.locator('#menuKey').tap()
    item=t.locator('#drawer button').filter(has_text=re.compile('^'+s+'$')).first
    if not item.is_visible():item.locator('../summary').tap()
   t.get_by_role('button',name=s,exact=True).first.tap()
   check()
  def summary(s):t.locator('summary:visible').filter(has_text=s).first.tap()
  def role(i):t.get_by_label('Rol',exact=True).select_option(str(i))
  def close():tap('Cerrar panel')
  def step():tap('Cerrar turno')
  def value(x):return t.evaluate(x)
  tap('Probar una partida')
  tap('Minimizar ▾');tap('Abrir ficha ▴')
  for x in ['Mi nación','Economía','Territorios','Equipamiento','Mercado']:tap(x);close()
  for x in ['Mundo','★ Capital','Acercar','Alejar','Relieve','Político']:tap(x)
  tap('Industria');summary('Materiales');tap(re.compile('^NT 1 ·'))
  assert value('demo.f[0].mission.done')
  tap('Reclutamiento');tap(re.compile('^Exploradores ·'))
  tap('Fuerzas');summary('Organización');t.locator('#group').fill('Norte');tap('Agrupar')
  assert value("demo.f[0].units[0].group")=='Norte'
  summary('Equipo ·');tap(re.compile('^Kit de protección'))
  assert value('demo.f[0].units[0].gear.length')==1
  tap('Habilidades nacionales');assert 'SIEMPRE ACTIVA' in t.locator('#actions').inner_text();assert not t.get_by_role('button',name='Activar',exact=True).count()
  role(0);tap('Diplomacia');tap('Acceso bilateral')
  role(1);tap('Diplomacia');tap('Aceptar')
  role(0);tap('Comercio');tap(re.compile('^Ofrecer'))
  role(1);tap('Comercio');tap('Comprar')
  tap('Mercado');summary('Publicar oferta');t.locator('#qty').fill('10');t.locator('#price').fill('25');tap('Publicar lote')
  role(0);tap('Mercado');tap('Comprar lote');assert not value('demo.market.length')
  role(0)
  t.locator('.place .links button').filter(has_text=re.compile('Llanura|Costa|Bosque|áridas|Ruinas')).first.tap()
  dest=value('hex');tap('Fuerzas');tap('Marchar');tap('Retirar esta orden')
  t.get_by_label('Cantidad para la marcha').select_option('3');tap('Marchar')
  assert value('demo.orders[0].ids.length')==3
  close();step()
  assert value('demo.f[0].units[0].hex')==dest

  assert value('demo.h[hex].owner')==0
  while value('demo.turn<9'):
   if value('demo.turn===4'):
    tap('✉ Crisis');assert 'protestas' in t.locator('#actions').inner_text();close()
   step()
  assert value('demo.h[hex].rebel')==0
  tap('✉ Rebelión');tap(re.compile('^Reintegrar'));assert value('demo.h[hex].owner')==0
  close();tap('Salir')
  tap('Ejercicio de combate')
  target=value('demo.drill')
  t.locator('#actions .links button').filter(has_text=re.compile('· '+str(target)+' ')).first.tap()
  tap('Asaltar');close();step();assert value('demo.battles.length')==1
  print('PASS',w,'orders, industry, gear, market, skills, trade, annexation, rebellion, recovery, combat',flush=True)
  t.close()
  # Controlled late-game fixture for equipment that cannot be recruited at NT 1.
  t=b.new_page(viewport={'width':w,'height':h},is_mobile=w<500,has_touch=True)
  t.set_default_timeout(2500)
  t.route('**/*',lambda r:r.continue_() if r.request.url.startswith('file:') else r.abort())
  t.on('pageerror',lambda e:errors.append(str(e)))
  t.goto(pathlib.Path('docs/index.html').resolve().as_uri())
  tap('Probar una partida')
  value("""()=>{let f=demo.f[0];f.r=[2000,1000,1000,5000];demo.h[f.capital].port=true;for(let h of demo.h.filter(x=>x.owner===null&&x.terrain!=='Mar').slice(0,4)){h.owner=0;h.build=[[0,0],[1,0]]};rev++;return refresh()}""")
  tap('Mercado');summary('Licencias');tap(re.compile('^Subir a NT 2'))
  assert value('demo.f[0].nt')==2
  tap('Vehículos');summary('Nivel 2');tap(re.compile('^Blindado ligero'))
  tap('Fuerzas');t.get_by_label('Unidad',exact=True).select_option(index=4)
  summary('Módulos');tap(re.compile('^Protección adicional'))
  assert value('demo.f[0].units[4].mods.length')==1
  value('()=>{demo.f[0].units=[];rev++;return refresh()}')
  for j in [21,27]:
   name,level=value('()=>simulate(demo,0,"report",{}).catalog['+str(j)+'].slice(1,3)')
   tap('Aviación' if j==21 else 'Marítimo')
   if level!=1:summary('Nivel '+str(level))
   tap(re.compile('^'+re.escape(name)+' ·'))
   assert value('demo.f[0].units.at(-1).c')==j
  print('PASS late-game fixture',w,flush=True)
  t.close()
 import subprocess,uuid,json
 proc=subprocess.Popen(['node','server/room-fixture.cjs'],stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True)
 def relay(r):
  if r.request.url.startswith('https://trywin.invalid/'):return r.fulfill(path='docs/'+r.request.url.split('/')[-1].split('?')[0])
  req=r.request
  if req.method=='OPTIONS':return r.fulfill(status=200,headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'})
  if '/auth/' in req.url:
   uid=str(uuid.uuid4());data={'status':200,'body':json.dumps({'user':{'id':uid},'access_token':uid})}
  elif req.method=='GET':data={'status':200,'body':'{"ready":true}'}
  else:
   proc.stdin.write(json.dumps({'token':req.headers['authorization'],'body':req.post_data})+'\n');proc.stdin.flush()
   data=json.loads(proc.stdout.readline())
  r.fulfill(**data,content_type='application/json',headers={'Access-Control-Allow-Origin':'*'})
 for who in ['gm','player']:
  t=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
  t.set_default_timeout(3500)
  t.on('pageerror',lambda e:errors.append(str(e)))
  t.route('**/*',relay)
  t.goto('https://trywin.invalid/index.html')
  t.locator('#email').fill(who+'@example.invalid');t.locator('#password').fill(str(uuid.uuid4()))
  tap('Registrarse' if who=='gm' else 'Entrar')
  if who=='gm':
   t.locator('#title').fill('Ensayo')
   tap('Crear como GM');summary('Invitación privada')
   code=value('v.invite');gm=t
  else:
   t.on('dialog',lambda d:d.accept())
   t.locator('#invite').fill('https://rujob.github.io/Rol/#invite='+code);tap('Unirse')
   summary('Helion');assert t.locator('#actions .profiles details').count()==15;tap('Elegir Helion')
   t.wait_for_function('v.actor===0');gm.evaluate('refresh()')
   gm.on('dialog',lambda d:d.accept())
   gm.get_by_role('button',name='Iniciar partida').tap()
   gm.wait_for_function('v.state?.turn===1');t.evaluate('refresh()')
   tap('Salas');tap('Reanudar');tap('Reclutamiento');tap(re.compile('^Exploradores ·'))
   t.wait_for_function('v.state.f[0].units.length===5')
   close();tap('Marcar listo');t.wait_for_function('v.state.f[0].ready')
   gm.evaluate('refresh()');assert gm.evaluate('v.state.f[0].units.length===5 && v.state.f[0].ready')
   gm.get_by_role('button',name='Cerrar turno',exact=True).tap()
   gm.wait_for_function('v.state.turn===2')
   t.evaluate('refresh()');assert value('v.state.turn===2 && !v.state.f[0].ready')
   tap('Economía');summary('Liquidación del turno 1')
   print('PASS simulated register, login, invite, claim, resume and GM refresh')
 proc.terminate()
