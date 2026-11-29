from playwright.sync_api import sync_playwright
import pathlib,base64
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1300,'height':850}); e=[]
    pg.on('pageerror',lambda x:e.append(str(x))); pg.on('console',lambda m:m.type=='error' and e.append(m.text))
    pg.goto(pathlib.Path('app.html').resolve().as_uri()); pg.wait_for_timeout(800); print('load errors',e)
    print(pg.evaluate("""()=>{const K=allKeys(),miss=[...K].filter(k=>!DRAW[k]),orph=Object.keys(DRAW).filter(k=>!K.has(k)),err=[],blank=[];const c=document.createElement('canvas');c.width=c.height=100;const g=c.getContext('2d');
     for(const k of K){if(!DRAW[k])continue;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,100,100);g.save();g.translate(50,50);try{DRAW[k](g,DEFVAL[k]||'')}catch(x){err.push(k+' '+x.message)}g.restore();if(!g.getImageData(0,0,100,100).data.some((v,i)=>i%4==3&&v))blank.push(k)}
     return{total:K.size,miss,orph,err,blank,guess:[...GUESS].filter(k=>K.has(k)).length}}"""))
    for grp in ['P','W','R','I','S','IE']:
        r=pg.evaluate("""(grp)=>{const L=[];for(const d of SIGNS.filter(d=>d.g==grp))for(const v of d.vars.length?d.vars:[''])L.push([d,v]);const N=8,cw=190,ch=205,c=document.createElement('canvas');c.width=N*cw;c.height=Math.ceil(L.length/N)*ch+60;const g=c.getContext('2d');g.fillStyle='#cfd8cf';g.fillRect(0,0,c.width,c.height);txt(g,SIGN_GROUPS[grp]+' · '+L.length+' mã · ⚠ = hình đoán',c.width/2,30,24,'#000',c.width);
          L.forEach(([d,v],i)=>{const x=i%N*cw+cw/2,y=60+Math.floor(i/N)*ch,k=signKey(d,v);g.save();g.translate(x,y+78);g.scale(1.4,1.4);paintSign(g,d,v,'');g.restore();txt(g,(GUESS.has(k)?'⚠ ':'')+d.code+v,x,y+165,18,'#000',180);let n=vname(d,v);if(n.length>34)n=n.slice(0,33)+'…';g.font='13px sans-serif';g.fillStyle='#333';g.fillText(n,x,y+187,182)});return c.toDataURL()}""",grp)
        open(f'bien_{grp}.png','wb').write(base64.b64decode(r.split(',')[1]))
    pg.click('[data-tab=map]'); pg.select_option('#sflt','⚠'); print('warn tiles',pg.locator('#sgrid .sg').count())
    pg.select_option('#sflt',''); pg.fill('#sq','r.301d'); print(pg.locator('#sgrid .sg b').all_inner_texts()); pg.click('#sgrid .sg >> nth=0'); pg.click('[data-act=rbad]'); pg.fill('#rnote','mũi tên sai'); pg.click('[data-act=rcopy]'); print(pg.input_value('#rout'))
    box=pg.locator('#cv').bounding_box(); pg.mouse.click(box['x']+box['width']*.68,box['y']+box['height']*.7); print(pg.evaluate("S.objs.at(-1).variant"))
    pg.screenshot(path='ui.png'); print('errors',e)
