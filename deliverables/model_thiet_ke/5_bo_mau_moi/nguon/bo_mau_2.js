/* Bộ 6–10: brick (Khối lắp ráp), pixel (Điểm ảnh), water (Màu nước), lacquer (Sơn mài), neon (Neon đêm).
   Nạp SAU bo_mau.js và trang_mau.js. Mở rộng RENDER/CAR/STY/SETS và bọc các hàm nền, không đổi bộ 1–5. */
const NEW_=['brick','pixel','water','lacquer','neon'];
const hash=(x,y,n=0)=>{const v=Math.sin(x*127.1+y*311.7+n*74.7)*43758.5453;return v-Math.floor(v)};
let NOSTUD=0;const HIT=document.createElement('canvas').getContext('2d');
const inside=(p,x,y,r)=>[[0,0],[r,0],[-r,0],[0,r],[0,-r]].every(q=>HIT.isPointInPath(p,x+q[0],y+q[1]));
function studs(g,p,c,q=.46,r=.15){const [a,b,d,e]=p.b,nx=Math.floor((d-a)/q),ny=Math.floor((e-b)/q);for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const x=(a+d)/2+(i-(nx-1)/2)*q,y=(b+e)/2+(j-(ny-1)/2)*q;if(!inside(p,x,y,r*1.15))continue;
  fill(g,ell(x+.035,y+.045,r,r),sh(c,-.3));const s=ell(x,y,r,r);fill(g,s,sh(c,.07));crescent(g,s,.03,.035,sh(c,.42))}}
function flecks(g,p,n,f){const [a,b,d,e]=p.b;for(let i=0;i<n;i++){const u=hash(i,a*3+1,1),v=hash(i,b*3+2,2);f(a+(d-a)*u,b+(e-b)*v,hash(i,d,3),i)}}
function eggshell(g,p,c){fill(g,p,'#3a2a20');g.save();g.clip(p);const [a,b,d,e]=p.b,q=.17;for(let x=a-q,i=0;x<d+q;x+=q,i++)for(let y=b-q,j=0;y<e+q;y+=q,j++){const J=(i,j,n)=>(hash(i+a,j+b,n)-.5)*q*.6,P=[[x+J(i,j,1),y+J(i,j,2)],[x+q+J(i+1,j,1),y+J(i+1,j,2)],[x+q+J(i+1,j+1,1),y+q+J(i+1,j+1,2)],[x+J(i,j+1,1),y+q+J(i,j+1,2)]],m=[(P[0][0]+P[2][0])/2,(P[0][1]+P[2][1])/2];
  g.fillStyle=mix(c,'#cdb78e',hash(i,j,5)*.42);g.beginPath();P.forEach((r,k)=>{const X=m[0]+(r[0]-m[0])*.9,Y=m[1]+(r[1]-m[1])*.9;k?g.lineTo(X,Y):g.moveTo(X,Y)});g.fill()}g.restore()}
const GOLD='#e0ad4c';
Object.assign(RENDER,{
 brick(g,p,c,o={}){const k=o.k||1;fill(g,p,c);crescent(g,p,-.05*k,-.06*k,sh(c,-.28));crescent(g,p,.04*k,.045*k,sh(c,.38));edge(g,p,sh(c,-.5),.022);const [a,b,d,e]=p.b;if(d-a>.85&&e-b>.45&&!o.flat&&!NOSTUD)studs(g,p,c)},
 pixel(g,p,c,o={}){const k=o.k||1;fill(g,p,c);crescent(g,p,-.2*k,-.12*k,mix(c,'#2a1f55',.36));crescent(g,p,.1*k,.1*k,sh(c,.45));edge(g,p,'#1a1730',.13*(o.ink||1))},
 water(g,p,c,o={}){const [a,b,d,e]=p.b,w=d-a,h=e-b,R=Math.max(w,h);fill(g,p,'#fbf8f0');g.save();g.clip(p);g.globalAlpha=.62;g.fillStyle=c;g.fillRect(a-1,b-1,w+2,h+2);
  flecks(g,p,16,(x,y,t,i)=>{const r=R*(.12+.2*t),q=g.createRadialGradient(x,y,0,x,y,r),cc=i%3?sh(c,-.22):'#fffdf6';q.addColorStop(0,cc);q.addColorStop(.7,cc+'99');q.addColorStop(1,cc+'00');g.globalAlpha=i%3?.34:.42;g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)});
  for(const [W,A] of [[.2,.16],[.1,.24],[.045,.45]]){g.globalAlpha=A;edge(g,p,sh(c,-.42),W*(o.k||1))}g.restore();g.globalAlpha=1;edge(g,moved(p,.018,-.014),'#3d3846bb',.026)},
 lacquer(g,p,c,o={}){const [a,b,d,e]=p.b;if(lum(c)>.72)eggshell(g,p,c);else{const q=g.createLinearGradient(a,b,d,e);q.addColorStop(0,sh(c,.16));q.addColorStop(.45,c);q.addColorStop(1,sh(c,-.5));fill(g,p,q);g.save();g.clip(p);flecks(g,p,Math.min(90,14*(d-a)*(e-b)),(x,y,t)=>fill(g,ell(x,y,.012+.016*t,.012+.016*t),t>.5?'#f3cf7a':'#b87a2a'));g.restore()}
  const s=g.createLinearGradient(a,0,d,0);s.addColorStop(0,'#ffffff00');s.addColorStop(.24,'#ffffff3d');s.addColorStop(.36,'#ffffff08');s.addColorStop(1,'#00000030');fill(g,p,s);edge(g,p,'#1a0f0b',.085*(o.ink||1));edge(g,p,GOLD,.042*(o.ink||1))},
 neon(g,p,c,o={}){const k=o.ink||1;fill(g,p,mix('#0b0f22',c,.16));g.save();g.lineJoin='round';for(const [w,a] of [[.42,.07],[.28,.11],[.16,.22]]){g.globalAlpha=a;edge(g,p,c,w*k)}g.restore();edge(g,p,c,.065*k);edge(g,p,sh(c,.72),.022*k)}
});
Object.assign(CAR,{
 brick:{w:.97,r:.1,body:[[0,-1],[.97,-1],[.99,-.9],[.99,.9],[.97,1],[0,1]],can:[[0,-.44],[.8,-.44],[.84,-.34],[.84,.62],[.78,.7],[0,.7]],roof:[[0,-.17],[.7,-.17],[.7,.46],[0,.46]],A:[[.8,-.41],[.64,-.15]],C:[[.78,.66],[.64,.44]],pw:.09},
 pixel:{w:1,r:.18,body:[[0,-1],[.7,-1],[.96,-.82],[.96,.84],[.8,1],[0,1]],can:[[0,-.44],[.6,-.44],[.78,-.26],[.78,.52],[.62,.7],[0,.7]],roof:[[0,-.12],[.58,-.12],[.58,.42],[0,.42]],A:[[.7,-.32],[.54,-.1]],C:[[.66,.6],[.52,.4]],pw:.12},
 water:{...CAR.gloss,w:.96,pw:.085},
 lacquer:{w:.98,body:[[0,-1],[.34,-.985],[.6,-.93],[.84,-.86],[.97,-.68],[.95,-.46],[.86,-.26],[.86,.1],[.95,.36],[1,.58],[.95,.78],[.74,.93],[.4,.99],[0,1]],can:[[0,-.4],[.4,-.385],[.66,-.31],[.76,-.16],[.77,.12],[.74,.38],[.62,.56],[.36,.65],[0,.665]],roof:[[0,-.1],[.34,-.095],[.54,-.04],[.6,.1],[.58,.28],[.48,.4],[.28,.445],[0,.45]],A:[[.7,-.26],[.52,-.05]],C:[[.63,.53],[.48,.37]],pw:.075},
 neon:{w:.98,r:.1,body:[[0,-1],[.36,-.99],[.8,-.86],[.98,-.6],[.9,-.2],[.9,.2],[1,.5],[.96,.86],[.7,1],[0,.97]],can:[[0,-.42],[.4,-.4],[.74,-.2],[.76,.36],[.5,.7],[0,.72]],roof:[[0,-.06],[.44,-.05],[.56,.04],[.52,.36],[.36,.46],[0,.46]],A:[[.7,-.2],[.5,0]],C:[[.5,.64],[.38,.44]],pw:.035}
});
Object.assign(STY,{brick:{glass:'#6fb6d8',ink:'#23282f',lampF:'#fff6c4',lampR:'#e0261f'},pixel:{glass:'#2c4a86',ink:'#1a1730',lampF:'#fff3a0',lampR:'#ff3d3d'},water:{glass:'#5d7b92',ink:'#3d3846',lampF:'#fff2b8',lampR:'#c93a35'},lacquer:{glass:'#1b1210',ink:'#1a0f0b',lampF:'#ffe9b0',lampR:'#e2331f'},neon:{glass:'#0a1430',ink:'#8aa0ff',lampF:'#ffffff',lampR:'#ff2b4d'}});

/* ---- bọc hàm nền ---- */
{const f=shadow;shadow=(g,s,p)=>{if(s=='brick')return f(g,'toy',p);if(s=='pixel')return f(g,'comic',p);if(s=='lacquer')return f(g,'gloss',p);if(s=='water'){g.save();g.translate(.12,.16);g.globalAlpha=.22;fill(g,p,'#3b3560');g.globalAlpha=.16;edge(g,p,'#3b3560',.14);g.restore();return}if(s=='neon')return;f(g,s,p)}}
{const f=glass;glass=(g,s,p)=>{const [x0,y0,x1,y1]=p.b;
 if(s=='pixel')return f(g,'comic',p);
 if(s=='brick'){fill(g,p,'#4f93b8');crescent(g,p,-.06,-.07,'#34708f');crescent(g,p,.05,.06,'#b8e2f2');edge(g,p,'#244a5e',.025);return}
 if(s=='water')return RENDER.water(g,p,'#4e6b84');
 if(s=='lacquer'){const q=g.createLinearGradient(x0,y0,x1,y1);q.addColorStop(0,'#5b4436');q.addColorStop(.3,'#1b1210');q.addColorStop(1,'#0c0807');fill(g,p,q);edge(g,p,GOLD,.035);return}
 if(s=='neon'){const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,'#1d3f7a');q.addColorStop(.5,'#0a1430');q.addColorStop(1,'#3a1a5e');fill(g,p,q);edge(g,p,'#6fe3ff66',.07);edge(g,p,'#a8f0ff',.022);return}
 f(g,s,p)}}
{const f=lampsOf,M={brick:'sticker',pixel:'comic',water:'gloss',lacquer:'toy'};lampsOf=(g,s,w,l,o={})=>{if(M[s]){const k=M[s],t=STY[k];STY[k]=STY[s];f(g,k,w,l,o);STY[k]=t;return}
 if(s!='neon')return f(g,s,w,l,o);const X=w/2,Y=l/2;for(const k of [-1,1]){const A=(P,c,b)=>{for(const [W,a] of b?[[.6,.14],[.4,.2],[.24,.4],[.1,1]]:[[.26,.16],[.15,.3],[.07,1]]){g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=W;g.lineCap='round';g.beginPath();P.forEach((q,i)=>i?g.lineTo(k*q[0]*X,q[1]*Y):g.moveTo(k*q[0]*X,q[1]*Y));g.stroke()}g.globalAlpha=1};
  A([[.45,-.9],[.74,-.82],[.84,-.68]],'#ffffff');A([[.3,.9],[.7,.92],[.86,.8]],'#ff2b4d',o.brake);if(o.brake)ln(g,k*.35*X,.9*Y,k*.68*X,.915*Y,.04,'#ffe0e4')}}}
/* hoạ tiết mặt trống đồng trên nóc xe sơn mài */
function drum(g,x,y,R,c=GOLD){g.save();g.translate(x,y);g.strokeStyle=c;for(const [r,w] of [[1,.07],[.82,.035],[.52,.035]]){g.lineWidth=w*R*1.6;g.beginPath();g.arc(0,0,r*R,0,7);g.stroke()}g.fillStyle=c;g.beginPath();for(let i=0;i<24;i++){const a=i*Math.PI/12,r=(i%2?.17:.46)*R;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.fill();for(let i=0;i<18;i++){const a=i*Math.PI/9;g.beginPath();g.arc(Math.cos(a)*.67*R,Math.sin(a)*.67*R,.05*R,0,7);g.fill()}g.restore()}
{const f=car;car=(g,s,w,l,col,a=0,o={})=>{NOSTUD++;f(g,s,w,l,col,a,{...o,blink:0});NOSTUD--;const bw=w*(CAR[s].w),B=(x,y,X,Y,W,c)=>{for(const k of [-1,1])ln(g,k*x*bw/2,y*l/2,k*X*bw/2,Y*l/2,W,c)};
 if(s=='brick'){fill(g,box(-bw*.2,-l*.485,bw*.4,.1,.02),'#2a2f36');const D=(x,y)=>studs(g,box(x-.2,y-.2,.4,.4,0),col,.36,.15);for(const x of [-.52,0,.52])for(const y of [-.385,-.28])D(x,y*l);for(const x of [-.24,.24])for(const y of [-.03,.075,.18])D(x,y*l)}
 if(s=='pixel'){B(.4,-.52,.4,-.82,.08,'#1a1730');fill(g,box(-bw*.2,-l*.47,bw*.4,.12,0),'#1a1730')}
 if(s=='water'){B(.56,-.46,.4,-.88,.028,'#3d384699');ln(g,-bw*.34,l*.4,bw*.34,l*.4,.026,'#3d384699')}
 if(s=='lacquer'){for(const k of [-1,1]){g.strokeStyle=GOLD;g.lineWidth=.03;g.beginPath();g.moveTo(k*bw*.2,-l*.225);g.quadraticCurveTo(k*bw*.24,-l*.36,k*bw*.07,-l*.47);g.stroke()}ln(g,0,-l*.235,0,-l*.465,.028,GOLD);drum(g,0,l*.085,bw*.235);g.strokeStyle=GOLD;g.lineWidth=.028;g.beginPath();g.moveTo(-bw*.3,l*.4);g.quadraticCurveTo(0,l*.455,bw*.3,l*.4);g.stroke()}
 if(s=='neon'){B(.5,-.46,.26,-.86,.028,col);B(.3,.06,.24,.36,.03,sh(col,.4));B(.62,.78,.2,.84,.024,col)}
 if(o.blink)blink(g,bw,l,o.blink)}}
tree=(f=>(g,s,R)=>{if(!NEW_.includes(s))return f(g,s,R);const blob=(x,y,r,n,k)=>shape([...Array(n*2)].map((_,i)=>{const a=i*Math.PI/n,q=r*(i%2?1-k:1+k);return [x+Math.cos(a)*q,y+Math.sin(a)*q]}));
 if(s=='brick'){for(const [r,c,n] of [[1,'#2f8f46',8],[.66,'#3fae57',6],[.3,'#62c973',4]]){const p=shape([...Array(8)].map((_,i)=>[Math.cos(i*Math.PI/4+.39)*R*r*1.05,Math.sin(i*Math.PI/4+.39)*R*r*1.05]),.08);if(r==1)shadow(g,s,p);part(g,s,p,c)}return}
 if(s=='pixel'){const p=blob(0,0,R*.95,7,.08);shadow(g,s,p);part(g,s,p,'#2e8b4e');part(g,s,blob(-R*.18,-R*.2,R*.55,5,.08),'#4fb85f',{ink:.01});fill(g,ell(-R*.34,-R*.38,R*.2,R*.2),'#a5e07a');return}
 if(s=='water'){shadow(g,s,blob(0,0,R*.9,7,.06));for(let i=0;i<9;i++){const a=i*2.4,r=R*.55*Math.sqrt(i/9);RENDER.water(g,blob(Math.cos(a)*r,Math.sin(a)*r,R*.42,5,.07),['#5f9a5b','#86b35c','#3f8069'][i%3],{k:.7})}return}
 if(s=='lacquer'){const p=ell(0,0,R,R);shadow(g,s,p);part(g,s,p,'#1f5a3c');for(let i=0;i<14;i++){g.save();g.rotate(i*Math.PI/7);g.strokeStyle=GOLD;g.lineWidth=.03;g.beginPath();g.moveTo(0,-R*.3);g.quadraticCurveTo(R*.2,-R*.6,0,-R*.92);g.quadraticCurveTo(-R*.2,-R*.6,0,-R*.3);g.stroke();g.restore()}drum(g,0,0,R*.26);return}
 for(const r of [1,.68,.36])part(g,s,blob(0,0,R*r*.95,6,.06),r==1?'#21e08a':'#13b377',{ink:r==1?1:.6})})(tree);
/* điểm ảnh: vẽ vào lưới thô rồi phóng lên không làm mượt; vùng mờ chuyển thành chấm caro */
let PIXD=0;function pixelate(g,W,H,ppm,fn){const c=document.createElement('canvas');c.width=Math.ceil(W*ppm);c.height=Math.ceil(H*ppm);const q=c.getContext('2d');q.translate(c.width/2,c.height/2);q.scale(ppm,ppm);PIXD++;fn(q);PIXD--;const d=q.getImageData(0,0,c.width,c.height),D=d.data;
 for(let i=0;i<D.length;i+=4){const n=i/4,x=n%c.width,y=n/c.width|0,A=D[i+3];D[i+3]=A>150?255:A>45?((x+y)%2?255:0):0;if(A>45&&A<=150){/* giữ màu */}for(let k=0;k<3;k++)D[i+k]=Math.min(255,Math.round(D[i+k]/24)*24)}
 q.putImageData(d,0,0);const w=c.width/ppm,h=c.height/ppm;g.save();g.imageSmoothingEnabled=false;g.drawImage(c,-w/2,-h/2,w,h);g.restore()}
const pxWrap=(f,W,H,ppm)=>(g,s,...r)=>s!='pixel'||PIXD?f(g,s,...r):pixelate(g,W,H,ppm,q=>f(q,s,...r));
car=pxWrap(car,4,6.4,13);police=pxWrap(police,4,6.6,13);truck=pxWrap(truck,4.4,10.4,13);bus=pxWrap(bus,4.4,11,13);ambulance=pxWrap(ambulance,4,7,13);pickup=pxWrap(pickup,4,7,13);moto=pxWrap(moto,2.2,3.4,20);bike=pxWrap(bike,2,3.2,20);ped=pxWrap(ped,1.6,1.6,26);tree=pxWrap(tree,6,6,13);house=pxWrap(house,8,10,13);

SETS.push(
 {id:'brick',n:'Khối lắp ráp',sub:'Xe ghép từ khối nhựa có núm tròn, kính xanh trong. Vuông vắn, vui mắt, nhìn là nhận ra ngay.',pal:[['Trắng','#f1f3f2'],['Đỏ gạch','#d8322a'],['Vàng tươi','#f7c51e'],['Xanh dương','#1f6fc4'],['Xanh lá','#3f9d45'],['Cam','#f08a24']],road:'#6c737b',side:'#c3c7c9',grass:'#79b864',roof:'#c7412f'},
 {id:'pixel',n:'Điểm ảnh',sub:'Phong cách trò chơi 16-bit: ô vuông lớn, ít màu, viền đậm. Hoài cổ, rất khác các kênh dạy luật hiện nay.',pal:[['Trắng','#f0f0f8'],['Đỏ','#e8403a'],['Vàng','#f8c030'],['Lam','#3888e8'],['Lục','#38a860'],['Hồng','#e868a8']],road:'#50546c',side:'#c8b8a8',grass:'#78c060',roof:'#d06848'},
 {id:'water',n:'Màu nước',sub:'Như tranh vẽ tay: mảng màu loang, nét chì mảnh hơi lệch, nền giấy sáng. Nhẹ nhàng, hợp kể chuyện.',pal:[['Trắng ngà','#e4e1d8'],['Son nhạt','#d2584a'],['Vàng nghệ','#e0a63a'],['Chàm','#3f6ea3'],['Lá non','#7a9f4e'],['Tím khói','#83689c']],road:'#a5a7ac',side:'#e5dac5',grass:'#c3d3a0',roof:'#cf8160'},
 {id:'lacquer',n:'Sơn mài',sub:'Chất Việt Nam: màu son, then, cánh gián rắc vàng, viền chỉ vàng, xe trắng khảm vỏ trứng, nóc có mặt trống đồng.',pal:[['Vỏ trứng','#efe4cb'],['Son đỏ','#b3201a'],['Hoàng thổ','#b9791f'],['Lam ngọc','#14506a'],['Lục bảo','#1d6b47'],['Cánh gián','#5c2a1a']],road:'#4a403b',side:'#b79f78',grass:'#5f7348',roof:'#8f2a1c'},
 {id:'neon',n:'Neon đêm',sub:'Thân tối, đường nét phát sáng như đèn ống. Hợp cảnh ban đêm, rất nổi trên nền đen của điện thoại.',pal:[['Trắng xanh','#dff3ff'],['Hồng neon','#ff3d8b'],['Vàng chanh','#ffe14a'],['Lam điện','#3aa8ff'],['Lục neon','#2cf5a0'],['Tím điện','#a86bff']],road:'#171b30',side:'#2b3152',grass:'#10241f',roof:'#ff8a3d'});
function overview2(){const [c,g]=mk(2000,1500);tx(g,'Thêm 5 bộ mẫu thiết kế mới (bộ 6 đến 10)',48,86,52,INK,800);tx(g,'Cùng một chiếc ô tô con vẽ theo 5 phong cách. Hàng dưới cùng là cỡ xe khi thu nhỏ trong video.',50,128,24,'#4d5963',400);
 const W=368,G=16;for(let j=0;j<5;j++){const x=48+j*(W+G),m0=x+W/2,S=SETS[5+j];tile(g,x,160,W,1300,S.road);tx(g,`${j+6}. ${S.n}`,m0,210,30,j==2?INK:'#fff',700,'center');at(g,m0,500,118,g=>car(g,S.id,1.9,4.4,S.pal[0][1]));
  [[-88,1],[88,3]].forEach(([X,m])=>at(g,m0+X,915,54,g=>car(g,S.id,1.9,4.4,S.pal[m][1])));[[-88,2],[88,4]].forEach(([X,m])=>at(g,m0+X,1175,54,g=>car(g,S.id,1.9,4.4,S.pal[m][1])));[1,0,3,5].forEach((m,i)=>at(g,m0+(i-1.5)*72,1390,24,g=>car(g,S.id,1.9,4.4,S.pal[m][1])))}return c}
