from playwright.sync_api import sync_playwright
import pathlib,time,sys
tpl=sys.argv[1]; frm=float(sys.argv[2]); to=float(sys.argv[3]); fps=int(sys.argv[4]); outn=sys.argv[5]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); pg=b.new_page(viewport={'width':1300,'height':850},accept_downloads=True); e=[]
    pg.on('pageerror',lambda x:e.append(str(x))); pg.on('console',lambda m:m.type=='error' and e.append(m.text)); pg.on('dialog',lambda d:d.accept())
    pg.goto(pathlib.Path('app.html').resolve().as_uri()); pg.wait_for_timeout(800)
    pg.evaluate(f"()=>{{buildTemplate('{tpl}');Object.assign(recCfg(),{{from:{frm},to:{to},fps:{fps},restart:true}});changed();tab='file';ui()}}")
    t=time.time()
    with pg.expect_download(timeout=300000) as d: pg.locator('#panel button').filter(has_text='Xuất MP4').click()
    d.value.save_as(outn); print('time',round(time.time()-t,1),pg.evaluate('$("#msg").textContent'),'errors',e)
