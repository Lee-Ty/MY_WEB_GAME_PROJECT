from playwright.sync_api import sync_playwright
import pathlib
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); pg=b.new_page(accept_downloads=True); e=[]
    pg.on('pageerror',lambda x:e.append(str(x))); pg.goto(pathlib.Path('app.html').resolve().as_uri()); pg.wait_for_timeout(500)
    pg.evaluate("()=>{S=demo();S.vehicles[0].fx.push({type:'x',t:5,dur:2,snd:''});changed();window.log=[];const o=playBuf;playBuf=(b,op={})=>{log.push([+T.toFixed(2),b.duration.toFixed(2),JSON.stringify(op)]);o(b,op)}}")
    pg.click('#bRec'); pg.wait_for_timeout(7500)
    with pg.expect_download() as d: pg.click('#bRec')
    d.value.save_as('rec8.webm'); print(pg.evaluate('log'),e)
