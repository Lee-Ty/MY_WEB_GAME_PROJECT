/* BỘ 8: Màu nước. Mảng màu loang nhiều lớp trong suốt, mép màu đọng sẫm, nét chì mảnh hơi lệch, giọt màu bắn nhẹ. */
(()=>{
const s='water',IVORY=P_(0),RED_=P_(1),OCHRE=P_(2),INDIGO=P_(3),LEAF=P_(4),PLUM=P_(5),PEN='#3d3846',ASPH='#8b8e99',WALK='#dcc9a6',PAPER='#fbf6ea',DARK='#4b4958',WOOD='#b58a5c',GLS='#4a6c8c';
const rd=(i,j=0,n=0)=>hash(i+.31,j+.73,n+3);

/* ---- lên màu ---- */
RENDER.water=function(g,p,c,o={}){const [a,b,d,e]=p.b,w=d-a,h=e-b,R=Math.min(Math.max(w,h),Math.min(w,h)*2.2),k=o.k||1,n=o.n||Math.min(46,Math.round(12+6*Math.max(w,h)/Math.max(.2,Math.min(w,h)))),A0=g.globalAlpha;
 fill(g,p,PAPER);g.save();g.clip(p);g.globalAlpha=A0*(o.a||.8);g.fillStyle=c;g.fillRect(a-1,b-1,w+2,h+2);
 const sd=sh(c,-.3),sl=mix(c,'#fffdf4',.82),sw=mix(c,'#4a5fa0',.3);
 flecks(g,p,n,(x,y,t,i)=>{const r=R*(.13+.2*t),cc=i%4==0?sl:i%4==3?sw:sd,lt=i%4==0;g.save();g.translate(x,y);g.rotate(t*9+i);g.scale(1.25,.42+.4*rd(i,t*10));const q=g.createRadialGradient(0,0,r*.05,r*.12,0,r);q.addColorStop(0,cc+'cc');q.addColorStop(.55,cc+(lt?'77':'88'));q.addColorStop(.86,cc+(lt?'22':'66'));q.addColorStop(1,cc+'00');g.globalAlpha=A0*(lt?.46:.3);g.fillStyle=q;g.fillRect(-r,-r,2*r,2*r);g.restore()});
 for(const [W,A] of [[.2,.16],[.1,.26],[.045,.5]]){g.globalAlpha=A0*A;edge(g,p,sh(c,-.45),W*k)}g.restore();
 if(!o.noline){g.globalAlpha=A0;edge(g,moved(p,.016*k,-.013*k),PEN+'cc',o.lw||.028)}g.globalAlpha=A0};
const W=(g,p,c,o)=>RENDER.water(g,p,c,o);
tyre=function(g,_s,x,y,w,h,a=0){g.save();g.translate(x,y);g.rotate(a);const p=box(-w/2,-h/2,w,h,w*.34);W(g,p,DARK,{k:.5,a:.95,n:6});for(let i=-1;i<=1;i++)ln(g,-w*.24,i*h*.22,w*.24,i*h*.22,.02,'#ffffff55');g.restore()};
limb=function(g,_s,P,w,c){const D=(W_,C,dx=0)=>{g.strokeStyle=C;g.lineWidth=W_;g.lineCap=g.lineJoin='round';g.beginPath();P.forEach((q,i)=>i?g.lineTo(q[0]+dx,q[1]):g.moveTo(q[0]+dx,q[1]));g.stroke()};D(w+.035,PEN+'cc');D(w,sh(c,-.16));D(w*.72,mix(c,PAPER,.18));D(w*.26,mix(c,PAPER,.5),-w*.12)};
const skin=(g,x,y,r=.068)=>W(g,ell(x,y,r,r),SKIN,{k:.25,n:4,lw:.018});

shadow=function(g,_s,p){const b=p.b,k=Math.max(.35,Math.min(1,Math.min(b[2]-b[0],b[3]-b[1])/1.5));g.save();g.translate(.12*k,.16*k);g.globalAlpha=.22;fill(g,p,'#3b3560');g.globalAlpha=.12;edge(g,p,'#3b3560',.14*k);g.restore()};

/* ---- tiện ích ---- */
const font=(g,t,c,w=800)=>{g.font=`${w} 100px "Segoe UI",Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(t,0,0)};
const word=(g,t,x,y,sz,c,maxW,w)=>{g.save();g.translate(x,y);g.scale(sz/100,sz/100);g.font=`${w||800} 100px "Segoe UI",Arial,sans-serif`;const m=g.measureText(t).width;if(maxW)g.scale(Math.min(1,maxW/(m*sz/100)),1);font(g,t,c,w);g.restore()};
const seg=(g,P,w,c,d,cap='round')=>{g.save();g.strokeStyle=c;g.lineWidth=w;g.lineCap=cap;g.lineJoin='round';if(d)g.setLineDash(d);g.beginPath();P.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke();g.restore()};
const arc=(g,r,a,b,w,c,d)=>{g.save();g.strokeStyle=c;g.lineWidth=w;if(d)g.setLineDash(d);g.beginPath();g.arc(0,0,r,a,b);g.stroke();g.restore()};
const at2=(g,x,y,r,f)=>{g.save();g.translate(x,y);g.rotate(r);f();g.restore()};
const glow=(g,x,y,R,c,r0)=>{for(let i=0;i<8;i++){g.globalAlpha=.075;const r=r0+(R-r0)*(1-i/8);fill(g,ell(x,y,r,r),c)}g.globalAlpha=1};
const dot=(g,x,y,r,c)=>W(g,ell(x,y,r,r),c,{k:.3,n:4,lw:.022});
const bong8=(x,y,r,n,q,sd=0)=>shape([...Array(n)].map((_,i)=>{const a=i*Math.PI*2/n,z=r*(1+(rd(i,sd,x)-.5)*q);return [x+Math.cos(a)*z,y+Math.sin(a)*z]}));
/* vết loang không viền, mép đọng màu */
const loang=(g,x,y,r,c,A,sd=0)=>{const p=bong8(x,y,r,9,.42,sd);g.globalAlpha=A;fill(g,p,c);g.globalAlpha=A*.8;edge(g,p,sh(c,-.28),r*.07);g.globalAlpha=1};

/* ---- xe ưu tiên ---- */
let ON=false;
lightbar=function(g,_s,y,w,c2='#2f63f0'){const p=box(-w/2,y-.15,w,.3,.14);W(g,p,'#4b4f5e',{k:.4,a:.95,n:6});for(const k of [-1,1]){const c=k<0?'#f0312f':c2,q=box(k<0?-w/2+.06:.03,y-.09,w/2-.09,.18,.08);if(ON){glow(g,k*w*.27,y,c2=='#f0312f'?.95:.74,c2=='#f0312f'?'#ffe27a':c,.1);fill(g,q,c);ln(g,k*w*.26-.12,y-.03,k*w*.26+.12,y-.03,.05,'#ffffffcc')}else W(g,q,k<0||c2=='#f0312f'?'#7d3438':'#33447a',{k:.25,n:4,lw:.018})}};
const on=f=>g=>{ON=true;f(g);ON=false};
const congan=g=>{const bw=1.9*CAR.water.w,l=4.7,c='#2558b8';car(g,s,1.9,l,'#f1f1ee');for(const k of [-1,1])W(g,box(k*bw*.446-.06,-l*.1,.12,l*.38,.05),c,{k:.3,a:.95,noline:1});W(g,box(-.46,-l*.385,.92,.24,.06),c,{k:.35,a:.95});lightbar(g,s,l*.05,1.12)};
VE.xe_cong_an=congan;VE.xe_cong_an_bat_den=on(congan);
const RC='#d32f2c';
const cuuthuong=g=>{ambulance(g,s,2.05,5.4);W(g,box(-.16,.12,.32,1.18,.04),RC,{k:.4,a:.95,n:6});W(g,box(-.59,.55,1.18,.32,.04),RC,{k:.4,a:.95,n:6});fill(g,box(-.13,.5,.26,.42,.02),sh(RC,.06))};
VE.xe_cuu_thuong=cuuthuong;VE.xe_cuu_thuong_bat_den=on(cuuthuong);
const cuuhoa=g=>{const c='#c93a30';truck(g,s,2.5,8.4,c,0,{fire:1,cargo:c});const x=2.35*.2;for(const k of [-1,1])ln(g,k*x+.06,-1.95,k*x+.06,3.65,.025,PEN+'aa');for(const k of [-1,1])for(const y of [-1.4,.3,2])W(g,box(k*.8-.13,y,.26,.95,.05),'#e58b78',{k:.35,n:6});dot(g,0,3.9-.1,.17,IVORY)};
VE.xe_cuu_hoa=cuuhoa;VE.xe_cuu_hoa_bat_den=on(cuuhoa);
VE.xe_quan_su=g=>{const G='#5f7345',w=2.26,l=6.8,y=-3.4,yb=-1.35,hb=4.75;shadow(g,s,box(-w/2,y,w,l,.2));wheels4(g,s,w,l,0,[-.68,.38,.7],.38,.92);mirrors(g,s,w,y+.62,DARK,.3);W(g,box(-.65,y+1.7,1.3,.5,.05),DARK);cab(g,s,w,y,1.85,G);W(g,ell(0,y+1.28,.38,.38),DARK,{k:.5});dot(g,0,y+1.28,.16,'#97a77a');
 const B=box(-w/2,yb,w,hb,.16);W(g,B,'#6b7a4a',{k:1});g.save();g.clip(B);for(let i=0;i<13;i++)loang(g,-1.1+rd(i,1)*2.2,yb+rd(i,2)*hb,.34+rd(i,3)*.28,['#3f5433','#7b6a42','#4f6a3c'][i%3],.5,i);for(let i=1;i<6;i++)ln(g,-w/2,yb+hb*i/6,w/2,yb+hb*i/6+(rd(i)-.5)*.06,.03,PEN+'99');g.restore();edge(g,B,PEN+'cc',.03);for(const k of [-1,1])for(let i=0;i<6;i++)ln(g,k*(w/2-.02),yb+.35+i*.8,k*(w/2-.22),yb+.35+i*.8,.04,'#e9ddb8');rearL(g,s,w,l)};
VE.xe_ban_tai=g=>{const l=5.3,bw=1.95*.96;pickup(g,s,1.95,l,INDIGO);W(g,box(-bw*.4,l*.105,bw*.8,l*.35,.1),'#5c5b68',{k:.8,a:.95});for(let i=-3;i<=3;i++)ln(g,i*bw*.1,l*.135,i*bw*.1+.01,l*.43,.026,PEN+'bb');for(const k of [-1,1])ln(g,k*bw*.26,-l*.24,k*bw*.19,-l*.43,.028,PEN+'99')};
VE.xe_buyt=g=>bus(g,s,2.5,9,OCHRE);

/* ---- container ---- */
const KP=1.75;
function chassis(g,y0,a){W(g,box(-.62,y0,1.24,3.1-y0,.1),'#5a5866');for(const k of [-1,1]){tyre(g,s,k*.98,1.35,.4,.92);tyre(g,s,k*.98,2.4,.4,.92);tyre(g,s,k*1.0,-2.1,.36,.95,a)}}
function trailer(g,L,c,ang){at2(g,0,KP,ang,()=>{const y0=-1.2,w=2.4,B=box(-w/2,y0,w,L,.07);shadow(g,s,B);for(const k of [-1,1])for(let i=0;i<(L>10?3:2);i++)tyre(g,s,k*1.08,y0+L-1.15-i*1.12,.4,.95);W(g,B,c,{a:.86});
  const n=Math.round(L/.42);for(let i=1;i<n;i++){const q=y0+L*i/n;g.globalAlpha=.34;ln(g,-1.04,q+.06,1.04,q+.06+(rd(i,L)-.5)*.04,.12,sh(c,-.35));g.globalAlpha=1;ln(g,-1.08,q,1.08,q+(rd(i,L,2)-.5)*.05,.022,PEN+'88')}
  edge(g,box(-w/2+.1,y0+.1,w-.2,L-.2,.04),PEN+'77',.022);for(const k of [-1,1])for(const q of [y0+.14,y0+L-.14])W(g,box(k*1.06-.12,q-.1,.24,.2,.03),sh(c,-.25),{k:.3,n:4,lw:.02});ln(g,0,y0+L-.5,0,y0+L-.06,.03,PEN);rearL(g,s,w,2*(y0+L))})}
function hoses(g,y){for(const [x,c] of [[-.22,RC],[0,OCHRE],[.22,INDIGO]])for(const [w,q] of [[.085,PEN+'aa'],[.05,c]]){g.strokeStyle=q;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x*2.4,y+.45,x,y+.95);g.stroke()}}
function dauBang(g,L){const c=RED_;shadow(g,s,box(-1.15,-3.1,2.3,2.35,.3));chassis(g,-1.1,0);for(const k of [-1,1])W(g,box(k*.82-.2,-.6,.4,.8,.1),'#aab2ba',{k:.4});mirrors(g,s,2.3,-2.5,DARK,.3);cab(g,s,2.3,-3.1,2.35,c);hoses(g,-.72);trailer(g,L,'#b4623f',0)}
VE.container_dau_bang_40=g=>dauBang(g,12.4);VE.container_dau_bang_20=g=>dauBang(g,7);
function dauMy(g,L,a,ang){const c='#b93a33';shadow(g,s,box(-1.05,-3.1,2.1,3.3,.35));chassis(g,-1.5,a);
 for(const k of [-1,1])W(g,shape([[k*.5,-2.95],[k*.98,-2.85],[k*1.13,-2.3],[k*1.12,-1.62],[k*.5,-1.5]],.2),sh(c,-.12),{k:.6});
 W(g,shape([[-.56,-3.1],[.56,-3.1],[.72,-2.3],[.76,-1.3],[-.76,-1.3],[-.72,-2.3]],.18),c);W(g,box(-.36,-3.08,.72,.15,.04),'#d7dade',{k:.3});for(const k of [-1,1]){ln(g,k*.3,-2.8,k*.4,-1.6,.026,PEN+'aa');W(g,ell(k*.82,-2.72,.15,.15),'#ffe9a0',{k:.3,a:.9,n:4})}
 mirrors(g,s,2.0,-1.15,DARK,.3);W(g,box(-1,-1.5,2,1.75,.22),c);windscreen(g,s,2,-1.42);W(g,box(-.78,-.76,1.56,.86,.16),sh(c,.16),{k:.7});for(let i=-2;i<=2;i++)dot(g,i*.28,-.63,.055,'#ffd873');
 for(const k of [-1,1]){W(g,ell(k*1.04,.0,.17,.17),'#c3cbd2',{k:.4});fill(g,ell(k*1.04,.0,.08,.08),DARK)}
 hoses(g,.28);trailer(g,L,'#dfe0dc',ang)}
VE.container_dau_my_40=g=>dauMy(g,12.4,0,0);VE.container_dau_my_re=g=>dauMy(g,7,.38,-.6);

VE.o_to_mo_cua=g=>{const c=RED_;at2(g,-.88,-.42,1.13,()=>{const p=box(-.1,0,.2,1.2,.07);shadow(g,s,p);W(g,p,c,{k:.4});W(g,box(-.03,.18,.09,.84,.04),GLS,{k:.25,lw:.018})});car(g,s,1.9,4.4,c);W(g,shape([[-.93,-.4],[-.73,-.34],[-.73,.6],[-.93,.64]],.05),'#3a3844',{k:.4,a:.95});W(g,box(-.84,-.04,.14,.5,.05),WOOD,{k:.3,n:4})};

/* ---- hai bánh và người ---- */
moto=function(g,_s,w,l,col,a=0,o={}){shadow(g,s,shape([[0,-.95],[.2,-.5],[.36,.2],[.2,.95],[-.2,.95],[-.36,.2],[-.2,-.5]]));tyre(g,s,0,l*.36,.2,.56);at2(g,0,-l*.34,a,()=>tyre(g,s,0,0,.18,.56));
 const hb=-l*.2,sc=o.shirt||INDIGO;at2(g,0,hb,a*.8,()=>{limb(g,s,[[-.42,.06],[0,-.04],[.42,.06]],.07,DARK);for(const k of [-1,1]){limb(g,s,[[k*.3,0],[k*.42,-.16]],.03,DARK);W(g,ell(k*.44,-.19,.1,.065),'#5d6b7a',{k:.25,n:4,lw:.02})}W(g,shape([[0,-.44],[.15,-.36],[.22,-.1],[0,.1],[-.22,-.1],[-.15,-.36]]),col,{k:.5});W(g,ell(0,-.32,.09,.055),'#ffe9a0',{k:.2,n:3,lw:.018})});
 W(g,shape([[0,-.25],[.17,-.15],[.27,.3],[.22,.7],[.1,.93],[-.1,.93],[-.22,.7],[-.27,.3],[-.17,-.15]]),col,{k:.6});W(g,box(-.15,.4,.3,.38,.13),DARK,{k:.4});W(g,box(-.1,.81,.2,.09,.03),'#d0342f',{k:.2,n:3,lw:.016});
 const c=Math.cos(a*.8),n=Math.sin(a*.8),H=k=>[k*.38*c-.04*n,hb+k*.38*n+.04*c];for(const k of [-1,1])limb(g,s,[[k*.15,.38],[k*.31,.2],[k*.25,.02]],.14,'#55607a');for(const k of [-1,1]){limb(g,s,[[k*.24,.26],[k*.39,.05],H(k)],.115,sc);skin(g,...H(k))}torso(g,s,.3,.62,.38,sc);head(g,s,.16,o.helmet||'#eef0ee')};
bike=function(g,_s,w,l,col,a=0,o={}){for(const y of [l*.3,-l*.32])W(g,box(-.05,y-.31,.1,.62,.05),DARK,{k:.25,a:.95,n:5,lw:.022});limb(g,s,[[0,-l*.22],[0,l*.28]],.06,col);limb(g,s,[[-.31,-.3],[0,-.36],[.31,-.3]],.05,DARK);const sc=o.shirt||LEAF;for(const k of [-1,1]){limb(g,s,[[k*.1,.36],[k*.16,.12+k*.06]],.12,'#55607a');limb(g,s,[[k*.2,.2],[k*.31,0],[k*.29,-.26]],.09,sc);skin(g,k*.29,-.29,.055)}torso(g,s,.24,.52,.32,sc);head(g,s,.1,o.head||'nonla',.18)};
ped=function(g,_s,col,o={}){g.save();g.globalAlpha=.2;fill(g,ell(.07,.09,.36,.3),'#3b3560');g.restore();for(const k of [-1,1]){limb(g,s,[[k*.1,0],[k*.1,k*.2]],.13,'#55607a');W(g,ell(k*.1,k*.28,.08,.13),DARK,{k:.3,n:4,lw:.02})}for(const k of [-1,1]){limb(g,s,[[k*.22,0],[k*.34,-k*.15]],.1,col);skin(g,k*.35,-k*.2)}torso(g,s,0,.62,.34,col);head(g,s,-.03,o.head||'hair',.18)};
torso=function(g,_s,y,w,h,c){W(g,ell(0,y,w/2,h/2),c,{k:.45,n:10,lw:.022})};
head=function(g,_s,y,kind,R=.21){const o={k:.4,n:8,lw:.022};
 if(kind=='nonla'){const r=R*1.75;W(g,ell(0,y,r,r),'#e6c678',o);for(let i=0;i<10;i++){const a=i*Math.PI/5+.2;ln(g,Math.cos(a)*r*.16,y+Math.sin(a)*r*.16,Math.cos(a)*r*.93,y+Math.sin(a)*r*.93,.013,'#8a6a34aa')}for(const q of [.45,.72]){g.strokeStyle='#8a6a3466';g.lineWidth=.012;g.beginPath();g.arc(0,y,r*q,0,7);g.stroke()}fill(g,ell(0,y,.04,.04),'#8a6a34');return}
 if(kind=='hair'){W(g,ell(0,y-.075,R*.86,R*.84),SKIN,{k:.25,n:4,lw:.018});W(g,bong8(0,y+.02,R,11,.1,2),'#4a3f45',{...o,a:.92});for(const a of [-.6,0,.6])ln(g,Math.sin(a)*R*.2,y-R*.2,Math.sin(a)*R*.8,y+R*.75,.014,'#ffffff44');return}
 const p=ell(0,y,R,R*1.1);W(g,p,kind,o);g.save();g.clip(p);W(g,box(-R*1.2,y-R*1.3,R*2.4,R*.72,.02),GLS,{k:.3,n:5,lw:.02});g.restore()};
VE.xe_may=g=>moto(g,s,.8,2,RED_);VE.xe_may_lai_phai=g=>moto(g,s,.8,2,LEAF,.4,{shirt:PLUM});
VE.xe_dap_mu_bao_hiem=g=>bike(g,s,.65,1.75,RED_,0,{head:'#eef0ee',shirt:INDIGO});VE.xe_dap_non_la=g=>bike(g,s,.65,1.75,INDIGO,0,{shirt:PLUM});
VE.xe_dap_tre_em=g=>{g.scale(.86,.86);bike(g,s,.65,1.75,OCHRE,0,{head:'hair',shirt:RED_})};
VE.nguoi_di_bo_tre_em=g=>{g.scale(.84,.84);ped(g,s,RED_);W(g,box(-.19,.02,.38,.3,.11),OCHRE,{k:.4,n:8,lw:.022});ln(g,-.1,.2,.1,.2,.018,PEN+'aa');head(g,s,-.06,'hair',.18)};
VE.xe_may_nga=g=>{g.translate(.06,-.02);g.scale(.93,.93);at2(g,.06,-.12,.5,()=>{shadow(g,s,shape([[-.2,-.95],[.25,-.9],[.36,0],[.25,.95],[-.25,.95],[-.3,0]]));for(const y of [-.68,.7]){W(g,ell(.1,y,.22,.28),DARK,{k:.4,a:.95});W(g,ell(.1,y,.12,.16),'#c6ccd2',{k:.25,n:4,lw:.02});dot(g,.1,y,.035,DARK)}
  W(g,shape([[-.2,-.62],[0,-.7],[.12,-.42],[.16,-.05],[.22,.35],[.14,.72],[-.1,.86],[-.24,.7],[-.26,.2],[-.12,-.1],[-.22,-.4]]),LEAF,{k:.6});W(g,shape([[-.29,.18],[-.16,.16],[-.1,.5],[-.14,.78],[-.27,.72]],.06),DARK,{k:.4});limb(g,s,[[-.12,-.52],[-.36,-.62],[-.4,-.44]],.05,DARK);limb(g,s,[[-.12,-.52],[.02,-.36]],.05,DARK);dot(g,-.14,-.66,.07,'#ffe9a0')});
 at2(g,1.25,-.72,.62,()=>{const b=ell(0,0,.27,.42);shadow(g,s,b);limb(g,s,[[-.12,.3],[-.2,.72],[-.12,1.04]],.16,'#55607a');limb(g,s,[[.12,.3],[.26,.64],[.5,.84]],.16,'#55607a');W(g,ell(-.1,1.12,.09,.12),DARK,{k:.3});at2(g,.56,.9,-.9,()=>W(g,ell(0,0,.09,.12),DARK,{k:.3}));limb(g,s,[[-.2,-.2],[-.5,-.4],[-.46,-.64]],.12,INDIGO);skin(g,-.45,-.71);limb(g,s,[[.2,-.18],[.46,.04],[.38,.28]],.12,INDIGO);skin(g,.37,.35);W(g,b,INDIGO,{k:.5});head(g,s,-.55,'#eef0ee',.22)})};

/* ---- cây, nhà ---- */
const GR=[['#4d8350','#8fb552','#2f6a5f'],['#6f9a3f','#b3bf55','#3f7a4e'],['#3f7d6a','#82b07c','#2c5f66'],['#b98a35','#dcb659','#8c6a35']];
const cay=(g,x,y,r,k=0)=>{const C=GR[k%4],sd=x*1.3+y*.7+k;g.save();g.translate(x,y);g.globalAlpha=.2;fill(g,bong8(r*.14,r*.17,r*.98,11,.2,sd),'#2f3560');g.globalAlpha=1;
 const V=shape([...Array(34)].map((_,i)=>{const a=i*Math.PI/17,z=r*(.93+(i%2?.045:-.035)+(rd(i,sd)-.5)*.1+(rd(i/5|0,sd,4)-.5)*.08);return [Math.cos(a)*z,Math.sin(a)*z]}));W(g,V,C[0],{k:Math.min(1.4,r),noline:1,a:.86});
 for(let i=0;i<22;i++){const a=i*2.4+sd,q=r*.78*Math.sqrt((i+.5)/22),px=Math.cos(a)*q,py=Math.sin(a)*q,lit=-(px+py)/r;loang(g,px,py,r*(.15+.13*rd(i,sd)),lit>.25?C[1]:lit<-.35?C[2]:C[i%2?0:1],.4,i+sd)}
 loang(g,-r*.33,-r*.36,r*.2,mix(C[1],'#fff8c8',.55),.45,sd);
 g.strokeStyle=PEN+'aa';g.lineWidth=Math.min(.03,r*.03);g.lineCap='round';g.save();g.setLineDash([r*.75,r*.12,r*.3,r*.1]);g.stroke(moved(V,r*.02,-r*.015));g.restore();
 for(let i=0;i<9;i++){const a=i*2.4+sd*2,q=r*.62*Math.sqrt((i+.5)/9),px=Math.cos(a)*q,py=Math.sin(a)*q;g.beginPath();g.arc(px,py,r*.14,a,a+2.1);g.stroke()}g.restore()};
VE.cay=g=>cay(g,0,0,1.75,0);tree=(g,_s,R)=>cay(g,0,0,R,0);
function mai(g,c,o={}){const w=4.5,h=5.9,p=box(-w/2,-h/2,w,h,.08);shadow(g,s,p);W(g,p,c,{k:1.4,n:34});g.save();g.clip(p);g.globalAlpha=.2;fill(g,box(0,-4,4,8,0),'#2f3560');
 for(const k of [-1,1])for(let r=0;r<6;r++)for(let j=0;j<15;j++){const x=k*(.16+r*.36),y=-h/2+j*.42+(r%2?.21:0),t=rd(j,r,k+5);g.globalAlpha=.5*Math.abs(t-.35);const q=box(k>0?x:x-.36,y,.36,.42,.06);fill(g,q,t>.5?sh(c,-.42):'#fff3dc');g.globalAlpha=.55;g.strokeStyle=sh(c,-.6);g.lineWidth=.026;g.beginPath();const X=k*(.16+(r+1)*.36);g.moveTo(X-k*.07,y);g.quadraticCurveTo(X+k*.06,y+.21,X-k*.07,y+.42);g.stroke()}
 g.globalAlpha=1;loang(g,-1.2,1.6,.8,sh(c,-.3),.2,1);loang(g,1.1,-1.2,.9,'#5d6f57',.16,2);g.restore();edge(g,p,PEN+'cc',.035);W(g,box(-.17,-h/2-.02,.34,h+.04,.08),sh(c,.22),{k:.6});for(let y=-2.6;y<2.8;y+=.5)ln(g,-.15,y,.15,y+.02,.02,PEN+'88');
 if(o.khoi){W(g,box(.75,-1.9,.8,.8,.06),'#cfa98a',{k:.7});fill(g,ell(1.15,-1.5,.2,.2),DARK);for(let i=0;i<3;i++)loang(g,1.3+i*.22,-1.85-i*.3,.17+i*.07,'#e9e6e2',.45,i)}
 if(o.cua)for(const y of [-1.3,1.2]){W(g,box(-1.75,y-.5,.95,1,.05),IVORY,{k:.5});W(g,box(-1.62,y-.37,.69,.74,.03),GLS,{k:.4});ln(g,-1.275,y-.35,-1.275,y+.35,.03,PAPER)}
 if(o.pin)pin(g,-1.9,-.9,1.4,2,2,3);if(o.bon)bon(g,1.15,1.45,.56)}
const pin=(g,x,y,w,h,nx,ny)=>{W(g,box(x,y,w,h,.05),IVORY,{k:.4});const a=(w-.1)/nx,b=(h-.1)/ny;for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)W(g,box(x+.05+i*a+.03,y+.05+j*b+.03,a-.06,b-.06,.02),'#2f528a',{k:.4,a:.92,n:7,lw:.018})};
const bon=(g,x,y,r=.95)=>{const p=ell(x,y,r,r);shadow(g,s,p);W(g,p,'#bfc9cf',{k:1});W(g,ell(x,y,r*.55,r*.55),'#dde3e4',{k:.6});dot(g,x,y,r*.14,'#7d8a94')};
const dieuhoa=(g,x,y)=>{const p=box(x-.75,y-.55,1.5,1.1,.08);shadow(g,s,p);W(g,p,'#e6e4dc',{k:.7});W(g,ell(x-.2,y,.38,.38),'#6f7c8a',{k:.5});for(let i=0;i<3;i++)ln(g,x-.2,y,x-.2+Math.cos(i*2.1)*.27,y+Math.sin(i*2.1)*.27,.08,'#e9ecec');for(let i=0;i<4;i++)ln(g,x+.36,y-.28+i*.18,x+.6,y-.28+i*.18,.03,PEN+'99')};
const chau=(g,x,y,k)=>{W(g,box(x-.48,y-.48,.96,.96,.1),'#b56b4a',{k:.5});cay(g,x,y,.44,k)};
VE.nha_nho_1=g=>mai(g,'#c45a3a',{khoi:1});VE.nha_nho_2=g=>mai(g,'#5f86a3',{cua:1});VE.nha_nho_3=g=>mai(g,'#a03c34',{khoi:1,pin:1});VE.nha_nho_4=g=>mai(g,'#a8987c',{bon:1});
function toa(g,c,f){const w=8,h=9,p=box(-w/2,-h/2,w,h,.1);g.save();g.translate(.55,.65);g.globalAlpha=.2;fill(g,p,'#2f3560');g.globalAlpha=.1;edge(g,p,'#2f3560',.3);g.restore();W(g,p,sh(c,-.14),{k:1.4,n:24});
 const q=box(-w/2+.45,-h/2+.45,w-.9,h-.9,.04);W(g,q,mix(c,PAPER,.3),{k:1.6,n:30});g.save();g.clip(q);g.globalAlpha=.22;g.fillStyle='#2f3560';g.fillRect(-4,-4.1,8,.35);g.fillRect(-3.6,-4.1,.35,9);g.globalAlpha=1;for(let i=0;i<5;i++)loang(g,-3+rd(i,c.length,1)*6,-3.5+rd(i,2,2)*7,.6+rd(i)*.6,sh(c,-.3),.13,i);g.globalAlpha=.3;for(let x=-2.4;x<3;x+=1.5)ln(g,x,-4,x+.03,4,.025,PEN);for(let y=-3;y<4;y+=1.5)ln(g,-3.5,y,3.5,y+.03,.025,PEN);g.globalAlpha=1;g.restore();
 for(let x=-3.6;x<=3.61;x+=.9)for(const y of [-h/2+.22,h/2-.22])ln(g,x,y-.13,x,y+.13,.035,PEN+'99');for(let y=-3.6;y<=3.61;y+=.9)for(const x of [-w/2+.22,w/2-.22])ln(g,x-.13,y,x+.13,y,.035,PEN+'99');f&&f()}
const pinmt=(g,x,y)=>{shadow(g,s,box(x-1.25,y-.85,2.5,1.7,.05));pin(g,x-1.25,y-.85,2.5,1.7,4,2)};
VE.toa_nha_1=g=>toa(g,'#7d9b78',()=>{pinmt(g,-1.5,-2.4);pinmt(g,1.5,-2.4);dieuhoa(g,-1.9,.6);dieuhoa(g,.1,.6);bon(g,2,2.4);chau(g,-2.6,3,0);chau(g,-1.3,3,1)});
VE.toa_nha_2=g=>toa(g,'#7693ac',()=>{bon(g,-1.9,-2.5);pinmt(g,1.5,-2.5);dieuhoa(g,-1.9,2.6);dieuhoa(g,1.9,2.6);const p=box(-2.7,-.85,5.4,1.7,.12);shadow(g,s,p);W(g,p,'#f3ead2',{k:.9});word(g,'PHỞ BÒ',0,.02,1.2,'#b5332b',4.6)});
VE.toa_nha_3=g=>toa(g,'#c27a5e',()=>{const p=box(-2.8,-3.3,2.6,2.4,.06);shadow(g,s,p);W(g,p,'#e3bd9a',{k:1});W(g,box(-1.9,-1.55,.8,.5,.03),GLS,{k:.4});pinmt(g,1.6,-2.4);bon(g,-1.8,1.6);dieuhoa(g,1.5,.8);dieuhoa(g,1.5,2.5)});
VE.toa_nha_mai_tron=g=>toa(g,'#b07a78');

/* ---- đường phố ---- */
const den=(g,d)=>at2(g,0,0,d>0?0:Math.PI,()=>{const p=box(-.1,-.09,2.4,.18,.08),q=box(1.85,-.36,1.1,.72,.3);shadow(g,s,p);shadow(g,s,q);W(g,p,'#7b8794',{k:.4});W(g,q,'#56626f',{k:.6});W(g,box(2.02,-.22,.76,.44,.2),'#ffe69a',{k:.3,a:.9})});
const de=g=>{W(g,ell(0,0,.38,.38),'#56626f',{k:.6});dot(g,0,0,.16,'#b9c2c9')};
VE.cot_den_duong=g=>{den(g,1);de(g)};VE.cot_den_hai_can=g=>{den(g,1);den(g,-1);de(g)};
const busIcon=(g,x,y,k,c,c2)=>at2(g,x,y,0,()=>{g.scale(k,k);fill(g,box(-.5,-.32,1,.58,.12),c);for(let i=0;i<4;i++)fill(g,box(-.42+i*.215,-.23,.17,.2,.03),c2);for(const q of [-.27,.27]){fill(g,ell(q,.27,.12,.12),c2);fill(g,ell(q,.27,.085,.085),c)}});
VE.tram_xe_buyt=g=>{const Y='#f2bd2e';W(g,box(-1.78,-8.23,3.4,16.46,.06),ASPH,{k:.8,noline:1,n:34});W(g,box(1.62,-8.23,2.33,16.46,.06),WALK,{k:.8,n:34});for(let y=-7.4;y<8;y+=.9)ln(g,1.7,y,3.87,y+(rd(y)-.5)*.05,.022,PEN+'55');
 seg(g,[[1.3,-8.02],[-1.62,-8.02]],.16,Y);seg(g,[[-1.62,-8.02],[-1.62,8.02]],.16,Y,[1.3,.85],'butt');seg(g,[[-1.62,8.02],[1.3,8.02]],.16,Y);const Z=[];for(let i=0;i<=16;i++)Z.push([i%2?.62:1.3,-8.02+i*16.04/16]);seg(g,Z,.16,Y);at2(g,-.52,0,-Math.PI/2,()=>word(g,'BUS',0,.05,1.75,Y));
 const p=box(2.0,-3.6,1.75,7.2,.12);shadow(g,s,p);W(g,p,'#4a7fa6',{k:.8});W(g,box(2.2,-3.38,1.35,6.76,.06),'#b5d6e6',{k:.6});for(let i=1;i<6;i++)ln(g,2.22,-3.38+i*6.76/6,3.53,-3.38+i*6.76/6,.03,PEN+'66');at2(g,2.88,0,Math.PI/2,()=>word(g,'TRẠM XE BUÝT',0,0,.86,'#1f4560',6.1));
 const b=box(1.85,4.1,2.05,2.1,.14);shadow(g,s,b);W(g,b,'#1557b0',{k:.5,a:.97});fill(g,box(2.16,4.42,1.44,1.44,.08),'#fdfbf4');busIcon(g,2.88,5.14,1.24,'#26262e','#fdfbf4')};
VE.bai_giu_xe=g=>{const p=box(-10.1,-12.1,20.2,24.2,.15);shadow(g,s,p);W(g,p,WALK,{k:1.4});const q=box(-9.6,-11.6,19.2,23.2,.1);W(g,q,ASPH,{k:1.6,n:34});g.fillStyle=ASPH;g.fillRect(-10.2,-2.9,.8,5.2);
 for(let i=0;i<9;i++){const y=-10.9+i*2.6;for(const k of [-1,1])if(!(k<0&&y>-2.95&&y<2.6))seg(g,[[k*9.4,y],[k*4.5,y]],.13,PAPER)}
 const pk=(k,i,c)=>at2(g,k*6.95,-10.9+2.6*(i+.5),k<0?Math.PI/2:-Math.PI/2,()=>car(g,s,1.9,4.4,c));pk(-1,1,PLUM);pk(-1,2,LEAF);pk(-1,6,OCHRE);pk(1,2,OCHRE);pk(1,3,INDIGO);pk(1,5,RED_);pk(1,6,IVORY);
 word(g,'BÃI GIỮ XE',0,-9.6,1.35,PAPER);at2(g,0,-1,0,()=>{seg(g,[[0,1.1],[0,-.5]],.28,PAPER,null,'butt');fill(g,shape([[0,-1.3],[.6,-.35],[-.6,-.35]],.04),PAPER)});at2(g,0,5,0,()=>{seg(g,[[0,1.1],[0,-.5]],.28,PAPER,null,'butt');fill(g,shape([[0,-1.3],[.6,-.35],[-.6,-.35]],.04),PAPER)});
 const b=box(-10.2,-2.75,.36,5.0,.08);shadow(g,s,b);fill(g,b,PAPER);for(let i=0;i<4;i++)W(g,box(-10.2,-2.75+i*1.36,.36,.68,.02),'#d0342f',{k:.3,n:5});edge(g,b,PEN,.035);const h=box(-10.6,2.15,2,2,.12);shadow(g,s,h);W(g,h,'#eadfc4',{k:.8});W(g,box(-10.25,2.5,1.3,1.3,.06),'#b4503c',{k:.6});W(g,ell(-10.02,2.2,.36,.36),DARK,{k:.4});
 const P=box(-11,-5.2,2,2,.16);shadow(g,s,P);W(g,P,'#1557b0',{k:.5,a:.97});edge(g,box(-10.86,-5.06,1.72,1.72,.1),PAPER,.08);word(g,'P',-10,-4.2,1.5,PAPER)};
VE.loi_re_vao_bai=g=>{W(g,box(-1.6,-3.95,4.65,7.9,.06),WALK,{k:.8});const p=new Path2D('M-3.1 -4.2 Q-2 -2.95 -.8 -2.95 L3.05 -2.95 L3.05 2.95 L-.8 2.95 Q-2 2.95 -3.1 4.2 Z');p.b=[-3.1,-4.2,3.05,4.2];W(g,p,ASPH,{k:1,n:22});
 for(const k of [-1,1]){g.strokeStyle=PAPER;g.lineWidth=.15;g.lineCap='round';g.beginPath();g.moveTo(-2.95,k*4.05);g.quadraticCurveTo(-2,k*2.95,-.8,k*2.95);g.lineTo(3,k*2.95);g.stroke()}seg(g,[[-2.95,-3],[-2.95,3.3]],.17,PAPER,[1,.75],'butt');word(g,'LỐI VÀO',.25,-1.3,1.02,'#ffdf73');seg(g,[[-1,.95],[1,.95]],.32,PAPER,null,'butt');fill(g,shape([[.9,.3],[2.05,.95],[.9,1.6]],.04),PAPER)};
VE.tieu_dao=g=>{const P=(a,b,d)=>{const p=new Path2D(`M${-a} ${-b} L${a} ${-b} Q${d} ${-b*.28} ${-a} ${b} Z`);p.b=[-a,-b,a,b];return p},p=P(1.45,2.45,-.35);g.lineJoin='round';g.save();g.translate(.08,.1);g.globalAlpha=.2;edge(g,p,'#2f3560',.34);g.restore();edge(g,p,PEN,.36);edge(g,p,'#f3ecda',.31);W(g,p,WALK,{k:.6});g.save();g.translate(-.27,-.42);const q=P(.86,1.6,-.3);W(g,q,'#86a850',{k:.7});g.restore();cay(g,-.66,-1.52,.42,0);cay(g,-.02,-1.76,.25,1);cay(g,-.87,-.6,.28,2)};
const vung=(r0,r1,a,b)=>{const p=new Path2D();p.arc(0,0,r1,a,b);p.arc(0,0,r0,b,a,true);p.closePath();const X=[a,b,(a+b)/2].flatMap(t=>[r0,r1].map(r=>[Math.cos(t)*r,Math.sin(t)*r]));p.b=[Math.min(...X.map(q=>q[0])),Math.min(...X.map(q=>q[1])),Math.max(...X.map(q=>q[0])),Math.max(...X.map(q=>q[1]))];return p};
VE.vong_xuyen=g=>{const d=Math.PI/180;for(let i=0;i<4;i++)at2(g,0,0,i*Math.PI/2,()=>W(g,box(-7.7,-18.6,15.4,5,.05),ASPH,{k:1,noline:1,n:16}));
 for(let i=0;i<4;i++){const a=(26+i*90)*d,b=(64+i*90)*d;W(g,vung(17.2,19.3,a,b),WALK,{k:1.4,lw:.07});arc(g,17.15,a-.005,b+.005,.32,'#f3ecda')}
 const R=ell(0,0,17.0,17.0);W(g,R,ASPH,{k:1.5,noline:1,n:40});for(let i=0;i<4;i++)arc(g,16.5,(26+i*90)*d,(64+i*90)*d,.2,PAPER);arc(g,12,0,7,.2,PAPER,[1.45,1.69]);
 for(let i=0;i<4;i++)at2(g,0,0,i*Math.PI/2,()=>{arc(g,14.4,-58*d,-32*d,.42,PAPER);const a=-59*d;at2(g,Math.cos(a)*14.4,Math.sin(a)*14.4,a,()=>fill(g,shape([[-.85,.3],[.85,.3],[0,-1.5]],.06),PAPER));for(let j=0;j<7;j++)fill(g,shape([[-7.3+j*1.07,-17.6],[-6.5+j*1.07,-17.6],[-6.9+j*1.07,-18.45]],.04),PAPER)});
 const I=ell(0,0,7,7);shadow(g,s,I);W(g,I,'#e9dfc8',{k:1.4,lw:.07});W(g,ell(0,0,6.5,6.5),'#7fa24c',{k:2.4,n:40,lw:.06});g.save();g.clip(ell(0,0,6.4,6.4));for(let i=0;i<22;i++){const a=i*2.4,r=5.6*Math.sqrt((i+.5)/22);loang(g,Math.cos(a)*r,Math.sin(a)*r,1.1+rd(i)*.8,['#a9bf5c','#5f8f52','#c9c063'][i%3],.28,i)}g.restore();
 W(g,ell(0,0,1.6,1.6),'#d9bd95',{k:1.2,lw:.06});W(g,ell(0,0,1.1,1.1),'#6ea6c4',{k:1.2,lw:.05});loang(g,-.3,-.3,.4,'#e6f4f8',.7,3);for(let i=0;i<7;i++){const a=i*Math.PI*2/7-.4;cay(g,Math.cos(a)*(i%2?4.5:3.9),Math.sin(a)*(i%2?4.5:3.9),i%2?1.15:1.5,[0,1,2,3][i%4])}for(let i=0;i<28;i++){const a=i*Math.PI/14+.1;loang(g,Math.cos(a)*5.95,Math.sin(a)*5.95,.24,[RED_,'#e7b53f',PLUM][i%3],.8,i)}};
VE.ho_lan=g=>{const p=box(-.13,-6.05,.36,12.1,.05);shadow(g,s,p);for(let y=-5.6;y<=5.7;y+=1.6)W(g,box(-.25,y-.17,.3,.34,.04),'#7d6a58',{k:.3,n:5});W(g,p,'#b4bec6',{k:.5});ln(g,.03,-5.9,.05,5.9,.035,PEN+'99');ln(g,.13,-5.9,.14,5.9,.05,'#f4f6f5cc');for(let y=-5.6;y<=5.7;y+=1.6)fill(g,ell(.03,y,.055,.055),PEN);for(const y of [-5.88,5.88])W(g,box(-.12,y-.15,.34,.3,.05),'#d0342f',{k:.3,n:4})};
VE.ruong_lua=g=>{const p=box(-6,-5.5,12,11,.12);shadow(g,s,p);W(g,p,'#a5784a',{k:1.5,n:30});
 // bốn thửa, mỗi thửa một độ chín, ngăn bằng bờ đất cong
 const X=x=>.25+Math.sin(x)*.0,Q=[[[-5.5,-5],[-.4,-5],[.1,-2.4],[-.5,.5],[-5.5,.1]],[[.1,-5],[5.5,-5],[5.5,-.9],[.05,.35],[.6,-2.3]],[[-5.5,.65],[-.6,1.05],[-.2,3.2],[-.6,5],[-5.5,5]],[[-.05,.95],[5.5,-.35],[5.5,5],[-.1,5],[.35,3.2]]],C=['#8fae3f','#d3b23f','#5f9a58','#b5bd48'];
 Q.forEach((P,n)=>{const q=shape(P,.28),c=C[n];W(g,q,c,{k:1.4,n:24,lw:.035});g.save();g.clip(q);if(n==2)for(let i=0;i<6;i++)loang(g,-5+rd(i,1,9)*4.6,1+rd(i,2,9)*4,.65,'#a9cbd6',.4,i);const [a,b,d,e]=q.b;let r=0;for(let y=b+.35;y<e;y+=.5,r++)for(let x=a+.2+(r%2)*.18;x<d;x+=.38){const t=rd(x*3,y*3,n),u=.2+.12*t;g.strokeStyle=t>.62?mix(c,'#fff3b0',.6):t>.3?sh(c,-.3):sh(c,-.5);g.globalAlpha=.75;g.lineWidth=.055;g.lineCap='round';g.beginPath();g.moveTo(x-.1,y-u);g.lineTo(x,y);g.lineTo(x+.1,y-u*.9);g.stroke()}g.restore()});
 W(g,box(-.35,5.02,.7,.42,.05),'#6ea6c4',{k:.4})};
const dai=(g,w,c)=>{const p=box(-w/2,-8,w,16,Math.min(w/2,.5));shadow(g,s,p);W(g,p,c,{k:Math.min(1,w)});return p};
const dau=(g,y0=7.72)=>{for(const y of [-y0,y0])dot(g,0,y,.2,'#f2b81e')};
VE.dai_phan_cach_be_tong=g=>{dai(g,.64,'#cfc6b2');ln(g,-.06,-7.3,-.05,7.3,.03,PEN+'88');ln(g,.1,-7.3,.1,7.3,.1,'#fffdf4aa');for(let y=-6;y<=6;y+=2)ln(g,-.28,y,.28,y+.03,.035,PEN+'aa');dau(g)};
VE.dai_phan_cach_rao_sat=g=>{dai(g,.52,'#8593a1');for(const x of [-.11,.11]){ln(g,x,-7.3,x,7.3,.09,PEN);ln(g,x,-7.3,x,7.3,.055,'#eef1f1')}for(let y=-6.4;y<=6.5;y+=1.6)dot(g,0,y,.2,'#eef1f1');dau(g)};
const co=g=>{dai(g,2.9,'#e0d6bd');const q=box(-1.12,-7.65,2.24,15.3,.35);W(g,q,'#83a64c',{k:1,n:34});g.save();g.clip(q);for(let i=0;i<16;i++)loang(g,-1+rd(i,1,4)*2,-7.4+i*.97,.5+rd(i)*.35,['#b3bf55','#5f8f52','#d0c264'][i%3],.32,i);g.restore()};
VE.dai_phan_cach_tham_co=g=>{co(g);for(let i=0;i<54;i++){const x=(rd(i,1,6)-.5)*1.9,y=-7.1+i*.265;for(const a of [-.09,0,.09])ln(g,x,y+.1,x+a,y-.12,.035,i%3?'#3f6b3acc':'#eef0b4cc')}dau(g)};
VE.dai_phan_cach_cay_xanh=g=>{co(g);[-5.5,-1.85,1.85,5.5].forEach((y,i)=>cay(g,0,y,1.3,i%3));for(const y of [-3.67,0,3.67])for(let i=0;i<5;i++)loang(g,(i-2)*.36,y+(i%2?.12:-.1),.15,[RED_,'#e7b53f',PLUM][i%3],.85,i);dau(g)};
VE.dai_phan_cach_cay_bui=g=>{co(g);for(let i=0;i<9;i++){cay(g,(i%2?1:-1)*.36,-6.4+i*1.6,.66,i%3);if(i%2)for(let j=0;j<5;j++)loang(g,.36+Math.cos(j*2.4)*.3,-6.4+i*1.6+Math.sin(j*2.4)*.3,.085,i%4==1?'#e0506a':'#f2c94a',.95,j)}dau(g)};

/* ---- đèn tín hiệu: vỏ loang, mặt đèn giữ màu chuẩn và đặc ---- */
const RED='#f5281e',YEL='#ffc21a',GRN='#19cc63';
const vo=(g,x,y,w,h,r=.35)=>{const p=box(x,y,w,h,r);shadow(g,s,p);W(g,p,'#3b3f4d',{k:1,a:.95,lw:.045});return p};
const bong=(g,x,y,c,r=.56)=>{if(c)glow(g,x,y,r*1.8,c,r);const p=ell(x,y,r,r);fill(g,ell(x,y,r+.07,r+.07),'#23252f');if(c){fill(g,p,c);g.save();g.clip(p);loang(g,x+r*.25,y+r*.3,r*.7,sh(c,-.2),.3,1);loang(g,x-r*.3,y-r*.34,r*.36,'#ffffff',.5,2);g.restore();edge(g,p,sh(c,-.4),.035)}else{W(g,p,'#4f5362',{k:.6,n:7});}};
const so=(g,x,y,w,h,t,c,z)=>{const p=box(x-w/2,y-h/2,w,h,.2);shadow(g,s,p);W(g,p,'#ded3ba',{k:.8,lw:.045});const q=box(x-w/2+.16,y-h/2+.16,w-.32,h-.32,.1);W(g,q,'#20222c',{k:.8,a:.97});word(g,t,x,y+.04,z,c)};
const doc=g=>{vo(g,-.85,-2.3,1.7,4.6);bong(g,0,-1.45,RED);bong(g,0,0);bong(g,0,1.45);so(g,0,-3.68,2.7,2.3,'15','#ff453a',1.9)};
VE.den_3_mau_doc=doc;VE.den_3_mau_ngang=g=>{vo(g,-2.3,-.85,4.6,1.7);bong(g,-1.45,0);bong(g,0,0);bong(g,1.45,0,GRN);so(g,0,-2.2,2.7,2.25,'10','#2fd873',1.9)};
VE.den_co_mui_ten=g=>{doc(g);vo(g,.98,.7,1.6,1.6,.28);const c='#2fd873';at2(g,1.74,1.5,0,()=>{g.scale(.95,.95);seg(g,[[-.32,.5],[-.32,-.12],[.1,-.12]],.24,c);fill(g,shape([[.08,-.5],[.62,-.12],[.08,.26]],.03),c)});so(g,1.83,-.36,2.1,1.75,'10',c,1.35)};
VE.den_2_mau=g=>{vo(g,-.85,-1.58,1.7,3.16);bong(g,0,-.73);bong(g,0,.73,GRN);so(g,0,-3,2.7,2.3,'10','#2fd873',1.9)};
VE.den_vang_nhay=g=>{vo(g,-.85,-.85,1.7,1.7);bong(g,0,0,YEL,.6)};
const nguoi=(g,y,c,di)=>at2(g,0,y,0,()=>{g.scale(.94,.94);fill(g,ell(0,-.58,.16,.16),c);if(di){seg(g,[[0,-.3],[.02,.08]],.24,c);seg(g,[[.02,.08],[.3,.58]],.15,c);seg(g,[[0,.08],[-.28,.58]],.15,c);seg(g,[[-.03,-.3],[-.34,-.02]],.12,c);seg(g,[[.05,-.3],[.36,-.14]],.12,c)}else{seg(g,[[0,-.28],[0,.1]],.28,c);for(const k of [-1,1]){seg(g,[[k*.07,.1],[k*.09,.58]],.14,c);seg(g,[[k*.2,-.3],[k*.24,.08]],.1,c)}}});
VE.den_nguoi_di_bo=g=>{vo(g,-.88,-1.68,1.76,3.36);for(const y of [-.78,.78])W(g,ell(0,y,.72,.72),'#20222c',{k:.5,a:.95});nguoi(g,-.78,'#5c6070',0);glow(g,0,.78,.85,GRN,.4);nguoi(g,.78,'#2fd873',1);so(g,0,-3,2.7,2.2,'10','#2fd873',1.85)};

/* ---- giá long môn ---- */
const mui=(g,x,y,c,r)=>{seg(g,[[x,y+.62],[x,y-.1]],.21,c,null,'butt');fill(g,shape([[x,y-.6],[x+.33,y-.05],[x-.33,y-.05]],.03),c);if(r){seg(g,[[x,y+.2],[x+.45,y+.2]],.2,c,null,'butt');fill(g,shape([[x+.42,y-.12],[x+.95,y+.2],[x+.42,y+.52]],.03),c)}};
const otoIcon=(g,x,y,k,c,bg)=>at2(g,x,y,0,()=>{g.scale(k,k);fill(g,shape([[-.4,-.48],[.4,-.48],[.6,0],[-.6,0]],.1),c);fill(g,shape([[-.31,-.38],[.31,-.38],[.43,-.06],[-.43,-.06]],.05),bg);fill(g,box(-.72,-.06,1.44,.46,.16),c);for(const q of [-1,1]){fill(g,box(q*.48-.14,.3,.28,.27,.08),c);fill(g,ell(q*.47,.16,.1,.1),bg)}});
const haiBanh=(g,x,y,k,c,may)=>at2(g,x,y,0,()=>{g.scale(k,k);for(const q of [-.45,.45])edge(g,ell(q,.2,.24,.24),c,may?.13:.075);if(may){seg(g,[[-.45,.12],[-.1,.14],[.16,.14],[.36,-.38],[.2,-.42]],.12,c);fill(g,shape([[-.62,-.12],[-.02,-.16],[.06,.12],[-.4,.14]],.08),c)}else{seg(g,[[-.45,.2],[-.2,-.2],[.28,-.2],[.02,.2],[-.45,.2]],.07,c);seg(g,[[.02,.2],[-.24,-.32]],.07,c);seg(g,[[-.36,-.33],[-.12,-.33]],.08,c);seg(g,[[.45,.2],[.24,-.36],[.42,-.4]],.07,c)}});
VE.gia_long_mon=g=>{for(const k of [-1,1])for(const [w,c] of [[.24,PEN],[.17,'#94a0ab']]){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(k*7,1.45);g.quadraticCurveTo(k*7,.42,k*5.8,.36);g.stroke()}
 g.save();g.translate(.15,.5);g.globalAlpha=.16;fill(g,box(-7,-.4,14,.8,.1),'#2f3560');g.restore();for(let i=0;i<14;i++){const x=-6.6+i*.943,P=[[x,i%2?-.28:.28],[x+.943,i%2?.28:-.28]];seg(g,P,.11,PEN+'cc');seg(g,P,.07,'#cfd6da')}for(const y of [-.3,.3])W(g,box(-6.9,y-.1,13.8,.2,.06),'#94a0ab',{k:.4});for(const k of [-1,1]){const p=ell(k*7,0,.72,.72);shadow(g,s,p);W(g,p,'#66717f',{k:.9});dot(g,k*7,0,.34,'#c9d0d4')}
 const bang=(x,w,c,v)=>{W(g,box(x+w/2-.09,-.8,.18,.95,.04),'#66717f',{k:.3});const p=box(x,-4,w,3.4,.16);shadow(g,s,p);W(g,p,c,{k:.6,a:.97,lw:.04});edge(g,box(x+.14,-3.86,w-.28,3.12,.1),v,.09)},B='#1557b0',K='#23222a';
 bang(-5.8,2.8,B,PAPER);mui(g,-4.4,-3.02,PAPER);otoIcon(g,-4.4,-1.45,.98,PAPER,B);bang(-2.6,2.8,B,PAPER);mui(g,-1.4,-3.05,PAPER,1);haiBanh(g,-1.2,-1.83,.8,PAPER,1);haiBanh(g,-1.2,-1.14,.8,PAPER,0);
 bang(.75,5.3,'#f7ab14',K);word(g,'GIỮ KHOẢNG CÁCH',3.4,-2.85,.82,K,4.6);word(g,'AN TOÀN',3.4,-1.75,.9,K,4.6)};
})();
