from playwright.sync_api import sync_playwright
import pathlib
JS="""()=>{reset();let ph=null,pd=null,ps=null,maxj=0,maxlat=0,sl=0,dist=0;for(let i=0;i<60*20;i++){const o=sim.find(o=>o.v.id==S.mainId),x0=o.x,y0=o.y,h0=o.h;step();
 const dh=Math.atan2(Math.sin(o.h-h0),Math.cos(o.h-h0)),l=TYPES[o.v.type].l,r=(x,y,h)=>[x-.31*l*Math.cos(h),y-.31*l*Math.sin(h)],a=r(x0,y0,h0),b=r(o.x,o.y,o.h),m=h0+dh/2,d=Math.hypot(b[0]-a[0],b[1]-a[1]);
 if(d>1e-4){sl+=Math.abs(-(b[0]-a[0])*Math.sin(m)+(b[1]-a[1])*Math.cos(m));dist+=d}
 if(pd!=null&&o.sp>1)maxj=Math.max(maxj,Math.abs(dh-pd));pd=dh}return {maxYawJumpDeg:+(maxj*57.3).toFixed(3),rearSlipPct:+(100*sl/dist).toFixed(3)}}"""
SM="""()=>{reset();playing=true;const orig=render;let rows=[];const m=()=>sim.find(o=>o.v.id==S.mainId);
 window.render=function(){rows.push([m().x,m().y,m().h])};let now=1000;last=now;acc=0;const raf=window.requestAnimationFrame;window.requestAnimationFrame=()=>0;
 const ts=[];for(let i=0;i<144*14;i++){now+=1000/144;loop(now);ts.push(now)}
 window.render=orig;window.requestAnimationFrame=raf;playing=false;
 const d=[];for(let i=800;i<rows.length;i++)d.push(Math.hypot(rows[i][0]-rows[i-1][0],rows[i][1]-rows[i-1][1]));
 let still=0,mx=0;for(let i=1;i<d.length;i++){if(d[i]<1e-6&&d[i-1]>.005)still++;mx=Math.max(mx,Math.abs(d[i]-d[i-1]))}return{frozenFrames:still,maxStepChange_mm:+(mx*1000).toFixed(2)}}"""
with sync_playwright() as p:
    b=p.chromium.launch()
    for f in ['app_v4.html','app.html']:
        pg=b.new_page(); pg.goto(pathlib.Path(f).resolve().as_uri()); pg.wait_for_timeout(400)
        print(f,pg.evaluate(JS))
        pg2=b.new_page(); pg2.add_init_script("window.__raf=window.requestAnimationFrame;window.requestAnimationFrame=()=>0"); pg2.goto(pathlib.Path(f).resolve().as_uri()); pg2.wait_for_timeout(400)
        try: print(' 144Hz',pg2.evaluate(SM))
        except Exception as ex: print(str(ex)[:200])
