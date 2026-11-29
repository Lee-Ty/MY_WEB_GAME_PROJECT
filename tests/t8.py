from playwright.sync_api import sync_playwright
import pathlib,base64,json
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); pg=b.new_page(viewport={'width':1400,'height':860},accept_downloads=True); e=[]
    pg.on('pageerror',lambda x:e.append(str(x))); pg.on('console',lambda m:m.type=='error' and e.append(m.text)); pg.on('dialog',lambda d:d.accept())
    pg.goto(pathlib.Path('app.html').resolve().as_uri()); pg.wait_for_timeout(800)
    r=pg.evaluate("""()=>{buildTemplate('priority');changed();seeking=true;const log=[];for(let i=0;i<60*30;i++){step();if(i%120==119)log.push([+T.toFixed(0),...sim.slice(0,3).map(o=>[+o.x.toFixed(1),+o.y.toFixed(1),Math.round(o.sp*3.6)])])}seeking=false;return{ev:events.map(x=>[+x.t.toFixed(1),x.msg]),popEnd,log}}""")
    print(json.dumps(r,ensure_ascii=False))
    def shot(name,t,setup=''):
        u=pg.evaluate(f"()=>{{buildTemplate('priority');{setup};changed();seek({t});renderVideo(false);return out.toDataURL()}}"); open(name,'wb').write(base64.b64decode(u.split(',')[1]))
    shot('n1.png',7.4); shot('n2.png',9.07); shot('n3.png',10.0); shot('n4.png',5.2,"S.env.rain='none';S.env.time='dusk'"); shot('n5.png',8,"S.env.time='day';S.env.rain='light'")
    print('errors',e)
