/* Kiểu "Tranh Đông Hồ": tiêu đề, bong bóng thoại, dấu ✓ ✗, tốc độ, thanh trường hợp, chuyển cảnh, bảng điểm.
 Nạp sau style_dongho.js, gắn hàm vào DH.ve. Vị trí, né nhau, thời gian mờ, vùng bấm giữ đúng như bản gốc (STYLE_GOC); chỉ đổi phần vẽ.
 Vật liệu: giấy điệp viền mực (tiêu đề, tốc độ, bong bóng), triện son chữ kem (trường hợp, sai), triện lá chữ kem (đúng). */
// CHU_KIEU(BO): BO là bộ màu và chất liệu; kiểu khác dùng lại bố cục này bằng cách đưa BO riêng (style_ngoctrai.js). Thiếu gì thì lấy theo Đông Hồ.
const CHU_KIEU=BO=>{
const {box,ell,shape,moved,fill,edge,dash,ln,put,ban}=STK,{I,GIAY,HOE,CHAM,KEM,TR,sp,ve}=BO,Q_=(k,c)=>BO[k]||c;
const SOND=Q_('SOND','#b03420'),LAD=Q_('LAD','#47661f'),CHAMD=Q_('CHAMD','#2f5570'),NHAT=Q_('NHAT','#fdf3d9'),VD=Q_('vienDau',I),FONT='system-ui,"Segoe UI",Arial,sans-serif'; // son, lá, chàm đậm hơn một nấc: chữ kem trên nền đạt tương phản trên 5
const px=100; // sp tính theo mét, ở đây 1 đơn vị = px điểm thiết kế (khung rộng 1080)
const rgba=(c,a)=>{const q=STK.rgb(c);return`rgba(${q[0]},${q[1]},${q[2]},${a.toFixed(3)})`};
/* miếng in mộc bản: góc trên trái x,y, cỡ w×h (điểm ảnh), k = tỉ lệ khung. o: c màu nền, r bo góc, net độ dày viền, ke màu chỉ trong, goc:1 góc khuyết kiểu tờ sớ */
const mieng=BO.mieng||miengG,inBong=BO.inBong||inBongG;
function miengG(g,x,y,w,h,k,o={}){const W=Math.round(w/k),H=Math.round(h/k),c=o.c||GIAY,n=o.net||7,r=o.r??14,U=px*k,d=n*2+12;if(!(W>0&&H>0&&k>0))return;
 put(g,x,y,0,g=>sp(g,['mieng',W,H,c,n,r,o.ke||'',o.goc?1:0,o.bong===0?0:1].join('_'),[-d/px,-d/px,(W+d)/px,(H+d)/px],g=>{g.scale(1/px,1/px);
  const khung=(a,R)=>{if(!o.goc)return box(a,a,W-2*a,H-2*a,Math.max(0,R-a*.6));const q=Math.min(26,H*.2),p=new Path2D();p.moveTo(a+q,a);p.lineTo(W-a-q,a);p.arc(W-a,a,q,Math.PI,Math.PI/2,true);p.lineTo(W-a,H-a-q);p.arc(W-a,H-a,q,-Math.PI/2,-Math.PI,true);p.lineTo(a+q,H-a);p.arc(a,H-a,q,0,-Math.PI/2,true);p.lineTo(a,a+q);p.arc(a,a,q,Math.PI/2,0,true);p.closePath();return p},P=khung(0,r);
  if(o.bong!==0)fill(g,moved(P,n*.8,n*1.1),'#1b120c73');
  fill(g,P,'#fff8e4');g.save();g.clip(P);fill(g,moved(P,n*.35,n*.45),c);
  const L=STK.lum(c),m=Math.min(170,W*H/1500);for(let i=0;i<m;i++){const t=ban(i,W,3);g.globalAlpha=L>.6?.5:.2;fill(g,ell(W*ban(i,W+1,1),H*ban(i,H+2,2),2+4*t,1.4+1.8*t),i%3?'#fffaf0':STK.sh(c,-.35))}g.restore();
  if(o.ke)edge(g,khung(n*1.9,r),o.ke,Math.max(2,n*.42));
  edge(g,P,I,n*.75);dash(g,moved(P,n*.14,n*.18),I,n,[n*13,n*6,n*5,n*9],n*3)}),U)}
const chuG=(g,t,x,y,f,c,max)=>{g.font=f;g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;max?g.fillText(t,x,y,max):g.fillText(t,x,y)};

const NET={x:[[[-.36,-.36],[.36,.36]],[[.36,-.36],[-.36,.36]]],v:[[[-.46,.02],[-.14,.36],[.5,-.36]]]};
const netDau=(g,ty,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';for(const l of NET[ty]){g.beginPath();l.forEach((q,i)=>g[i?'lineTo':'moveTo'](...q));g.stroke()}};

ve.drawTitle=function(g,W,H){const k=Math.min(W,H)/1080;if(!S.title||(+S.titleDur>0&&T>=+S.titleDur))return;const st=titleCfg(),sz=clamp(+st.size||1,.6,1.8),f=`bold ${46*k*sz}px system-ui,sans-serif`;g.font=f;
 const lines=wrapLines(g,S.title,900*k),lh=58*k*sz,bh=Math.max(150*k*sz,lines.length*lh+60*k*sz),bw=960*k;let y=st.pos=='middle'?(H-bh)/2:st.pos=='bottom'?H-bh-120*k:90*k;y=clamp(y+(+st.dy||0)*H/100,4,Math.max(4,H-bh-4));const cx=W/2+(+st.dx||0)*W/100;
 mieng(g,cx-bw/2,y,bw,bh,k,{goc:1,net:10,ke:SOND});lines.forEach((t,i)=>chuG(g,t,cx,y+bh/2+(i-(lines.length-1)/2)*lh,f,I,908*k));popRects.push({title:true,box:[cx-bw/2,y,bw,bh],fw:W,fh:H})};

ve.drawFlash=function(g,W,H){const k=Math.min(W,H)/1080;if(!(flash&&VIEW().flash!='off'&&T-flash.t<2.5))return;mieng(g,W/2-470*k,H*.72,940*k,130*k,k,{c:SOND,net:9,ke:'#f3d9a6',r:16});const f=`bold ${44*k}px ${FONT}`;g.font=f;const tw=Math.min(780*k,g.measureText(flash.msg).width);chuG(g,flash.msg,W/2+34*k,H*.72+66*k,f,TR,780*k);put(g,W/2-tw/2-26*k,H*.72+65*k,0,g=>{netDau(g,'x',.46,VD);netDau(g,'x',.28,TR)},38*k)};

ve.speedTags=function(g,W,H,c,k0){const k=k0*clamp(+VIEW().speedScale||1,.5,2.5);for(const o of sim){if(!wantsSpeed(o))continue;let x=W/2+(o.x-c.x)*c.z;const hn=activeFx().find(e=>e.o===o&&e.f.type=='horn'),lift=hn&&Math.sin(o.h)<0?-2.2*Math.sin(o.h)*clamp(Math.min(hn.age,hn.left)/.15,0,1):0,y=H/2+(o.y-c.y)*c.z-(TYPES[o.v.type].l/2+1.6+lift)*c.z-12*k0-31*(k-k0);if(x<-100||x>W+100||y<-50||y>H+50)continue;x=dodgeLamps(x,y,98*k,31*k,W,H,c);
 const chinh=BO.laChinh?BO.laChinh(o.v):o.v.id==S.mainId;const mo=g.globalAlpha;g.globalAlpha=mo*theMo();mieng(g,x-98*k,y-31*k,196*k,62*k,k,{c:chinh?NHAT:'#d5e2e0',net:6,r:18});g.globalAlpha=mo;chuG(g,Math.round(o.sp*3.6)+' KM/H',x,y+k,`bold ${33*k}px ${FONT}`,I,180*k)}};

/* bong bóng: các phần (thân, đuôi, chấm) viền mực chung, nền giấy */
function inBongG(g,u,parts,nen,vien){const all=(f,dx=0,dy=0)=>{g.save();g.translate(dx,dy);for(const p of parts){g.beginPath();p();f()}g.restore()};g.save();g.lineJoin='round';g.lineCap='round';
 g.fillStyle=g.strokeStyle='#1b120c';g.globalAlpha*=.4;const ga=g.globalAlpha/.4;g.lineWidth=8*u;all(()=>g.fill(),8*u,10*u);g.globalAlpha=ga;
 g.strokeStyle=I;g.lineWidth=13*u;all(()=>g.stroke());g.lineWidth=9*u;g.setLineDash([70*u,34*u,30*u,46*u]);all(()=>g.stroke(),2.2*u,2.8*u);g.setLineDash([]);
 if(vien){g.strokeStyle=vien;g.lineWidth=5*u;all(()=>g.stroke())}g.fillStyle=nen;all(()=>g.fill());g.restore()}
ve.drawBubbles=function(g,W,H,c,k){const A=activeFx().filter(e=>e.f.type=='talk').concat(blockedTalks());if(!A.length)return;const busy=lampRects(W,H,c);g.save();g.setTransform(1,0,0,1,0,0);
 for(const {o,f,age,left} of A){talkDef(f);const style=f.style,noi=style=='say',s=clamp(+f.size||1,.5,2),u=k*s,x=W/2+(o.x-c.x)*c.z,y=H/2+(o.y-c.y)*c.z;
  g.font=`bold ${40*u}px system-ui,"Segoe UI Emoji",sans-serif`;const lines=wrapLines(g,String(f.text||''),380*u),tw=Math.max(40*u,...lines.map(t=>g.measureText(t).width)),lh=50*u;
  const iw=tw+60*u,ih=lines.length*lh+42*u,TW=style=='angry'?iw/.86:style=='think'?iw*1.25:iw,TH=style=='angry'?ih/.86:style=='think'?ih*1.35:ih,hw_=TW/2,hh_=TH/2;
  const car=TYPES[o.v.type].w/2*c.z,gapX=car+hw_*.85+34*u,gapY=hh_+car*.5+34*u,SIDE={tr:[1,-1],tl:[-1,-1],br:[1,1],bl:[-1,1]},place=q=>[x+SIDE[q][0]*gapX,y+SIDE[q][1]*gapY];
  let key=f.side;if(!SIDE[key]){let best=1e18;for(const q of ['tr','tl','br','bl']){const [bx,by]=place(q),r=[bx-hw_,by-hh_,bx+hw_,by+hh_];let cost=((r[2]-r[0])*(r[3]-r[1])-overArea(r,[0,0,W,H]))*3;for(const L of busy)cost+=overArea(r,L);if(cost<best-1){best=cost;key=q}}}
  let [bx,by]=place(key);bx+=(+f.dx||0)*c.z;by+=(+f.dy||0)*c.z;bx=clamp(bx,hw_+6,Math.max(hw_+6,W-hw_-6));by=clamp(by,hh_+6,Math.max(hh_+6,H-hh_-6));busy.push([bx-hw_,by-hh_,bx+hw_,by+hh_]);
  const pop=backOut(age/.28),al=clamp(Math.min(age/.1,left/.2),0,1),rung=style=='angry'?Math.sin(age*38)*2.2*u:0,vx=x-bx,vy=y-by,d=Math.hypot(vx,vy)||1,ux=vx/d,uy=vy/d,
   mep=noi?Math.min(hw_/(Math.abs(ux)||1e-6),hh_/(Math.abs(uy)||1e-6)):1/Math.hypot(ux/hw_,uy/hh_),room=d-car-mep,parts=[];
  if(noi){parts.push(()=>rrPath(g,-hw_,-hh_,2*hw_,2*hh_,Math.min(22*u,hh_)));if(room>14*u){const L=Math.min(room,56*u),a=ux*(mep-22*u),b=uy*(mep-22*u),p=-uy*15*u,q=ux*15*u;parts.push(()=>{g.moveTo(a+p,b+q);g.lineTo(ux*(mep+L),uy*(mep+L));g.lineTo(a-p,b-q);g.closePath()})}}
  else if(style=='angry')parts.push(()=>starPath(g,hw_,hh_,14,.86));else cloudParts(g,parts,hw_,hh_);
  if(style=='think'&&room>26*u)for(const [p,r] of [[mep+Math.min(room*.3,16*u),9*u],[mep+Math.min(room*.62,34*u),6*u]])parts.push(()=>{g.moveTo(ux*p+r,uy*p);g.arc(ux*p,uy*p,r,0,7)});
  g.save();g.translate(bx+rung,by);g.scale(pop,pop);g.globalAlpha=al;inBong(g,u,parts,style=='angry'?Q_('gocBong','#ffe7a8'):style=='think'?Q_('nghi','#e6eee6'):NHAT,style=='angry'?SOND:'');
  lines.forEach((t,i)=>chuG(g,t,0,(i-(lines.length-1)/2)*lh,`bold ${40*u}px system-ui,"Segoe UI Emoji",sans-serif`,I));g.restore()}
 g.restore()};

/* con dấu ✓ / ✗: khung 2×2 đơn vị, dùng chung cho dấu trên xe và bảng điểm */
const conDau=BO.conDau||((g,x,y,r,ty)=>put(g,x,y,0,g=>sp(g,'dau'+ty,[-1.25,-1.25,1.3,1.3],g=>{const C=ty=='x'?'#cf2a1c':'#3f8a2a',n=40,P=shape([...Array(n)].map((_,i)=>{const a=i*2*Math.PI/n,q=1+(ban(i,ty=='x'?3:8)-.5)*.035;return[Math.cos(a)*q,Math.sin(a)*q]}));
 fill(g,moved(P,.07,.1),'#1b120c80');edge(g,P,KEM,.26);fill(g,P,C);g.save();g.clip(P);for(let i=0;i<46;i++){g.globalAlpha=.3;fill(g,ell(2*ban(i,1)-1,2*ban(i,2)-1,.012+.03*ban(i,3),.012+.016*ban(i,4)),KEM)}g.restore();
 edge(g,P,I,.085);edge(g,ell(0,0,.82),KEM,.055);netDau(g,ty,.4,I);netDau(g,ty,.27,TR)}),r));
ve.drawMarks=function(g,W,H,c,k){const A=activeFx();if(!A.length)return;g.save();g.setTransform(1,0,0,1,0,0);
 for(const {o,f,age,left} of A){const x=W/2+(o.x-c.x)*c.z,y=H/2+(o.y-c.y)*c.z;
  if((f.type=='x'||f.type=='v')&&age>.08){const size=Math.max(2.8*c.z,80*k),s=size*Math.max(0,backOut((age-.08)/.32))*(1+.035*Math.sin(age*6));g.globalAlpha=clamp(left/.2,0,1);if(s>1)conDau(g,dodgeLamps(x,y,size*.46,size*.4,W,H,c),y,s*.45,f.type);g.globalAlpha=1}
  if(f.type=='path'&&pathDef(f).tag&&String(f.tagText).trim()){const fx=x+Math.cos(o.h)*TYPES[o.v.type].l/2*c.z,fy=y+Math.sin(o.h)*TYPES[o.v.type].l/2*c.z,fo=`bold ${28*k}px ${FONT}`;g.font=fo;
   const tw=g.measureText(f.tagText).width+34*k,th=46*k,side=fx>W*.62?-1:1;let X=fx+side*(tw/2+54*k),Y=fy-46*k;X=clamp(X,tw/2+6,W-tw/2-6);Y=clamp(Y,th,H-th);X=dodgeLamps(X,Y,tw/2,th/2,W,H,c);
   g.globalAlpha=clamp(Math.min(age/.2,left/.25),0,1);ln(g,fx,fy,X,Y,9*k,I);ln(g,fx,fy,X,Y,4*k,KEM);fill(g,ell(fx,fy,11*k),I);fill(g,ell(fx,fy,7*k),f.color);mieng(g,X-tw/2,Y-th/2,tw,th,k,{c:NHAT,net:5,r:10});edge(g,box(X-tw/2+7*k,Y-th/2+7*k,tw-14*k,th-14*k,5*k),f.color,3.5*k);chuG(g,f.tagText,X,Y+k,fo,I);g.globalAlpha=1}}
 g.restore()};

ve.drawHud=function(g,W,H){if(VIEW().hud!='on')return;const m=mainSim();if(!m||!m.visible)return;
 const k=Math.min(W,H)/1080,gear=m.manual?(m.gear||'D'):(m.done?'P':m.sp>.2?'D':'N'),wh=clamp(m.wheel||0,-.75,.75),lim=m.manual?clamp(.6-Math.abs(m.sp)*.027,.12,.6):.6,spin=clamp(wh/lim,-1,1)*1.6*2*Math.PI,pw=330*k,ph=132*k,X=40*k,Y=H-40*k-ph,fwd=m.sp>0;
 g.save();g.setTransform(1,0,0,1,0,0);mieng(g,X,Y,pw,ph,k,{c:NHAT,net:8,r:16,ke:'#c9a45a'});
 const cx=X+78*k,cy=Y+ph*.55,r=38*k;g.save();g.translate(cx,cy);g.rotate(spin);const nan=(w,c)=>{g.strokeStyle=c;g.lineCap='round';g.lineWidth=w;g.beginPath();g.arc(0,0,r,0,7);g.stroke();g.beginPath();g.moveTo(-r*.92,0);g.lineTo(r*.92,0);g.moveTo(0,0);g.lineTo(0,r*.92);g.stroke()};nan(12*k,I);nan(5*k,'#a8673f');
 fill(g,ell(0,-r,8*k),I);fill(g,ell(0,-r,5.5*k),'#ffc21a');fill(g,ell(0,0,9*k),I);g.restore();poly(g,[[cx,cy-r-9*k],[cx-7*k,cy-r-19*k],[cx+7*k,cy-r-19*k]],SOND);
 const gx=X+150*k,gap=40*k;['P','R','N','D'].forEach((c,i)=>{const a=gx+i*gap,b=Y+42*k;if(c==gear){const p=box(a-19*k,b-21*k,38*k,42*k,6*k);fill(g,p,SOND);edge(g,p,I,3.5*k)}chuG(g,c,a,b+k,`bold ${32*k}px ${FONT}`,c==gear?TR:'#8a7350')});
 const deg=Math.round(Math.abs(wh)*180/Math.PI),held=!!m.manual&&(keys.left||keys.right)&&!(keys.left&&keys.right),het=held&&Math.abs(wh)>=lim-.01;
 chuG(g,het?(wh<0?'Hết lái trái':'Hết lái phải'):deg<1?'Thẳng lái':(wh>0?'Lái phải ':'Lái trái ')+deg+'°',gx+1.5*gap,Y+ph*.74,`bold ${26*k}px ${FONT}`,het?SOND:I,172*k);
 if(Math.abs(m.sp)>.3){const bw=250*k,bh=80*k,by=H-40*k-bh;mieng(g,W/2-bw/2,by,bw,bh,k,{c:fwd?LAD:SOND,net:7,r:14,ke:'#f3d9a6'});chuG(g,fwd?'TIẾN ▶':'◀ LÙI',W/2,by+bh/2+k,`bold ${36*k}px ${FONT}`,TR)}
 g.restore()};

ve.drawRevTags=function(g,W,H,c,k){for(const o of sim){if(!revOn(o)||revCfg(o.v).revTag=='off')continue;const A=TYPES[o.v.type],[x,y]=localToWorld(o,0,A.l/2+1.6),sx=W/2+(x-c.x)*c.z,sy=H/2+(y-c.y)*c.z;if(sx<-80||sx>W+80||sy<-60||sy>H+60)continue;
  g.save();g.setTransform(1,0,0,1,0,0);const f=`900 ${28*k}px ${FONT}`;g.font=f;const tw=g.measureText('LÙI').width+66*k,th=46*k,a=sx-tw/2+th*.52;mieng(g,sx-tw/2,sy-th/2,tw,th,k,{c:NHAT,net:5,r:12});fill(g,ell(a,sy,th*.33),SOND);edge(g,ell(a,sy,th*.33),I,2.5*k);chuG(g,'R',a,sy+k,`900 ${21*k}px ${FONT}`,TR);chuG(g,'LÙI',sx+th*.3,sy+k,f,I);g.restore()}};

/* ---- thanh trường hợp, chuyển cảnh, bảng kết quả ---- */
ve.drawCaseBar=function(g,W,H){const C=caseCfg();if(!C.on)return;const sg=caseSegs();if(!sg.length)return;
 const k=Math.min(W,H)/1080*clamp(+C.size||1,.5,2),y=24*k+(+C.dy||0)*H/100,pad=40*k,gap=14*k,bh=12*k,n=sg.length,sw=(W-2*pad-gap*(n-1))/n,items=((S.score||{}).items)||[];g.save();g.setTransform(1,0,0,1,0,0);
 sg.forEach((s,i)=>{const x=pad+i*(sw+gap),u=clamp((T-s.t0)/Math.max(.1,s.t1-s.t0),0,1),it=items[i],p=box(x,y-2*k,sw,bh+4*k,5*k);fill(g,p,Q_('ray','#c9b48a'));if(u>0){g.save();g.clip(p);g.fillStyle=T>=s.t1&&it?(it.ok?Q_('rayDung','#5f9a2c'):Q_('raySai','#d8341f')):Q_('chay','#fff6dc');g.fillRect(x,y-2*k,sw*u,bh+4*k);if(u<1){g.fillStyle=I;g.fillRect(x+sw*u-1.5*k,y-2*k,3*k,bh+4*k)}g.restore()}edge(g,p,I,4*k)});
 const cur=sg.findIndex(s=>T>=s.t0&&T<s.t1),titleOn=!!S.title&&!(+S.titleDur>0&&T>=+S.titleDur);
 if(C.chip&&cur>=0&&!titleOn){const t=`TRƯỜNG HỢP ${sg[cur].n}/${n}`,f=`900 ${30*k}px ${FONT}`;g.font=f;const tw=g.measureText(t).width+48*k,th=54*k,cx=W-pad-tw/2,cy=y+bh+18*k+th/2;mieng(g,cx-tw/2,cy-th/2,tw,th,k,{c:SOND,net:6,r:9,ke:'#f3d9a6'});chuG(g,t,cx,cy+2*k,f,TR)}
 g.restore()};
// bản gốc đã bọc: chớp đỏ → màn tối, chữ → thanh trường hợp; giữ đúng thứ tự và giá trị trả về
ve.drawCut=function(g,W,H){drawRedFlash(g,W,H);const toi=(()=>{if(!(S.cuts||[]).length)return false;const f=cutFade();if(f.a<=0&&f.la<=0)return false;const k=Math.min(W,H)/1080;g.save();g.setTransform(1,0,0,1,0,0);if(f.a>0){g.fillStyle=rgba(Q_('toi','#1a110c'),f.a);g.fillRect(0,0,W,H)}
  if(f.la>0&&f.lab){const fo=`900 ${110*k}px ${FONT}`;g.globalAlpha=clamp(f.la,0,1);g.font=fo;const tw=Math.min(W-40*k,g.measureText(f.lab).width+120*k),th=200*k;mieng(g,W/2-tw/2,H/2-th/2,tw,th,k,{c:SOND,net:13,ke:'#f3d9a6',r:14,bong:0});edge(g,box(W/2-tw/2-13*k,H/2-th/2-13*k,tw+26*k,th+26*k,12*k),Q_('khungCat','#e6d6ae'),5*k);chuG(g,f.lab,W/2,H/2+4*k,fo,TR,tw-84*k)}
  g.restore();return true})();drawCaseBar(g,W,H);return toi};
ve.drawScore=function(g,W,H){const s=S.score;if(!s||!s.on||!s.items||!s.items.length||T<+s.t)return;
 const k=Math.min(W,H)/1080,z=clamp(+s.size||1,.5,1.6),q=k*z,n=s.items.length,gap=22*q,pw=Math.min(300*q,(940*k-gap*(n-1))/n),ph=190*q,bw=pw*n+gap*(n-1)+64*q,bh=ph+(s.title?96*q:0)+40*q;
 let y=s.pos=='middle'?(H-bh)/2:s.pos=='bottom'?H-bh-120*k:90*k;y=clamp(y+(+s.dy||0)*H/100,4,Math.max(4,H-bh-4));const x0=(W-bw)/2;g.save();mieng(g,x0,y,bw,bh,k,{net:10,r:18});
 let ty=y+20*q;if(s.title){const f=`bold ${42*q}px ${FONT}`;chuG(g,s.title,W/2,ty+38*q,f,I,bw-56*k);const tw=Math.min(bw-80*k,g.measureText(s.title).width);ln(g,W/2-tw/2,ty+72*q,W/2+tw/2,ty+72*q,5*q,SOND);ty+=96*q}
 s.items.forEach((it,i)=>{const age=T-(+s.t+i*.5);if(age<0)return;const p=backOut(clamp(age/.3,0,1)),ok=!!it.ok;if(p<=0)return;g.save();g.translate(x0+32*q+pw*i+gap*i+pw/2,ty+ph/2);g.scale(p,p);mieng(g,-pw/2,-ph/2,pw,ph,k,{c:ok?LAD:SOND,net:8*z,r:14*z,ke:'#f3d9a6',bong:0});
  chuG(g,it.label||'',0,-ph/2+36*q,`bold ${32*q}px ${FONT}`,TR,pw-36*k);put(g,0,-5*q,0,g=>{netDau(g,ok?'v':'x',.42,VD);netDau(g,ok?'v':'x',.26,TR)},Math.min(42*q,pw*.3));chuG(g,ok?'ĐÚNG':'SAI',0,ph/2-37*q,`bold ${42*q}px ${FONT}`,TR,pw-36*k);g.restore()});
 g.restore()};
};
CHU_KIEU(DH);
