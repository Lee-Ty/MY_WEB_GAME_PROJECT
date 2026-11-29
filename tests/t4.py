from playwright.sync_api import sync_playwright
import pathlib
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':390,'height':780}); e=[]
    pg.on('pageerror',lambda x:e.append(str(x))); pg.on('dialog',lambda d:d.accept('T1' if d.type=='prompt' else None))
    pg.goto(pathlib.Path('app.html').resolve().as_uri()); pg.wait_for_timeout(700); pg.click('[data-tab=map]')
    pg.set_input_files('#snew','w227.png'); pg.wait_for_timeout(600); print('custom',pg.evaluate("[S.custom.map(c=>c.code),signUI.pick!=null]"))
    pg.click('[data-act=delc]'); print('after delete',pg.evaluate("S.custom.length"),e)
    pg.select_option('#sgrp','P'); pg.click('#sgrid .sg >> nth=2'); pg.select_option('#svar','b'); print(pg.inner_text('.pick')); pg.screenshot(path='phs.png')
