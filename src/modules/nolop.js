/* ---------- nổ lốp và thước đặt biển cảnh báo (18/12/2026, bài 45) ----------
 Hiệu ứng 'nolop' gắn vào xe: lốp nổ ở một bánh (f.banh 'sp' sau phải | 'st' sau trái | 'tp' trước phải | 'tt' trước trái):
  chớp sáng, ngôi sao "BỤP!", mảnh cao su văng ra, khói tan dần; tiếng nổ tổng hợp phát qua playBuf nên có trong video xuất. f.vol: độ to (mặc định 1).
 Hiệu ứng 'domet' gắn vào NGƯỜI (hoặc xe) đang đi ra sau xe hỏng để đặt biển: thước dọc mép đường từ đuôi xe f.to tới người đó, số mét chạy theo vị trí thật;
  chưa tới f.need mét thì đỏ, tới thì xanh kèm ✓. f.cap: chữ nhỏ trên số (mặc định "CÁCH ĐUÔI XE"); f.off: thước lệch sang phải người (m, âm = trái).
 Hình dùng gapNen, gapFont, GAPC của gap.js (vẽ cùng lớp dấu ✓ ✗). Hình theo T và hash, không dùng Math.random(). Ghép sau gap.js. */
FXT.nolop={n:'💥 Nổ lốp',dur:1.6};TLCOL.nolop='#ff9d1f';
FXT.domet={n:'📐 Thước đặt biển cảnh báo',dur:8};TLCOL.domet='#2fd17a';
const nolopDef=f=>{const d={banh:'sp',vol:1};for(const k in d)if(f[k]===undefined)f[k]=d[k];return f};
const dometDef=f=>{const d={to:'',need:150,cap:'CÁCH ĐUÔI XE',off:1.6};for(const k in d)if(f[k]===undefined)f[k]=d[k];return f};
const nlR=(i,j)=>(hash('nolop|'+i+'|'+j)%1000)/1000;
function drawNoLop(g,W,H,c,k){const A=activeFx().filter(e=>e.f.type=='nolop');if(!A.length)return;g.save();g.setTransform(1,0,0,1,0,0);g.lineJoin=g.lineCap='round';
 for(const {o,f,age,left} of A){nolopDef(f);const D=TYPES[o.v.type],z=c.z,b=String(f.banh||'sp'),fw=(b[0]=='t'?1:-1)*D.l*.32,sd=(b[1]=='p'?1:-1)*D.w*.5,p=posePt(o,fw,sd),
   x=W/2+(p[0]-c.x)*z,y=H/2+(p[1]-c.y)*z,m=Math.max(z,22*k),ux=Math.cos(o.h),uy=Math.sin(o.h),nx=-uy*(b[1]=='p'?1:-1),ny=ux*(b[1]=='p'?1:-1),fade=clamp(left/.35,0,1);
  // khói: trôi về phía sau xe, nở dần
  for(let i=0;i<6;i++){const a=age-.05*i;if(a<=0)continue;const r=(.5+1.6*clamp(a/1.2,0,1))*m*(.7+.5*nlR(i,1)),d=(1.2+2.2*a)*m,px=x-ux*d*(.4+.6*nlR(i,2))+nx*m*(.6+nlR(i,3)),py=y-uy*d*(.4+.6*nlR(i,2))+ny*m*(.6+nlR(i,3));
   g.globalAlpha=.42*fade*clamp(1-a/1.5,0,1);g.fillStyle=i%2?'#cfcac2':'#a7a29a';g.beginPath();g.arc(px,py,r,0,7);g.fill()}
  // mảnh cao su văng ra phía ngoài bánh, xoay
  for(let i=0;i<10;i++){const an=Math.atan2(ny,nx)+(nlR(i,4)-.5)*2.4,sp=(2.5+4*nlR(i,5))*m,d=sp*(1-Math.exp(-age*3.2)),px=x+Math.cos(an)*d-ux*age*m*1.5,py=y+Math.sin(an)*d-uy*age*m*1.5,rot=age*(6+8*nlR(i,6))+i,s=(.18+.22*nlR(i,7))*m;
   g.globalAlpha=clamp(1-age/1.3,0,1)*fade;g.save();g.translate(px,py);g.rotate(rot);g.fillStyle='#1b1714';g.fillRect(-s,-s*.35,2*s,s*.7);g.restore()}
  // chớp sáng
  if(age<.35){const r=(.6+2.4*age/.35)*m,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'#fffbe8');q.addColorStop(.35,'#ffd84ad0');q.addColorStop(1,'#ff8a1f00');g.globalAlpha=1-age/.35;g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
  // ngôi sao "BỤP!"
  const pop=backOut(clamp(age/.18,0,1))*clamp((1.1-age)/.3,0,1);if(pop>0){const R=95*k*pop,cx=x+nx*R*.9,cy=y+ny*R*.9;g.globalAlpha=1;g.beginPath();
   for(let i=0;i<24;i++){const r=i%2?R*.62:R*(.92+.16*nlR(i,8)),a=i/24*Math.PI*2-Math.PI/2;g.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.8)}g.closePath();
   g.lineWidth=9*k;g.strokeStyle='#1b120c';g.stroke();g.fillStyle='#ffd21f';g.fill();g.lineWidth=3.5*k;g.strokeStyle='#fff6dc';g.stroke();
   g.fillStyle='#cf2a1c';g.textAlign='center';g.textBaseline='middle';gapFont(g,46*k*pop);g.fillText('BỤP!',cx,cy+3*k)}}
 g.restore()}
// bảng số đặt cách đầu thước 110 px để không bị vòng khung phóng to quanh tấm biển che
// số mét dọc theo chiều xe f.to, từ đuôi xe ra sau tới người đang đi
function dometOf(o,f){const q=sim.find(q=>q.v.id==f.to&&q.visible);if(!q)return null;const t=q.v.type=='container'?tailPt(q):posePt(q,-TYPES[q.v.type].l/2,0),ux=Math.cos(q.h),uy=Math.sin(q.h),d=(t[0]-o.x)*ux+(t[1]-o.y)*uy;
 return{t,ux,uy,d:Math.max(0,d)}}
function drawDomet(g,W,H,c,k){const A=activeFx().filter(e=>e.f.type=='domet');if(!A.length)return;g.save();g.setTransform(1,0,0,1,0,0);g.lineJoin=g.lineCap='round';
 for(const {o,f,age,left} of A){dometDef(f);const M=dometOf(o,f);if(!M)continue;const z=c.z,u=k,ok=M.d>=+f.need-.5,[col,ink]=GAPC[ok?'xanh':'do'],al=clamp(Math.min(age/.2,left/.3),0,1),
   nx=-M.uy,ny=M.ux,of=+f.off||0,X0=W/2+(M.t[0]+nx*of-c.x)*z,Y0=H/2+(M.t[1]+ny*of-c.y)*z,X1=X0-M.ux*M.d*z,Y1=Y0-M.uy*M.d*z;g.globalAlpha=al;
  const net=(P,w)=>{for(const [e,cc] of [[w+9,'#1b120c'],[w+4,'#fff6dc'],[w,col]]){g.lineWidth=e*u;g.strokeStyle=cc;g.beginPath();for(const p of P){g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1])}g.stroke()}};
  const v=16*u,P=[[X0,Y0,X1,Y1],[X0+nx*v,Y0+ny*v,X0-nx*v,Y0-ny*v],[X1+nx*v,Y1+ny*v,X1-nx*v,Y1-ny*v]];
  // vạch chia mỗi 50 m
  for(let m=50;m<M.d-5;m+=50){const a=X0-M.ux*m*z,b=Y0-M.uy*m*z;P.push([a+nx*v*.6,b+ny*v*.6,a-nx*v*.6,b-ny*v*.6])}
  if(M.d*z>6*u)net(P,6);
  const num=Math.round(M.d)+' m'+(ok?' ✓':''),cap=String(f.cap||'').trim();gapFont(g,54*u);let w=Math.max(g.measureText('000 m ✓').width,g.measureText(num).width);if(cap){gapFont(g,24*u,800);w=Math.max(w,g.measureText(cap).width)}w+=34*u;
  const h=(cap?100:76)*u,bx=clamp(X1+nx*(w/2+110*u),w/2+10*k,W-w/2-10*k),by=clamp(Y1,h/2+80*k,H-h/2-20*k),pp=backOut(clamp(age/.3,0,1));if(pp<=0)continue;
  g.save();g.translate(bx,by);g.scale(pp,pp);gapNen(g,0,0,w,h,16,u,col);g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';
  if(cap){gapFont(g,24*u,800);g.fillText(cap,0,-h/2+24*u)}gapFont(g,54*u);g.fillText(num,0,cap?h/2-36*u:3*u);g.restore()}
 g.restore()}
// tiếng nổ: tiếng "bụp" trầm (thân lốp) + tiếng nổ chát (khí xì ra) + đuôi cao su đập vài nhịp
let nolopB=null;
function nolopBuf(){if(nolopB)return nolopB;const sr=AC.sampleRate,n=Math.round(sr*1.1),b=AC.createBuffer(1,n,sr),d=b.getChannelData(0),Rn=rng('nolop');let lp=0,s2=0,hp=0,pr=0;
 for(let i=0;i<n;i++){const t=i/sr,r=Rn()*2-1;lp+=(r-lp)*.08;hp=r-pr;pr=r;
  const thump=Math.sin(2*Math.PI*(52+60*Math.exp(-t/.04))*t)*Math.exp(-t/.16),crack=hp*Math.exp(-t/.018)*1.4+lp*Math.exp(-t/.09)*2.2,
   flap=t>.25?lp*1.6*Math.exp(-(t-.25)/.45)*(.5+.5*Math.sin(2*Math.PI*11*t)>.75?1:.15):0;d[i]=thump*1.1+crack+flap;s2+=d[i]*d[i]}
 const g=.05/Math.sqrt(s2/n||1);for(let i=0;i<n;i++)d[i]=Math.tanh(d[i]*g*2)/2;return nolopB=b} // đo trên MP4: đỉnh RMS ~0,1 như tiếng va chạm
{const f0=drawMarks;drawMarks=function(g,W,H,c,k){drawDomet(g,W,H,c,k);drawNoLop(g,W,H,c,k);return f0(g,W,H,c,k)}}
{const f0=playFx;playFx=function(f,v){if(f.type=='domet')return;if(f.type=='nolop'){nolopDef(f);if(AC)playBuf(nolopBuf(),{vol:clamp(+f.vol||1,0,2)});return}return f0(f,v)}}
{const f0=fxExtraUI;fxExtraUI=function(f,q){if(f.type=='nolop'){nolopDef(f);return select('Bánh nổ',f,'banh',{sp:'Sau phải',st:'Sau trái',tp:'Trước phải',tt:'Trước trái'},q)+field('Độ to tiếng nổ (0–2)',f,'vol','number','min="0" max="2" step="0.1"',q)}
 if(f.type=='domet'){dometDef(f);const X={'':'(chọn xe)'};for(const v of S.vehicles)if(v.type!='ped')X[v.id]=v.name;
  return select('Đo từ đuôi xe',f,'to',X,q)+field('Khoảng cách cần đủ (m)',f,'need','number','min="0" max="500" step="5"',q)+field('Dòng chữ nhỏ',f,'cap','text','',q)+field('Thước lệch sang phải người (m, âm = trái)',f,'off','number','step="0.5"',q)}
 return f0(f,q)}}
