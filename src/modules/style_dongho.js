/* ---------- kiểu hình "Tranh Đông Hồ" (13/12/2026) ----------
 Cắm vào styles.js (xem hướng dẫn ở đầu file đó). Nét khắc gỗ dày mỏng, mảng màu phẳng lệch nét, hạt giấy điệp; đường nhựa xám ấm.
 Người dùng yêu cầu: KHÔNG vẽ hoa trên xe.
 DH: đồ nghề riêng của kiểu này, các file style_dongho_*.js dùng chung. */
const DH=(()=>{
const {rgb,hex,mix,sh,lum,ban,shape,sym,box,ell,moved,fill,edge,dash,ln,flat,put,chu}=STK;
const I='#2b211a',GIAY='#f2e6c6',SON='#c8452e',HOE='#dfa32c',CHAM='#3d6680',LA='#6f8a3c',GACH='#a8673f',TR='#fffaf0',DO='#d8241c',VG='#ffd435',KINH='#27373d',KEM='#fbeecb',SKIN='#f0c19b',LOP='#3a2f28';
const sp=(g,key,b,fn,vien=0)=>STK.sp(g,key,b,fn,vien,KEM),model={},ve={};
/* ---- màu ---- */
// đưa màu người dùng chọn về bảng màu dân gian: bớt gắt, ngả ấm, vẫn nhận ra đúng tên màu (đỏ vẫn là đỏ, xanh vẫn là xanh)
const TONE={},tone=c=>{c=/^#[0-9a-f]{6}$/i.test(c||'')?c:SON;if(TONE[c])return TONE[c];const L=lum(c),a=rgb(c),mx=Math.max(...a),mn=Math.min(...a);let r;
 if(L>.8&&mx-mn<40)r=mix(c,'#f6ecd0',.7);else if(L<.22)r=mix(c,'#4a3d33',.6);else{const g=L*255;r=mix(hex(a.map(v=>g+(v-g)*.8)),'#8a6a3c',.1)}return TONE[c]=r};
/* ---- chất in khắc gỗ ---- */
const hat=(g,p,c,m=2.2,k=1.8)=>{const [a,b,d,e]=p.b,n=Math.min(150,m*(d-a)*(e-b)+4);g.save();g.clip(p);g.globalAlpha*=.42;for(let i=0;i<n;i++){const t=ban(i,d,3);fill(g,ell(a+(d-a)*ban(i,a*3+1,1),b+(e-b)*ban(i,b*3+2,2),(.02+.03*t)*k,(.012+.016*t)*k),i%3?'#fff6dc':sh(c,-.3))}g.restore()};
const net=(g,p,w)=>{edge(g,p,I,w*.7);dash(g,moved(p,w*.14,w*.16),I,w,[w*11,w*6,w*5,w*8],w*3)};
let MUC=1; // hệ số độ dày nét: vật nhỏ (xe máy, người) dùng nét mảnh hơn
const K=(g,p,c,ink=1)=>{const k=ink*MUC,[a,b,d,e]=p.b,n=Math.min(120,22*(d-a)*(e-b)+4);fill(g,p,'#f3e7c8');g.save();g.clip(p);fill(g,moved(p,.03,.035),c);const ga=g.globalAlpha;g.globalAlpha=ga*.5;
 for(let i=0;i<n;i++){const t=ban(i,d,3);fill(g,ell(a+(d-a)*ban(i,a*3+1,1),b+(e-b)*ban(i,b*3+2,2),.014+.022*t,.008+.012*t),i%3?'#fbf3da':sh(c,-.3))}g.globalAlpha=ga;g.restore();
 edge(g,p,I,.06*k);dash(g,moved(p,.012,.014),I,.085*k,[.9,.5,.4,.7],b)};
const KL=(g,p,c,w=.16)=>{fill(g,p,GIAY);g.save();g.clip(p);fill(g,moved(p,.07,.08),c);g.restore();hat(g,p,c);net(g,p,w)};
const bongDo=(g,p,x=.12,y=.15)=>fill(g,moved(p,x,y),'#2b211a3d');
function song(g,p,q,c,w=.07){g.save();g.clip(p);g.strokeStyle=c;g.lineCap='round';const [x0,y0,x1,y1]=p.b;for(let y=y0,j=0;y<y1+q;y+=q*.5,j++)for(let x=x0+(j%2?q/2:0);x<x1+q;x+=q)for(const r of [.47,.25]){g.lineWidth=q*w;g.beginPath();g.arc(x,y,q*r,Math.PI*1.1,Math.PI*1.9);g.stroke()}g.restore()}

/* ---- phần chung của xe ---- */
const lop=(g,x,y,w,h,a=0)=>put(g,x,y,a,g=>sp(g,'lop'+w+'_'+h,[-w/2-.1,-h/2-.1,w/2+.1,h/2+.1],g=>K(g,box(-w/2,-h/2,w,h,.11),LOP,.7)));
const banh4=(g,t,w,l,a,tw,th,sau)=>{for(const k of [-1,1]){const x=k*(w/2-tw*.42);lop(g,x,-AXLE[t].f*l,tw,th,a);for(const y of sau)lop(g,x,y*l,tw,th)}};
const guong=(g,w,y,c,d=.17)=>{for(const k of [-1,1])put(g,k*(w/2+d*.35),y,0,g=>{g.scale(k,1);K(g,box(-.1,-.09,.29,.19,.09),c,.8)})};
const kinh=(g,p)=>{const [x0,y0]=p.b;K(g,p,KINH,.8);g.save();g.clip(p);for(let i=0;i<4;i++)ln(g,x0+.15+i*.13,y0+.62,x0+.4+i*.13,y0+.14,.03,'#c9d4c8');g.restore()};
const kinhLai=(g,w,y)=>kinh(g,shape([[-w*.43,y+.18],[-w*.28,y+.04],[0,y],[w*.28,y+.04],[w*.43,y+.18],[w*.38,y+.56],[0,y+.5],[-w*.38,y+.56]],.07));
const quangPhanh=(g,r)=>{for(const [q,a] of [[.5,.14],[.32,.2],[.17,.3]]){g.globalAlpha=a;edge(g,r,'#ff2a1f',q)}g.globalAlpha=1};
function denTron(g,w,l,br){const X=w/2,Y=l/2;for(const k of [-1,1]){const n=ell(k*X*.66,Y*.87,.2,.14),r=ell(k*X*.66,Y*.87,.16,.1),f=ell(k*X*.62,-Y*.83,.17);fill(g,ell(k*X*.66,Y*.87,.225,.165),I);fill(g,n,KEM);if(br)quangPhanh(g,r);fill(g,r,br?'#ff4034':'#c5341f');if(br){edge(g,n,'#fff3d6',.04);ln(g,k*X*.66-.07,Y*.87,k*X*.66+.07,Y*.87,.05,'#ffe9e2')}fill(g,f,'#f7d977');edge(g,f,'#ffffff',.045)}}
function denHop(g,w,l,br){for(const k of [-1,1]){const p=box(k*w*.35-.24,l/2-.22,.48,.18,.06);if(br)quangPhanh(g,p);fill(g,p,br?'#ff4034':DO);edge(g,p,KEM,.07);edge(g,p,I,.022);if(br)ln(g,k*w*.35-.13,l/2-.13,k*w*.35+.13,l/2-.13,.05,'#ffe9e2')}}
const denPha=(g,w,y0)=>{for(const k of [-1,1]){const f=box(k*w*.32-.18,y0+.04,.36,.12,.06);fill(g,f,'#f7d977');edge(g,f,I,.025)}};
const THAN=[[0,-1],[.45,-.99],[.8,-.93],[.96,-.76],[.95,-.4],[.9,0],[.95,.4],[.98,.7],[.84,.92],[.5,.99],[0,1]],KCAR=[[0,-.42],[.46,-.4],[.74,-.31],[.8,-.1],[.8,.38],[.7,.6],[.4,.68],[0,.69]],NOC=[[0,-.13],[.36,-.125],[.56,-.07],[.61,.06],[.6,.3],[.52,.42],[.34,.46],[0,.465]];
function oto(g,w,l,c,br,tron){const bw=w*.98,L2=(a,b,W)=>{for(const k of [-1,1])ln(g,k*a[0]*bw/2,a[1]*l/2,k*b[0]*bw/2,b[1]*l/2,W,c)};guong(g,bw,-l*.15,c);K(g,sym(THAN,bw,l),c);denTron(g,bw,l,br);kinh(g,sym(KCAR,bw,l));
 L2([.74,-.28],[.54,-.06],.09);L2([.7,.56],[.53,.4],.09);L2([.83,.17],[.6,.17],.063);K(g,sym(NOC,bw,l),c,.8);
 for(const k of [-1,1]){g.strokeStyle=I;g.lineWidth=.045;g.beginPath();g.moveTo(k*bw*.22,-l*.235);g.quadraticCurveTo(k*bw*.26,-l*.36,k*bw*.1,-l*.45);g.stroke();if(!tron)flat(g,k*bw*.18,l*.005,k*bw*.18,l*.165,.032,I,[.5,.07,.25,.05])}}
const khung=(w,l,d=.6)=>[-w/2-d,-l/2-.35,w/2+d,l/2+.4];
const phanh=()=>lampBrake?1:0;
const dat=(t,f)=>{model[t]=(g,w,l,col,a,o)=>f(g,w,l,tone(col),a||0,o)};
dat('car',(g,w,l,c,a)=>{const b=phanh();banh4(g,'car',w*.98,l,a,.3,.72,[AXLE.car.r]);sp(g,`car${c}${b}`,khung(w,l),g=>oto(g,w,l,c,b))});

/* thanh đèn ưu tiên: nháy theo đúng nhịp của app (beaconOn, sirenOn) */
function thanhDen(g,y,w,kind,o){const on=o&&o.v&&beaconOn(o),ph=(T*(on&&sirenOn(o)?4:2.4))%1,lit=on&&ph*8%1<.7?(ph<.5?-1:1):0,doHet=kind=='fire';
 put(g,0,y,0,g=>sp(g,`den${w.toFixed(2)}${kind}${lit}`,[-w/2-.75,-.9,w/2+.75,.9],g=>{if(lit){const c=lit<0||doHet?'#ff2a24':'#2f63f0',X=lit*w*.27;for(const [r,al] of [[.68,.22],[.5,.32],[.34,.45]]){g.globalAlpha=al;fill(g,ell(X,0,r),doHet&&r>.4?(r>.5?'#ffd98a':'#ffb066'):c)}g.globalAlpha=1;for(let i=0;i<5;i++){const q=(lit<0?Math.PI:0)+(i-2)*.5;ln(g,X+Math.cos(q)*.46,Math.sin(q)*.46,X+Math.cos(q)*.66,Math.sin(q)*.66,.055,doHet?'#fff1c4':c)}}
  const p=box(-w/2,-.17,w,.34,.1);fill(g,p,KEM);edge(g,p,I,.06);for(const k of [-1,1]){const c=k<0||doHet?'#ff2f28':'#2f63f0',q=box(k<0?-w/2+.07:.035,-.1,w/2-.105,.2,.05);fill(g,q,lit==k?c:mix(c,'#3a2c26',.62));edge(g,q,I,.03);if(lit==k)fill(g,box(k<0?-w/2+.17:.135,-.055,w/2-.3,.065,.03),'#ffffff')}}))}
dat('police',(g,w,l,c,a,o)=>{const b=phanh(),bw=w*.98,X='#1f53b5';banh4(g,'police',bw,l,a,.3,.72,[AXLE.police.r]);
 sp(g,`ca${c}${b}`,khung(w,l),g=>{oto(g,w,l,c,b,1);const B=sym(THAN,bw,l);g.save();g.clip(B);g.beginPath();g.rect(-2,-l*.04,4,l*.32);g.clip();edge(g,B,X,.34);g.restore();net(g,B,.08);const h=box(-.5,-l*.385,1,.33,.06);fill(g,h,X);edge(g,h,I,.045);chu(g,'CSGT',0,-l*.385+.17,.26,'#ffffff')});
 thanhDen(g,l*.04,w*.62,'police',o)});

/* ---- xe thùng ---- */
function cabin(g,w,y0,h,c){K(g,box(-w/2,y0,w,h,.3),c);kinhLai(g,w,y0+.2);K(g,box(-w*.38,y0+.82,w*.76,h-.98,.18),sh(c,.1),.7);denPha(g,w,y0)}
function gam(g,w,l){guong(g,w,-l/2+.62,I,.3);fill(g,box(-w*.3,-l/2+1.65,w*.6,.5,.05),'#20262d')}
const sau2=t=>[AXLE[t].r-.065,AXLE[t].r+.065];
dat('truck',(g,w,l,c,a)=>{const b=phanh(),bw=w*.94;banh4(g,'truck',bw,l,a,.36,.86,sau2('truck'));sp(g,`tai${c}${b}`,khung(w,l),g=>{gam(g,bw,l);cabin(g,bw,-l/2,1.75,c);const y=-l/2+1.93,h=l-1.93;K(g,box(-bw/2,y,bw,h,.07),GIAY);for(let i=1;i<6;i++)flat(g,-bw*.43,y+h*i/6,bw*.43,y+h*i/6,.035,'#8a734f',[.5,.12]);denHop(g,bw,l,b)})});
dat('fire',(g,w,l,c,a,o)=>{const b=phanh(),bw=w*.94,x=bw*.2;banh4(g,'fire',bw,l,a,.36,.86,sau2('fire'));sp(g,`ch${c}${b}`,khung(w,l),g=>{gam(g,bw,l);cabin(g,bw,-l/2,1.75,c);const y=-l/2+1.93,h=l-1.93;K(g,box(-bw/2,y,bw,h,.07),c);for(const k of [-1,1])fill(g,box(k*bw*.43-.05,y+.2,.1,h-.5,.03),'#f4d35e');
  for(const [W,C] of [[.2,I],[.1,'#f5f7f8']])for(const k of [-1,1])ln(g,k*x,y+.25,k*x,l/2-.5,W,C);for(let q=y+.4;q<l/2-.5;q+=.36)ln(g,-x,q,x,q,.07,'#e9edf0');denHop(g,bw,l,b)});thanhDen(g,-l/2+1.15,bw*.66,'fire',o)});
dat('army',(g,w,l,c,a,o)=>{const b=phanh(),bw=w*.94;banh4(g,'army',bw,l,a,.4,.9,sau2('army'));sp(g,`qs${c}${b}`,khung(w,l),g=>{gam(g,bw,l);cabin(g,bw,-l/2,1.75,c);const y=-l/2+1.93,h=l-1.93,B=box(-bw/2,y,bw,h,.07);K(g,B,c);g.save();g.clip(B);
  for(const [X,Y,r,q] of [[-.75,.1,.55,0],[.6,.75,.6,1],[-.3,1.7,.6,0],[.85,2.3,.45,0],[-.95,2.75,.5,1],[.2,-.75,.55,1],[1,-.5,.4,0],[-.8,-1.2,.4,1]])fill(g,shape([[X-r,Y],[X-r*.4,Y-r*.55],[X+r*.5,Y-r*.4],[X+r,Y+r*.1],[X+r*.3,Y+r*.55],[X-r*.5,Y+r*.45]]),q?sh(c,-.32):sh(c,.25));g.restore();
  for(let i=1;i<5;i++)flat(g,-bw/2+.06,y+h*i/5,bw/2-.06,y+h*i/5,.055,I,[.7,.1]);net(g,B,.085);denHop(g,bw,l,b);K(g,ell(0,-1.97,.29),LOP,.7);K(g,ell(0,-1.97,.12),sh(c,.25),.5);
  const s=shape([...Array(10)].map((_,i)=>{const q=-Math.PI/2+i*Math.PI/5,r=i%2?.2:.48;return[Math.cos(q)*r,1+Math.sin(q)*r]}),0);edge(g,s,I,.12);fill(g,s,VG)});if(o&&o.v&&o.v.prio)thanhDen(g,-l/2+1,bw*.62,'police',o)});
dat('bus',(g,w,l,c,a)=>{const b=phanh(),bw=w*.96,y=-l/2;banh4(g,'bus',bw,l,a,.36,.95,[AXLE.bus.r]);sp(g,`buyt${c}${b}`,khung(w,l),g=>{guong(g,bw,y+.4,I,.32);K(g,box(-bw/2,y,bw,l,.3),c);kinhLai(g,bw,y+.14);for(const k of [-1,1])for(let i=0;i<6;i++)fill(g,box(k*bw*.455-.055,y+1.05+i*1.15,.11,.98,.05),KINH);
  K(g,box(-bw*.37,y+.95,bw*.74,l-1.65,.16),GIAY,.8);for(const q of [-2.35,2.5]){K(g,box(-.46,q-.5,.92,1,.1),'#c9bd9c',.6);for(let i=-1;i<=1;i++)ln(g,-.26,q+i*.22,.26,q+i*.22,.05,I)}fill(g,box(-bw*.36,l/2-.45,bw*.72,.17,.05),KINH);denHop(g,bw,l,b);denPha(g,bw,y-.02)})});
dat('ambulance',(g,w,l,c,a,o)=>{const b=phanh(),bw=w*.95,y=-l/2,R='#e0322c';banh4(g,'ambulance',bw,l,a,.32,.76,[AXLE.ambulance.r]);sp(g,`ct${c}${b}`,khung(w,l),g=>{guong(g,bw,y+1.15,c);K(g,shape([[-bw*.3,y],[bw*.3,y],[bw*.46,y+.25],[bw*.5,y+.9],[bw*.5,l/2],[-bw*.5,l/2],[-bw*.5,y+.9],[-bw*.46,y+.25]],.22),c);kinhLai(g,bw,y+.62);
  K(g,box(-bw*.41,y+1.45,bw*.82,l-1.75,.16),'#ffffff',.7);for(const k of [-1,1])fill(g,box(k*bw*.455-.05,y+1.5,.1,l-2,.03),R);fill(g,box(-.14,.15,.28,1.1,.03),R);fill(g,box(-.55,.56,1.1,.28,.03),R);denHop(g,bw,l,b);denPha(g,bw*.8,y+.03)});thanhDen(g,y+1.72,bw*.66,'ambulance',o)});
dat('pickup',(g,w,l,c,a)=>{const b=phanh(),bw=w*.96;banh4(g,'pickup',bw,l,a,.34,.8,[AXLE.pickup.r]);sp(g,`bt${c}${b}`,khung(w,l),g=>{guong(g,bw,-l*.17,c);K(g,sym(THAN,bw,l),c);denTron(g,bw,l,b);kinh(g,sym([[0,-.47],[.44,-.455],[.76,-.36],[.82,-.2],[.8,.06],[.6,.15],[0,.16]],bw,l,.08));K(g,sym([[0,-.21],[.5,-.2],[.62,-.12],[.6,.04],[.4,.07],[0,.07]],bw,l,.08),c,.8);
  K(g,box(-bw*.39,l*.11,bw*.78,l*.28,.06),'#7a5a3c',.8);for(let i=-3;i<=3;i++)flat(g,i*bw*.1,l*.13,i*bw*.1,l*.38,.035,I,[.5,.1])})});

/* ---- container ---- */
dat('container',(g,w,l,c,a,o)=>{const v=o&&o.v,D=contDim(v),us=v&&v.cab=='us',thung=tone(v&&v.boxColor||'#b8442f'),b=phanh(),x=1.06;
 for(const k of [-1,1]){lop(g,k*x,-AXLE.container.f*l,.38,.95,a);for(const y of [-.09,.09])lop(g,k*1.08,(AXLE.container.r+y)*l,.38,.95)}
 sp(g,`dk${c}${us?1:0}`,[-1.75,-3.4,1.75,3.3],g=>{K(g,box(-.52,-1,1.04,4.05,.06),'#8c7a62',.8);K(g,ell(0,KP,.5),'#b5a482',.7);(us?dauMy:dauBang)(g,c);const y0=us?.05:-.75;[SON,HOE,CHAM].forEach((q,i)=>{const P=[[(i-1)*.24,y0],[(i-1)*.36,(y0+.6)/2],[(i-1)*.2,.62]];chi(g,P,.105,I);chi(g,P,.06,q)})});
 put(g,0,KP,bendOf(o),g=>{for(const q of D.axles)for(const k of [-1,1])lop(g,k*1.07,D.axle+q,.4,.95);sp(g,`rm${thung}${D.len}${b}`,[-1.6,-FRONT-.2,1.6,D.len-FRONT+.5],g=>{const y0=-FRONT,y1=D.len-FRONT-.08;K(g,box(-1.22,y0,2.44,y1-y0,.05),thung,1.3);for(let y=y0+.45;y<y1-.35;y+=.45){flat(g,-1.02,y,1.02,y,.055,I,[.9,.08,.5,.08]);flat(g,-1,y+.09,1,y+.09,.05,sh(thung,.3))}
   for(const k of [-1,1])for(const y of [y0+.04,y1-.26]){const q=box(k*1.07-.13,y,.26,.22,.03);fill(g,q,GIAY);edge(g,q,I,.035)}flat(g,0,y1-.36,0,y1,.04,I);for(const k of [-1,1]){const q=box(k*.62-.24,y1-.2,.48,.16,.05);if(b)quangPhanh(g,q);fill(g,q,b?'#ff4034':DO);edge(g,q,KEM,.06);edge(g,q,I,.02)}})})});
function dauBang(g,c){const w=2.34,y=-3.08;guong(g,w,y+.55,I,.3);K(g,box(-w/2,y,w,2.3,.28),c,1.1);kinhLai(g,w,y+.2);K(g,box(-w*.38,y+.88,w*.76,1.22,.16),sh(c,.12),.8);for(const k of [-1,1]){const q=box(k*w*.33-.2,y+.05,.4,.14,.06);fill(g,q,'#f7d977');edge(g,q,I,.03)}}
function dauMy(g,c){const y=-3.08;for(const k of [-1,1])K(g,box(k*.98-.2,-2.72,.4,1.3,.18),c,.8);guong(g,2.2,-1.02,I,.3);K(g,shape([[-.62,y],[.62,y],[.84,y+.3],[.95,-1.2],[-.95,-1.2],[-.84,y+.3]],.12),c,1.1);
 for(const k of [-1,1]){g.strokeStyle=I;g.lineWidth=.05;g.beginPath();g.moveTo(k*.34,y+.36);g.quadraticCurveTo(k*.6,-2.2,k*.46,-1.45);g.stroke()}const r=box(-.5,y+.04,1,.2,.04);fill(g,r,GIAY);for(let i=-3;i<=3;i++)flat(g,i*.13,y+.05,i*.13,y+.23,.04,I);edge(g,r,I,.04);for(const k of [-1,1]){const f=ell(k*.9,-2.72,.14,.12);fill(g,f,'#f7d977');edge(g,f,I,.035)}
 K(g,box(-1.14,-1.25,2.28,1.3,.12),c,1.1);kinh(g,shape([[-1,-1.18],[0,-1.36],[1,-1.18],[.9,-.82],[0,-.95],[-.9,-.82]],.05));K(g,box(-.88,-.72,1.76,.66,.1),sh(c,.12),.7);for(let i=-2;i<=2;i++)fill(g,ell(i*.3,-.58,.055),VG);for(const k of [-1,1]){K(g,ell(k*1.14,-.12,.18),'#cfc3a4',.6);fill(g,ell(k*1.14,-.12,.085),I)}}

/* ---- hai bánh và người ---- */
const chi=(g,P,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();P.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()};
const L_=(g,P,w,c)=>{chi(g,P,w+.045,I);chi(g,P,w,c)},tayN=(g,x,y,r)=>{const p=ell(x,y,r);fill(g,p,SKIN);edge(g,p,I,.022)};
const nho=f=>g=>{MUC=.58;try{f(g)}finally{MUC=1}};
function dau(g,y,kieu,R){
 if(kieu=='adult'||kieu=='child'){const f=ell(0,y-.07,R*.88);fill(g,f,SKIN);edge(g,f,I,.03);K(g,ell(0,y+.015,R,R*.96),'#5a3f30',.5);return}
 if(kieu=='nonla'){const r=.245;K(g,ell(0,y,r),'#e8c87c',.5);for(const q of [.68,.38]){g.strokeStyle='#8a5f24';g.lineWidth=.014;g.beginPath();g.arc(0,y,r*q,0,7);g.stroke()}for(let i=0;i<10;i++){const a=i*Math.PI/5;ln(g,Math.cos(a)*r*.15,y+Math.sin(a)*r*.15,Math.cos(a)*r*.86,y+Math.sin(a)*r*.86,.013,'#8a5f24')}fill(g,ell(0,y,.04),SON);return}
 K(g,ell(0,y,R,R*1.1),'#f7efd9',.7);g.save();g.clip(ell(0,y,R*.9,R));g.fillStyle=KINH;g.fillRect(-R,y-R*1.2,R*2,R*.62);g.restore()}
const khac=(c,d)=>{const a=rgb(c),b=rgb(d);return Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])+Math.abs(a[2]-b[2])>110},ao=c=>khac(c,'#4f86a6')?'#4f86a6':'#d9a13a';
dat('moto',(g,w,l,c,a,o)=>{const q=Math.round(a/.06)*.06;sp(g,`xm${c}${q.toFixed(2)}`,[-.75,-1.35,.75,1.3],nho(g=>{const tay=-l*.2,sc=ao(c);K(g,box(-.1,l*.36-.28,.2,.56,.11),LOP,.7);put(g,0,-l*.34,q,g=>K(g,box(-.09,-.28,.18,.56,.11),LOP,.7));
  put(g,0,tay,q*.8,g=>{L_(g,[[-.42,.06],[0,-.04],[.42,.06]],.07,'#8c7a62');for(const k of [-1,1]){chi(g,[[k*.3,0],[k*.42,-.16]],.035,I);const e=ell(k*.44,-.19,.1,.065);fill(g,e,'#5b7486');edge(g,e,I,.03)}K(g,shape([[0,-.44],[.15,-.36],[.22,-.1],[0,.1],[-.22,-.1],[-.15,-.36]]),c,.7);fill(g,ell(0,-.32,.085,.05),'#f7d977')});
  K(g,shape([[0,-.25],[.17,-.15],[.27,.3],[.22,.7],[.1,.93],[-.1,.93],[-.22,.7],[-.27,.3],[-.17,-.15]]),c,.75);fill(g,box(-.15,.34,.3,.42,.13),'#2c333b');const d=box(-.13,.8,.26,.12,.04);fill(g,d,DO);edge(g,d,KEM,.035);edge(g,d,I,.012);
  const C=Math.cos(q*.8),N=Math.sin(q*.8),H=k=>[k*.38*C-.04*N,tay+k*.38*N+.04*C];for(const k of [-1,1])L_(g,[[k*.15,.38],[k*.31,.2],[k*.25,.02]],.13,'#54453c');for(const k of [-1,1]){L_(g,[[k*.24,.26],[k*.39,.05],H(k)],.115,sc);tayN(g,...H(k),.07)}K(g,ell(0,.3,.31,.19),sc,.75);dau(g,.16,'helmet',.21)}),.035);
 if(lampBrake)for(const [r,al] of [[.34,.25],[.2,.45],[.1,1]]){const ga=g.globalAlpha;g.globalAlpha=ga*al;fill(g,ell(0,.86,r,r*.7),r<.15?'#ffd9d0':'#ff2a1f');g.globalAlpha=ga}});
dat('bike',(g,w,l,c,a,o)=>{const st=o&&o.v&&o.v.style||'helmet',di=o&&o.sp>.08,ph=((o&&o.s)||0)/3.2*Math.PI*2,u=di?Math.round(Math.sin(ph)*5)/5:.35,q=Math.round(a/.08)*.08,k=st=='child'?.86:1,sc=ao(c);
 sp(g,`xd${c}${st}${u}${q.toFixed(2)}`,[-.6,-1.1,.6,1.05],nho(g=>{g.scale(k,k);for(const [y,r] of [[.53,0],[-.57,q]])put(g,0,y,r,g=>{fill(g,box(-.05,-.31,.1,.62,.05),I);flat(g,0,-.24,0,.24,.02,'#b5a482',[.07,.05])});
  L_(g,[[0,-.36],[0,.5]],.07,c);L_(g,[[-.17,.1+u*.12],[.17,.1-u*.12]],.03,GIAY);put(g,0,-.33,q,g=>L_(g,[[-.32,.05],[0,-.04],[.32,.05]],.045,'#8c7a62'));
  for(const s of [-1,1]){L_(g,[[s*.1,.36],[s*.17,.1-s*u*.14]],.12,'#54453c');const h=[s*.3*Math.cos(q)-.05*Math.sin(q),-.33+s*.3*Math.sin(q)+.05*Math.cos(q)];L_(g,[[s*.2,.2],[s*.33,0],h],.1,sc);tayN(g,...h,.06)}K(g,ell(0,.25,.27,.17),sc,.65);if(st=='child')K(g,box(-.15,.29,.3,.25,.07),HOE,.5);dau(g,.12,st,.18)}),.03)});
dat('ped',(g,w,l,c,a,o)=>{const st=o&&o.v&&o.v.style||'adult',sw=o&&o.sp>.08?Math.round(Math.sin(((o.s)||0)/1.3*Math.PI*2)*6)/6:0,k=st=='child'?.95:1.28;
 sp(g,`ng${c}${st}${sw.toFixed(2)}`,[-.7,-.7,.7,.7],nho(g=>{g.scale(k,k);for(const s of [-1,1]){const y=-s*sw*.27;L_(g,[[s*.1,0],[s*.1,y]],.14,'#54453c');const b=ell(s*.1,y-.05,.08,.13);fill(g,b,'#3a2f28');edge(g,b,I,.03)}
  for(const s of [-1,1]){const y=s*sw*.2;L_(g,[[s*.24,0],[s*.35,y]],.11,c);tayN(g,s*.36,y-.03,.065)}K(g,ell(0,0,.33,.18),c,.7);if(st=='child')K(g,box(-.17,.05,.34,.27,.08),khac(c,HOE)?HOE:CHAM,.55);dau(g,-.03,st,.18)}),.03)});

/* ---- mở cửa, ngã xe ---- */
ve.drawDoors=function(g,o){const D=doorList(o.v);if(!D.length)return;const c=tone(o.v.color);put(g,o.x,o.y,o.h+Math.PI/2,g=>{for(const d of D){const u=doorU(d);if(u<=0)continue;const G=doorGeo(o,d),[dx,dy]=doorDir(d,G,u),ex=G.hx+dx*G.L,ey=G.hy+dy*G.L;
 g.fillStyle=I;g.fillRect(G.sd<0?G.hx:G.hx-.09,G.hy,.09,G.L*u);ln(g,G.hx,G.hy,ex,ey,.2,I);ln(g,G.hx,G.hy,ex,ey,.12,c);ln(g,G.hx+dx*G.L*.3,G.hy+dy*G.L*.3,G.hx+dx*G.L*.88,G.hy+dy*G.L*.88,.05,KINH);
 const age=T-d.t;if(d.warn!==false&&age>0&&age<2.6){g.save();g.globalAlpha*=clamp((2.6-age)/.4,0,1)*(.75+.25*Math.sin(age*14));g.shadowColor='#ff2d2d';g.shadowBlur=12;ln(g,G.hx,G.hy,ex,ey,.34,'#ff3b30aa');g.restore()}g.lineCap='butt'}})};
ve.drawFallen=function(g,o){const F=fallCfg(o.v)||FALLDEF,c=tone(o.v.color||'#1f7a4d'),sc=tone(F.rider||'#3d7e8c'),k=clamp(+VIEW().actorScale||1.3,.8,2.2),st=o.v.style||'helmet';g.save();ln(g,o.fx0,o.fy0,o.x,o.y,.16,'#2b211a40');ln(g,o.fx0,o.fy0,o.rx,o.ry,.1,'#2b211a28');g.restore();
 put(g,o.x,o.y,o.h+Math.PI/2,g=>sp(g,`nga${c}`,[-.6,-1.2,.8,1.2],nho(g=>{for(const y of [.72,-.72]){K(g,ell(0,y,.2,.31),LOP,.7);fill(g,ell(0,y,.09,.17),'#b5a482')}L_(g,[[-.02,-.5],[.36,-.36],[.5,-.16]],.05,'#8c7a62');L_(g,[[.06,.2],[.3,.34]],.05,'#8c7a62');
  K(g,shape([[.02,-.72],[.17,-.5],[.16,-.2],[.27,.16],[.2,.6],[.02,.86],[-.16,.66],[-.2,.2],[-.16,-.2],[-.15,-.55]]),c,.9);fill(g,shape([[-.1,.1],[.07,.12],[.08,.55],[-.04,.64],[-.12,.5]]),I);fill(g,ell(.03,-.6,.08,.06),'#f7d977');fill(g,box(-.05,.72,.13,.07,.02),DO)}),.035));
 put(g,o.rx,o.ry,o.rh+Math.PI/2,g=>sp(g,`nam${sc}${st}`,[-.9,-.9,.9,1.2],nho(g=>{for(const P of [[[-.1,.3],[-.22,.62],[-.1,.88]],[[.1,.3],[.2,.68],[.34,.9]]])L_(g,P,.15,'#54453c');for(const [x,y] of [[-.06,.94],[.39,.95]])fill(g,ell(x,y,.1,.11),I);
  L_(g,[[-.2,-.14],[-.46,-.2],[-.6,-.42]],.12,sc);L_(g,[[.2,-.14],[.46,.02],[.62,.22]],.12,sc);tayN(g,-.62,-.46,.07);tayN(g,.65,.26,.07);K(g,ell(0,.06,.27,.36),sc,.8);dau(g,-.46,st,.2)}),.035),k);g.lineCap='butt'};

/* ---- cây, nhà ---- */
const tan=(R,n,k)=>shape([...Array(n*2)].map((_,i)=>{const a=i*Math.PI/n,q=R*(i%2?1-k:1+k);return[Math.cos(a)*q,Math.sin(a)*q]}));
const cay=(g,x,y,R)=>put(g,x,y,0,g=>sp(g,'cay',[-1.15,-1.15,1.2,1.2],g=>{const b=tan(.94,8,.07);K(g,b,'#5f7d3a',.75);for(const [n,r] of [[9,.66],[5,.3]])for(let i=0;i<n;i++)put(g,0,0,i*2*Math.PI/n+r,g=>{const p=shape([[0,-r-.2],[.12,-r],[0,-r+.2],[-.12,-r]]);fill(g,p,i%2?'#9db054':'#7f9a45');edge(g,p,I,.02)})}),R);
const bui=(g,x,y,r)=>put(g,x,y,0,g=>sp(g,'bui',[-1.2,-1.2,1.25,1.25],g=>{const p=tan(.97,6,.09);fill(g,p,'#7f9a45');edge(g,p,I,.14);for(let i=0;i<5;i++){const a=i*1.257;ln(g,Math.cos(a)*.2,Math.sin(a)*.2,Math.cos(a)*.66,Math.sin(a)*.66,.1,'#d9dc93')}}),r);
const may=(g,x,y,k,fy=1)=>{g.save();g.translate(x,y);g.scale(k,k*fy);const p=shape([[-1,.25],[-.75,-.2],[-.3,-.15],[0,-.5],[.45,-.35],[.6,0],[1.05,-.05],[1.2,.28],[.5,.35],[-.4,.36]]);fill(g,p,TR);edge(g,p,I,.085);g.restore()};
const W=4.6,H=6;
function ngoi(g,c,hip){const p=box(-W/2,-H/2,W,H,.06),t=hip?1.5:0;fill(g,p,c);const M=(P,k,v)=>{const q=shape(P,.001);g.save();g.clip(q);fill(g,q,sh(c,k));v&&v();g.restore()};
 const vay=k=>()=>{for(let x=0,j=0;x<=W/2+.4;x+=.46,j++)for(let y=-H/2;y<H/2+.6;y+=.56){g.strokeStyle=I;g.globalAlpha=.75;g.lineWidth=.045;g.beginPath();g.arc(k*x,y+(j%2?.28:0),.27,k<0?Math.PI/2:-Math.PI/2,k<0?Math.PI*1.5:Math.PI/2);g.stroke()}g.globalAlpha=1};
 M([[-W/2,-H/2],[0,-H/2+t],[0,H/2-t],[-W/2,H/2]],.1,vay(-1));M([[W/2,-H/2],[0,-H/2+t],[0,H/2-t],[W/2,H/2]],-.16,vay(1));
 if(hip){M([[-W/2,-H/2],[W/2,-H/2],[0,-H/2+t]],.26);M([[-W/2,H/2],[W/2,H/2],[0,H/2-t]],-.28);for(const k of [-1,1])for(const q of [-1,1])ln(g,0,q*(H/2-t),k*W/2,q*H/2,.13,I);may(g,-.02,-H/2+.5,.5);may(g,.02,H/2-.5,.5,-1)}
 hat(g,p,c,3);const a=-H/2+t+(hip?0:.1),b=H/2-t-(hip?0:.1);ln(g,0,a,0,b,.36,I);ln(g,0,a,0,b,.2,GIAY);for(let y=a+.3;y<b;y+=.5)ln(g,-.1,y,.1,y,.05,I);net(g,p,.15)}
const dieuHoa=(g,x,y,k=1)=>{const p=box(x-.55*k,y-.42*k,1.1*k,.84*k,.08*k);bongDo(g,p,.1,.12);fill(g,p,GIAY);edge(g,p,I,.08);const q=ell(x+.1*k,y,.28*k);fill(g,q,CHAM);edge(g,q,I,.06);for(const a of [.5,2.07]){const c=Math.cos(a)*.2*k,n=Math.sin(a)*.2*k;ln(g,x+.1*k-c,y-n,x+.1*k+c,y+n,.06,GIAY)}};
const bonNuoc=(g,x,y,r)=>{const p=ell(x,y,r);bongDo(g,p,.18,.22);fill(g,p,'#c9c0a6');for(const q of [.72,.46]){g.strokeStyle=I;g.lineWidth=.05;g.beginPath();g.arc(x,y,r*q,.3,5.6);g.stroke()}net(g,p,.12);const t=ell(x,y,r*.2);fill(g,t,GIAY);edge(g,t,I,.06)};
const pin=(g,x,y,w,h)=>{const p=box(x-w/2,y-h/2,w,h,.03);bongDo(g,p,.12,.15);fill(g,p,'#2f5273');for(let i=1;i<4;i++)flat(g,x-w/2+w*i/4,y-h/2,x-w/2+w*i/4,y+h/2,.055,'#e3d7b4');flat(g,x-w/2,y,x+w/2,y,.055,'#e3d7b4');net(g,p,.11)};
const tum=(g,x,y,c)=>{const p=box(x-.95,y-.8,1.9,1.6,.05);bongDo(g,p,.2,.24);KL(g,p,c,.12);fill(g,box(x-.4,y+.28,.8,.5,.03),I)};
const NHA=[g=>{ngoi(g,SON,false);const o=box(.95,-1.95,.65,.65,.04);bongDo(g,o);fill(g,o,HOE);edge(g,o,I,.09);fill(g,box(1.14,-1.76,.27,.27,.02),I)},
 g=>{KL(g,box(-W/2,-H/2,W,H,.08),CHAM);KL(g,box(-1.8,-2.5,3.6,5,.04),GIAY,.1);bonNuoc(g,-.75,-1.35,.66);dieuHoa(g,.95,-1.75,.85);const t=box(.3,-.5,1.2,1.1,.04);bongDo(g,t);KL(g,t,SON,.09);for(let i=0;i<3;i++)bui(g,-1.1+i*1.1,1.75,.43)},
 g=>ngoi(g,'#5f7f74',true),
 g=>{const p=box(-W/2,-H/2,W,H,.05);fill(g,p,'#d2b06a');g.save();g.clip(p);for(let y=-H/2,j=0;y<H/2;y+=.62,j++){for(let x=-W/2+(j%2)*.09;x<W/2;x+=.19){const k=ban(x*3,y,1);ln(g,x,y+.06,x+(k-.5)*.07,y+.4+.18*k,.04,k>.5?'#8f6d2d':'#b48d41')}flat(g,-W/2,y+.02,W/2,y+.02,.05,'#6f5323',[.6,.12])}g.restore();ln(g,-W/2,0,W/2,0,.38,I);ln(g,-W/2,0,W/2,0,.22,'#e8cf8e');for(let x=-2;x<2.2;x+=.5)ln(g,x,-.1,x+.14,.1,.05,I);net(g,p,.15);dieuHoa(g,1.05,1.75,.85)}];
ve.drawObj=function(g,o){if(o.k!='tree'&&o.k!='house')return STYLE_GOC.drawObj(g,o);put(g,o.x,o.y,(o.r||0)*Math.PI/180,g=>{if(o.k=='tree')cay(g,0,0,2.05*(treeK(o)||1));else{const i=String(o.id).charCodeAt(0)%4;fill(g,box(-W/2+.22,-H/2+.28,W,H,.08),'#2b211a3d');sp(g,'nha'+i,[-W/2-.2,-H/2-.2,W/2+.2,H/2+.2],NHA[i])}})};
/* tòa nhà: kích thước, màu, biển hiệu theo vật của người dùng; đồ trên mái giữ đúng vị trí như app (cùng chuỗi số R) */
ve.drawBuilding=function(g,o){const R=rng(o.id),w=+o.w,h=+o.len,M=['#b5533f','#7d949b','#8f4a41','#b9ab8c','#c28b45','#6f8a6a','#d9cba6','#8a6f86'][R()*8|0],c=/^#[0-9a-f]{6}$/i.test(o.color)?tone(o.color):M,ten=o.sign&&!(S.map||{}).hideNames?o.sign:'';
 fill(g,box(-w/2+.7,-h/2+.8,w,h,.1),'#2b211a3d');
 sp(g,['toa',o.id,w,h,c,o.style,o.front,ten,o.r].join('_'),[-w/2-1.1,-h/2-.3,w/2+1.1,h/2+.3],g=>{if(o.front){const x=o.front>0?w/2:-w/2-.8;for(let y=-h/2+.2,i=0;y<h/2-.5;y+=.9,i++)fill(g,box(x,y,.8,Math.min(.9,h/2-y-.2)),i%2?GIAY:c);edge(g,box(x,-h/2+.2,.8,h-.4,.05),I,.09)}
  KL(g,box(-w/2,-h/2,w,h,.08),c,.2);const d=Math.min(.6,w*.12,h*.12),q=box(-w/2+d,-h/2+d,w-2*d,h-2*d,.04),i2=mix(c,GIAY,.6);fill(g,q,i2);g.save();g.clip(q);g.globalAlpha=.16;fill(g,box(-w/2+d,-h/2+d,w,.35),I);fill(g,box(-w/2+d,-h/2+d,.3,h),I);g.restore();hat(g,q,i2,1.6,2.2);net(g,q,.11);
  for(let x=-w/2+d;x<w/2-d+.1;x+=.68)for(const y of [-h/2+d/2,h/2-d/2])ln(g,x-.17,y,x+.17,y,.1,GIAY);for(let y=-h/2+d+.4;y<h/2-d;y+=.68)for(const x of [-w/2+d/2,w/2-d/2])ln(g,x,y-.17,x,y+.17,.1,GIAY);
  if(o.style!='plain')for(let i=0,n=2+(R()*3|0);i<n;i++){const x=(R()-.5)*Math.max(0,w-3.2),y=(R()-.5)*Math.max(0,h-3.2),t=R();if(t<.4)dieuHoa(g,x,y,1.1);else if(t<.62)bonNuoc(g,x,y,.85);else if(t<.82)pin(g,x,y,2.2,1.4);else tum(g,x,y,khac(c,SON)?SON:CHAM)}
  if(ten)put(g,0,0,-(o.r||0)*Math.PI/180,g=>{const tw=Math.min(w-.5,ten.length*.78+.9),p=box(-tw/2,-.82,tw,1.64,.12);bongDo(g,p,.14,.18);KL(g,p,khac(c,SON)?SON:CHAM,.14);chu(g,ten,0,.04,1,'#fff3cf',{ink:.12,max:tw-.5})})})};

/* ---- đèn đường, hộ lan, ruộng, dải phân cách, đảo ---- */
ve.drawLampPost=function(g,o){put(g,o.x,o.y,(o.r||0)*Math.PI/180,g=>sp(g,'cot'+(o.arms=='two'?2:1),[-3.1,-.6,3.1,.6],g=>{for(const k of o.arms=='two'?[1,-1]:[1]){ln(g,0,0,k*2.1,0,.22,I);ln(g,0,0,k*2.1,0,.11,'#b5a482');K(g,k>0?box(1.85,-.28,1,.56,.18):box(-2.85,-.28,1,.56,.18),SON,1.1);const q=box(k*2.37-.3,-.14,.6,.28,.12);fill(g,q,'#ffeeb0');edge(g,q,I,.05)}K(g,ell(0,0,.38),CHAM,1.1);const t=ell(0,0,.15);fill(g,t,GIAY);edge(g,t,I,.05)}))};
ve.drawRail=function(g,o){const L=Math.max(1,+o.len||30),pg=Math.max(.8,+o.post||2);fill(g,box(-.02,-L/2+.1,.34,L),'#2b211a33');for(let y=-L/2+.3;y<=L/2-.2;y+=pg){const q=box(-.24,y-.12,.2,.24,.03);fill(g,q,GACH);edge(g,q,I,.04)}const p=box(-.14,-L/2,.28,L,.06);fill(g,p,'#e2d7b8');edge(g,p,I,.06);flat(g,0,-L/2+.1,0,L/2-.1,.045,I,[.8,.1])};
ve.drawField=function(g,o){const w=Math.max(1,+o.w||12),h=Math.max(1,+o.len||11),dk=clamp(+o.dike||.4,0,2),s1=+o.shade==1,q=box(-w/2+dk,-h/2+dk,Math.max(.1,w-2*dk),Math.max(.1,h-2*dk));fill(g,box(-w/2,-h/2,w,h),'#a8784a');edge(g,box(-w/2,-h/2,w,h),I,.14);fill(g,q,s1?'#c9b04a':'#a5ad4d');edge(g,q,I,.08);
 const iw=w-2*dk,ih=h-2*dk,v=o.rows=='v',A=v?iw:ih,B=v?ih:iw,st=1.1*Math.max(1,Math.sqrt(iw*ih/1300));g.beginPath();for(let a=-A/2+.6;a<A/2;a+=1.05)v?(g.moveTo(a,-B/2),g.lineTo(a,B/2)):(g.moveTo(-B/2,a),g.lineTo(B/2,a));g.strokeStyle=s1?'#a8903a':'#858f3a';g.lineWidth=.07;g.lineCap='butt';g.stroke();
 g.beginPath();for(let x=-iw/2+.7,i=0;x<iw/2-.3;x+=st,i++)for(let y=-ih/2+.8+(i%2)*st/2;y<ih/2-.2;y+=st)for(const d of [-.2,0,.2]){g.moveTo(x,y+.2);g.lineTo(x+d,y-.2+Math.abs(d)*.6)}g.strokeStyle=s1?'#7d6420':'#4a5a22';g.lineWidth=.07;g.stroke()};
ve.drawMedian=function(g,r,a,b){const h=medH(r),st=r.medStyle||'concrete',L=b-a;g.save();g.translate(r.dir=='v'?r.c:0,r.dir=='v'?0:r.c);if(r.dir=='h')g.transform(0,1,1,0,0,0);const p=box(-h,a,2*h,L,Math.min(h,.5));fill(g,moved(p,.14,.16),'#2b211a3d');
 if(st=='fence'){fill(g,p,CHAM);edge(g,p,I,.08);flat(g,0,a+.4,0,b-.4,.2,I);flat(g,0,a+.4,0,b-.4,.1,GIAY);for(let y=a+.9;y<b-.6;y+=1.6){const q=ell(0,y,.17);fill(g,q,GIAY);edge(g,q,I,.05)}}
 else{fill(g,p,GIAY);edge(g,p,I,.09);if(st!='concrete'&&h>.45){const q=box(-h+.28,a+.4,2*h-.56,L-.8,Math.min(h,.35));fill(g,q,'#a3b463');edge(g,q,I,.06);if(st=='grass'||(st!='hedge'&&st!='tree'))for(let y=a+1;y<b-.8;y+=1.1){const x=(ban(y,3)-.5)*Math.max(0,2*h-1.4);for(const d of [-.14,0,.14])ln(g,x,y+.14,x+d,y-.12,.05,'#4c6126')}
   if(st=='hedge')for(let y=a+1.2,i=0;y<b-1;y+=1.7,i++)bui(g,(i%2?.22:-.22)*Math.min(1,h),y,Math.min(.6,h*.5));if(st=='tree')for(let y=a+2.2;y<b-1.6;y+=3.8)cay(g,0,y,Math.min(1.5,h*.95))}
  else{flat(g,0,a+.5,0,b-.5,.06,'#8a734f');for(let y=a+2;y<b-1;y+=2)flat(g,-h+.05,y,h-.05,y,.06,I)}}
 for(const y of [a+.35,b-.35]){const q=ell(0,y,Math.min(.26,h*.7));fill(g,q,'#ffc21a');edge(g,q,I,.06)}g.restore()};
ve.drawIsland=function(g,o){const {P0,P1,P2,Q}=islandPts(o),D=(s,cx,cy)=>{const t=p=>[cx+(p[0]-cx)*s,cy+(p[1]-cy)*s],p=new Path2D();p.moveTo(...t(P0));p.lineTo(...t(P1));p.quadraticCurveTo(...t(Q),...t(P2));p.closePath();p.b=[-Math.abs(P0[0]),-Math.abs(P0[1]),Math.abs(P0[0]),Math.abs(P0[1])];return p},cx=(P0[0]+P1[0]+P2[0])/3,cy=(P0[1]+P1[1]+P2[1])/3,A=D(1,cx,cy);
 fill(g,moved(A,.13,.16),'#2b211a3d');fill(g,A,o.grass?GIAY:styleSide());edge(g,A,I,.12);if(o.grass){const C=D(.64,cx,cy);fill(g,C,'#8fa653');song(g,C,.75,'#4c6126',.07);edge(g,C,I,.07)}};
ve.drawRoundabout=function(g,o){STYLE_GOC.drawRoundabout(g,o);const R=rbR(o),r=clamp(+o.isl||7,1,R-3),O=ell(0,0,r);fill(g,moved(O,.3,.36),'#2b211a3d');fill(g,O,GIAY);edge(g,O,I,.22);if(o.grass===false)return;const C=ell(0,0,r*.88);fill(g,C,'#a3b463');sp(g,'song'+r,[-r,-r,r,r],g=>song(g,C,1.7,'#6c8136',.06));edge(g,C,I,.14);const n=Math.max(4,Math.min(10,Math.round(r*1.15)));for(let i=0;i<n;i++)cay(g,Math.cos(i*2*Math.PI/n+.39)*r*.66,Math.sin(i*2*Math.PI/n+.39)*r*.66,Math.min(1.15,r*.17));const M=ell(0,0,r*.36);fill(g,M,'#5e8a94');sp(g,'ao'+r,[-r*.4,-r*.4,r*.4,r*.4],g=>song(g,M,r*.14,'#d5e0cf',.08));edge(g,M,I,.14)};

/* ---- đèn tín hiệu, giá long môn ---- */
ve.housing=function(g,x,y,w,h,r){put(g,x+w/2,y+h/2,0,g=>sp(g,['vo',w.toFixed(2),h.toFixed(2)].join('_'),[-w/2-.15,-h/2-.15,w/2+.3,h/2+.3],g=>{const p=box(-w/2,-h/2,w,h,.24);bongDo(g,p,.1,.12);fill(g,p,LOP);hat(g,p,LOP,5,.8);edge(g,box(-w/2+.1,-h/2+.1,w-.2,h-.2,.16),'#c9a45a',.045);net(g,p,.1)}))};
ve.bulb=function(g,x,y,on,r=.55){const p=ell(x,y,r*.96),c=on?LC[on]:'#1d1713';if(on){const ga=g.globalAlpha;for(const [k,a] of [[1.6,.2],[1.32,.34]]){g.globalAlpha=ga*a;fill(g,ell(x,y,r*k),c)}g.globalAlpha=ga}fill(g,p,c);edge(g,p,on?'#fff3cf':'#5a4a3c',.06);g.strokeStyle=on?'#ffffffdd':'#ffffff30';g.lineWidth=r*.15;g.lineCap='round';g.beginPath();g.arc(x,y,r*.62,Math.PI*1.05,Math.PI*1.45);g.stroke();g.lineCap='butt'};
ve.countBox=function(g,x,y,st,k){if(st.left==null||!LC[st.c])return;const n=Math.max(0,Math.ceil(st.left-1e-6)),w=Math.max(2.7,1.1*String(n).length+.6)*k,h=2.3*k,c=LC[st.c];put(g,x,y-h/2,0,g=>{sp(g,['so',w.toFixed(2),h.toFixed(2),st.c].join('_'),[-w/2-.2,-h/2-.2,w/2+.35,h/2+.35],g=>{const p=box(-w/2,-h/2,w,h,.26*k);bongDo(g,p,.1,.12);fill(g,p,LOP);edge(g,box(-w/2+.09*k,-h/2+.09*k,w-.18*k,h-.18*k,.2*k),'#c9a45a',.045*k);net(g,p,.1*k);const q=box(-w/2+.2*k,-h/2+.2*k,w-.4*k,h-.4*k,.12*k);fill(g,q,'#120d0a');edge(g,q,c,.05*k)});chu(g,String(n),0,.06*k,1.85*k,c,{max:w-.5*k})})};
ve.drawGantry=function(g,o){const vert=!gantryAlongX(o),S2=+o.span/2;g.save();g.translate(o.x,o.y);if(vert)g.transform(0,1,1,0,0,0);line(g,-S2+.7,.9,S2+.7,.9,.42,'#2b211a33');
 const q=box(-S2,-.34,2*S2,.68,.04);fill(g,q,GIAY);g.save();g.clip(q);for(let x=-S2;x<S2;x+=1){ln(g,x+.5,-.3,x,.3,.09,SON);ln(g,x+.5,-.3,x+1,.3,.09,SON)}g.restore();edge(g,q,I,.11);
 for(const s of [-1,1]){if(o.arch)for(const [w,c] of [[.3,I],[.14,GIAY]]){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(s*S2,1.5);g.quadraticCurveTo(s*S2,.28,s*(S2-1.4),.28);g.stroke()}g.lineCap='butt';fill(g,ell(s*S2+.4,.5,.7),'#2b211a3d');const p=ell(s*S2,0,.66);fill(g,p,CHAM);edge(g,p,I,.13);const t=ell(s*S2,0,.27);fill(g,t,GIAY);edge(g,t,I,.08)}g.restore();
 for(const p of o.panels||[]){const q=gantryPoint(o,p.u),X=vert?q.x-+p.w/2-.75:q.x,Y=vert?q.y:q.y-+p.h/2-.6;line(g,q.x,q.y,X,Y,.22,I);line(g,q.x,q.y,X,Y,.09,GIAY);drawPanelBoard(g,o,p,X,Y)}};
addStyle('dongho',{n:'Tranh Đông Hồ',mo:'Nét khắc gỗ, màu dân gian trên giấy điệp',mau:{asphalt:'#716d67',yellow:'#ffd435',white:'#fffdf5',lot:'#716d67',drive:'#716d67',side:'#e6d6ae',ground:'#b9bd7c'},model,ve,hienMau:tone,
 mauXe:[['Son đỏ','#d2402a'],['Giấy điệp','#f2ecd8'],['Bạc','#b9b7ae'],['Xám khói','#7d7c78'],['Mực đen','#2b2521'],['Chàm','#2f74b5'],['Chàm đậm','#1d3a66'],['Ngọc','#3f8f86'],['Lá chàm','#5f8f35'],['Hoa hòe','#e8a820'],['Cam đất','#d9722c'],['Gạch non','#a5603a'],['Tím mận','#77508f'],['Hồng sen','#d9788a']]});
return{I,GIAY,SON,HOE,CHAM,LA,GACH,TR,DO,VG,KINH,KEM,SKIN,LOP,tone,khac,K,KL,net,hat,song,may,bongDo,sp,ve,model,nho,cay,bui}})();
