/* BẢN XEM TRƯỚC: sedan mẫu 1 vẽ theo 5 kiểu mỹ thuật. Cần STK, hpLogo (hieuphan.js). Đơn vị mét, đầu xe hướng lên. */
const SD5=(()=>{const {shape,box,ell,fill,edge,ln,moved,dash,ban,mix}=STK;
const doi=H=>shape(H.concat(H.filter(q=>q[0]>0).map(([x,y])=>[-x,y]).reverse())),hai=f=>{f(1);f(-1)},trong=(g,P,f)=>{g.save();g.clip(P);f();g.restore()};
const G=(g,x0,y0,x1,y1,L)=>{const q=g.createLinearGradient(x0,y0,x1,y1);L.forEach(([p,c])=>q.addColorStop(p,c));return q};
const cong=(g,s,P,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(s*P[0],P[1]);g.bezierCurveTo(s*P[2],P[3],s*P[4],P[5],s*P[6],P[7]);g.stroke()};
const px=g=>{const m=g.getTransform();return Math.hypot(m.a,m.b)};
// dáng chung của mẫu 1
const B=doi([[0,-2.19],[.42,-2.15],[.72,-2.0],[.85,-1.66],[.875,-1.1],[.855,-.3],[.86,.6],[.875,1.3],[.84,1.8],[.7,2.08],[.4,2.17],[0,2.19]]);
const K=doi([[0,-1.0],[.4,-.96],[.64,-.82],[.7,-.45],[.69,.5],[.66,1.15],[.52,1.42],[0,1.5]]),N=doi([[0,-.42],[.38,-.4],[.53,-.28],[.56,.1],[.55,.65],[.48,.92],[0,.98]]);
const guong=s=>shape([[s*.84,-.72],[s*1.0,-.76],[s*1.07,-.66],[s*1.03,-.57],[s*.85,-.6]]),truoc=s=>shape([[s*.4,-2.12],[s*.68,-2.0],[s*.81,-1.74],[s*.83,-1.56],[s*.75,-1.76],[s*.62,-1.93]]),sau=s=>shape([[s*.34,2.05],[s*.62,1.99],[s*.76,1.74],[s*.96,1.72],[s*.96,2.32],[s*.34,2.32]],.04);
const CAPO=[.3,-2.02,.46,-1.7,.55,-1.3,.6,-.86],VAI=[.74,-1.72,.8,-.9,.775,.7,.77,1.72],TRU=[[.66,-.8,.6,-.6,.56,-.45,.5,-.3],[.6,1.3,.56,1.15,.52,1.02,.46,.88]];
const banh=(g,a,c,v)=>hai(s=>{for(const [y,r] of [[-1.36,a],[1.37,0]]){g.save();g.translate(s*.79,y);g.rotate(r);const p=box(-.12,-.32,.24,.64,.08);fill(g,p,c);if(v)edge(g,p,v[0],v[1]);g.restore()}});
const phanh=g=>{if(lampBrake)hai(s=>{const x=s*.6,y=2.1,r=.85,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(255,50,40,.9)');q.addColorStop(.45,'rgba(255,50,40,.4)');q.addColorStop(1,'rgba(255,50,40,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)})};
const den=(g,ct,vien,w,cs='#a5121c')=>trong(g,B,()=>hai(s=>{const f=truoc(s),t=sau(s);fill(g,f,ct);edge(g,f,vien,w);fill(g,t,lampBrake?'#ff3527':cs);if(lampBrake)trong(g,t,()=>fill(g,ell(s*.58,2.07,.2,.04),'#ffe9e2'));edge(g,t,vien,w)}));
// vảy sóng nước; M: các màu, v: màu nét
const song=(g,x0,x1,y0,y1,q,M,v,w)=>{for(let y=y0+q*.1,j=0;y<y1+q*.5;y+=q*.32,j++)for(let x=x0-q+(j%2?q/2:0);x<x1+q;x+=q){fill(g,ell(x,y,q*.5),M[j%M.length]);g.strokeStyle=v;g.lineWidth=w;for(const k of [.48,.27]){g.beginPath();g.arc(x,y,q*k,Math.PI,Math.PI*2);g.stroke()}}};
// lưới mảnh vỡ cố định: khảm vỏ trứng, men rạn
const luoi=(q,f)=>{const P=(i,j)=>[(i+(ban(i,j,1)-.5)*.85)*q,(j+(ban(i,j,2)-.5)*.85)*q],n=Math.ceil(1/q),m=Math.ceil(2.3/q);for(let i=-n;i<n;i++)for(let j=-m;j<m;j++)f(P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1),i,j)};
const daGiac=L=>{const p=new Path2D();L.forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));p.closePath();return p};

/* 1. TRANH ĐÔNG HỒ: giấy điệp, nét khắc gỗ dày mỏng, mảng màu in lệch nét, sóng đỏ vàng ở cốp */
function dongho(g,a){const I='#2b211a',SON='#c43a28',HOE='#e0a630',GIAY='#f8eed6';phanh(g);banh(g,a,'#3a2f28',[I,.05]);
 const net=(p,w)=>{edge(g,p,I,w*.85);edge(g,moved(p,w*.22,w*.26),I,w*.6)};
 const diep=(p,c,x=.035,y=.04)=>{fill(g,p,GIAY);trong(g,p,()=>{fill(g,moved(p,x,y),c);const b=p.b,n=Math.min(260,55*(b[2]-b[0])*(b[3]-b[1]));for(let i=0;i<n;i++)fill(g,ell(b[0]+(b[2]-b[0])*ban(i,3,1),b[1]+(b[3]-b[1])*ban(i,7,2),.011+.02*ban(i,1,3),.008+.01*ban(i,2,4)),i%3?'#fffdf2b0':'#8a5f3466')})};
 hai(s=>{const m=guong(s);diep(m,SON);net(m,.065)});diep(B,'#fbf4e0');
 trong(g,B,()=>{hai(s=>{cong(g,s,VAI,.17,SON);cong(g,s,[.62,-1.75,.69,-1.4,.7,-1.1,.7,-.9],.05,HOE)});g.save();g.beginPath();g.rect(-1,1.5,2,1);g.clip();song(g,-.9,.9,1.45,2.3,.44,[SON,HOE,'#f3dcae'],I,.032);g.restore();
  hai(s=>{cong(g,s,CAPO,.05,I);cong(g,s,[.14,-1.95,.2,-1.7,.25,-1.45,.27,-1.2],.028,I)});g.strokeStyle=I;g.lineWidth=.035;g.beginPath();g.moveTo(-.3,-2.04);g.quadraticCurveTo(0,-2.0,.3,-2.04);g.stroke()});
 diep(K,'#2d4048');trong(g,K,()=>{for(let i=0;i<5;i++)ln(g,-.5+i*.12,-.5,-.34+i*.12,-.86,.028,'#d4dccb');for(let i=0;i<3;i++)ln(g,.1+i*.12,1.34,.22+i*.12,1.08,.025,'#d4dccb99')});hai(s=>{for(const P of TRU){cong(g,s,P,.13,I);cong(g,s,P,.07,GIAY)}ln(g,s*.56,.3,s*.7,.3,.06,GIAY)});net(K,.07);
 diep(N,'#fffaee',.02,.02);net(N,.075);den(g,'#ffe9a8',I,.055,'#c92f20');net(B,.09);hpLogo(g,0,.28,.96)}

/* 2. SƠN MÀI: nền son then bóng sâu, viền và mây vàng lá, nóc khảm vỏ trứng */
function sonmai(g,a){const V='#e3b04b',V2='#8a5a17',vang=G(g,-.9,-2.2,.9,2.2,[[0,'#8f6120'],[.2,'#f6d98a'],[.4,'#c98f2f'],[.6,'#ffe9a9'],[.8,'#b87c25'],[1,'#f1cd76']]);phanh(g);banh(g,a,'#120c0b',[V2,.02]);
 hai(s=>{const m=guong(s);fill(g,m,'#1c0f0d');edge(g,m,V,.035)});
 fill(g,B,G(g,-.88,0,.88,0,[[0,'#3a0608'],[.16,'#7d0f14'],[.34,'#c32424'],[.5,'#a3171b'],[.8,'#7d0f14'],[1,'#2c0405']]));
 trong(g,B,()=>{const q=g.createRadialGradient(0,-1.5,.1,0,-1.4,1.1);q.addColorStop(0,'#e8483a88');q.addColorStop(1,'#e8483a00');fill(g,box(-1,-2.3,2,2),q);for(let i=0;i<230;i++){const x=ban(i,5,1)*1.8-.9,y=ban(i,9,2)*4.4-2.2,r=.008+.022*ban(i,2,3)**2;if(Math.abs(x)>.42||y<-1.2||y>1.6)fill(g,ell(x,y,r,r*.7),i%3?'#f3cd7299':'#ffe9b0cc')}
  // mây vàng lá trên ca-pô và cốp
  const may=(x,y,k,s)=>{g.save();g.translate(x,y);g.scale(k*s,k);g.strokeStyle=vang;g.lineWidth=.05;g.lineCap='round';g.beginPath();g.moveTo(-.5,.12);g.quadraticCurveTo(-.2,.16,.02,.1);g.arc(.05,-.03,.13,Math.PI*.6,Math.PI*2.1);g.stroke();g.beginPath();g.arc(.06,-.03,.055,Math.PI*.4,Math.PI*1.8);g.stroke();g.beginPath();g.arc(.27,.03,.1,-Math.PI*.9,Math.PI*.45);g.lineTo(.0,.2);g.stroke();g.restore()};
  hai(s=>{may(s*.3,-1.55,.62,s);may(s*.36,-1.18,.45,s)});hai(s=>may(s*.22,1.85,.42,s));
  hai(s=>cong(g,s,VAI,.05,vang))});
 fill(g,K,G(g,-.6,-1,.6,1.5,[[0,'#2c1d1a'],[.4,'#0f0908'],[1,'#1d1210']]));trong(g,K,()=>{g.fillStyle='#ffe2a82e';g.beginPath();g.moveTo(-.6,-.4);g.lineTo(-.35,-.4);g.lineTo(0,-1.1);g.lineTo(-.22,-1.1);g.fill()});edge(g,K,vang,.05);hai(s=>{for(const P of TRU)cong(g,s,P,.06,'#9c1a1c')});
 fill(g,N,'#4a3122');trong(g,N,()=>luoi(.105,(a,b,c,d,i,j)=>{const x=(a[0]+b[0]+c[0]+d[0])/4,y=(a[1]+b[1]+c[1]+d[1])/4,k=.87;fill(g,daGiac([a,b,c,d].map(q=>[x+(q[0]-x)*k,y+(q[1]-y)*k])),['#fffaf0','#f7ecd9','#fdf4e4','#efe2cb'][ban(i,j,5)*4|0])}));edge(g,N,vang,.055);{const d=ell(0,.28,.53);fill(g,d,'#fffaf0');edge(g,d,vang,.03)}
 den(g,'#ffe9a0',V2,.03,'#e0332a');edge(g,B,'#1a0606',.05);edge(g,B,vang,.028);hpLogo(g,0,.28,.93)}

/* 3. GỐM BÁT TRÀNG: men trắng ngà bóng, rạn chân chim, hoa văn sóng nước và viền men lam */
function gom(g,a){const L='#1d4a98',L2='#4f7fc4',L3='#a9c4e6';phanh(g);banh(g,a,'#1c2740',[ '#0e1526',.02]);
 hai(s=>{const m=guong(s);fill(g,m,G(g,0,-.78,0,-.55,[[0,'#3c69b4'],[1,'#163a7c']]));edge(g,m,'#12306a',.025)});
 fill(g,B,G(g,-.88,0,.88,0,[[0,'#aebccd'],[.12,'#e2e9ef'],[.32,'#ffffff'],[.7,'#f6f9fa'],[.9,'#d6dfe8'],[1,'#98a8bc']]));
 trong(g,B,()=>{g.strokeStyle='#8c9db366';g.lineWidth=.009;luoi(.2,(a,b,c,d,i,j)=>{g.beginPath();if(ban(i,j,7)>.25){g.moveTo(...a);g.lineTo(...b)}if(ban(i,j,8)>.25){g.moveTo(...a);g.lineTo(...d)}g.stroke()});
  const V=(y0,y1,q)=>{g.save();g.beginPath();g.rect(-1,y0,2,y1-y0);g.clip();song(g,-.9,.9,y0,y1,q,[L3,'#eef4fa',L2],L,.026);g.restore();for(const y of [y0,y1]){ln(g,-1,y,1,y,.045,L)}};
  V(-1.5,-1.1,.3);V(1.6,1.9,.3);ln(g,-1,-1.57,1,-1.57,.015,L);ln(g,-1,1.53,1,1.53,.015,L);edge(g,B,L,.15);edge(g,B,'#f4f8fb',.075);
  hai(s=>cong(g,s,[.34,-2.0,.4,-1.85,.45,-1.72,.48,-1.6],.022,L2));fill(g,ell(-.5,-1.82,.05,.12),'#ffffffd0')});
 fill(g,K,G(g,-.6,-1,.6,1.5,[[0,'#35558e'],[.4,'#142a55'],[1,'#0d1c3b']]));trong(g,K,()=>{g.fillStyle='#e4effb55';g.beginPath();g.moveTo(-.6,-.4);g.lineTo(-.38,-.4);g.lineTo(0,-1.1);g.lineTo(-.2,-1.1);g.fill()});edge(g,K,L,.04);hai(s=>{for(const P of TRU)cong(g,s,P,.075,'#f4f8fb')});
 fill(g,N,G(g,-.55,0,.55,0,[[0,'#d3dde7'],[.25,'#ffffff'],[.8,'#fbfcfc'],[1,'#c9d4e0']]));edge(g,N,L,.05);
 den(g,'#fff1b8','#12306a',.03,'#c21f2b');edge(g,B,'#163a7c',.03);hpLogo(g,0,.28,.98)}

/* 4. GIẤY CẮT: nhiều lớp giấy màu chồng nhau, mỗi lớp có bóng đổ riêng */
function giay(g,a){const z=px(g),lop=(p,c,h=.05)=>{g.save();g.shadowColor='#0000007a';g.shadowBlur=h*1.5*z;g.shadowOffsetX=h*.55*z;g.shadowOffsetY=h*.8*z;fill(g,p,c);g.restore();edge(g,moved(p,-.006,-.008),'#ffffff55',.012)};
 const thu=(P,kx,ky,y=0)=>{const q=new Path2D();q.addPath(P,new DOMMatrix([kx,0,0,ky,0,y]));return q};phanh(g);banh(g,a,'#2b2d33');hai(s=>lop(guong(s),'#bf1a2b',.04));
 lop(B,'#bf1a2b',.06);lop(thu(B,.9,.955),'#f0c9bd',.035);lop(thu(B,.81,.915),'#fffaf2',.045);
 trong(g,thu(B,.81,.915),()=>{lop(shape([[-1,-1.55],[-.4,-1.42],[0,-1.38],[.4,-1.42],[1,-1.55],[1,-1.12],[.4,-1.02],[0,-1.0],[-.4,-1.02],[-1,-1.12]],.02),'#bf1a2b',.03);lop(shape([[-1,-1.32],[-.4,-1.2],[0,-1.17],[.4,-1.2],[1,-1.32],[1,-.7],[-1,-.7]],.02),'#f0c9bd',.03);lop(shape([[-1,1.62],[0,1.74],[1,1.62],[1,1.8],[0,1.92],[-1,1.8]],.02),'#bf1a2b',.03)});
 lop(K,'#39424f',.05);trong(g,K,()=>lop(shape([[-.8,-.35],[-.2,-1.2],[.06,-1.2],[-.55,-.3]],.01),'#5d6b7c',.015));hai(s=>{for(const P of TRU)cong(g,s,P,.08,'#fffaf2')});
 lop(N,'#ffffff',.06);hai(s=>{lop(truoc(s),'#ffe08a',.025);trong(g,B,()=>lop(sau(s),lampBrake?'#ff3527':'#7c0d18',.025))});hpLogo(g,0,.28,.98)}

/* 5. TRUYỆN TRANH: viền mực đen to nhỏ, chấm tram đỏ, mảng bóng gắt, tia tốc độ */
function truyen(g,a){const I='#0d0e12',D='#e1192d';phanh(g);banh(g,a,I);hai(s=>{const m=guong(s);fill(g,m,D);edge(g,m,I,.06)});fill(g,B,'#ffffff');
 trong(g,B,()=>{for(let i=0;i<14;i++)for(let j=-32;j<33;j++){const x=.9-i*.075,y=j*.075+(i%2?.0375:0),r=.043*(1-i/12);if(r>.006)fill(g,ell(x,y,r),D)}
  for(const [x,y,h,w] of [[-.5,-1.95,.8,.045],[-.38,-1.9,.55,.03],[-.27,-1.98,.36,.022]])fill(g,daGiac([[x-w/2,y],[x+w/2,y],[x+.02,y+h]]),I);
  fill(g,daGiac([[-.02,-2.3],[.4,-2.3],[.3,-.9],[.08,-.9]]),D);ln(g,-.02,-2.3,.08,-.9,.035,I);ln(g,.4,-2.3,.3,-.9,.035,I);fill(g,daGiac([[.06,1.4],[.32,1.4],[.4,2.3],[0,2.3]]),D);ln(g,.06,1.4,0,2.3,.035,I);ln(g,.32,1.4,.4,2.3,.035,I);cong(g,-1,VAI,.04,I)});
 fill(g,K,'#27b4e8');trong(g,K,()=>{fill(g,daGiac([[.1,-1.1],[.9,-1.1],[.9,1.6],[.5,1.6]]),'#0f6fb0');for(const [x,w] of [[-.62,.16],[-.38,.07]])fill(g,daGiac([[x,-.35],[x+w,-.35],[x+w+.36,-1.1],[x+.36,-1.1]]),'#ffffff');fill(g,daGiac([[-.45,1.5],[-.33,1.5],[-.15,1.0],[-.27,1.0]]),'#ffffff')});hai(s=>{for(const P of TRU)cong(g,s,P,.085,I);ln(g,s*.56,.3,s*.7,.3,.07,I)});edge(g,K,I,.075);
 fill(g,N,'#ffffff');edge(g,N,I,.085);den(g,'#ffe12e',I,.05,'#ff2b3d');edge(g,B,I,.095);edge(g,moved(B,.02,.025),I,.05);hpLogo(g,0,.28,.94)}
return[dongho,sonmai,gom,giay,truyen]})();
const X5TEN=['Tranh Đông Hồ','Sơn mài','Gốm Bát Tràng','Giấy cắt lớp','Truyện tranh'];
{const f=MODEL.car;MODEL.car=(g,w,l,col,a,o)=>{const m=/^x([1-5])$/.exec(o&&o.v&&o.v.skin||'');if(!m)return f(g,w,l,col,a,o);g.save();g.lineJoin='round';SD5[m[1]-1](g,a||0);g.restore()}}
