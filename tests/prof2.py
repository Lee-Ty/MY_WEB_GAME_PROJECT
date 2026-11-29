from playwright.sync_api import sync_playwright
import pathlib
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1400,'height':860})
    pg.goto(pathlib.Path('app.html').resolve().as_uri()); pg.wait_for_timeout(800)
    print(pg.evaluate("""()=>{buildTemplate('priority');changed();seek(9);S.env.rain='none';const c=camPose(),r={};const m=(n,f)=>{const a=performance.now();for(let i=0;i<40;i++)f();og.getImageData(0,0,1,1);r[n]=+((performance.now()-a)/40).toFixed(2)};
     m('night',()=>drawEnv(og,1080,1920,c,1));S.env.lights=false;m('-lights',()=>drawEnv(og,1080,1920,c,1));S.env.lamps=false;m('-lamps',()=>drawEnv(og,1080,1920,c,1));S.env.windows=false;m('-windows',()=>drawEnv(og,1080,1920,c,1));
     m('fill',()=>{og.fillStyle='rgba(0,0,0,.1)';og.fillRect(0,0,1080,1920)});m('drawImg',()=>{og.drawImage(envC,0,0,envC.width,envC.height,0,0,1080,1920)});
     r.n={near:S.objs.length,ctrl:CTRL.length};return r}"""))
