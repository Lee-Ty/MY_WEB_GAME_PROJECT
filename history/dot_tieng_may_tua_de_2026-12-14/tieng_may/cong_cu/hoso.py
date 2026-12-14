import sys,json
from playwright.sync_api import sync_playwright
from gen_common import ROOT
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);g=b.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file:///'+ROOT+'/app/sa-ban-giao-thong.html');g.wait_for_timeout(800)
    r=g.evaluate('''t=>{S=JSON.parse(t);migrate();audioInit();stop();reset();capture=[];capFrom=0;const end=+S.rec.to||60,o=[];let n=0,hb=0,co=-9;
     while(T<end){step();if(n++%3)continue;const m=sim.filter(q=>laXeChinh(q.v)&&q.visible&&!q.gone);const a=m[m.length-1];
      const sq=sim.some(q=>q.sqH&&q.sqTo&&q.sqEnd>T);if(crashes.length)co=crashes[crashes.length-1].t;
      const horn=runFx.length>1e9;o.push([a?+a.sp.toFixed(3):0,a?(a.crashed?2:1):0,sq||T-co<1||T-nhipRT.to<.9&&T>1?1:popActive().length?2:0,a?S.vehicles.indexOf(a.v):-1,m.length])}
     capture=null;return{end,o,ten:S.vehicles.map(v=>v.id),cr:crashes.map(c=>c.t)}}''',open(ROOT+'/data/video_mau/video19_giu_khoang_cach_cao_toc.json',encoding='utf8').read())
    b.close()
print(er,r['end'],len(r['o']),r['cr'])
last=None
for i,x in enumerate(r['o']):
    k=(r['ten'][x[3]] if x[3]>=0 else None,x[1],x[2],x[4])
    if k!=last or i%40==0: print(f'{(i*3+1)/60:.2f}',k,round(x[0]*3.6,1))
    last=k
json.dump([x[:4] for x in r['o']],open('hoso.json','w'))
