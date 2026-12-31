from playwright.sync_api import sync_playwright
import pathlib,sys,re
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=sys.argv[1] if len(sys.argv)>1 else None,args=['--no-sandbox'])
 for w,h in [(320,568),(390,844),(430,932),(1366,900)]:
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
   if s in ['Industria','Reclutar','Fuerzas','Desarrollo','Diplomacia','Consola GM'] and not t.locator('#drawer').is_visible(): t.locator('#menuKey').tap()
   t.get_by_role('button',name=s,exact=True).first.tap()
   check()
  def summary(s):t.locator('summary').filter(has_text=s).first.tap()
  def role(i):t.get_by_label('Rol',exact=True).select_option(str(i))
  def close():tap('Cerrar panel')
  def step():tap('Siguiente fase')
  def value(x):return t.evaluate(x)
  tap('Probar una partida')
  assert 'Materiales' in t.locator('.inventory').inner_text()
  tap('☰ Menú');assert t.locator('#drawer').is_visible()
  tap('☰ Menú');assert not t.locator('#drawer').is_visible()
  tap(re.compile('^Desglose'))
  assert '4/6' in t.locator('#actions').inner_text()
  close()
  cap=value('hex')
  dest=value("simulate(demo,0,'report',{}).neighbors(hex).find(j=>['Llanura','Costa','Bosque','Ruinas','Árida'].includes(demo.h[j].terrain)&&demo.h[j].owner===null)")
  print(w,cap,dest,flush=True)
  t.locator('[data-region="'+str(dest)+'"] path').tap()
  assert value('hex')==dest
  assert 'Sin industrias' in t.locator('.inventory').inner_text()
  tap('★ Capital')
  tap('Mover tropas')
  assert value('demo.turn')==1
  t.locator('[data-region="'+str(dest)+'"] path').tap()
  assert value('hex')==dest
  tap('Marchar')
  assert value('demo.orders.length')==1
  tap('Cerrar turno')
  assert value('demo.f[0].units.every(u=>u.hex===hex)') and value('hex')==dest
  assert value('demo.h[hex].owner')==0
  assert 'Conquistada' in t.locator('.arrival').inner_text()
  assert 'Tu territorio' in t.locator('.place').inner_text()
  tap('Cerrar turno')
  assert value('demo.h[hex].owner')==0
  print('PASS map tap and march',w,flush=True)
  t.close()
