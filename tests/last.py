from playwright.sync_api import sync_playwright
import pathlib,base64
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); pg=b.new_page(viewport={'width':1400,'height':860},accept_downloads=True); e=[]
    pg.on('pageerror',lambda x:e.append(str(x))); pg.on('console',lambda m:m.type=='error' and e.append(m.text)); pg.on('dialog',lambda d:d.accept())
    pg.goto(pathlib.Path('app.html').resolve().as_uri()); pg.wait_for_timeout(800)
    print('law', pg.evaluate("""()=>{const n={ref:0,name:0,edit:0,none:0};let total=0;for(const d of SIGNS)for(const v of d.vars.length?d.vars:['']){total++;n[lawEntry(d,v).src]++}return[total,n]}"""))
    pg.evaluate("()=>{buildTemplate('city');changed()}")
    pg.click('#bRec'); pg.wait_for_function('T>2',timeout=60000); pg.click('#bCam'); a=pg.evaluate('camPose()'); pg.wait_for_function('T>4.5',timeout=60000); c=pg.evaluate('[camPose(),mainSim().y,camLive]'); print('hold while recording',a,c)
    pg.click('#bCam'); pg.wait_for_function('T>6',timeout=60000); print('resume',pg.evaluate('[camPose(),mainSim().y,camLive]'))
    pg.select_option('#camSel',pg.evaluate("S.vehicles[3].id")); pg.wait_for_function('T>8',timeout=60000); print('switch veh',pg.evaluate('[camPose(),sim[3].x,sim[3].y-camCfg().offY]'))
    with pg.expect_download() as d: pg.click('#bRec')
    pg.select_option('#camSel','script')
    # cỡ popup tốc độ và cỡ đèn trong khung video
    for name,ls,sp in [('s1.png',1,1),('s2.png',1.6,1.7)]:
        u=pg.evaluate(f"()=>{{buildTemplate('city');VIEW().lightScale={ls};VIEW().numScale={ls};VIEW().speedScale={sp};changed();seek(6);renderVideo(false);return out.toDataURL()}}")
        open(name,'wb').write(base64.b64decode(u.split(',')[1]))
    pg.evaluate("()=>{VIEW().lightScale=1;VIEW().numScale=1;VIEW().speedScale=1;S=keepLib(demo());migrate();changed();seek(22);renderVideo(false)}")
    u=pg.evaluate("out.toDataURL()"); open('s3.png','wb').write(base64.b64decode(u.split(',')[1]))
    print('errors',e)
