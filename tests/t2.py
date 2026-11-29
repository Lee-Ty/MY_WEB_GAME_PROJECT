from playwright.sync_api import sync_playwright
import pathlib
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(accept_downloads=True); e=[]; pg.on('pageerror',lambda x:e.append(str(x)))
    pg.goto(pathlib.Path('app.html').resolve().as_uri()); pg.wait_for_timeout(500)
    print(pg.evaluate("""()=>{reset();const q=sim.find(o=>o.v.name=='Xe máy 3'),log=[];for(let i=1;i<=60*40;i++){step();if(i%240==0)log.push([Math.round(T),+q.x.toFixed(1),+(q.sp*3.6).toFixed(0),lightState(S.lights.v1_h1,'h',T).c])}return log}"""))
    pg.click('[data-tab=file]')
    with pg.expect_download() as d: pg.click('[data-act=export]')
    d.value.save_as('s.json'); pg.evaluate("()=>{S.title='X';ui()}")
    pg.set_input_files('#fin','s.json'); pg.wait_for_timeout(500); print(pg.evaluate("S.title"),e)
