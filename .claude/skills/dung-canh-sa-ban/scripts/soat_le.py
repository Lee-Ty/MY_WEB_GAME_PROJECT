"""Soát xe cán lề, leo vỉa hè (người dùng chốt 22/12/2026: mọi bài, xe không được lên lề khi kịch bản không yêu cầu).
python soat_le.py canh.json [canh2.json ...] [--le "r2,l1_x"]     --le: các xe ĐƯỢC PHÉP lên lề (cố ý)
Mặt đường = đường thẳng, góc bo ở ngã tư, đoạn nhánh (ramp) kèm lề nhựa, các khu có mặt nhựa riêng (lối vào, bãi xe, vòng xuyến, trạm xe buýt, cầu).
Xét bốn góc thân xe (thu vào 10 cm) mỗi 0,1 giây, cả thùng container; bỏ qua người đi bộ và xe đã ngã, đã đâm."""
import sys, os
JS = r'''t=>{S=JSON.parse(t);migrate();stop();reset();seeking=true;const R=SIDE_W,I=inters();
 const vung=[];for(const o of S.objs){const a=(o.r||0)*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
  if(o.k=='ramp'){const P=rampPts(o),h=rampHalf(o,P),sh=Math.max(0,+o.shoulder||0),f=(i,k)=>{const w=typeof h=='function'?h(i):h,p=P[i],d=k<0?-w:w+sh,x=p.x+p.nx*d,y=p.y+p.ny*d;return[o.x+x*c-y*s,o.y+x*s+y*c]};for(let i=0;i+1<P.length;i++)vung.push([f(i,-1),f(i,1),f(i+1,1),f(i+1,-1)])}
  else if(['driveway','parking','merge','busstop','bridge'].includes(o.k)){const d=AREA[o.k]?AREA[o.k].d:{},w=(+o.w||+d.w||6)/2+1,l=(+o.len||+d.len||6)/2+1;vung.push([[-w,-l],[w,-l],[w,l],[-w,l]].map(([x,y])=>[o.x+x*c-y*s,o.y+x*s+y*c]))}
  else if(o.k=='roundabout'){const r=(+o.R||+o.r2||+o.ro||+o.w/2||18)+6;vung.push([...Array(24)].map((_,i)=>[o.x+r*Math.cos(i*Math.PI/12),o.y+r*Math.sin(i*Math.PI/12)]))}}
 const hop=vung.map(P=>[Math.min(...P.map(p=>p[0])),Math.min(...P.map(p=>p[1])),Math.max(...P.map(p=>p[0])),Math.max(...P.map(p=>p[1]))]);
 const trong=(P,x,y)=>{let d=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],k=(b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]);if(Math.abs(k)<1e-9)continue;if(d&&Math.sign(k)!=d)return false;d=Math.sign(k)}return true};
 const nhua=(x,y)=>{for(const r of S.roads){const u=(r.dir=='v'?x:y)-r.c,w=r.dir=='v'?y:x;if(w>=r.a-3&&w<=r.b+3&&Math.abs(u)<=hwS(r,u<0?-1:1)+.05)return true}
  for(const i of I){const sx=x<i.v.c?-1:1,sy=y<i.h.c?-1:1,qx=i.v.c+sx*(hwS(i.v,sx)+R),qy=i.h.c+sy*(hwS(i.h,sy)+R);if((qx-x)*sx>=0&&(qy-y)*sy>=0&&Math.hypot(x-qx,y-qy)>=R-.05)return true}
  for(let i=0;i<vung.length;i++){const h=hop[i];if(x>=h[0]&&x<=h[2]&&y>=h[1]&&y<=h[3]&&trong(vung[i],x,y))return true}return false};
 const M={};let n=0;while(T<S.rec.to){step();if(n++%6)continue;for(const o of sim){if(!o.visible||o.gone||o.v.type=='ped'||o.crashed||o.fallT!=null)continue;for(const b of boxesOf(o)){const D=b.dim||TYPES[o.v.type],c=Math.cos(b.h),s=Math.sin(b.h),l=D.l/2-.1,w=D.w/2-.1;
   if([[l,w],[l,-w],[-l,-w],[-l,w]].some(([i,j])=>!nhua(b.x+c*i-s*j,b.y+s*i+c*j))){const e=M[o.v.id]||(M[o.v.id]={n:0,t:+T.toFixed(1),x:+b.x.toFixed(1),y:+b.y.toFixed(1)});e.n++;break}}}}
 seeking=false;return M}'''


def soat(g, txt):
    r = g.evaluate(JS, txt)
    return {k: dict(t=e['t'], x=e['x'], y=e['y'], giay=round(e['n'] / 10, 1)) for k, e in r.items()}


if __name__ == '__main__':
    from playwright.sync_api import sync_playwright
    from gen_common import ROOT
    sys.stdout.reconfigure(encoding='utf8')
    a = sys.argv[1:]; cho = set()
    if '--le' in a: i = a.index('--le'); cho = set(a[i + 1].split(',')); del a[i:i + 2]
    xau = 0
    with sync_playwright() as p:
        b = p.chromium.launch(); g = b.new_page(); g.on('dialog', lambda d: d.accept())
        g.goto('file:///' + os.environ.get('APP', ROOT + '/app/sa-ban-giao-thong.html')); g.wait_for_timeout(700)
        for f in a:
            r = {k: v for k, v in soat(g, open(f, encoding='utf8').read()).items() if k not in cho}; xau += bool(r)
            print(os.path.basename(f), 'ĐẠT' if not r else f'{len(r)} xe lên lề: ' + '; '.join(f"{k} giây {v['t']} ({v['x']}, {v['y']}) {v['giay']}s" for k, v in list(r.items())[:8]), flush=True)
        b.close()
    sys.exit(bool(xau))
