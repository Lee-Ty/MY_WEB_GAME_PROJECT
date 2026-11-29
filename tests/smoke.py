import sys,asyncio,json
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1400,'height':860})
        errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        pg.on('dialog',lambda d: asyncio.ensure_future(d.accept()))
        await pg.goto('file://'+__import__('os').path.abspath('app.html')); await pg.wait_for_timeout(1200)
        for t in ['car','map','light','popup','camera','sound','file']:
            await pg.click(f'[data-tab={t}]'); await pg.wait_for_timeout(120)
        print('tabs ok',errs)
        # mỗi map mẫu: chạy 45 giây mô phỏng, gom lỗi của xe chính
        for k in ['demo','city','boulevard','parking']:
            r=await pg.evaluate('''k=>{stop();if(k=='demo'){S=keepLib(demo());migrate()}else buildTemplate(k);changed();fitStart();
              seeking=true;const log=[];const stopped={};
              for(let i=0;i<60*45;i++){step();if(i%300==299)log.push(sim.map(o=>[o.v.name,+o.x.toFixed(1),+o.y.toFixed(1),Math.round(o.sp*3.6),o.done?1:0]))}
              seeking=false;const ov=[];reset();seeking=true;const seen=new Set();for(let i=0;i<60*45;i++){step();if(i%6==0)for(let a=0;a<sim.length;a++)for(let b=a+1;b<sim.length;b++){const A=sim[a],B=sim[b];if(A.visible&&B.visible&&overlap(A,B)){const key=A.v.name+'|'+B.v.name;if(!seen.has(key)){seen.add(key);ov.push([+T.toFixed(1),key,+A.x.toFixed(1),+A.y.toFixed(1)])}}}}
              seeking=false;return{events:events.map(e=>[+e.t.toFixed(1),e.msg]),ov,end:sim.map(o=>[o.v.name,+o.x.toFixed(1),+o.y.toFixed(1),o.done]),ctrl:CTRL.length,popEnd,nobj:S.objs.length}}''',k)
            print(k,json.dumps(r,ensure_ascii=False))
            for t in [0,8,16]:
                await pg.evaluate('t=>{if(t){seek(t);follow=false}else{reset()}ui()}',t); await pg.wait_for_timeout(250)
                await pg.screenshot(path=f'sm_{k}_{t}.png')
        print('errors',errs[:20])
        await b.close()
asyncio.run(main())
