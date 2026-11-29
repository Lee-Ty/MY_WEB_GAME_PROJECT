import sys,asyncio,json,base64,os
from playwright.async_api import async_playwright
async def main(jobs):
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1400,'height':860})
        errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        pg.on('dialog',lambda d: asyncio.ensure_future(d.accept()))
        await pg.goto('file://'+os.path.abspath('app.html')); await pg.wait_for_timeout(1000)
        for name,k,t,extra in jobs:
            data=await pg.evaluate('''([k,t,extra])=>{stop();if(k){if(k=='demo'){S=keepLib(demo());migrate();cam={x:0,y:18,z:9};reset()}else buildTemplate(k);}reset();if(extra)eval(extra);seek(t);renderVideo(false);return out.toDataURL('image/png')}''',[k,t,extra])
            open(name,'wb').write(base64.b64decode(data.split(',')[1]))
        print('errors',errs[:10]); await b.close()
if __name__=='__main__': asyncio.run(main(json.loads(open(sys.argv[1]).read())))
