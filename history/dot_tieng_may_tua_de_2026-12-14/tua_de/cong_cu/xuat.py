import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);g=b.new_page(viewport={'width':1300,'height':850},accept_downloads=True);er=[];g.on('pageerror',lambda e:er.append(str(e)));g.on('dialog',lambda d:d.accept());g.goto('file:///'+os.environ['APP']);g.wait_for_timeout(2500)
    g.add_script_tag(path='tua_de.js')
    for m in range(1,6):
        g.evaluate("([t,m])=>{TD.mau=m;TD.t=9;S=JSON.parse(t);migrate();S.rec.from=0;S.rec.to=2.2;S.rec.rate=6;reset();tab='file';ui()}",[open('canh.json',encoding='utf8').read(),m]);g.wait_for_timeout(900)
        g.evaluate("()=>{TD.ev=[];TD.t=0}")
        with g.expect_download(timeout=300000) as d:g.locator('#panel button').filter(has_text='Xuất MP4').click()
        d.value.save_as(f'mau_{m}.mp4');print(m,g.evaluate('$("#msg").textContent'),er)
    b.close()
