from playwright.sync_api import sync_playwright
import pathlib,json
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1400,'height':860}); e=[]
    pg.on('pageerror',lambda x:e.append(str(x))); pg.on('console',lambda m:m.type=='error' and e.append(m.text)); pg.on('dialog',lambda d:d.accept())
    pg.goto(pathlib.Path('app_v5.html').resolve().as_uri()); pg.wait_for_timeout(700)
    old=pg.evaluate("()=>{S.tip='Mẹo cũ của tôi';S.sfx={horn:'synth',x:'synth'};S.title='Cảnh cũ';S.vehicles[0].fx.push({type:'x',t:8,dur:2,snd:''});save();return JSON.stringify(S)}"); pg.wait_for_timeout(600)
    pg.goto(pathlib.Path('app.html').resolve().as_uri()); pg.wait_for_timeout(1000)
    print(pg.evaluate("()=>[S.title,S.tip,S.popups.map(p=>[p.body,p.atEnd]),Object.keys(S.sfx),S.horns.car,S.blink.sound,S.vehicles.length]"))
    print(pg.evaluate("()=>{reset();seeking=true;for(let i=0;i<60*30;i++)step();seeking=false;return{ev:events.map(x=>x.msg),popEnd:+popEnd.toFixed(1),act:popActive().map(a=>a.p.body)}}"))
    # tốc độ vẽ
    for k in ['demo','city','boulevard','parking']:
        r=pg.evaluate("""k=>{if(k=='demo'){S=keepLib(demo());migrate()}else buildTemplate(k);changed();seek(6);playing=false;const t=()=>{const a=performance.now();for(let i=0;i<60;i++){renderVideo(false)}og.getImageData(0,0,1,1);return +((performance.now()-a)/60).toFixed(1)};const v=t();const a=performance.now();for(let i=0;i<60;i++)render();ctx.getImageData(0,0,1,1);const s=+((performance.now()-a)/60).toFixed(1);const b=performance.now();for(let i=0;i<600;i++)step();return{videoFrame_ms:v,screen_ms:s,step_ms:+((performance.now()-b)/600).toFixed(2)}}""",k); print(k,r)
    print('errors',e)
