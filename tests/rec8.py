from playwright.sync_api import sync_playwright
import pathlib,subprocess,numpy as np,json
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); pg=b.new_page(viewport={'width':1300,'height':850},accept_downloads=True); e=[]
    pg.on('pageerror',lambda x:e.append(str(x))); pg.on('console',lambda m:m.type=='error' and e.append(m.text)); pg.on('dialog',lambda d:d.accept())
    pg.goto(pathlib.Path('app.html').resolve().as_uri()); pg.wait_for_timeout(800)
    pg.evaluate("()=>{buildTemplate('parking');S.popups[0].t=3;S.popups[0].dur=4;S.vehicles[0].fx=[{type:'horn',t:1,dur:.8,snd:''}];changed()}")
    # thời điểm mô phỏng: lúc xi nhan bắt đầu và nhịp bật/tắt
    exp=pg.evaluate("()=>{reset();seeking=true;const ev=[];let prev=false;for(let i=0;i<60*14;i++){const t0=T;step();const o=mainSim();const lit=!!(sigOf(o))&&blinkLit(o.v,T);if(lit!=prev)ev.push([+T.toFixed(3),lit?1:0,sigOf(o)]);prev=lit}seeking=false;reset();return ev}")
    pg.click('#bRec'); pg.wait_for_function('T>13',timeout=60000)
    with pg.expect_download() as d: pg.click('#bRec')
    d.value.save_as('rec8.webm'); print('errors',e)
subprocess.run('ffmpeg -y -loglevel error -i rec8.webm -af aresample=async=1:first_pts=0 -ac 1 -ar 16000 -f f32le rec8.f32',shell=True,check=True)
a=np.fromfile('rec8.f32',dtype=np.float32); sr=16000
win=int(.005*sr); env=np.array([np.abs(a[i:i+win]).max() for i in range(0,len(a)-win,win)])
on=[]; last=-9
for i in range(2,len(env)):
    t=i*.005
    if env[i]>.05 and env[i-2:i].max()<.03 and t-last>.15: on.append(round(t,2)); last=t
print('audio len',round(len(a)/sr,2),'peak',round(float(np.abs(a).max()),2))
print('onsets',on)
print('expected blink changes',[x[0] for x in exp if x[1] or True][:40])
