from playwright.sync_api import sync_playwright
import pathlib,base64
with sync_playwright() as p:
    pg=p.chromium.launch().new_page(); pg.goto(pathlib.Path('app.html').resolve().as_uri()); pg.wait_for_timeout(400)
    u=pg.evaluate("""()=>{const c=document.createElement('canvas');c.width=1400;c.height=1180;const g=c.getContext('2d');g.fillStyle='#53565e';g.fillRect(0,0,1400,1180);
    const types=[['car','#1f9d62',62,150],['moto','#e8a317',110,480],['truck','#d83a32',44,730],['bus','#2f6fd0',34,1010]];
    const cols=[[0,'Đi thẳng'],[-.5,'Đánh lái trái'],[.5,'Đánh lái phải']];
    cols.forEach(([a,n],j)=>{g.fillStyle='#fff';g.font='bold 30px sans-serif';g.textAlign='center';g.fillText(n,250+j*450,40)});
    types.forEach(([t,col,z,x],r)=>{});
    const rows=[['car','#1f9d62',58,235],['moto','#e8a317',100,505],['truck','#d83a32',36,765],['bus','#2f6fd0',29,1040]];
    for(const [t,col,z,y] of rows)cols.forEach(([a],j)=>{g.save();g.translate(250+j*450,y);g.scale(z,z);drawVehicle(g,{v:{type:t,color:col},x:0,y:0,h:t=='car'||t=='moto'?-Math.PI/2:-Math.PI/2,wheel:a,sig:''},0);g.restore()});
    return c.toDataURL()}""")
    open('xe7.png','wb').write(base64.b64decode(u.split(',')[1]))
