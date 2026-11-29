from playwright.sync_api import sync_playwright
import pathlib,base64
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1300,'height':850},accept_downloads=True); e=[]
    pg.on('pageerror',lambda x:e.append(str(x))); pg.on('console',lambda m:m.type=='error' and e.append(m.text)); pg.on('dialog',lambda d:d.accept())
    pg.goto(pathlib.Path('app.html').resolve().as_uri()); pg.wait_for_timeout(700)
    print(pg.evaluate("""()=>{const c={};for(const s of SIGNS)c[s.g]=(c[s.g]||0)+1;const K=allKeys();return{c,total:SIGNS.length,keys:K.size,uniqueIds:new Set(SIGNS.map(s=>s.id)).size,drawn:Object.keys(DRAW).length,orphan:Object.keys(DRAW).filter(k=>!K.has(k))}}"""))
    # bảng toàn bộ hình vẽ sẵn
    url=pg.evaluate("""()=>{const ks=Object.keys(DRAW),c=document.createElement('canvas');c.width=1200;c.height=Math.ceil(ks.length/10)*135;const g=c.getContext('2d');g.fillStyle='#8dbb7f';g.fillRect(0,0,c.width,c.height);ks.forEach((k,i)=>{g.save();g.translate(60+i%10*120,55+Math.floor(i/10)*135);DRAW[k](g,DEFVAL[k]||'');txt(g,k,0,64,15,'#000',110);g.restore()});return c.toDataURL()}""")
    open('sheet.png','wb').write(base64.b64decode(url.split(',')[1]))
    for g in 'PWRISX':
        pg.evaluate(f"()=>{{signUI.g='{g}';tab='map';ui()}}")
    pg.click('[data-tab=map]'); pg.fill('#sq','cam re trai'); print('search',pg.locator('#sgrid .sg b').all_inner_texts()[:6])
    pg.fill('#sq','127'); pg.click('#sgrid .sg >> nth=0'); box=pg.locator('#cv').bounding_box()
    pg.mouse.click(box['x']+box['width']*.68,box['y']+box['height']*.7)
    inp=pg.locator('#panel label:has-text("Số trên biển") input'); inp.fill('40'); inp.press('Tab')
    pg.fill('#sq','w.227'); pg.click('#sgrid .sg >> nth=0'); pg.mouse.click(box['x']+box['width']*.68,box['y']+box['height']*.55)
    pg.screenshot(path='before.png')
    png=base64.b64decode(url.split(',')[1]); open('w227.png','wb').write(png); open('zzz.png','wb').write(png)
    pg.set_input_files('#simgs',['w227.png','zzz.png']); pg.wait_for_timeout(800); print(pg.inner_text('#msg'), pg.evaluate("Object.keys(S.signImg)"))
    pg.screenshot(path='after.png')
    pg.fill('#sq','102'); pg.click('#sgrid .sg >> nth=0'); pg.mouse.click(box['x']+box['width']*.3,box['y']+box['height']*.7); pg.screenshot(path='placed.png')
    print('signs',pg.evaluate("S.objs.filter(o=>o.k=='sign').map(o=>[o.sid,o.value])"))
    pg.click('[data-tab=file]')
    with pg.expect_download() as d: pg.click('[data-act=export]')
    d.value.save_as('s.json'); pg.click('[data-act=blank]'); print('keep lib',pg.evaluate("[Object.keys(S.signImg),S.objs.length]"))
    pg.set_input_files('#fin','s.json'); pg.wait_for_timeout(500); print('reload',pg.evaluate("S.objs.filter(o=>o.k=='sign').length"))
    pg.reload(); pg.wait_for_timeout(700); print('persist',pg.evaluate("S.objs.filter(o=>o.k=='sign').length"))
    pg.click('#bRec'); pg.wait_for_timeout(2000)
    with pg.expect_download() as d: pg.click('#bRec')
    print(d.value.suggested_filename,'errors',e)
