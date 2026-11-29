from playwright.sync_api import sync_playwright
import pathlib
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1400,'height':860})
    pg.goto(pathlib.Path('app.html').resolve().as_uri()); pg.wait_for_timeout(800)
    print(pg.evaluate("""()=>{buildTemplate('priority');changed();seek(9);const c=camPose(),r={};const m=(n,f)=>{const a=performance.now();for(let i=0;i<40;i++)f();og.getImageData(0,0,1,1);r[n]=+((performance.now()-a)/40).toFixed(1)};
     m('scene',()=>drawScene(og,1080,1920,c,false));m('env',()=>drawEnv(og,1080,1920,c,1));m('cam',()=>drawCamFx(og,1080,1920,c,1));m('all',()=>renderVideo(false));
     S.env.rain='none';m('night only',()=>drawEnv(og,1080,1920,c,1));S.env.time='day';S.env.rain='heavy';m('rain only',()=>drawEnv(og,1080,1920,c,1));return r}"""))
