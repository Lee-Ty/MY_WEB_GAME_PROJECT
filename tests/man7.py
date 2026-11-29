from playwright.sync_api import sync_playwright
import pathlib
with sync_playwright() as p:
    pg=p.chromium.launch().new_page(); pg.goto(pathlib.Path('app.html').resolve().as_uri()); pg.wait_for_timeout(400)
    print(pg.evaluate("""()=>{mode='drive';reset();let sl=0,dist=0,pos=[];for(let i=0;i<600;i++){keys.up=i<200;keys.right=i>100&&i<220;keys.left=i>300&&i<400;const o=sim.find(o=>o.manual),h0=o.h,r=AXLE.car.r*4.4,a=[o.x-r*Math.cos(h0),o.y-r*Math.sin(h0)];step();const c=[o.x-r*Math.cos(o.h),o.y-r*Math.sin(o.h)],m=(h0+o.h)/2,d=Math.hypot(c[0]-a[0],c[1]-a[1]);if(d>1e-4){sl+=Math.abs(-(c[0]-a[0])*Math.sin(m)+(c[1]-a[1])*Math.cos(m));dist+=d}pos.push([o.x,o.y,o.h])}
     const v=mainSim().v,tr=mainSim().trace;mode='';v.rec=tr;v.recHz=60;v.start=0;reset();let mx=0;for(let i=0;i<590;i++){step();const o=sim.find(o=>o.v.id==v.id);mx=Math.max(mx,Math.hypot(o.x-pos[i][0],o.y-pos[i][1]))}return{manualRearSlipPct:+(100*sl/dist).toFixed(4),replayMaxErr_m:+mx.toFixed(3)}}"""))
