/* ---------- bóng đổ của xe: nắng chiếu một hướng cố định, viền mềm ---------- */
const SHADOWS={medium:'Vừa',light:'Nhẹ',off:'Tắt'};
const shadowAlpha=()=>{const m=VIEW().shadow||'medium';if(m=='off')return 0;const e=envCfg();return(m=='light'?.2:.32)*(envDark()>0?.45:1)*(e.rain!='none'?.7:1)};
const SHADOW_H={moto:.6,bike:.6,ped:.6,car:1,police:1,pickup:1.1,ambulance:1.2,truck:1.4,army:1.4,fire:1.5,bus:1.5,container:1.5};
// vẽ trong toạ độ map, trước khi xoay theo xe
// bóng râm của cây: cùng hướng nắng với bóng xe, vẽ trên mặt đường và dưới xe (theo lựa chọn "Bóng đổ" ở tab Xe)
function drawTreeShade(g,o){const a=shadowAlpha();if(!a)return;const keep=g.globalAlpha,dx=.9,dy=1.1;
 g.save();g.fillStyle='#000';for(let i=0;i<7;i++){const grow=.5-i*.08;g.globalAlpha=keep*a*(i<6?.2:.4);g.beginPath();g.arc(o.x+dx,o.y+dy,2+grow,0,7);g.fill()}g.restore()}
function drawShadow(g,o){const a=shadowAlpha();if(!a)return;const t=o.v.type,h=SHADOW_H[t]||1,dx=.22*h,dy=.28*h,keep=g.globalAlpha;
 const ped=t=='ped',slim=t=='moto'||t=='bike',k=ped||t=='bike'?clamp(+VIEW().actorScale||1.3,.8,2.2):1;
 for(const b of boxesOf(o)){const A=b.dim||TYPES[t],w=(slim?.55:ped?.55:A.w*.93)*k,l=(slim?A.l*.92:ped?.42:A.l*.98)*k;
  g.save();g.translate(b.x+dx,b.y+dy);g.rotate(b.h+Math.PI/2);g.fillStyle='#000';
  // nhiều lớp mỏng chồng nhau cho viền mềm
  for(let i=0;i<7;i++){const grow=.18-i*.045;g.globalAlpha=keep*a*(i<6?.14:.4);const W_=Math.max(.2,w+grow*2),L_=Math.max(.2,l+grow*2);
   if(slim||ped){g.beginPath();g.ellipse(0,0,W_/2,L_/2,0,0,7);g.fill()}else rr(g,-W_/2,-L_/2,W_,L_,Math.min(.55,W_/3))}
  g.restore()}
 g.globalAlpha=keep}
/* ---------- xe bán tải: cabin đôi, thùng sau hở ---------- */
MODEL.pickup=(g,w,l,col,a)=>{const bw=w*.9;
 wheels(g,'pickup',bw,l,a,.36,.82,[AXLE.pickup.r]);
 for(const s of [-1,1]){g.fillStyle=shade(col,-.3);rr(g,s*(bw/2+.1)-.12,-l*.17,.24,.2,.06)}
 body(g,shell(bw,l,.36,.14),paint(g,bw,col));
 for(const s of [-1,1])line(g,s*bw*.3,-l*.44,s*bw*.34,-l*.26,.035,'#00000030');
 qp(g,[[-bw*.42,-l*.17],[-bw*.2,-l*.225],[bw*.2,-l*.225],[bw*.42,-l*.17],[bw*.38,-l*.11],[-bw*.38,-l*.11]],'#1d2838');
 g.fillStyle=shade(col,.2);rr(g,-bw*.39,-l*.11,bw*.78,l*.19,.16);
 qp(g,[[-bw*.38,l*.085],[bw*.38,l*.085],[bw*.35,l*.125],[-bw*.35,l*.125]],'#1d2838');
 for(const s of [-1,1])qp(g,[[s*bw*.46,-l*.13],[s*bw*.4,-l*.09],[s*bw*.4,l*.085],[s*bw*.46,l*.11]],'#1d2838');
 g.fillStyle=shade(col,-.18);rr(g,-bw*.47,l*.15,bw*.94,l*.33,.08);
 g.fillStyle='#24272d';rr(g,-bw*.39,l*.17,bw*.78,l*.285,.05);
 for(let i=-3;i<=3;i++)line(g,i*bw*.105,l*.18,i*bw*.105,l*.445,.035,'#ffffff1c');
 lamps(g,bw,l)};
/* ---------- bong bóng thoại ---------- */
Object.assign(FXT,{talk:{n:'💬 Thoại',dur:3},path:{n:'🛞 Vệt đường đi',dur:4}});
Object.assign(TLCOL,{talk:'#f4f6fa',path:'#37d67a'});
const BUBBLES={say:'Nói',think:'Suy nghĩ',angry:'Bực mình (viền gai)'};
const TALK_QUICK=['💢 #@!','???','!!!','Zzz'];
const talkDef=f=>{const d={text:'💢 #@!',style:'angry',side:'auto',size:1,dx:0,dy:0};for(const k in d)if(f[k]===undefined)f[k]=d[k];return f};
const pathDef=f=>{const d={color:'#37d67a',len:16,area:true,wheels:true,arrows:true,tag:true,tagText:'ĐẦU XE'};for(const k in d)if(f[k]===undefined)f[k]=d[k];return f};
// khung của các cụm đèn trên màn hình, để bong bóng né
function lampRects(W,H,c){const ls=+VIEW().lightScale||LIGHT_DEF,ns=+VIEW().numScale||NUM_DEF,out=[];for(const C of CTRL){if(C.head.hide)continue;const q=C.gantry?gantryLamp(C.gantry,C.panel):{x:C.lx,y:C.ly},k=C.gantry?.75:ls,x=W/2+(q.x-c.x)*c.z,y=H/2+(q.y-c.y)*c.z;
 out.push([x-1.5*k*c.z,y-(2.4*k+2.6*ns)*c.z,x+1.5*k*c.z,y+2.4*k*c.z])}return out}
const overArea=(a,b)=>Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0]))*Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1]));
// đường bao bong bóng: thân và đuôi được tô trắng, viền vẽ trước bằng nét đậm rồi tô đè nên không có vệt nối
function rrPath(g,x,y,w,h,r){g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
// sao nổ đều cánh, dùng cho bực mình
function starPath(g,rx,ry,n,inner){for(let i=0;i<=n*2;i++){const a=i/(n*2)*Math.PI*2-Math.PI/2,m=i%2?inner:1,x=Math.cos(a)*rx*m,y=Math.sin(a)*ry*m;i?g.lineTo(x,y):g.moveTo(x,y)}g.closePath()}
// đám mây: các vòng tròn đều nhau ghép quanh một ellipse, cộng thêm lõi ellipse để chữ nằm gọn bên trong
function cloudParts(g,parts,rx,ry){const N=11,rc=Math.min(rx,ry)*.4;for(let i=0;i<N;i++){const t=i/N*Math.PI*2,cx=Math.cos(t)*(rx-rc*.75),cy=Math.sin(t)*(ry-rc*.75);parts.push(()=>{g.moveTo(cx+rc,cy);g.arc(cx,cy,rc,0,7)})}
 parts.push(()=>{g.moveTo(rx*.9,0);g.ellipse(0,0,rx*.9,ry*.9,0,0,7)})}
// vẽ viền dày rồi tô trắng; mỗi phần là một hàm dựng đường đi trong hệ toạ độ của bong bóng
function inkFill(g,u,parts){g.save();g.strokeStyle='#15181f';g.lineWidth=9*u;g.lineJoin='round';g.lineCap='round';g.shadowColor='#00000066';g.shadowBlur=16*u;g.shadowOffsetY=5*u;
 for(const f of parts){g.beginPath();f();g.stroke()}
 g.shadowColor='transparent';g.fillStyle='#ffffff';
 for(const f of parts){g.beginPath();f();g.fill()}
 g.restore()}
function drawBubbles(g,W,H,c,k){const A=activeFx().filter(e=>e.f.type=='talk').concat(blockedTalks());if(!A.length)return;const busy=lampRects(W,H,c);g.save();g.setTransform(1,0,0,1,0,0);
 for(const {o,f,age,left} of A){talkDef(f);const style=f.style,say_=style=='say',s=clamp(+f.size||1,.5,2),u=k*s,x=W/2+(o.x-c.x)*c.z,y=H/2+(o.y-c.y)*c.z;
  g.font=`bold ${40*u}px system-ui,"Segoe UI Emoji",sans-serif`;const lines=wrapLines(g,String(f.text||''),380*u),tw=Math.max(40*u,...lines.map(t=>g.measureText(t).width)),lh=50*u;
  // kích thước chữ bên trong; bong bóng gai và mây cần rộng hơn một chút để chữ không chạm đường viền
  const innerW=tw+60*u,innerH=lines.length*lh+42*u,TW=style=='angry'?innerW/.86:style=='think'?innerW*1.25:innerW,TH=style=='angry'?innerH/.86:style=='think'?innerH*1.35:innerH,hw_=TW/2,hh_=TH/2;
  const car=TYPES[o.v.type].w/2*c.z,gapX=car+hw_*.85+34*u,gapY=hh_+car*.5+34*u,SIDE={tr:[1,-1],tl:[-1,-1],br:[1,1],bl:[-1,1]};
  const place=key=>{const [i,j]=SIDE[key];return[x+i*gapX,y+j*gapY]};
  let key=f.side;if(!SIDE[key]){let best=1e18;for(const q of ['tr','tl','br','bl']){const [bx,by]=place(q),r=[bx-hw_,by-hh_,bx+hw_,by+hh_],inside=overArea(r,[0,0,W,H]),full=(r[2]-r[0])*(r[3]-r[1]);let cost=(full-inside)*3;for(const L of busy)cost+=overArea(r,L);if(cost<best-1){best=cost;key=q}}}
  let [bx,by]=place(key);bx+=(+f.dx||0)*c.z;by+=(+f.dy||0)*c.z;bx=clamp(bx,hw_+6,Math.max(hw_+6,W-hw_-6));by=clamp(by,hh_+6,Math.max(hh_+6,H-hh_-6));busy.push([bx-hw_,by-hh_,bx+hw_,by+hh_]);
  const pop=backOut(age/.28),al=clamp(Math.min(age/.1,left/.2),0,1),shake=style=='angry'?Math.sin(age*38)*2.2*u:0;
  const vx=x-bx,vy=y-by,d=Math.hypot(vx,vy)||1,ux=vx/d,uy=vy/d;
  // điểm trên đường bao bong bóng nằm theo hướng tới xe
  const edge=say_?Math.min(hw_/(Math.abs(ux)||1e-6),hh_/(Math.abs(uy)||1e-6)):1/Math.hypot(ux/hw_,uy/hh_);
  const room=d-car-edge;
  const parts=[];
  if(say_){parts.push(()=>rrPath(g,-hw_,-hh_,2*hw_,2*hh_,Math.min(30*u,hh_)));
   if(room>14*u){const L=Math.min(room,56*u),bx0=ux*(edge-22*u),by0=uy*(edge-22*u),tx=ux*(edge+L),ty=uy*(edge+L),px=-uy*15*u,py=ux*15*u;
    parts.push(()=>{g.moveTo(bx0+px,by0+py);g.lineTo(tx,ty);g.lineTo(bx0-px,by0-py);g.closePath()})}}
  else if(style=='angry')parts.push(()=>starPath(g,hw_,hh_,14,.86));
  else cloudParts(g,parts,hw_,hh_);
  // suy nghĩ: hai chấm tròn nối tới xe, chỉ vẽ khi còn chỗ
  if(style=='think'&&room>26*u){const p1=edge+Math.min(room*.3,16*u),p2=edge+Math.min(room*.62,34*u);
   for(const [p,r] of [[p1,9*u],[p2,6*u]])parts.push(()=>{const cx=ux*p,cy=uy*p;g.moveTo(cx+r,cy);g.arc(cx,cy,r,0,7)})}
  g.save();g.translate(bx+shake,by);g.scale(pop,pop);
  g.globalAlpha=al;inkFill(g,u,parts);
  g.fillStyle='#15181f';g.textAlign='center';g.textBaseline='middle';g.font=`bold ${40*u}px system-ui,"Segoe UI Emoji",sans-serif`;lines.forEach((t,i)=>g.fillText(t,0,(i-(lines.length-1)/2)*lh));g.restore()}
 g.restore()}
/* ---------- dấu ✓ / ✗ và nhãn đầu xe: nằm trên đèn tín hiệu ---------- */
function drawMarks(g,W,H,c,k){const A=activeFx();if(!A.length)return;g.save();g.setTransform(1,0,0,1,0,0);
 for(const {o,f,age,left} of A){const x=W/2+(o.x-c.x)*c.z,y=H/2+(o.y-c.y)*c.z;
  if((f.type=='x'||f.type=='v')&&age>.08){const size=Math.max(2.8*c.z,80*k),s=size*Math.max(0,backOut((age-.08)/.32))*(1+.035*Math.sin(age*6));g.globalAlpha=clamp(left/.2,0,1);
   // né cụm đèn và số đếm giây
   bigMark(g,f.type,dodgeLamps(x,y,size*.46,size*.4,W,H,c),y,s);g.globalAlpha=1}
  if(f.type=='path'&&pathDef(f).tag&&String(f.tagText).trim()){const fx=x+Math.cos(o.h)*TYPES[o.v.type].l/2*c.z,fy=y+Math.sin(o.h)*TYPES[o.v.type].l/2*c.z;
   g.font=`bold ${28*k}px system-ui,sans-serif`;const tw=g.measureText(f.tagText).width+34*k,th_=46*k,side=fx>W*.62?-1:1;
   let px=fx+side*(tw/2+54*k),py=fy-46*k;px=clamp(px,tw/2+6,W-tw/2-6);py=clamp(py,th_,H-th_);px=dodgeLamps(px,py,tw/2,th_/2,W,H,c);
   g.globalAlpha=clamp(Math.min(age/.2,left/.25),0,1);line(g,fx,fy,px,py,4*k,'#fff');g.fillStyle='#fff';g.beginPath();g.arc(fx,fy,7*k,0,7);g.fill();
   g.fillStyle='#15181fee';rr(g,px-tw/2,py-th_/2,tw,th_,th_/2);g.strokeStyle=f.color;g.lineWidth=4*k;g.stroke();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(f.tagText,px,py+1*k);g.globalAlpha=1}}
 g.restore()}
/* ---------- vùng phủ, vệt bánh xe, mũi tên hướng đi ---------- */
// tính trước các tư thế xe sẽ đi qua, bằng đúng mô hình lái đang dùng
function futurePoses(o,len){const out=[],v=o.v,snap=q=>({x:q.x,y:q.y,h:q.h,th:q.th,v});out.push(snap(o));
 if(v.rec&&v.rec.length){const r=v.rec,hz=v.recHz||20;let i=Math.max(0,Math.floor((T-v.start)*hz)),d=0,last=o,tr={...o};
  for(;i<r.length&&d<len;i++){const q={x:r[i][0],y:r[i][1],h:r[i][2]},step_=Math.hypot(q.x-last.x,q.y-last.y);if(step_<.1)continue;d+=step_;last=q;Object.assign(tr,q);if(v.type=='container')trailStep(tr);out.push(snap(tr))}return out}
 if(!o.path||o.manual||o.done)return out;
 const q={...o,visible:true},end=Math.min(o.path.marks[o.path.marks.length-1],o.s+len);
 while(q.s<end-.01){q.s=Math.min(end,q.s+.1);followPath(q);if(v.type=='container')trailStep(q);out.push(snap(q))}return out}
const posePt=(p,fwd,side)=>[p.x+Math.cos(p.h)*fwd-Math.sin(p.h)*side,p.y+Math.sin(p.h)*fwd+Math.cos(p.h)*side];
function strokeTrack(g,pts,width,color,dash){g.strokeStyle=color;g.lineWidth=width;g.setLineDash(dash);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();g.setLineDash([])}
// xe container: đầu kéo và rơ-moóc quét chung MỘT vùng (người dùng, 22/12/2026: tách hai dải khó nhìn). Vẽ mọi tư thế lên tấm riêng rồi mới phủ màu, nên không có chỗ đậm gấp đôi hay viền ở giữa
let quetCv=null;
function quetGop(g,R,A,mau,al){const cw=g.canvas.width,ch=g.canvas.height,p=new Path2D();if(!quetCv)quetCv=document.createElement('canvas');if(quetCv.width!=cw||quetCv.height!=ch){quetCv.width=cw;quetCv.height=ch}
 R.forEach(q=>{for(const b of boxesOf(q)){const D=b.dim||A,l=D.l/2,w=D.w/2;[[l,-w],[l,w],[-l,w],[-l,-w]].forEach(([x,y],j)=>{const c=posePt(b,x,y);j?p.lineTo(...c):p.moveTo(...c)});p.closePath()}});
 const t=quetCv.getContext('2d');t.save();t.setTransform(1,0,0,1,0,0);t.globalCompositeOperation='source-over';t.clearRect(0,0,cw,ch);t.setTransform(g.getTransform());t.lineJoin='round';t.strokeStyle=mau;t.lineWidth=.22;t.stroke(p);t.globalCompositeOperation='destination-out';t.fillStyle='#000';t.fill(p);t.globalCompositeOperation='source-over';t.globalAlpha=.32;t.fillStyle=mau;t.fill(p);t.restore();
 g.save();g.globalAlpha=al;g.setTransform(1,0,0,1,0,0);g.drawImage(quetCv,0,0);g.restore()}
// lớp mặt đất, nằm dưới xe; đang ở toạ độ map
function drawPathGuides(g){for(const {o,f,age,left} of activeFx()){if(f.type!='path')continue;pathDef(f);const t=o.v.type;if(t=='ped')continue;const P=futurePoses(o,clamp(+f.len||16,3,80));if(P.length<2)continue;
  const A=TYPES[t],slim=t=='moto'||t=='bike',al=clamp(Math.min(age/.3,left/.3),0,1),front=AXLE[t].f*A.l,rear=-AXLE[t].r*A.l;
  const R=P.slice(0,Math.max(2,Math.ceil(P.length*clamp(age/.6,0,1))));
  g.save();g.lineCap='round';g.lineJoin='round';
  // vùng phủ: dải nằm giữa hai mép thân xe, tô một màu rồi viền mảnh ở hai mép
  if(f.area&&t=='container')quetGop(g,R,A,f.color,al);
  else if(f.area){for(let c=0;c<boxesOf(R[0]).length;c++){const L=[],Rt=[];for(const p of R){const b=boxesOf(p)[c],hw=(b.dim||A).w/2;L.push(posePt(b,0,-hw));Rt.push(posePt(b,0,hw))}
   const path=()=>{g.beginPath();L.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));for(let i=Rt.length-1;i>=0;i--)g.lineTo(...Rt[i]);g.closePath()};
   g.globalAlpha=al*.26;g.fillStyle=f.color;path();g.fill();
   g.globalAlpha=al*.8;g.strokeStyle=f.color;g.lineWidth=.07;path();g.stroke()}}
  // vệt bánh: nét liền, viền tối mỏng bên ngoài để nổi trên mặt đường
  if(f.wheels){g.globalAlpha=al;const sides=slim?[0]:[-A.w*.42,A.w*.42];
   for(const s of sides){const F=R.map(p=>posePt(p,front,s)),Ra=R.map(p=>posePt(p,rear,s));
    strokeTrack(g,F,.25,'#0d1a12cc',[]);strokeTrack(g,F,.13,f.color,[]);
    strokeTrack(g,Ra,.2,'#3b2a06cc',[]);strokeTrack(g,Ra,.09,'#ffd23a',[])}
   if(t=='container')for(const s of [-1.07,1.07])strokeTrack(g,R.map(p=>{const b=boxesOf(p)[1];return posePt(b,-(b.dim.l*.32),s)}),.12,'#ff8a3d',[])}
  // mũi tên hướng đi: chevron trắng viền tối, chạy dần theo thời gian
  if(f.arrows){g.globalAlpha=al;const gap=2.6;let d=0,next=A.l/2-front+((T*2.5)%gap)+.6;
   for(let i=1;i<R.length;i++){const a=posePt(R[i-1],front,0),b=posePt(R[i],front,0),seg=Math.hypot(b[0]-a[0],b[1]-a[1]);if(seg<1e-6)continue;
    while(next<=d+seg){const u=(next-d)/seg,ang=Math.atan2(b[1]-a[1],b[0]-a[0]);g.save();g.translate(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u);g.rotate(ang);
     for(const [lw,col] of [[.3,'#0d1a12dd'],[.15,'#ffffff']]){g.strokeStyle=col;g.lineWidth=lw;g.beginPath();g.moveTo(-.28,-.42);g.lineTo(.22,0);g.lineTo(-.28,.42);g.stroke()}g.restore();next+=gap}d+=seg}
   // mũi tên lớn ở đầu đoạn đường
   const e=posePt(R[R.length-1],A.l/2,0),h=R[R.length-1].h;g.save();g.translate(e[0],e[1]);g.rotate(h);g.fillStyle=f.color;g.strokeStyle='#ffffff';g.lineWidth=.14;g.beginPath();g.moveTo(1.5,0);g.lineTo(0,-.9);g.lineTo(.35,0);g.lineTo(0,.9);g.closePath();g.fill();g.stroke();g.restore()}
  g.restore()}}
// phím số: 1 = P, 2 = R, 3 = N, 4 = D; chỉ đổi sang P, R, D khi xe đã dừng (như xe thật)
const GEARKEYS={Digit1:'P',Digit2:'R',Digit3:'N',Digit4:'D'};
const GEARTXT={P:'đỗ xe',R:'lùi',N:'không truyền động',D:'tiến'};
function setGear(gr){const m=mainSim();if(!m||!m.manual)return;
 if(gr!='N'&&Math.abs(m.sp)>.5){say('Dừng xe rồi mới đổi sang số '+gr);return}
 m.gear=gr;say('Số '+gr+': '+GEARTXT[gr])}
// bảng số và vô lăng của xe chính, góc trái dưới khung video (Tab Xe > Hiển thị), kiểu video mẫu
function drawHud(g,W,H){if(VIEW().hud!='on')return;const m=mainSim();if(!m||!m.visible)return;
 const k=Math.min(W,H)/1080,gear=m.manual?(m.gear||'D'):(m.done?'P':m.sp>.2?'D':'N'),wh=clamp(m.wheel||0,-.75,.75),
  // góc lái tới hạn hiện tại (cùng công thức với nhãn "Hết lái" bên dưới); logo quay 1,6 vòng khi đạt giới hạn
  lockNow=m.manual?clamp(.6-Math.abs(m.sp)*.027,.12,.6):.6,spin=clamp(wh/lockNow,-1,1)*1.6*2*Math.PI,
  pw=330*k,ph=132*k,px=40*k,py=H-40*k-ph,moving=Math.abs(m.sp)>.3,fwd=m.sp>0;
 g.save();g.setTransform(1,0,0,1,0,0);
 g.fillStyle='#0c0e13e8';rr(g,px,py,pw,ph,26*k);
 // vô lăng bên trái, xoay theo góc lái
 const cx=px+78*k,cy=py+ph*.52,r=40*k;
 g.save();g.translate(cx,cy);g.rotate(spin);g.strokeStyle='#eceff4';g.lineCap='round';g.lineWidth=7*k;g.beginPath();g.arc(0,0,r,0,7);g.stroke();
 g.lineWidth=5.5*k;g.beginPath();g.moveTo(-r*.92,0);g.lineTo(r*.92,0);g.moveTo(0,0);g.lineTo(0,r*.92);g.stroke();
 // dấu hướng: chỉ một chấm vàng trên vành, xoay cùng vô lăng (như vô lăng thật)
 g.fillStyle='#ffd166';g.beginPath();g.arc(0,-r,6.5*k,0,7);g.fill();
 g.fillStyle='#eceff4';g.beginPath();g.arc(0,0,6*k,0,7);g.fill();g.restore();
 // mốc cố định phía trên vô lăng: so với dấu vàng để thấy vô lăng đang lệch bao nhiêu
 g.fillStyle='#ffd166';g.beginPath();g.moveTo(cx,cy-r-8*k);g.lineTo(cx-6*k,cy-r-17*k);g.lineTo(cx+6*k,cy-r-17*k);g.closePath();g.fill();
 // hàng số P R N D bên phải; số đang dùng sáng
 const gx=px+150*k,gap=38*k;
 g.textAlign='center';g.textBaseline='middle';g.font=`bold ${32*k}px system-ui,Arial,sans-serif`;
 ['P','R','N','D'].forEach((c,i)=>{g.fillStyle=c==gear?'#ffffff':'#4b5160';g.fillText(c,gx+i*gap,py+38*k)});
 // dòng trạng thái lái
 g.fillStyle='#ffffff';g.font=`bold ${26*k}px system-ui,Arial,sans-serif`;
 const deg=Math.round(Math.abs(wh)*180/Math.PI);
 // đang giữ phím lái và vô lăng chạm góc tới hạn (theo tốc độ): Hết lái; vô lăng tự trả về: vẫn báo góc
 const held=!!m.manual&&(keys.left||keys.right)&&!(keys.left&&keys.right);
 const lim=m.manual?clamp(.6-Math.abs(m.sp)*.027,.12,.6):.6;
 const atLim=held&&Math.abs(wh)>=lim-.01;
 const lbl=atLim?(wh<0?'Hết lái trái':'Hết lái phải'):deg<1?'Thẳng lái':(wh>0?'Lái phải ':'Lái trái ')+deg+'°';
 g.fillText(lbl,gx+1.5*gap,py+ph*.72);
 // nút TIẾN (xanh) hoặc LÙI (đỏ) ở giữa phía dưới khi xe đang chạy
 if(moving){const bw=250*k,bh=80*k,bx=W/2-bw/2,by=H-40*k-bh;g.fillStyle=fwd?'#22c55e':'#ef4444';rr(g,bx,by,bw,bh,bh/2);
  g.fillStyle='#ffffff';g.font=`bold ${36*k}px system-ui,Arial,sans-serif`;g.fillText(fwd?'TIẾN ▶':'◀ LÙI',W/2,by+bh/2+1*k)}
 g.restore()}
// đường đi dự đoán của xe chính theo góc lái hiện tại, tiến hoặc lùi; mỗi 0,1 m một điểm
function motionPath(m,len,dirIn){const dir=dirIn||(m.sp>0?1:-1),L=wheelBase(m),tw=Math.tan(clamp(m.wheel||0,-.75,.75)),n=Math.max(2,Math.round(len/.1));
 let x=m.x,y=m.y,h=m.h;const out=[{x,y,h}];
 for(let i=0;i<n;i++){const d=.1*dir;x+=Math.cos(h)*d;y+=Math.sin(h)*d;h+=d*tw/L;out.push({x,y,h})}
 return out}
// vệt bánh xe và mũi tên chạy theo xe chính; mũi tên dày, dài, thưa theo bàn đạp ga (bật/tắt ở Xe > Hiển thị)
// mũi tên ga: phát ra liên tục khi nhấn ga, đi thẳng theo hướng lái và dừng khi hết quãng đường đã định.
// Quãng đường tính theo lực ga lúc phát (ARW_LMIN..ARW_LMIN+ARW_LMAX). Trạng thái cập nhật trong step() nên tua và xuất video vẫn đúng.
const ARW_GAP=.35,ARW_LMIN=.48,ARW_LMAX=2.4,ARW_TMIN=.8,ARW_TMAX=.8;
function throttleOf(m){if(m.manual)return(m.gear=='P'||m.gear=='N')?0:clamp(m.pedal||0,0,1);return clamp(((m.sp-(m.psp==null?m.sp:m.psp))/DT)/3,0,1)}
// mũi tên gắn với xe: phát ra ngay trước đầu xe (sau đuôi khi lùi) khi nhấn ga. Mỗi mũi tên đi nhanh lúc đầu rồi chậm dần (ease-out),
// tới quãng đường L = ARW_LMIN + ARW_LMAX × ga thì dừng hẳn sau thời gian T. Nhả ga thì mũi tên đang đi vẫn đi tiếp đến hết.
function arrowStep(m){if(!m||!m.visible)return;m.arr=m.arr||[];
 const fwd=m.manual?(m.gear!='R'):m.sp>=0;
 for(const a of m.arr){a.age+=DT;a.p=Math.min(1,a.age/a.T);a.d=a.L*(1-(1-a.p)*(1-a.p))}
 m.arr=m.arr.filter(a=>a.age<a.T);
 m.arrT=(m.arrT||0)-DT;const ga=throttleOf(m);
 if(ga>.04&&m.arrT<=0&&!(m.manual&&(m.gear=='P'||m.gear=='N'))){m.arrT=ARW_GAP;m.arr.push({age:0,p:0,d:0,T:ARW_TMIN+ARW_TMAX*ga,L:ARW_LMIN+ARW_LMAX*ga,k:ga,f:fwd,w:clamp(m.wheel||0,-.75,.75)})}}
// vị trí mũi tên theo cung tròn ứng với góc lái lúc phát (a.w): hệ "hướng đi" của mũi tên là hướng tiến (hoặc lùi) của xe
function arrowPose(m,a,base,L){const ht=m.h+(a.f?0:Math.PI),kt=(a.f?1:-1)*Math.tan(a.w)/L,s0=a.f?base:-base,ox=m.x+Math.cos(m.h)*s0,oy=m.y+Math.sin(m.h)*s0;
 const d=Math.max(0,a.d),xt=Math.abs(kt)<1e-6?d:Math.sin(kt*d)/kt,yt=Math.abs(kt)<1e-6?0:(1-Math.cos(kt*d))/kt;
 return{x:ox+Math.cos(ht)*xt-Math.sin(ht)*yt,y:oy+Math.sin(ht)*xt+Math.cos(ht)*yt,ang:ht+kt*d,kt,ht,ox,oy}}
function drawMotionArrows(g){if(VIEW().hud!='on'||VIEW().arrows=='off')return;const m=mainSim();if(!m||!m.visible||!m.arr)return;
 const A=TYPES[m.v.type],base=A.l/2+.05,L=wheelBase(m);
 g.save();g.lineCap='round';g.lineJoin='round';
 for(const a of m.arr){const fade=Math.min(1,a.age/.12)*(1-a.p*a.p),sc=.5+.25*a.k,lw=.12+.12*a.k,col=a.f?'#6ee7b7':'#fca5a5',al=fade*(.2+.4*a.k);
  const p=arrowPose(m,a,base,L);
  g.save();g.translate(p.x,p.y);g.rotate(p.ang);
  // viền tối rất mờ bên dưới để mũi tên đọc được trên mặt đường, rồi tới màu chính
  g.beginPath();g.moveTo(-.45*sc,-.5*sc);g.lineTo(.4*sc,0);g.lineTo(-.45*sc,.5*sc);
  g.globalAlpha=al*.3;g.strokeStyle='#0f172a';g.lineWidth=lw+.08;g.stroke();
  g.globalAlpha=al;g.strokeStyle=col;g.lineWidth=lw;g.stroke();
  g.restore()}
 g.restore()}
/* ---------- ô chỉnh của thoại và vệt đường đi ---------- */
function fxExtraUI(f,q){
 if(f.type=='look')return lookUI(f,q);
 if(f.type=='talk'){talkDef(f);return field('Lời thoại',f,'text','text','',q)+row(...TALK_QUICK.map(t=>btn(t,()=>{f.text=t;q()})))+select('Kiểu bong bóng',f,'style',BUBBLES,q)+select('Vị trí quanh xe',f,'side',{auto:'Tự chọn chỗ trống',tr:'Trên phải',tl:'Trên trái',br:'Dưới phải',bl:'Dưới trái'},q)+field('Cỡ (1 = chuẩn)',f,'size','number','min="0.5" max="2" step="0.1"',q)+field('Dịch ngang (m)',f,'dx','number','step="0.5"',q)+field('Dịch dọc (m, âm = lên trên)',f,'dy','number','step="0.5"',q)}
 if(f.type=='path'){pathDef(f);return field('Độ dài phía trước (m)',f,'len','number','min="3" max="80" step="1"',q)+field('Màu',f,'color','color','',q)+field('Vùng thân xe quét qua',f,'area','check','',q)+field('Vệt bánh (trước: nét liền, sau: vàng đứt)',f,'wheels','check','',q)+field('Mũi tên hướng đi',f,'arrows','check','',q)+field('Nhãn ở đầu xe',f,'tag','check','',q)+field('Chữ trên nhãn',f,'tagText','text','',q)}
 return''}
