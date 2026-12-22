/* ---------- sông và cầu (17/12/2026; mặt nước và nước quanh trụ vẽ lại 20/12/2026) ----------
 AREA.river (tab Map > Công trình > "Sông, kênh"): dòng sông chạy theo trục ngang (trước khi xoay), dài w (m) × rộng len (m).
   bank (m): dải bờ đất dốc ở hai mép, mép nước lượn tự nhiên, có cỏ lau sát nước. Nước chảy theo giờ cảnh T (không ngẫu nhiên):
   flow = tốc độ trôi (m/s, âm = trôi ngược), giữa dòng chảy nhanh hơn sát bờ; 0 = mặt nước đứng yên. Xoay bằng o.r.
 AREA.bridge (tab Map > Công trình > "Cầu"): cầu bắc qua sông theo trục dọc, mặt cầu rộng w × dài len, lan can có cột hai bên,
   lề bộ hành, trụ đầu cầu ở bốn góc, hộ lan tôn sóng dẫn vào cầu dọc đoạn đường thu hẹp (apron, flare), trụ cầu giữa sông (piers: số trụ, 0 = tự chia nhịp khoảng 22 m),
   bóng cầu đổ xuống nước (shadow, m). Nước rẽ quanh trụ, vệt nước trôi về phía hạ lưu theo flow của sông nằm dưới cầu.
   name: tên cầu khắc trên bia ở đầu cầu (bên phải, phía xe đi lên tới; rỗng = không có bia).
   Đặt cầu đè lên sông; mặt đường (dải 'ramp') vẽ đè lên giữa mặt cầu, rộng bằng w trừ 2 × 1,3 m (lề + lan can).
 Thứ tự vẽ ở lớp mặt đất: sông -> cầu -> ruộng -> dải đường. Không có vật nào thì không đổi gì, nên file JSON cũ mở bình thường. */
AREA.river={n:'Sông, kênh',g:'build',d:{w:80,len:30,bank:2.4,flow:.6},
 f:[['Dài dọc dòng sông (m)','w'],['Bề rộng sông (m)','len'],['Bờ đất (m)','bank'],['Nước trôi (m/giây, 0 = đứng yên)','flow']]};
AREA.bridge={n:'Cầu',g:'build',d:{w:9.2,len:40,shadow:2.2,piers:0,apron:0,flare:1.2,name:''},
 f:[['Rộng mặt cầu (m)','w'],['Dài cầu (m)','len'],['Bóng cầu trên nước (m)','shadow'],['Số trụ giữa sông (0 = tự chia)','piers'],['Hộ lan dẫn vào cầu, dài (m, 0 = không)','apron'],['Hộ lan xoè ra ở đầu xa (m)','flare'],['Tên cầu trên bia','name','text']]};
const songHash=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
// mép nước lượn: tổng vài sóng sin cố định theo x (m), biên độ khoảng ±0,7 m
const songBo=(x,k)=>.38*Math.sin(x*.21+k*1.7)+.22*Math.sin(x*.53+k*4.1)+.12*Math.sin(x*1.31+k*2.3);
const songT=()=>typeof T=='number'?T:0;
// nét cọ: dải thuôn theo các điểm P, nửa bề rộng w(k), k từ 0 tới 1; thuôn về 0 ở hai đầu nên nét mảnh và mềm
function songNet(g,P,w){const n=P.length-1,A=[],B=[];for(let i=0;i<=n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,h=w(i/n);
  A.push([P[i][0]-dy/l*h,P[i][1]+dx/l*h]);B.push([P[i][0]+dy/l*h,P[i][1]-dx/l*h])}
 g.beginPath();A.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));for(let i=n;i>=0;i--)g.lineTo(B[i][0],B[i][1]);g.closePath();g.fill()}
const songThuon=h=>k=>h*Math.pow(Math.sin(Math.PI*clamp(k,0,1)),.8);
// mặt nước nhấp nhô: mọi nét sóng uốn theo cùng một trường nên cả mặt sông đi chung một nhịp
const songNhap=(x,y,t)=>.2*Math.sin(x*.5-t*.75+y*.37)+.08*Math.sin(x*1.25+t*.5-y*.9);
// khoảng x đang thấy trên khung vẽ (toạ độ riêng của vật), để không vẽ phần sông ở ngoài hình
function songThay(g,X0,X1){try{const m=g.getTransform().inverse(),c=g.canvas,X=[[0,0],[c.width,0],[0,c.height],[c.width,c.height]].map(([x,y])=>m.a*x+m.c*y+m.e),a=Math.min(...X),b=Math.max(...X);
  return isFinite(a+b)?[Math.max(X0,a-2),Math.min(X1,b+2)]:[X0,X1]}catch(e){return[X0,X1]}}
// trụ giữa sông của một cây cầu: toạ độ dọc cầu
const cauTru=(o,L)=>{const n=+o.piers>0?Math.round(+o.piers):Math.max(0,Math.round(L/22)-1),P=[];for(let i=1;i<=n;i++)P.push(-L/2+L*i/(n+1));return P};
// các trụ cầu đứng trong sông, theo toạ độ riêng của sông (chỉ cầu vuông góc với dòng): để nét sóng rẽ quanh trụ
function songTru(o){const a=(+o.r||0)*Math.PI/180,c=Math.cos(a),s=Math.sin(a),R=[];for(const b of S.objs||[]){if(b.k!='bridge'||!objOn(b)||songDuoi(b)!=o)continue;
  const q=((+b.r||0)-(+o.r||0))*Math.PI/180;if(Math.abs(Math.sin(q))>.2)continue;const dx=b.x-o.x,dy=b.y-o.y,cx=dx*c+dy*s,cy=dy*c-dx*s,L=Math.max(6,+b.len||40);
  for(const p of cauTru(b,L))R.push([cx-p*Math.sin(q),cy+p*Math.cos(q),Math.max(4,+b.w||9.2)/2+2.3])}return R}
function drawRiver(g,o){const w=Math.max(4,+o.w||80),L=Math.max(4,+o.len||30),bk=clamp(+o.bank||2.4,0,12),fl=+o.flow||0,t=songT();
 const X0=-w/2,X1=w/2,step=1;
 const top=x=>-L/2+bk+songBo(x,1)*(bk>0?1:0),bot=x=>L/2-bk+songBo(x,2)*(bk>0?1:0);
 const edge=(f,d)=>{for(let x=X0;x<=X1+.01;x+=step)g.lineTo(x,f(x)+d)};
 // bờ đất: cỏ ở trên, đất ẩm sẫm dần xuống mép nước
 for(const s of [-1,1]){const ya=s*L/2,yb=s*(L/2-bk-.9),gr=g.createLinearGradient(0,ya,0,yb);
  gr.addColorStop(0,'#9fb27a');gr.addColorStop(.45,'#b49d70');gr.addColorStop(1,'#7f6c4c');g.fillStyle=gr;g.fillRect(X0,Math.min(ya,yb),w,Math.abs(yb-ya))}
 // mặt nước: hai mép lượn, sâu thẫm ở giữa dòng
 g.beginPath();g.moveTo(X0,top(X0));edge(top,0);for(let x=X1;x>=X0-.01;x-=step)g.lineTo(x,bot(x));g.closePath();
 const gr=g.createLinearGradient(0,-L/2+bk,0,L/2-bk);gr.addColorStop(0,'#78bfe0');gr.addColorStop(.12,'#4f9acb');gr.addColorStop(.5,'#2f6ea8');gr.addColorStop(.88,'#4f9acb');gr.addColorStop(1,'#78bfe0');
 g.fillStyle=gr;g.fill();
 g.save();g.clip();
 // nước nông sát bờ: dải sáng hơn bám theo mép
 for(const [f,s] of [[top,1],[bot,-1]]){g.beginPath();g.moveTo(X0,f(X0));edge(f,0);for(let x=X1;x>=X0-.01;x-=step)g.lineTo(x,f(x)+s*1.3);g.closePath();g.fillStyle='#a5d6ec55';g.fill()}
 const W2=(L-2*bk)/2,[V0,V1]=songThay(g,X0,X1),tr=fl?songTru(o):[],sg=Math.sign(fl)||1,tw=fl?t:0;
 // nước rẽ: càng gần trụ càng bị đẩy dạt ra hai bên, rồi khép dần lại phía hạ lưu
 const re=(x,y)=>{for(const [px,py,ex] of tr){const u=(x-px)*sg+ex,d=y-py;if(Math.abs(d)>7||u<-5||u>2*ex+14)continue;const k=u<0?1+u/5:u>2*ex?1-(u-2*ex)/14:1,m=1.7*k*k*(3-2*k);y=py+(d<0?-1:1)*Math.sqrt(d*d+m*m)}return y};
 // mảng sáng, mảng sẫm rất mờ trôi chậm: mặt nước có chiều sâu mà không cần nét
 for(let r=0,n=Math.max(2,Math.round(2*W2/6));r<n;r++){const y0=-W2+(r+.5)*2*W2/n,gap=19+songHash(r,21)*8,off=tw*fl*.45+songHash(r,22)*gap;
  for(let i=Math.floor((V0-12-off)/gap);i*gap+off<V1+12;i++){const x=i*gap+off+songHash(i,r+31)*6,y=y0+(songHash(r+5,i)-.5)*4,a=7+songHash(i,r)*5,b=1.3+songHash(r,i+3)*1.5,sang=songHash(i+9,r)>.45;
   g.save();g.translate(x,y);g.scale(a,b);const q=g.createRadialGradient(0,0,0,0,0,1),c=sang?'190,226,244':'14,52,92';q.addColorStop(0,`rgba(${c},${sang?.2:.17})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore()}}
 // nét sóng: từng nhóm 1 đến 3 nét cọ mảnh lồng nhau, thuôn hai đầu, uốn theo nhịp chung, đậm nhạt như thở; giữa dòng trôi nhanh, sát bờ chậm
 const rows=Math.max(3,Math.round(2*W2/2.5));
 for(let r=0;r<rows;r++){const y0=-W2+(r+.5)*2*W2/rows,c=y0/W2,mid=1-Math.abs(c),sp=fl*(.35+.65*(1-c*c))*(.88+songHash(r,3)*.24),gap=10+songHash(r,9)*6,off=tw*sp+songHash(r,1)*gap;
  for(let i=Math.floor((V0-14-off)/gap);i*gap+off<V1+2;i++){const h=songHash(i,r+11);if(h<.14)continue;
   const x=i*gap+off+songHash(r,i)*3,y=y0+(songHash(i,r)-.5)*1.7,len=3.2+songHash(r+2,i)*4.2,n=h>.72?3:h>.38?2:1,tho=.72+.28*Math.sin(tw*.55+h*40);
   for(let j=0;j<n;j++){const l=len*(1-j*.3),x1=x+(len-l)*(.25+.5*songHash(i+j,r)),yy=y+j*.42,P=[],N=10;for(let k=0;k<=N;k++){const X=x1+l*k/N;P.push([X,re(X,yy)+songNhap(X-tw*sp*.6,yy,tw)])}
    const al=(.34+.3*mid)*tho*(1-j*.26),hw=(.04-.007*j)*(.85+.3*h);
    g.fillStyle='#0f3c68';g.globalAlpha=al*.38;g.save();g.translate(.06,.11);songNet(g,P,songThuon(hw*1.2));g.restore();
    g.fillStyle='#eaf6fc';g.globalAlpha=al;songNet(g,P,songThuon(hw))}}}
 // lấp lánh: vảy nắng nhỏ, sáng lên rồi tắt dần
 g.fillStyle='#ffffff';for(let i=0;i<w*L/70;i++){const x=X0+(((songHash(i,5)*w+fl*tw*.6)%w)+w)%w;if(x<V0||x>V1)continue;const y=-W2+songHash(5,i)*2*W2,a=Math.sin(tw*(1.1+songHash(i,8)*.7)+i*1.7);if(a<.6)continue;
  const l=.12+songHash(i,6)*.16;g.globalAlpha=(a-.6)*1.7;g.beginPath();g.ellipse(x,y,l,.028,0,0,7);g.fill()}
 g.globalAlpha=1;g.restore();
 // viền mép nước: mép đất ướt mảnh, rồi hai lằn nước liếm bờ dập dềnh chậm
 for(const f of [top,bot]){const e=f===top?1:-1;g.beginPath();g.moveTo(X0,f(X0));edge(f,0);g.strokeStyle='#5b4a33aa';g.lineWidth=.12;g.stroke();
  for(const [d,am,al,wd] of [[.16,.07,.75,.055],[.55,.16,.32,.04]]){g.beginPath();for(let x=X0,k=0;x<=X1+.01;x+=step){if(x<V0-1||x>V1+1)continue;const y=f(x)+e*(d+am*Math.sin(tw*.9+x*.33+d*5)+am*.6*Math.sin(x*.9-tw*.5));k++?g.lineTo(x,y):g.moveTo(x,y)}
   g.strokeStyle='#ffffff';g.globalAlpha=al;g.lineWidth=wd;g.stroke()}g.globalAlpha=1}
 // cỏ lau, đá sát mép nước
 if(bk>0)for(const [f,s,k] of [[top,-1,1],[bot,1,2]])for(let x=X0+1;x<X1;x+=1.6){if(x<V0||x>V1)continue;const h=songHash(x,k);if(h<.35)continue;const y=f(x)+s*(.35+h*.6);
  if(h>.9){g.fillStyle='#8e8a80';g.beginPath();g.ellipse(x,y,.35,.25,h,0,7);g.fill();continue}
  g.strokeStyle=h>.7?'#5f7f3a':'#76924a';g.lineWidth=.09;for(let j=-1;j<=1;j++){g.beginPath();g.moveTo(x+j*.12,y);g.lineTo(x+j*.35+(h-.6)*.3,y+s*.75);g.stroke()}}}
// sông nằm dưới cầu (để lấy hướng và tốc độ nước cho vệt nước sau trụ)
function songDuoi(o){const L=S.objs||[];return L.find(r=>r.k=='river'&&objOn(r)&&Math.abs(r.y-o.y)<(+r.len||30)/2+(+o.len||40)/2&&Math.abs(r.x-o.x)<(+r.w||80)/2)}
/* nước va trụ cầu, vẽ theo cách nước chảy thật (gốc toạ độ ở tâm trụ, dòng chảy theo +x, trụ dài từ -ex tới ex, mỗi bên rộng 1 m):
   nước dồn lên ở mũi trụ -> sóng mũi toả hình chữ V sang hai bên -> bọt chạy men thân trụ -> tách khỏi vai trụ thành hai lằn nước lượn,
   xoáy so le trái phải trôi theo -> bọt vỡ nhỏ dần rồi tan. v: tốc độ dòng, sd: hạt giống cho từng trụ. */
function drawNuocTru(g,ex,v,t,sd){const TL=17,vb=v*.8,Xt=ex-1.2,H=(i,j)=>songHash(i+sd*3.7,j+sd),trang=(x0,x1,S)=>{const q=g.createLinearGradient(x0,0,x1,0);for(const [k,a] of S)q.addColorStop(k,`rgba(244,251,255,${a})`);return q};
 const bien=d=>.62*(1-Math.exp(-d/5)),LB=5.2,tam=d=>bien(d)*Math.sin((d-vb*t)*2*Math.PI/LB),nua=d=>1.02-.3*Math.exp(-Math.pow(d-2.6,2)/2.5)+d*.075;
 // vệt nước xáo: các mảng sáng rất mờ gối lên nhau, lượn theo xoáy, không có mép cứng
 for(let i=0;i<12;i++){const d=.5+i*TL/12,q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,'rgba(232,246,254,.17)');q.addColorStop(.5,'rgba(232,246,254,.085)');q.addColorStop(1,'rgba(232,246,254,0)');
  g.save();g.translate(Xt+d+.6,tam(d));g.scale(2.5,nua(d)*1.45);g.globalAlpha=Math.pow(1-i/12,.8);g.fillStyle=q;g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore()}
 // nước dồn trước mũi trụ
 g.save();g.translate(-ex+.5,0);g.scale(2,2.1);{const q=g.createRadialGradient(0,0,0,0,0,1);for(const [k,a] of [[0,.5],[.3,.36],[.6,.13],[.82,.035],[1,0]])q.addColorStop(k,`rgba(234,247,254,${a})`);g.fillStyle=q;g.beginPath();g.arc(0,0,1,0,7);g.fill()}g.restore();
 // sóng mũi: ba đường hyperbol mảnh, đậm ở mũi, mờ và thuôn dần về sau
 for(const [n,b,a,w] of [[.17,1.5,.95,.06],[.5,1.9,.5,.036],[.95,2.4,.28,.027]]){const x0=-ex-n-.04*Math.sin(t*1.7+n*6+sd),Y=6.2,P=[];
  for(let i=-34;i<=34;i++){const y=Y*Math.sign(i)*Math.pow(Math.abs(i)/34,1.4);P.push([x0+(Math.sqrt(y*y+b*b)-b)/.3+.07*Math.min(1,Math.abs(y))*Math.sin(Math.abs(y)*3.4-t*2.1+(i<0?1.3:0)+n*4),y])}
  g.fillStyle=trang(x0,x0+22,[[0,a],[.12,a*.62],[.6,a*.26],[1,0]]);songNet(g,P,k=>{const y=Math.abs(k-.5)*2;return w*(1-y)*(.8+.35*Math.sin(y*19-t*1.3))})}
 // bọt men hai bên thân trụ và hai lằn nước tách ra từ vai trụ, lượn theo xoáy
 for(const z of [-1,1]){const P=[[-ex-.1,z*.06]];for(let i=0;i<=10;i++){const x=i*.28;P.push([-ex+x,z*(Math.min(1,x/1.3)+.13+.045*Math.sin(x*5-t*3+z))])}
  g.fillStyle='rgba(248,253,255,.85)';songNet(g,P,k=>.055*(.35+.65*Math.abs(Math.sin(k*8-t*1.6+z))));
  for(const [k2,a,w] of [[1,.75,.045],[.62,.38,.03]]){const Q=[];for(let i=0;i<=44;i++){const d=i*TL*.8/44;Q.push([Xt+d,tam(d)*(.6+.4*k2)+z*nua(d)*k2+.05*Math.sin(d*3.1-t*2+z*2)])}
   g.fillStyle=trang(Xt,Xt+TL*.8,[[0,a],[.35,a*.6],[1,0]]);songNet(g,Q,k=>w*(1-k*.6)*(.55+.45*Math.sin(k*23-vb*t*2.6+z*1.7)))}}
 // xoáy so le: vành nước cuộn hở, mảnh, lớn dần rồi tan
 {const b=LB/2,off=vb*t/b;for(let i=Math.floor(-off);i+off<TL*.85/b;i++){const d=(i+off)*b;if(d<.4)continue;const z=((i%2)+2)%2?1:-1,q=d/(TL*.85),r=.3+d*.035,P=[];
   for(let k=0;k<=20;k++){const a=z*(k/20*4.3-t*.9)+i,rr=r*(1-k/20*.5);P.push([Xt+1.1+d+Math.cos(a)*rr*1.5,z*(nua(d)*.62)+tam(d)*.5+Math.sin(a)*rr])}
   g.fillStyle='#f2faff';g.globalAlpha=.4*Math.sin(Math.PI*clamp(q,0,1));songNet(g,P,songThuon(.026))}}
 // bọt li ti: men theo sóng mũi và thân trụ
 g.fillStyle='#ffffff';const ro=Array.from({length:10},()=>[]),hat=(x,y,r,a)=>{const k=Math.round(a*10);if(k>0)ro[Math.min(9,k-1)].push([x,y,r])}; // gom theo độ đậm, tô một lượt cho nhẹ máy
 for(let i=0;i<46;i++){const ph=(t*v*(.5+H(i,1)*.3)/3.6+H(i,2))%1,x=ph*3.6,z=i%2?1:-1,y=Math.min(1,x/1.3)+.12+Math.pow(H(i,3),2)*(.25+x*.22);hat(-ex-.1+x,z*y,.022+H(i,4)*.04,.9*Math.min(1,ph*8)*(1-ph*.6))}
 // bọt trong vệt nước: bám hai lằn nước, thưa và nhỏ dần
 for(let i=0;i<84;i++){const ph=(vb*t*(.9+H(i,5)*.2)/TL+H(i,6))%1,d=ph*TL,z=i%2?1:-1,m=H(i,7),y=tam(d)+z*nua(d)*(i%3?1-m*m*.45:m);hat(Xt+d,y+(H(i,9)-.5)*.22,(.022+H(i,8)*.045)*(1-ph*.5),.85*Math.min(1,ph*9)*Math.pow(1-ph,1.5))}
 ro.forEach((L,k)=>{if(!L.length)return;g.globalAlpha=(k+1)/10;g.beginPath();for(const [x,y,r] of L){g.moveTo(x+r*1.35,y);g.ellipse(x,y,r*1.35,r,0,0,Math.PI*2)}g.fill()});
 g.globalAlpha=1}
function drawBridge(g,o){const w=Math.max(4,+o.w||9.2),L=Math.max(6,+o.len||40),sd=+o.shadow||0,t=songT(),hw=w/2,R=hw-.35;
 const sa=typeof shadowAlpha=='function'?shadowAlpha():.32,riv=songDuoi(o),fl=riv?+riv.flow||0:0;
 const piers=cauTru(o,L);
 const ex=hw+2.3;                                                                                      // trụ nhô ra khỏi mép cầu
 // nước quanh trụ: xem drawNuocTru; dòng chảy ngược thì lật ngang
 if(riv&&fl)piers.forEach((py,i)=>{g.save();g.translate(0,py);g.scale(Math.sign(fl),1);drawNuocTru(g,ex,Math.abs(fl),t,i+1);g.restore()});
 // bóng cầu đổ xuống nước, lệch sang phải như bóng xe, cây; thu dần về hai đầu cầu (mố cầu sát đất)
 if(sd&&sa){g.save();g.globalAlpha=Math.min(.55,sa*1.3);g.fillStyle='#0d2233';g.beginPath();g.moveTo(hw,-L/2+.5);g.lineTo(hw+sd,-L/2+8);g.lineTo(hw+sd,L/2-8);g.lineTo(hw,L/2-.5);g.closePath();g.fill();g.restore()}
 // trụ cầu: vệt ướt sẫm sát mặt nước, thân trụ thuôn, mũi nhọn đón dòng nước, nhô ra hai bên mặt cầu
 for(const py of piers){g.fillStyle='#00000038';g.beginPath();g.ellipse(.45,py+.45,ex,1.05,0,0,7);g.fill();
  g.beginPath();g.moveTo(-ex-.12,py);g.lineTo(-ex+1.26,py-1.09);g.lineTo(ex-1.26,py-1.09);g.lineTo(ex+.12,py);g.lineTo(ex-1.26,py+1.09);g.lineTo(-ex+1.26,py+1.09);g.closePath();g.fillStyle='#173f5899';g.fill();
  g.beginPath();g.moveTo(-ex,py);g.lineTo(-ex+1.3,py-1);g.lineTo(ex-1.3,py-1);g.lineTo(ex,py);g.lineTo(ex-1.3,py+1);g.lineTo(-ex+1.3,py+1);g.closePath();
  const gp=g.createLinearGradient(0,py-1,0,py+1);gp.addColorStop(0,'#dcd7cc');gp.addColorStop(1,'#9d978a');g.fillStyle=gp;g.fill();g.strokeStyle='#6e695f';g.lineWidth=.1;g.stroke()}
 // hộ lan tôn sóng hai bên đoạn đường thu hẹp vào cầu (apron: dài, m; flare: xoè ra thêm ở đầu xa, m)
 const ap=Math.max(0,+o.apron||0),fr=+o.flare||0;
 if(ap)for(const e of [-1,1])for(const s of [-1,1]){const x0=s*(hw-.18),y0=e*L/2,x1=s*(hw-.18+fr),y1=e*(L/2+ap),n=Math.max(2,Math.round(ap/2));
  g.strokeStyle='#00000030';g.lineWidth=.32;g.beginPath();g.moveTo(x0+.15,y0+.15);g.lineTo(x1+.15,y1+.15);g.stroke();
  g.strokeStyle='#cfd4d8';g.lineWidth=.3;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();
  g.strokeStyle='#8c9399';g.lineWidth=.06;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();
  g.fillStyle='#5d646b';for(let i=1;i<=n;i++){const k=i/n;g.fillRect(x0+(x1-x0)*k-.12+s*.18,y0+(y1-y0)*k-.12,.24,.24)}
  g.fillStyle='#d23b2f';g.beginPath();g.arc(x1,y1,.28,0,7);g.fill()}                               // đầu hộ lan sơn đỏ
 // mặt cầu
 g.fillStyle='#9a9c9e';g.fillRect(-hw,-L/2,w,L);
 g.fillStyle='#c6c5c0';g.fillRect(-R,-L/2,.95,L);g.fillRect(R-.95,-L/2,.95,L);                    // lề bộ hành
 g.fillStyle='#8a8c8f';g.fillRect(-R+.95,-L/2,.12,L);g.fillRect(R-1.07,-L/2,.12,L);                 // bó vỉa
 g.strokeStyle='#a9a8a2';g.lineWidth=.05;g.beginPath();for(let y=-L/2+1.5;y<L/2;y+=1.5){g.moveTo(-R,y);g.lineTo(-R+.95,y);g.moveTo(R-.95,y);g.lineTo(R,y)}g.stroke();
 // khe co giãn trên đỉnh trụ và hai đầu cầu (thấy ở lề bộ hành; mặt đường vẽ đè giữa)
 g.fillStyle='#4f555b';for(const y of [-L/2+.3,L/2-.3,...piers])g.fillRect(-hw,y-.1,w,.2);
 // lan can: dầm chân bê tông, cột đều 2 m, hai thanh ống thép; bóng lan can đổ ra ngoài
 for(const s of [-1,1]){const x=s*(hw-.18);
  if(s>0&&sa){g.fillStyle='#00000040';g.fillRect(hw,-L/2,.45,L)}
  g.fillStyle='#e4e3de';g.fillRect(x-.18,-L/2,.36,L);g.strokeStyle='#7a7d80';g.lineWidth=.05;g.strokeRect(x-.18,-L/2,.36,L);
  g.strokeStyle='#5d646b';g.lineWidth=.07;g.beginPath();g.moveTo(x-.07,-L/2);g.lineTo(x-.07,L/2);g.moveTo(x+.07,-L/2);g.lineTo(x+.07,L/2);g.stroke();
  for(let y=-L/2+1,i=0;y<L/2-.5;y+=2,i++){g.fillStyle='#00000035';g.fillRect(x-.2+.12,y-.2+.12,.4,.4);g.fillStyle='#f6f5f1';g.fillRect(x-.2,y-.2,.4,.4);
   g.strokeStyle='#6f7377';g.lineWidth=.04;g.strokeRect(x-.2,y-.2,.4,.4)}}
 // trụ đầu cầu ở bốn góc
 for(const e of [-1,1])for(const s of [-1,1]){const x=s*(hw-.15),y=e*(L/2-.05);g.fillStyle='#00000040';g.fillRect(x-.55+.2,y-.55+.2,1.1,1.1);
  g.fillStyle='#ecebe6';g.fillRect(x-.55,y-.55,1.1,1.1);g.fillStyle='#c9c7c0';g.fillRect(x-.32,y-.32,.64,.64);g.strokeStyle='#6f7377';g.lineWidth=.06;g.strokeRect(x-.55,y-.55,1.1,1.1)}
 // bia tên cầu: phiến đá bên phải ở đầu cầu phía xe đi lên tới (đầu dưới)
 const nm=String(o.name||'').trim();if(nm){g.save();g.font='bold .95px Arial,system-ui,sans-serif';const tw=g.measureText(nm).width+1.2,bx=hw+4.2,by=L/2+1.4;
  g.fillStyle='#00000040';g.fillRect(bx+.2,by+.2,tw,1.6);g.fillStyle='#f3efe4';g.fillRect(bx,by,tw,1.6);g.strokeStyle='#5a4e3c';g.lineWidth=.12;g.strokeRect(bx,by,tw,1.6);
  g.strokeStyle='#5a4e3c80';g.lineWidth=.05;g.strokeRect(bx+.18,by+.18,tw-.36,1.24);
  g.fillStyle='#2a3f66';g.textAlign='left';g.textBaseline='middle';g.fillText(nm,bx+.6,by+.83);g.restore()}}
{const da0=drawArea;drawArea=function(g,o){if(o.k!='river'&&o.k!='bridge')return da0(g,o);g.save();g.translate(o.x,o.y);g.rotate((o.r||0)*Math.PI/180);(o.k=='river'?drawRiver:drawBridge)(g,o);g.restore()}}
