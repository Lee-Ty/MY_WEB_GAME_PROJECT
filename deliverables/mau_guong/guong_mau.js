/* MẪU THỬ: khung phóng to vẽ như gương chiếu hậu / màn hình camera lùi, nhìn từ xe chính ra phía sau. Chưa gắn vào app.
   window.__guong = 'A' gương cửa | 'B' gương trong xe | 'C' màn hình camera lùi | 'D' khung tròn. Vị trí xe, nhà lấy từ cảnh thật. */
(()=>{const {box,ell,shape,moved,fill,edge,dash,ln,put,ban,sh,mix}=STK,{I,KEM,TR,KINH,SKIN,LOP,tone,K,nho,may}=DH,VE=STYLES.dongho.ve,goc=VE.drawZooms;
/* ---- xe nhìn từ đầu xe; gốc ở mặt đất giữa xe, đơn vị mét, y âm là lên cao ---- */
const tia=(g,x,y,r,a=.6)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(255,244,190,${a})`);q.addColorStop(1,'rgba(255,244,190,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)};
const tayChan=(g,P,w,c)=>{for(const [W,C] of [[w+.045,I],[w,c]]){g.strokeStyle=C;g.lineWidth=W;g.lineCap='round';g.lineJoin='round';g.beginPath();P.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()}};
function motoTruoc(g,c,ao){nho(g=>{fill(g,ell(0,0,.55,.1),'#1b120c55');
 for(const k of [-1,1])tayChan(g,[[k*.13,-.72],[k*.3,-.66],[k*.27,-.24]],.15,'#54453c');for(const k of [-1,1]){const p=ell(k*.28,-.2,.1,.065);fill(g,p,'#2b2521');edge(g,p,I,.03)}
 K(g,box(-.075,-.56,.15,.56,.07),LOP,.8);
 K(g,shape([[0,-1.46],[.17,-1.43],[.26,-1.32],[.25,-.82],[0,-.74],[-.25,-.82],[-.26,-1.32],[-.17,-1.43]]),ao,.9);
 K(g,shape([[-.16,-1.02],[0,-1.06],[.16,-1.02],[.25,-.82],[.2,-.5],[.1,-.36],[-.1,-.36],[-.2,-.5],[-.25,-.82]]),c,.9);K(g,shape([[-.1,-.5],[0,-.54],[.1,-.5],[.11,-.32],[-.11,-.32]],.04),sh(c,-.25),.7);
 for(const k of [-1,1])tayChan(g,[[k*.22,-1.34],[k*.39,-1.16],[k*.33,-1.02]],.12,ao);tayChan(g,[[-.4,-1.03],[-.16,-1],[.16,-1],[.4,-1.03]],.05,'#8c7a62');
 for(const k of [-1,1]){const t=ell(k*.34,-1.02,.065);fill(g,t,SKIN);edge(g,t,I,.025);ln(g,k*.36,-1.05,k*.45,-1.22,.035,I);const m=ell(k*.47,-1.26,.085,.06);fill(g,m,'#5b7486');edge(g,m,I,.03)}
 tia(g,0,-.88,.42);const d=ell(0,-.88,.105,.085);fill(g,d,'#fff3c4');edge(g,d,I,.035);for(const k of [-1,1]){const x=ell(k*.19,-.84,.04,.03);fill(g,x,'#f2a33a');edge(g,x,I,.02)}
 const m=shape([[0,-1.87],[.15,-1.82],[.19,-1.66],[.15,-1.5],[0,-1.45],[-.15,-1.5],[-.19,-1.66],[-.15,-1.82]]);K(g,m,'#f7efd9',.9);g.save();g.clip(m);fill(g,box(-.14,-1.7,.28,.18,.06),SKIN);fill(g,box(-.16,-1.74,.32,.1,.04),KINH);ln(g,-.1,-1.71,-.03,-1.71,.018,'#9fc2c8');g.restore();edge(g,box(-.14,-1.7,.28,.2,.06),I,.02)})(g)}
function otoTruoc(g,c,duoi){const ow=.95;nho(g=>{fill(g,ell(0,0,1.15,.14),'#1b120c55');for(const k of [-1,1])K(g,box(k*.78-.13,-.5,.26,.5,.05),LOP);
 K(g,shape([[-.62,-1.42],[0,-1.47],[.62,-1.42],[.82,-.92],[-.82,-.92]],.1),c,1.1);const kk=shape([[-.55,-1.36],[0,-1.4],[.55,-1.36],[.71,-.93],[-.71,-.93]],.06);fill(g,kk,KINH);ln(g,-.36,-1.28,-.48,-1.0,.03,'#8fb0b8');ln(g,-.26,-1.28,-.38,-1.0,.03,'#8fb0b8');edge(g,kk,I,.035);
 for(const k of [-1,1]){const m=box(k*1-.1,-1.0,.2,.14,.05);K(g,m,c,.8)}
 K(g,shape([[-.84,-.93],[0,-.98],[.84,-.93],[.95,-.7],[.94,-.28],[.8,-.2],[-.8,-.2],[-.94,-.28],[-.95,-.7]],.1),c,1.1);
 for(const k of [-1,1]){const d=shape([[k*.88,-.78],[k*.52,-.71],[k*.55,-.59],[k*.88,-.6]],.04);if(!duoi)tia(g,k*.7,-.68,.5,.5);fill(g,d,duoi?'#d8261c':'#fff0ba');edge(g,d,I,.04)}
 fill(g,box(-.4,-.66,.8,.16,.04),'#2b2521');const b=box(-.24,-.44,.48,.14,.02);fill(g,b,TR);edge(g,b,I,.025);ln(g,-.72,-.3,.72,-.3,.03,'#2b211a88')})(g)}
/* ---- cảnh phía sau trong khung (cx, cy, rộng w, cao h) ---- */
function canhSau(g,cx,cy,w,h,o,E){const F=w*E.f,hor=cy-h/2+h*E.hor,fx=Math.cos(o.h),fy=Math.sin(o.h),rx=-fy,ry=fx,R=S.roads[0],N=1.1;
 const tuong=(x,y)=>{const dx=x-o.x,dy=y-o.y;return[dx*rx+dy*ry-E.l,-(dx*fx+dy*fy)-E.d+(E.lui||0)]},P=(l,d,z)=>{d=Math.max(d,N);return[cx+(E.lech||0)*w+F*l/d,hor+F*(E.cao-z)/d]},quad=(A,c,v=I,lw=3)=>{const p=new Path2D();A.forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));p.closePath();if(c)fill(g,p,c);if(v)edge(g,p,v,lw);return p};
 // trời, mây, chân trời
 const sky=g.createLinearGradient(0,cy-h/2,0,hor);sky.addColorStop(0,'#9cc4cc');sky.addColorStop(1,'#f1e3bd');g.fillStyle=sky;g.fillRect(cx-w,cy-h,2*w,2*h);may(g,cx-w*.2,hor-h*.22,w*.06);may(g,cx+w*.26,hor-h*.3,w*.045);
 g.fillStyle='#e0cf9f';g.fillRect(cx-w,hor,2*w,h*2);for(let i=-6;i<7;i++){const a=w*.1,H=h*(.05+.06*ban(i,3));g.fillStyle=i%2?'#a9b48a':'#8f9f78';g.fillRect(cx+i*a-a/2,hor-H,a+1,H+1)}
 const W=hw(R),cc=tuong(R.c,o.y)[0],far=160;{const a=P(cc-W,N,0),b=P(cc-W,far,0),c=P(cc+W,far,0),d=P(cc+W,N,0);quad([a,b,c,d],ASPHALT,null)}
 // vạch dọc đường, gạch đứt theo đúng vị trí mặt đường
 const vach=(l,c,dut,bw=.13)=>{const o0=((o.y%5)+5)%5;for(let d=N-(dut?0:0);d<far;d+=dut?5:far){const a=dut?Math.max(N,d-o0):N,b=dut?Math.max(N,d-o0+2.2):far;if(b<=a)continue;quad([P(l-bw,a,0),P(l-bw,b,0),P(l+bw,b,0),P(l+bw,a,0)],c,null)}};
 if(R.lanes>=1){vach(cc,'#ffd435',R.center=='dash');for(let i=1;i<R.lanes;i++)for(const s of [-1,1])vach(cc+s*i*LW,'#fffdf5',true);for(const s of [-1,1])vach(cc+s*(W-.35),'#fffdf5',false)}
 // gom vật, vẽ từ xa tới gần
 const V=[];for(const b of S.objs){if(b.k!='building'&&b.k!='tree'||!objOn(b))continue;const [l,d]=tuong(b.x,b.y);if(d<-6||d>90||Math.abs(l)>30)continue;
  if(b.k=='tree'){if(d>N)V.push([d,()=>{const [x,y]=P(l,d,0),s=F/d;put(g,x,y,0,g=>{fill(g,ell(0,0,1,.16),'#1b120c44');K(g,box(-.13,-2,.26,2,.05),'#8a5f3c',1.2);K(g,shape([...Array(14)].map((_,i)=>{const a=i*Math.PI/7,q=1.5*(i%2?.9:1.08);return[Math.cos(a)*q,-3+Math.sin(a)*q]})),'#6f8a3c',1.4)},s)}]);continue}
  if(+b.w<2)continue;const s=Math.sign(l)||1,li=l-s*b.w/2,lo=l+s*b.w/2,d0=Math.max(N,d-b.len/2),d1=d+b.len/2;if(d1<=N||li*s<.4)continue;const H=4.2+3.2*ban(b.x+7,b.y),c=tone(b.color||['#c9694f','#6f8fa8','#d9c58f','#a9b48a'][hash(b.id)%4]);
  V.push([d1,()=>{if(d-b.len/2>N)quad([P(li,d0,0),P(li,d0,H),P(lo,d0,H),P(lo,d0,0)],sh(c,-.22));const A=P(li,d0,0),B=P(li,d1,0),lw=clamp(F/d0*.07,1.5,9);quad([A,P(li,d0,H),P(li,d1,H),B],c,I,lw);
   const n=Math.max(1,Math.round(b.len/3.2));for(let i=0;i<n;i++){const q0=d-b.len/2+(i+.2)*b.len/n,q1=d-b.len/2+(i+.8)*b.len/n;if(q0<N)continue;const t=s*.02;quad([P(li-t,q0,.0),P(li-t,q0,2.3),P(li-t,q1,2.3),P(li-t,q1,0)],i%2?'#6b4a38':KINH,I,lw*.6);if(H>5)quad([P(li-t,q0,3.2),P(li-t,q0,4.4),P(li-t,q1,4.4),P(li-t,q1,3.2)],'#3d5f70',I,lw*.6);
    quad([P(li,q0-.2,2.75),P(li-s*.7,q0-.2,2.4),P(li-s*.7,q1+.2,2.4),P(li,q1+.2,2.75)],i%2?'#c8452e':'#e9d9ae',I,lw*.6)}}])}
 for(const q of sim){if(q===o||!q.visible||q.gone||!['moto','car','ped'].includes(q.v.type))continue;const [l,d]=tuong(q.x,q.y),A=TYPES[q.v.type],dd=d-A.l/2;if(dd<N*.9||dd>85)continue;const nguoc=Math.cos(q.h-o.h)<0;
  V.push([dd,()=>{const [x,y]=P(l,dd,0),s=F/dd;if(q.v.id==E.nham){const X=x,Y=y-s*1.0,r=s*1.6,m=g.createRadialGradient(X,Y,s*.3,X,Y,r);al=clamp(1.25-s/(w*.22),0,1);m.addColorStop(0,`rgba(255,236,120,${.75*al})`);m.addColorStop(.5,`rgba(255,220,90,${.32*al})`);m.addColorStop(1,'rgba(255,220,90,0)');g.fillStyle=m;g.fillRect(X-r,Y-r,2*r,2*r)}put(g,x,y,0,g=>q.v.type=='moto'?motoTruoc(g,tone(q.v.color),CAO(q.v.color)):q.v.type=='car'?otoTruoc(g,tone(q.v.color),nguoc):nguoi(g,q),s*(q.v.type=='moto'?1.12:1))}])}
 V.sort((a,b)=>b[0]-a[0]).forEach(q=>q[1]());return{P,F,hor,tuong,quad}}
const CAO=c=>{const r=STK.rgb(tone(c)),b=STK.rgb('#4f86a6');return Math.abs(r[0]-b[0])+Math.abs(r[1]-b[1])+Math.abs(r[2]-b[2])>110?'#4f86a6':'#d9a13a'};
const nguoi=(g,q)=>nho(g=>{fill(g,ell(0,0,.35,.07),'#1b120c55');for(const k of [-1,1])tayChan(g,[[k*.1,-.8],[k*.11,-.06]],.15,'#54453c');K(g,shape([[0,-1.42],[.22,-1.36],[.2,-.78],[-.2,-.78],[-.22,-1.36]]),tone(q.v.color));for(const k of [-1,1])tayChan(g,[[k*.23,-1.3],[k*.36,-1.02],[k*.3,-.82]],.1,tone(q.v.color));K(g,ell(0,-1.58,.13,.15),SKIN,.8);for(const k of [-1,1])fill(g,ell(k*.05,-1.57,.014,.02),I);ln(g,-.03,-1.5,.03,-1.5,.014,I);fill(g,shape([[-.14,-1.6],[-.1,-1.74],[.1,-1.74],[.14,-1.6],[0,-1.66]]),'#3a2f28')})(g);
/* ---- mặt kính: vệt sáng chéo, tối nhẹ ở mép ---- */
function matKinh(g,p,cx,cy,w,h,a=1){g.save();g.clip(p);g.globalAlpha*=.16*a;g.fillStyle='#ffffff';for(const [x,q] of [[-.36,.07],[-.25,.025],[.3,.05]]){g.beginPath();g.moveTo(cx+(x+.1)*w,cy-h/2);g.lineTo(cx+(x+.1+q)*w,cy-h/2);g.lineTo(cx+(x-.12+q)*w,cy+h/2);g.lineTo(cx+(x-.12)*w,cy+h/2);g.fill()}g.restore();g.save();g.clip(p);const q=g.createRadialGradient(cx,cy,Math.min(w,h)*.35,cx,cy,w*.62);q.addColorStop(0,'rgba(20,16,12,0)');q.addColorStop(1,'rgba(20,16,12,.38)');g.fillStyle=q;g.fillRect(cx-w,cy-h,2*w,2*h);g.restore()}
const bongKhung=(g,p,k)=>fill(g,moved(p,10*k,13*k),'#1a120c66');
const day=(g,A,B,mau,k)=>{for(const [w,m] of [[10,I],[5,mau]]){g.setLineDash(w>6?[]:[16*k,9*k]);ln(g,A[0],A[1],B[0],B[1],w*k,m);g.setLineDash([])}};
const nhan=(g,t,x,y,k,W)=>{g.font=`800 ${32*k}px system-ui,sans-serif`;const cw=g.measureText(t).width+44*k;x=clamp(x,cw/2+10*k,W-cw/2-10*k);const q=box(x-cw/2,y-28*k,cw,56*k,8*k);fill(g,moved(q,5*k,6*k),'#1a120c66');fill(g,q,KEM);edge(g,q,I,4.5*k);g.fillStyle=I;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y+k)};
/* ---- 4 mẫu ---- */
const MAU={
 A(g,z,o,X,Y,k,W,e,man){const w=430*k,h=300*k,cx=X,cy=Y,gp=shape([[cx-w*.5,cy-h*.36],[cx-w*.4,cy-h*.5],[cx+w*.42,cy-h*.46],[cx+w*.5,cy-h*.34],[cx+w*.47,cy+h*.34],[cx+w*.36,cy+h*.5],[cx-w*.34,cy+h*.48],[cx-w*.48,cy+h*.3]],34*k),vo=shape([[cx-w*.565,cy-h*.42],[cx-w*.44,cy-h*.62],[cx+w*.44,cy-h*.58],[cx+w*.565,cy-h*.4],[cx+w*.535,cy+h*.4],[cx+w*.4,cy+h*.62],[cx-w*.38,cy+h*.6],[cx-w*.545,cy+h*.36]],44*k);
  const A=man(-1.05,-.75);day(g,A,[cx+w*.5*Math.sign(A[0]-cx),cy],z.color,k);edge(g,ell(A[0],A[1],20*k),I,10*k);edge(g,ell(A[0],A[1],20*k),z.color,5*k);
  bongKhung(g,vo,k);fill(g,vo,'#fffdf6');g.save();g.clip(vo);fill(g,box(cx-w*.6,cy+h*.42,w*1.2,h*.3),'#3d6680');fill(g,box(cx-w*.6,cy+h*.42,w*1.2,h*.05),'#7fa3c2');g.restore();edge(g,vo,I,13*k);
  g.save();g.clip(gp);const C=canhSau(g,cx,cy,w,h,o,{nham:z.target,l:-1.1,d:-.75,cao:1.05,f:2.5,hor:.42,lech:.16});
  // sườn xe mình ở mép trong của gương: thân xe, kính cửa, tay nắm, đuôi xe ở 3 m phía sau gương
  const px=(l,d,z)=>[cx+.16*w+C.F*l/d,C.hor+C.F*(1.05-z)/d],L=.13,q=(a,b,u,v,c,lw)=>C.quad([px(L,a,u),px(L,b,u),px(L,b,v),px(L,a,v)],c,I,lw*k);
  q(.3,2.95,.95,.28,'#fffdf6',8);q(.3,2.75,1.42,.95,'#fffdf6',6);q(.3,1.75,1.36,.99,KINH,5);q(1.9,2.5,1.34,.99,KINH,5);q(2.5,2.93,.82,.62,'#c8452e',4);q(1.2,1.5,.84,.78,'#d8cfb8',4);
g.restore();
  matKinh(g,gp,cx,cy,w,h);edge(g,gp,I,9*k);edge(g,gp,z.color,4*k);nhan(g,(window.__chu||{})[window.__guong]||z.caption,cx,cy+h*.62+42*k,k,W)},
 B(g,z,o,X,Y,k,W,e,man){const w=700*k,h=225*k,cx=W/2,cy=Y,dang=(a,b,r)=>shape([[cx-w/2*a,cy-h*.3*b],[cx-w*.42*a,cy-h/2*b],[cx,cy-h*.54*b],[cx+w*.42*a,cy-h/2*b],[cx+w/2*a,cy-h*.3*b],[cx+w*.47*a,cy+h*.36*b],[cx+w*.36*a,cy+h/2*b],[cx,cy+h*.53*b],[cx-w*.36*a,cy+h/2*b],[cx-w*.47*a,cy+h*.36*b]],r),gp=dang(1,1,40*k),vo=dang(1.06,1.19,52*k);
  const A=man(0,-.3);day(g,A,[clamp(A[0],cx-w*.4,cx+w*.4),A[1]<cy?cy-h*.5:cy+h*.5],z.color,k);edge(g,ell(A[0],A[1],20*k),I,10*k);edge(g,ell(A[0],A[1],20*k),z.color,5*k);
  const c=box(cx-26*k,cy-h*.95,52*k,h*.5,12*k);fill(g,c,'#2c333b');edge(g,c,I,9*k);bongKhung(g,vo,k);fill(g,vo,'#2c333b');edge(g,vo,I,12*k);
  g.save();g.clip(gp);canhSau(g,cx,cy,w,h,o,{nham:z.target,l:0,d:-.3,cao:1.25,f:1.65,hor:.4});
  // trong xe: khung kính sau, gối đầu
  const n=new Path2D();n.rect(cx-w,cy-h,2*w,2*h);const kinh=shape([[cx-w*.31,cy-h*.39],[cx+w*.31,cy-h*.39],[cx+w*.4,cy+h*.31],[cx-w*.4,cy+h*.31]],26*k);n.addPath(kinh);g.fillStyle='#332a25';g.fill(n,'evenodd');edge(g,kinh,I,8*k);edge(g,kinh,'#5b4a3f',3*k);
  for(const s of [-1,1]){const p=box(cx+s*w*.31-w*.06,cy+h*.16,w*.12,h*.3,18*k);fill(g,p,'#4b3d35');edge(g,p,I,6*k)}g.restore();
  matKinh(g,gp,cx,cy,w,h);edge(g,gp,I,9*k);edge(g,gp,z.color,4*k);nhan(g,(window.__chu||{})[window.__guong]||z.caption,cx,cy+h*.6+44*k,k,W)},
 C(g,z,o,X,Y,k,W,e,man){const w=470*k,h=330*k,cx=X,cy=Y,gp=box(cx-w/2,cy-h/2,w,h,12*k),vo=box(cx-w/2-24*k,cy-h/2-24*k,w+48*k,h+62*k,30*k);
  const A=man(0,2.2);day(g,A,[cx+w*.5*Math.sign(A[0]-cx),cy-h*.2],z.color,k);edge(g,ell(A[0],A[1],20*k),I,10*k);edge(g,ell(A[0],A[1],20*k),z.color,5*k);
  bongKhung(g,vo,k);fill(g,vo,'#262c33');edge(g,vo,I,11*k);for(let i=0;i<4;i++){const q=ell(cx+(i-1.5)*52*k,cy+h/2+20*k,9*k);fill(g,q,i?'#56616c':'#c8452e');edge(g,q,I,3*k)}
  g.save();g.clip(gp);const C=canhSau(g,cx,cy,w,h,o,{nham:z.target,l:0,d:2.1,cao:1.0,f:1.5,hor:.32});
  // vạch dẫn hướng: xanh, vàng, đỏ theo khoảng cách
  g.lineCap='round';for(const [a,b,c] of [[1.15,1.8,'#ff4136'],[1.8,3.1,'#ffd435'],[3.1,6,'#3ddc84']])for(const s of [-1,1]){for(const [lw,cc] of [[13*k,'#1a120c99'],[8*k,c]]){g.strokeStyle=cc;g.lineWidth=lw;g.beginPath();g.moveTo(...C.P(s*1.0,a,0));g.lineTo(...C.P(s*1.0,b,0));g.lineTo(...C.P(s*.62,b,0));g.stroke()}}
  // khung nhận diện xe phía sau
  const q=sim.find(q=>q.v.id==z.target);if(q&&q.visible){const [l,d]=C.tuong(q.x,q.y),dd=Math.max(1.1,d-1),[x,y]=C.P(l,dd,0),s=C.F/dd*1.12,bw=1.15*s,bh=2.05*s,n=bw*.28,on=Math.sin(T*9)>-.4;if(on)for(const [lw,cc] of [[11*k,I],[6*k,'#ff4136']]){g.strokeStyle=cc;g.lineWidth=lw;for(const [a,b,u,v] of [[-1,0,1,-1],[1,0,-1,-1],[-1,1,1,1],[1,1,-1,1]]){const px=x+a*bw/2,py=y-b*bh;g.beginPath();g.moveTo(px+u*n,py);g.lineTo(px,py);g.lineTo(px,py+v*n);g.stroke()}}}
  g.font=`800 ${22*k}px system-ui,sans-serif`;g.textAlign='left';g.textBaseline='middle';g.fillStyle='#1a120caa';g.fillRect(cx-60*k,cy+h/2-46*k,120*k,34*k);g.fillStyle='#fff';g.fillText('● CAM SAU',cx-53*k,cy+h/2-28*k,106*k);g.restore();
  g.save();g.clip(gp);g.globalAlpha*=.06;g.fillStyle='#000';for(let y=cy-h/2;y<cy+h/2;y+=6*k)g.fillRect(cx-w/2,y,w,2*k);g.restore();edge(g,gp,I,6*k);edge(g,gp,z.color,3*k);nhan(g,(window.__chu||{})[window.__guong]||z.caption,cx,cy+h/2+72*k,k,W)},
 D(g,z,o,X,Y,k,W,e,man){const r=200*k,w=2*r,cx=X,cy=Y,gp=ell(cx,cy,r),q=sim.find(q=>q.v.id==z.target),B=q?man2(q):[cx,cy];
  const d=Math.hypot(cx-B[0],cy-B[1])||1,rs=86*k,ux=(cx-B[0])/d,uy=(cy-B[1])/d;day(g,[B[0]+ux*rs,B[1]+uy*rs],[cx-ux*r,cy-uy*r],z.color,k);edge(g,ell(B[0],B[1],rs),I,10*k);edge(g,ell(B[0],B[1],rs),z.color,5*k);
  bongKhung(g,gp,k);g.save();g.clip(gp);canhSau(g,cx,cy,w,w,o,{nham:z.target,l:-.5,d:-.3,cao:1.3,f:2.6,hor:.4,lech:.06});g.restore();matKinh(g,gp,cx,cy,w,w);edge(g,gp,I,17*k);edge(g,gp,z.color,8*k);nhan(g,(window.__chu||{})[window.__guong]||z.caption,cx,cy+r+36*k,k,W)}};
let man2=null;
VE.drawZooms=function(g,W,H,c,k,preview){const Z=S.zooms||[],M=window.__guong,la=z=>M&&/GƯƠNG|CAMERA|PHÍA SAU/.test(z.caption||'')&&z.target&&z.target!='point';S.zooms=Z.filter(z=>!la(z));try{goc(g,W,H,c,k,preview)}finally{S.zooms=Z}
 for(const z of Z){if(!la(z)||!z.on)continue;const age=T-z.t,dur=+z.dur||3;if(age<0||age>dur)continue;const o=sim.find(o=>o.visible&&!o.gone&&laXeChinh(o.v));if(!o)continue;const ap=clamp(Math.min(age/.3,(dur-age)/.3),0,1),e=1-Math.pow(1-ap,3);
  const sc=(x,y)=>[W/2+(x-c.x)*c.z,H/2+(y-c.y)*c.z],man=(l,d)=>{const f=[Math.cos(o.h),Math.sin(o.h)];return sc(o.x-f[1]*l-f[0]*d,o.y+f[0]*l-f[1]*d)};man2=q=>sc(q.x,q.y);
  const p=(window.__vt||{})[M]||[z.px,z.py],X=p[0]/100*W,Y=p[1]/100*H;g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=e;MAU[M](g,z,o,X,Y,k,W,e,man);g.restore()}};
window.__motoTruoc=motoTruoc;window.__otoTruoc=otoTruoc})();
