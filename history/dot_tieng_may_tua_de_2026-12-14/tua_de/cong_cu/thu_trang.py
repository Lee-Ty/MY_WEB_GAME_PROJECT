import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(channel='msedge');g=b.new_page(viewport={'width':1400,'height':760});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///'+os.getcwd().replace('\\','/')+'/xem_thu.html');g.wait_for_timeout(1800);g.screenshot(path='trang.png')
    g.locator('.xem').nth(3).click();g.wait_for_timeout(700);print(g.evaluate("[V[3].currentTime,V[3].paused,V[3].duration]"));g.locator('#het').click();g.wait_for_timeout(4200);print(g.evaluate("V.map(v=>v.paused)"),er);b.close()
