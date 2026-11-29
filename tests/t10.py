from playwright.sync_api import sync_playwright
import pathlib
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1400,'height':860}); e=[]
    pg.on('pageerror',lambda x:e.append(str(x)))
    pg.goto(pathlib.Path('app.html').resolve().as_uri()); pg.wait_for_timeout(800)
    print(pg.evaluate("""()=>{buildTemplate('priority');changed();seek(9);const a=performance.now();for(let i=0;i<60;i++)renderVideo(false);og.getImageData(0,0,1,1);return +((performance.now()-a)/60).toFixed(1)}"""),'ms/frame night+rain')
    ph=b.new_page(viewport={'width':390,'height':800}); ph.on('pageerror',lambda x:e.append(str(x))); ph.goto(pathlib.Path('app.html').resolve().as_uri()); ph.wait_for_timeout(700)
    ph.evaluate("()=>{buildTemplate('priority');changed();fitStart();seek(8)}"); ph.wait_for_timeout(300); ph.screenshot(path='ph8.png')
    print('errors',e)
