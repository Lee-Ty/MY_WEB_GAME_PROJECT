# Kiểm tra máy: va chạm, xe đè vùng xương cá, xe đè đảo/ra ngoài mặt đường, tốc độ lớn nhất, lỗi JS
import sys
from playwright.sync_api import sync_playwright
J=open(sys.argv[1],encoding='utf8').read()
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///C:/Users/Admin/AppData/Local/Temp/claude/s/563064596841/scratchpad/build11/app_lf.html');pg.wait_for_timeout(900)
    r=pg.evaluate('''t=>{S=JSON.parse(t);migrate();stop();reset();seeking=true;const mo=S.objs.find(o=>o.k=='merge'),G=mergeGeo(mo),ox=mo.x,oy=mo.y;
      const gl=+mo.gore,n=Math.round(gl/G.rl*(G.L.length-1)),poly=[[ox,oy]];for(let i=0;i<=n;i++)poly.push([ox+G.L[i].x,oy+G.L[i].y]);poly.push([ox,oy+G.L[n].y]);
      const isl=[];for(let i=n;i<G.L.length;i++)isl.push([ox+(+mo.islandIn||1),oy+G.L[i].y]);for(let i=G.L.length-1;i>=n;i--)isl.push([ox+G.L[i].x-.4,oy+G.L[i].y]);
      const inside=(pl,x,y)=>{let c=false;for(let i=0,j=pl.length-1;i<pl.length;j=i++){const [xi,yi]=pl[i],[xj,yj]=pl[j];if((yi>y)!=(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c};
      const gore={},island={},crash=[];let maxv=0,seen={};
      while(T<40.2){step();for(const k in pairHit)if(pairHit[k]&&!seen[k]){seen[k]=1;crash.push(T.toFixed(2)+' '+k)}
        for(const o of sim){if(!o.visible)continue;maxv=Math.max(maxv,o.sp*3.6);const A=TYPES[o.v.type],c=Math.cos(o.h),s=Math.sin(o.h);
        for(const [u,v] of [[A.l/2,A.w/2],[A.l/2,-A.w/2],[-A.l/2,A.w/2],[-A.l/2,-A.w/2],[0,A.w/2],[0,-A.w/2]]){const X=o.x+u*c-v*s,Y=o.y+u*s+v*c;
          if(inside(poly,X,Y))gore[o.v.id]=(gore[o.v.id]||0)+1;if(inside(isl,X,Y))island[o.v.id]=(island[o.v.id]||0)+1}}}
      return {crash,gore,island,maxv:Math.round(maxv)}}''',J)
    print('va chạm:',r['crash'],'| đè xương cá:',r['gore'],'| lên đảo:',r['island'],'| tốc độ lớn nhất:',r['maxv'],'| lỗi JS:',errs);b.close()
