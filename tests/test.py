from playwright.sync_api import sync_playwright
import pathlib
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1300,'height':800},accept_downloads=True)
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: m.type=='error' and errs.append(m.text))
    reqs=[]; pg.on('request',lambda r: r.url.startswith('http') and reqs.append(r.url))
    pg.goto(pathlib.Path('app.html').resolve().as_uri()); pg.wait_for_timeout(800)
    pg.screenshot(path='desk.png')
    # chạy hết cảnh mẫu bằng bước mô phỏng
    r=pg.evaluate("""()=>{reset();let out=[],ov=new Set();for(let i=0;i<60*60;i++){step();for(let a=0;a<sim.length;a++)for(let b=a+1;b<sim.length;b++)if(sim[a].visible&&sim[b].visible&&overlap(sim[a],sim[b]))ov.add(sim[a].v.name+'/'+sim[b].v.name+'@'+Math.round(T));if(i%300==299){const m=mainSim();out.push([Math.round(T),+m.x.toFixed(1),+m.y.toFixed(1),m.done,lightState(S.lights.v1_h1,'v',T)])}}return{out,ev:events,ov:[...ov].slice(0,12)}}""")
    for x in r['out']: print(x)
    print('events',r['ev']); print('overlap',r['ov'])
    # chấm lỗi: đổi làn trên vạch liền + vượt đèn đỏ
    print(pg.evaluate("""()=>{const bk=JSON.stringify(S);const m=S.vehicles[0];m.obey=false;m.start=25;m.pts=[P(1.75,45),P(1.75,28),P(5.25,18),P(5.25,-30)];S.vehicles=[m];reset();for(let i=0;i<60*40;i++)step();const e=events.map(e=>e.msg);S=JSON.parse(bk);reset();return e}"""))
    pg.evaluate("()=>{reset();for(let i=0;i<60*7;i++)step();cam={x:0,y:25,z:11}}"); pg.wait_for_timeout(300); pg.screenshot(path='run.png')
    # tự lái
    pg.click('#bReset'); pg.click('#bDrive'); pg.keyboard.down('ArrowUp'); pg.wait_for_timeout(2000); pg.keyboard.up('ArrowUp'); pg.keyboard.press('KeyE'); pg.wait_for_timeout(200); pg.screenshot(path='drive.png'); pg.click('#bDrive')
    print('trace',pg.evaluate("lastTrace&&lastTrace.length"))
    pg.click('[data-tab=file]'); pg.click('[data-act=userec]'); print('rec',pg.evaluate("S.vehicles[0].rec.length"))
    pg.click('[data-tab=car]'); pg.click('[data-act=norec]')
    # thêm xe, điểm, đường, đèn
    pg.click('[data-act=addv][data-v=moto]'); box=pg.locator('#cv').bounding_box(); pg.mouse.click(box['x']+200,box['y']+200); print('pts',pg.evaluate("S.vehicles.at(-1).pts.length"))
    pg.click('[data-tab=map]'); pg.click('[data-act=addr][data-v=h]'); pg.click('[data-tab=light]'); print('inters',pg.evaluate("inters().length"))
    pg.locator('#panel label:has-text("Xanh hướng dọc") input').fill('42'); pg.locator('#panel label:has-text("Xanh hướng dọc") input').press('Tab'); print('gv',pg.evaluate("S.lights[sel.light].gv"))
    # quay video
    pg.click('#bReset'); pg.click('#bRec'); pg.wait_for_timeout(3000); pg.screenshot(path='rec.png')
    with pg.expect_download() as d: pg.click('#bRec')
    d.value.save_as('rec_'+d.value.suggested_filename); print(d.value.suggested_filename)
    ph=b.new_page(viewport={'width':390,'height':780},has_touch=True,is_mobile=True); ph.on('pageerror',lambda e:errs.append(str(e)))
    ph.goto(pathlib.Path('app.html').resolve().as_uri()); ph.wait_for_timeout(700); ph.screenshot(path='phone.png')
    ph.click('#bDrive'); ph.wait_for_timeout(500); ph.screenshot(path='phone2.png')
    print('errors',errs,'net',reqs)
