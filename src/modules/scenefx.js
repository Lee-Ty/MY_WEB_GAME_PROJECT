/* ---------- bóng đổ của xe: nắng chiếu một hướng cố định, viền mềm ---------- */
const SHADOWS={medium:'Vừa',light:'Nhẹ',off:'Tắt'};
const shadowAlpha=()=>{const m=VIEW().shadow||'medium';if(m=='off')return 0;const e=envCfg();return(m=='light'?.2:.32)*(envDark()>0?.45:1)*(e.rain!='none'?.7:1)};
const SHADOW_H={moto:.6,bike:.6,ped:.6,car:1,police:1,pickup:1.1,ambulance:1.2,truck:1.4,army:1.4,fire:1.5,bus:1.5,container:1.5};
// vẽ trong toạ độ map, trước khi xoay theo xe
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
function lampRects(W,H,c){const ls=+VIEW().lightScale||1,ns=+VIEW().numScale||1,out=[];for(const C of CTRL){if(C.head.hide)continue;const q=C.gantry?gantryLamp(C.gantry,C.panel):{x:C.lx,y:C.ly},k=C.gantry?.75:ls,x=W/2+(q.x-c.x)*c.z,y=H/2+(q.y-c.y)*c.z;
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
function drawBubbles(g,W,H,c,k){const A=activeFx().filter(e=>e.f.type=='talk');if(!A.length)return;const busy=lampRects(W,H,c);g.save();g.setTransform(1,0,0,1,0,0);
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
  for(;i<r.length&&d<len;i++){const q={x:r[i][0],y:r[i][1],h:r[i][2]},step_=Math.hypot(q.x-last.x,q.y-last.y);if(step_<.25)continue;d+=step_;last=q;Object.assign(tr,q);if(v.type=='container')trailStep(tr);out.push(snap(tr))}return out}
 if(!o.path||o.manual||o.done)return out;
 const q={...o,visible:true},end=Math.min(o.path.marks[o.path.marks.length-1],o.s+len);
 while(q.s<end-.01){q.s=Math.min(end,q.s+.25);followPath(q);if(v.type=='container')trailStep(q);out.push(snap(q))}return out}
const posePt=(p,fwd,side)=>[p.x+Math.cos(p.h)*fwd-Math.sin(p.h)*side,p.y+Math.sin(p.h)*fwd+Math.cos(p.h)*side];
function strokeTrack(g,pts,width,color,dash){g.strokeStyle=color;g.lineWidth=width;g.setLineDash(dash);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();g.setLineDash([])}
// lớp mặt đất, nằm dưới xe; đang ở toạ độ map
function drawPathGuides(g){for(const {o,f,age,left} of activeFx()){if(f.type!='path')continue;pathDef(f);const t=o.v.type;if(t=='ped')continue;const P=futurePoses(o,clamp(+f.len||16,3,80));if(P.length<2)continue;
  const A=TYPES[t],slim=t=='moto'||t=='bike',al=clamp(Math.min(age/.3,left/.3),0,1),front=AXLE[t].f*A.l,rear=-AXLE[t].r*A.l;
  g.save();g.lineCap='round';g.lineJoin='round';
  if(f.area){g.globalAlpha=al*.3;g.fillStyle=f.color;g.beginPath();
   // gộp mọi hình chữ nhật thân xe thành một vùng tô đều màu
   for(const p of P)for(const b of boxesOf(p)){const B=b.dim||A;corners({x:b.x,y:b.y,h:b.h,dim:{l:B.l,w:B.w},v:o.v}).forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath()}
   g.fill('nonzero')}
  if(f.wheels){const reveal=P.slice(0,Math.max(2,Math.ceil(P.length*clamp(age/.6,0,1)))),sides=slim?[0]:[-A.w*.42,A.w*.42];g.globalAlpha=al;
   for(const s of sides){const F=reveal.map(p=>posePt(p,front,s)),R=reveal.map(p=>posePt(p,rear,s));
    strokeTrack(g,F,.3,'#0d1a12aa',[]);strokeTrack(g,F,.18,f.color,[]);strokeTrack(g,R,.17,'#241a05cc',[.4,.55]);strokeTrack(g,R,.11,'#ffd23a',[.4,.55])}
   if(t=='container')for(const s of [-1.07,1.07])strokeTrack(g,reveal.map(p=>{const b=boxesOf(p)[1];return posePt(b,-(b.dim.l*.32),s)}),.14,'#ff8a3d',[.28,.38])}
  if(f.arrows){g.globalAlpha=al;const gap=2.6;let d=0,next=A.l/2-front+((T*2.5)%gap)+.6;
   for(let i=1;i<P.length;i++){const a=posePt(P[i-1],front,0),b=posePt(P[i],front,0),seg=Math.hypot(b[0]-a[0],b[1]-a[1]);if(seg<1e-6)continue;
    while(next<=d+seg){const u=(next-d)/seg,ang=Math.atan2(b[1]-a[1],b[0]-a[0]);g.save();g.translate(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u);g.rotate(ang);
     for(const [lw,col] of [[.34,'#0d1a12cc'],[.18,'#fff']]){g.strokeStyle=col;g.lineWidth=lw;g.beginPath();g.moveTo(-.28,-.42);g.lineTo(.22,0);g.lineTo(-.28,.42);g.stroke()}g.restore();next+=gap}d+=seg}
   // mũi tên lớn ở cuối đoạn đường
   const e=posePt(P[P.length-1],A.l/2,0),h=P[P.length-1].h;g.translate(...e);g.rotate(h);g.fillStyle=f.color;g.strokeStyle='#fff';g.lineWidth=.16;g.beginPath();g.moveTo(1.5,0);g.lineTo(0,-.9);g.lineTo(.35,0);g.lineTo(0,.9);g.closePath();g.fill();g.stroke()}
  g.restore()}}
/* ---------- ô chỉnh của thoại và vệt đường đi ---------- */
function fxExtraUI(f,q){
 if(f.type=='talk'){talkDef(f);return field('Lời thoại',f,'text','text','',q)+row(...TALK_QUICK.map(t=>btn(t,()=>{f.text=t;q()})))+select('Kiểu bong bóng',f,'style',BUBBLES,q)+select('Vị trí quanh xe',f,'side',{auto:'Tự chọn chỗ trống',tr:'Trên phải',tl:'Trên trái',br:'Dưới phải',bl:'Dưới trái'},q)+field('Cỡ (1 = chuẩn)',f,'size','number','min="0.5" max="2" step="0.1"',q)+field('Dịch ngang (m)',f,'dx','number','step="0.5"',q)+field('Dịch dọc (m, âm = lên trên)',f,'dy','number','step="0.5"',q)}
 if(f.type=='path'){pathDef(f);return field('Độ dài phía trước (m)',f,'len','number','min="3" max="80" step="1"',q)+field('Màu',f,'color','color','',q)+field('Vùng thân xe quét qua',f,'area','check','',q)+field('Vệt bánh (trước: nét liền, sau: vàng đứt)',f,'wheels','check','',q)+field('Mũi tên hướng đi',f,'arrows','check','',q)+field('Nhãn ở đầu xe',f,'tag','check','',q)+field('Chữ trên nhãn',f,'tagText','text','',q)}
 return''}
