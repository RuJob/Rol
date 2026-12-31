from playwright.sync_api import sync_playwright
from uuid import uuid4
import sys, json
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=sys.argv[1],args=['--no-sandbox'])
 t=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
 t.set_default_timeout(3500)
 code=str(uuid4())
 calls=[]
 def route(r):
  q=r.request
  if q.url.startswith('https://rujob.github.io/Rol/'):
   return r.fulfill(path='docs/'+(q.url.split('/')[-1].split('#')[0].split('?')[0] or 'index.html'))
  headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'}
  if q.method=='OPTIONS':return r.fulfill(status=200,headers=headers)
  status=200
  if q.method=='GET':data={'ready':True}
  else:
   a=q.post_data_json
   calls.append(a.get('action',q.url.split('/')[-1].split('?')[0]))
   if '/signup' in q.url:data={'user':{'id':'trial'}}
   elif '/resend' in q.url:data={}
   elif '/token' in q.url:
    if a.get('password')=='bad':status=400;data={'error_code':'invalid_credentials'}
    else:data={'access_token':'ok','user':{'id':'trial'},'refresh_token':'test','expires_in':1 if 'password' in a else 3600}
   elif a['action']=='join':
    assert a['invite']==code
    data={'id':'room'}
   else:data={'title':'QA','actor':-1,'state':None,'taken':[2],'size':15,'slots':11,'revision':1}
  r.fulfill(status=status,json=data,headers=headers)
 t.route('**/*',route)
 t.goto('https://rujob.github.io/Rol/#invite='+code)
 assert t.locator('#nationPreview details').count()==15
 assert 'Invitación recibida' in t.locator('#welcome').inner_text()
 t.get_by_text('Registrarse',exact=True).tap()
 assert not calls
 t.locator('#email').fill('trial@example.invalid')
 t.locator('#password').fill('trial-password')
 t.get_by_text('Registrarse',exact=True).tap()
 t.get_by_text('Revisa tu correo',exact=False).wait_for()
 t.get_by_text('Reenviar confirmación',exact=True).tap()
 t.wait_for_function("!authBusy")
 t.locator('#password').fill('bad')
 t.get_by_text('Entrar',exact=True).tap()
 t.get_by_text('Correo o contraseña incorrectos',exact=False).wait_for()
 t.reload()
 t.locator('#email').fill('trial@example.invalid')
 t.locator('#password').fill('trial-password')
 t.get_by_text('Entrar',exact=True).tap()
 t.get_by_text('Elige nación',exact=True).wait_for()
 assert t.locator('#actions .profiles details').count()==15
 assert t.locator('#actions').get_by_role('button',name='Elegir Varkhan',include_hidden=True).is_disabled()
 assert calls==['signup','resend','token','token','token','join','view'],calls
 print('PASS simulated confirmation, resend, login errors, renewal, deep-link persistence and 15 choices for 11 slots')
