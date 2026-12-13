/* BỘ 15: Vải nỉ khâu. Mọi khối là miếng nỉ có sợi mịn và mép dày, khâu chỉ nổi chạy song song mép, có miếng vá và cúc áo.
   Đường và cỏ cũng là vải nhưng chỉ khâu cùng tông nền, để không lẫn với vạch kẻ đường. */
(()=>{
const s='felt',CORAL=P_(1),BUTTER=P_(2),MINT=P_(4),SKY=P_(3),LAV=P_(5),CREAM=P_(0),WOOD='#cfa06a',INKT='#3b3a42',GL='#4a6076',ASPH=SET.road,WALK=SET.side,WHITE='#fbf5e8',ROADTH=sh(ASPH,-.32);
const thread=c=>lum(c)>.68?'#b9604a':'#fff3da';
/* ---- chất vải ---- */
let TRON=0; // >0: không khâu (đầu, mũ: đường chỉ tròn nhìn như mặt cười)
head=(f=>(...a)=>{TRON++;f(...a);TRON--})(head);
RENDER.felt=(g,p,c,o={})=>{const [a,b,d,e]=p.b,w=d-a,h=e-b,m=Math.min(w,h),A=w*h,z=Math.max(.45,Math.min(3.2,Math.sqrt(A)/2.9)),t=Math.min(.05,.016+m*.016)*(o.k?Math.min(1.2,.6+o.k*.4):1),a0=g.globalAlpha,li=lum(c);
 fill(g,moved(p,t*.7,t),sh(c,-.44));fill(g,p,c);g.save();g.clip(p);g.lineCap='round';
 const D=sh(c,li>.7?-.13:-.24),L=sh(c,li>.7?.5:.26),n=Math.min(1500,Math.round(A/(z*z)*150)+10);
 flecks(g,p,n,(x,y,u,i)=>{const an=hash(i,a+b,7)*6.28,r=(.022+.03*u)*z,cv=(hash(i,d,8)-.5)*r;g.globalAlpha=a0*.36;g.strokeStyle=i%2?L:D;g.lineWidth=.0085*z;const X=Math.cos(an)*r,Y=Math.sin(an)*r;g.beginPath();g.moveTo(x-X,y-Y);g.quadraticCurveTo(x-Y/r*cv,y+X/r*cv,x+X,y+Y);g.stroke()});
 g.globalAlpha=a0;crescent(g,p,-t*.6,-t*.7,sh(c,-.17));crescent(g,p,t*.5,t*.6,sh(c,.2));g.restore();
 if(!o.plain&&!TRON&&m>.34){const q=Math.max(.05,Math.min(.24,m*.05)),th=o.th||thread(c);stitch(g,inset(p,q+t*.4),th,q)}};
const stitch=(g,p,c,q)=>{const d=[q*1.35,q*1.05];dashEdge(g,moved(p,q*.1,q*.14),'#00000030',q*.42,d);dashEdge(g,p,c,q*.36,d)};
const T=(g,p,c,k=1,o={})=>RENDER.felt(g,p,c,{k,...o});
const V=(g,p,c,o={})=>RENDER.felt(g,p,c,{plain:1,...o});
/* đường khâu tự do, mũi khâu chéo, miếng vá, cúc áo */
const khau=(g,x,y,X,Y,c,q=.08)=>{g.save();g.setLineDash([q*1.35,q*1.05]);ln(g,x,y,X,Y,q*.36,c);g.restore()};
const cheo=(g,x,y,X,Y,c,q=.1)=>{const L=Math.hypot(X-x,Y-y),n=Math.max(1,Math.round(L/(q*2))),ux=(X-x)/L,uy=(Y-y)/L;for(let i=0;i<n;i++){const u=(i+.5)/n*L,a=x+ux*u,b=y+uy*u;ln(g,a-ux*q*.45-uy*q,b-uy*q*.45+ux*q,a+ux*q*.45+uy*q,b+uy*q*.45-ux*q,q*.32,c)}};
const va=(g,x,y,w,h,c,r=0,q=.07)=>at2(g,x,y,r,()=>{const p=box(-w/2,-h/2,w,h,Math.min(w,h)*.08);V(g,p,c,{k:.4});const t=thread(c);for(const k of [-1,1]){cheo(g,-w/2+q,k*h/2,w/2-q,k*h/2,t,q);cheo(g,k*w/2,-h/2+q,k*w/2,h/2-q,t,q)}});
const cuc=(g,x,y,r,c='#f2d9a6')=>{fill(g,ell(x+r*.14,y+r*.2,r,r),'#00000038');fill(g,ell(x,y,r,r),c);crescent(g,ell(x,y,r,r),r*.1,r*.12,sh(c,.4));edge(g,ell(x,y,r*.72,r*.72),sh(c,-.2),r*.1);for(const k of [-1,1])ln(g,-r*.24*k+x,y-r*.24,x+r*.24*k,y+r*.24,r*.16,sh(c,-.55))};
const font=(g,t,x,y,sz,c,w=800)=>{g.font=`${w} ${sz}px "Segoe UI",Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(t,x,y)};
// chữ cỡ mét rất nhỏ: vẽ ở cỡ 100 rồi thu lại để nét không bị làm tròn
const word=(g,t,x,y,sz,c,maxW,w)=>{g.save();g.translate(x,y);g.scale(sz/100,sz/100);g.font=`${w||800} 100px "Segoe UI",Arial,sans-serif`;const m=g.measureText(t).width,q=maxW?Math.min(1,maxW/(m*sz/100)):1;g.scale(q,1);font(g,t,2.5,4,100,'#00000038',w);font(g,t,0,0,100,c,w);g.restore()};
const seg=(g,P,w,c,d,cap='round')=>{g.save();g.strokeStyle=c;g.lineWidth=w;g.lineCap=cap;g.lineJoin='round';if(d)g.setLineDash(d);g.beginPath();P.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke();g.restore()};
const arc=(g,r,a,b,w,c,d,cap='butt')=>{g.save();g.strokeStyle=c;g.lineWidth=w;g.lineCap=cap;if(d)g.setLineDash(d);g.beginPath();g.arc(0,0,r,a,b);g.stroke();g.restore()};
const at2=(g,x,y,r,f)=>{g.save();g.translate(x,y);g.rotate(r);f();g.restore()};
const peg=(g,x,y,r,c=WOOD)=>r<.09?fill(g,ell(x,y,r,r),c):cuc(g,x,y,r,c);
const glow=(g,x,y,R,c,r0)=>{for(let i=0;i<8;i++){g.globalAlpha=.06;fill(g,ell(x,y,r0+(R-r0)*(1-i/8),r0+(R-r0)*(1-i/8)),c)}g.globalAlpha=1};

/* bóng đổ co theo cỡ vật, mép mịn hơn; lốp có mép sáng theo bề rộng */
shadow=function(g,_s,p){const b=p.b,k=Math.min(1.15,Math.min(b[2]-b[0],b[3]-b[1])*.62);g.save();g.translate(.11*k,.14*k);g.globalAlpha=.17;fill(g,p,'#0b1422');g.lineJoin='round';for(let i=1;i<=7;i++){g.globalAlpha=.034;edge(g,p,'#0b1422',i*.055*k)}g.restore()};
tyre=function(g,_s,x,y,w,h,a=0){g.save();g.translate(x,y);g.rotate(a);V(g,box(-w/2,-h/2,w,h,w*.4),INKT,{k:.4});for(const k of [-1,0,1])ln(g,-w*.22,k*h*.22,w*.22,k*h*.22,.022,'#8d8a94');g.restore()};
/* đèn hậu: miếng đỏ viền kem, tách khỏi thân xe đỏ; đèn pha: cúc vàng nhạt */
const vien=(g,p,c,q=.035)=>{fill(g,moved(p,.02,.03),'#00000038');edge(g,p,'#fff3da',q*2);fill(g,p,c)};
const chay=(g,p)=>{for(const [q,a] of [[.56,.14],[.36,.22],[.18,.34]]){g.globalAlpha=a;edge(g,p,'#ff2a1f',q)}g.globalAlpha=1};
let KHONGSAU=0;lampsOf=function(g,_s,w,l,o={}){const X=w/2,Y=l/2;for(const k of [-1,1]){const f=ell(k*X*.62,-Y*.83,.165,.165),r=ell(k*X*.64,Y*.875,.17,.085);vien(g,f,'#ffe694');fill(g,ell(k*X*.62-.04,-Y*.83-.04,.05,.04),'#ffffffcc');if(KHONGSAU)continue;if(o.brake)chay(g,r);vien(g,r,o.brake?'#ff3a2c':'#a81d1a',.032);if(o.brake)ln(g,k*X*.64-.07,Y*.872,k*X*.64+.07,Y*.872,.045,'#ffe9e2')}};
rearL=function(g,_s,w,l){for(const k of [-1,1])vien(g,box(k*w*.35-.2,l/2-.2,.4,.11,.05),'#b3211c',.025)};
/* thanh đèn ưu tiên: tắt thì kính sẫm, bật thì sáng và có quầng */
let ON=false;
lightbar=function(g,_s,y,w,c2='#2f63f0'){V(g,box(-w/2-.09,y-.24,w+.18,.48,.2),'#fff8ea',{k:.5});const p=box(-w/2,y-.16,w,.32,.14);fill(g,p,'#2c2b33');
 for(const k of [-1,1]){const c=k<0?'#f0312f':c2,q=box(k<0?-w/2+.05:.03,y-.11,w/2-.08,.22,.09);if(ON){glow(g,k*w*.27,y,.78,c=='#f0312f'&&c2==c?'#ffb48a':c,.1);fill(g,q,c);ln(g,k*w*.26-.12,y-.03,k*w*.26+.12,y-.03,.06,'#ffffffdd')}else fill(g,q,k<0||c2=='#f0312f'?'#6e2a2c':'#27365f')}};
const on=f=>g=>{ON=true;f(g);ON=false};

/* ---- xe ưu tiên, xe quân sự ---- */
const congan=g=>{const bw=1.9,l=4.7,c='#2f62c4';car(g,s,1.9,l,'#f6f5f0');for(const k of [-1,1])V(g,box(k*bw*.455-.06,-l*.12,.12,l*.42,.04),c,{k:.3});V(g,box(-.5,-l*.365,1,.36,.08),c,{k:.3});word(g,'CSGT',0,-l*.365+.185,.27,'#ffffff');lightbar(g,s,l*.073,1.18)};
VE.xe_cong_an=congan;VE.xe_cong_an_bat_den=on(congan);
const cuuthuong=g=>{const bw=1.98,y=-2.7,R='#d0392f',B=shape([[-.62,y],[.62,y],[.93,y+.3],[.99,y+1],[.99,2.35],[.8,2.7],[-.8,2.7],[-.99,2.35],[-.99,y+1],[-.93,y+.3]],.4),W='#f7f6f2';shadow(g,s,B);wheels4(g,s,bw,5.4,0,[-.6,.6],.34,.84);mirrors(g,s,bw,y+1.1,W);T(g,B,W);windscreen(g,s,bw,y+.64);
 for(const k of [-1,1]){const f=ell(k*.62,y+.3,.16,.16);vien(g,f,'#ffe694');V(g,box(k*.905-.055,y+1.6,.11,3.3,.04),R,{k:.3});vien(g,ell(k*.66,2.53,.15,.075),'#b3211c',.02)}
 T(g,box(-.8,y+1.42,1.6,3.72,.3),'#ffffff',.8);{const h=shape([[-.18,.1],[.18,.1],[.18,.54],[.62,.54],[.62,.9],[.18,.9],[.18,1.34],[-.18,1.34],[-.18,.9],[-.62,.9],[-.62,.54],[-.18,.54]],.05);V(g,h,R,{k:.5});khau(g,0,.2,0,1.26,'#fff3da',.07);khau(g,-.54,.72,.54,.72,'#fff3da',.07)}lightbar(g,s,y+1.72,1.36)};
VE.xe_cuu_thuong=cuuthuong;VE.xe_cuu_thuong_bat_den=on(cuuthuong);
const cuuhoa=g=>{truck(g,s,2.5,8.4,'#c53a30',0,{fire:1,cargo:'#c53a30'});cuc(g,0,3.5,.34,'#f2d9a6');for(const k of [-1,1])for(const y of [-1.2,.4,2])T(g,box(k*.83-.17,y,.34,.95,.07),'#dba83e',.4)};
VE.xe_cuu_hoa=cuuhoa;VE.xe_cuu_hoa_bat_den=on(cuuhoa);
VE.xe_quan_su=g=>{const G='#7b8a56',D='#67784a',w=2.26,l=6.8,y=-3.4,yb=-1.35,hb=4.75;shadow(g,s,box(-w/2,y,w,l,.3));wheels4(g,s,w,l,0,[-.68,.38,.7],.38,.92);mirrors(g,s,w,y+.62,INKT,.3);fill(g,box(-.65,y+1.7,1.3,.5,.05),'#2c2b33');cab(g,s,w,y,1.85,G);
 T(g,ell(0,y+1.28,.4,.4),INKT,.7);fill(g,ell(0,y+1.28,.17,.17),'#a7b389');const B=box(-w/2,yb,w,hb,.36);T(g,B,D);g.save();g.clip(B);for(let i=1;i<6;i++){const q=yb+hb*i/6;ln(g,-w/2,q,w/2,q,.07,sh(D,-.25));khau(g,-w/2+.2,q-.1,w/2-.2,q-.1,'#e4dfb8',.08)}g.restore();for(const [x,y,w2,h2,c,r] of [[-.45,.0,.8,.7,'#8f8a56',.1],[.5,1.1,.75,.8,'#56653c',-.12],[-.4,2.5,.85,.65,'#9a8458',-.06]])va(g,x,y,w2,h2,c,r);for(const k of [-1,1])for(let i=0;i<6;i++)peg(g,k*(w/2-.13),yb+.42+i*.79,.06,'#d9cfae');rearL(g,s,w,l)};

/* ---- container: gốc = tâm đầu kéo dài 6,2 m; chốt kéo tại KP ---- */
const KP=1.75;
function chassis(g,y0,a){fill(g,box(-.62,y0,1.24,3.1-y0,.18),'#4a525e');for(const k of [-1,1]){tyre(g,s,k*.98,1.35,.42,.92);tyre(g,s,k*.98,2.4,.42,.92);tyre(g,s,k*1.02,-2.1,.38,.95,a)}}
function trailer(g,L,c,ang,hi){at2(g,0,KP,ang,()=>{const y0=-1.2,w=2.4,B=box(-w/2,y0,w,L,.26);shadow(g,s,B);for(const k of [-1,1])for(let i=0;i<(L>10?3:2);i++)tyre(g,s,k*1.08,y0+L-1.15-i*1.12,.4,.95);T(g,B,c);
  const n=Math.round(L/.5);for(let i=1;i<n;i++){const q=y0+L*i/n;ln(g,-.92,q+.02,.92,q+.02,.07,sh(c,-.22));ln(g,-.92,q-.045,.92,q-.045,.035,sh(c,.28))}
  for(const k of [-1,1])for(const q of [y0+.2,y0+L-.2])peg(g,k*1.0,q,.1,hi);cuc(g,0,0,.28,'#f2d9a6');va(g,.42,y0+L*.62,.8,.95,hi,.09);ln(g,0,y0+L-.55,0,y0+L-.1,.05,sh(c,-.4));rearL(g,s,w,2*(y0+L))})}
function hoses(g,y){for(const [x,c] of [[-.22,'#d0392f'],[0,'#dba83e'],[.22,'#5c8cc0']]){g.strokeStyle=c;g.lineWidth=.07;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x*2.4,y+.45,x,y+1);g.stroke()}}
function dauBang(g,L){const c=L>10?SKY:CORAL,h=2.35;shadow(g,s,box(-1.15,-3.1,2.3,h,.4));chassis(g,-1.1,0);for(const k of [-1,1])T(g,box(k*.82-.2,-.6,.4,.8,.14),'#c9d0d6',.5);mirrors(g,s,2.3,-2.5,INKT,.3);cab(g,s,2.3,-3.1,h,c);T(g,box(-.5,-2.02,1,.26,.12),sh(c,.35),.5);hoses(g,-.72);trailer(g,L,L>10?'#c9784a':MINT,0,L>10?SKY:BUTTER)}
VE.container_dau_bang_40=g=>dauBang(g,12.4);VE.container_dau_bang_20=g=>dauBang(g,7);
function dauMy(g,L,a,ang){const c='#b8453a';shadow(g,s,box(-1.05,-3.1,2.1,3.3,.5));chassis(g,-1.5,a);
 // ca-pô dài, chắn bùn phình, đèn pha tròn
 for(const k of [-1,1]){T(g,shape([[k*.5,-2.95],[k*.98,-2.85],[k*1.14,-2.3],[k*1.12,-1.62],[k*.5,-1.5]],.28),sh(c,-.08),.8)}
 T(g,shape([[-.56,-3.1],[.56,-3.1],[.72,-2.3],[.76,-1.3],[-.76,-1.3],[-.72,-2.3]],.24),c);fill(g,box(-.34,-3.06,.68,.14,.07),'#eef0ee');for(const k of [-1,1]){ln(g,k*.3,-2.75,k*.4,-1.6,.05,sh(c,-.2));vien(g,ell(k*.82,-2.72,.15,.15),'#ffe694')}
 mirrors(g,s,2.0,-1.15,INKT,.3);T(g,box(-1,-1.5,2,1.75,.34),c);glass(g,s,shape([[-.86,-1.2],[-.5,-1.4],[0,-1.46],[.5,-1.4],[.86,-1.2],[.78,-.86],[0,-.95],[-.78,-.86]],.09));T(g,box(-.78,-.72,1.56,.84,.24),sh(c,.16),.7);for(let i=-2;i<=2;i++)fill(g,ell(i*.28,-.62,.055,.055),'#fff3c9');
 for(const k of [-1,1]){T(g,ell(k*1.04,-.02,.17,.17),'#d5dbe0',.6);fill(g,ell(k*1.04,-.02,.085,.085),'#2c2b33')} // ống xả
 hoses(g,.28);trailer(g,L,'#e4ddcf',ang,CORAL)}
VE.container_dau_my_40=g=>dauMy(g,12.4,0,0);VE.container_dau_my_re=g=>dauMy(g,7,.38,-.6);

/* ---- trạng thái xe ---- */
VE.o_to_mo_cua=g=>{const c=CORAL,hx=-.9,hy=-.42;at2(g,hx,hy,1.13,()=>{const p=box(-.1,0,.22,1.2,.1);shadow(g,s,p);T(g,p,c,.7);fill(g,box(-.02,.16,.1,.86,.05),GL);fill(g,ell(-.07,.98,.03,.07),WHITE)});car(g,s,1.9,4.4,c);
 const o=shape([[-.95,-.38],[-.74,-.34],[-.74,.6],[-.95,.64]],.06);fill(g,o,'#2a333e');T(g,box(-.8,-.02,.2,.5,.1),WOOD,.5)};

/* ---- hai bánh và người ---- */
VE.xe_dap_tre_em=g=>{g.scale(.86,.86);bike(g,s,.65,1.75,BUTTER,0,{head:'hair',shirt:CORAL})};
VE.xe_dap_mu_bao_hiem=g=>bike(g,s,.65,1.75,CORAL,0,{head:'#f7f6f2',shirt:MINT});
VE.xe_dap_non_la=g=>bike(g,s,.65,1.75,SKY,0,{shirt:LAV});
VE.nguoi_di_bo_tre_em=g=>{g.scale(.84,.84);const G=ell(0,.14,.21,.17);ped(g,s,CORAL,{head:'hair'});T(g,G,BUTTER,.5);head(g,s,-.05,'hair',.18)};
VE.xe_may_nga=g=>{// xe nằm nghiêng: thấy hông xe, hai bánh tròn; người nằm sấp bên cạnh
 g.translate(.06,-.02);g.scale(.93,.93);at2(g,.06,-.12,.5,()=>{const all=shape([[-.2,-.95],[.25,-.9],[.36,0],[.25,.95],[-.25,.95],[-.3,0]]);shadow(g,s,all);for(const y of [-.68,.7]){T(g,ell(.1,y,.22,.27),INKT,.5);T(g,ell(.1,y,.11,.14),'#d5dbe0',.4);fill(g,ell(.1,y,.035,.045),INKT)}
  T(g,shape([[-.2,-.62],[0,-.7],[.12,-.42],[.16,-.05],[.22,.35],[.14,.72],[-.1,.86],[-.24,.7],[-.26,.2],[-.12,-.1],[-.22,-.4]]),MINT,.6);T(g,shape([[-.29,.18],[-.16,.16],[-.1,.5],[-.14,.78],[-.27,.72]],.06),'#3b3a42',.4);limb(g,s,[[-.12,-.52],[-.36,-.62],[-.4,-.44]],.07,INKT);limb(g,s,[[-.12,-.52],[.02,-.36]],.06,INKT);fill(g,ell(-.14,-.66,.06,.08),'#fff3c9');fill(g,box(-.16,.8,.14,.06,.03),'#d0392f')});
 at2(g,1.25,-.72,.62,()=>{const body=ell(0,0,.27,.42);limb(g,s,[[-.12,.3],[-.2,.72],[-.12,1.06]],.17,'#4d5a72');limb(g,s,[[.12,.3],[.26,.64],[.5,.86]],.17,'#4d5a72');fill(g,ell(-.1,1.12,.09,.12),INKT);at2(g,.56,.9,-.9,()=>fill(g,ell(0,0,.09,.12),INKT));
  shadow(g,s,body);limb(g,s,[[-.2,-.2],[-.5,-.4],[-.46,-.66]],.13,SKY);fill(g,ell(-.45,-.72,.07,.07),SKIN);limb(g,s,[[.2,-.18],[.46,.04],[.38,.3]],.13,SKY);fill(g,ell(.37,.35,.07,.07),SKIN);T(g,body,SKY,.7);head(g,s,-.55,'#f7f6f2',.22)})};

/* ---- cảnh quan ---- */
const cay=(g,x,y,r,k=0)=>at2(g,x,y,k*.7,()=>{const c=['#4f8f5c','#5f9a58','#7c9a4c'][k%3],B=(R,n,q)=>shape([...Array(n*2)].map((_,i)=>{const a=i*Math.PI/n+.2,z=R*(i%2?1-q:1+q*.6);return [Math.cos(a)*z,Math.sin(a)*z]})),p=B(r,9,.08);shadow(g,s,p);T(g,p,sh(c,-.12),r,r<.5?{plain:1}:{});if(r<.5){V(g,B(r*.55,6,.08),sh(c,.2));return}
 g.save();g.rotate(.35);T(g,B(r*.7,7,.09),c,r*.7);g.rotate(.4);V(g,B(r*.42,6,.1),sh(c,.2),{k:r*.6});for(let i=0;i<6;i++){const a=i*Math.PI/3;khau(g,Math.cos(a)*r*.1,Math.sin(a)*r*.1,Math.cos(a)*r*.33,Math.sin(a)*r*.33,'#e9f0c4',r*.05)}g.restore();cuc(g,0,0,r*.1,'#d8a86a')});
VE.cay=g=>cay(g,0,0,1.75,0);
function mai(g,c,o={}){const w=4.5,h=5.9,p=box(-w/2,-h/2,w,h,.5);shadow(g,s,p);T(g,p,sh(c,-.12),1.5);g.save();g.clip(box(-w/2+.17,-h/2+.17,w-.34,h-.34,.4));for(const k of [-1,1])for(let r=3;r>=0;r--){const x1=.62+r*.52,cc=sh(c,(k<0?.1:-.1)+(r%2?.07:0)),P=[[0,-3.2]],n=9;for(let i=0;i<n;i++){const y=-3.1+i*6.2/n+(r%2?.34:0);for(let q=0;q<=6;q++){const a=-Math.PI/2+q*Math.PI/6;P.push([k*(x1-.17+Math.cos(a)*.17),y+.344+Math.sin(a)*.344])}}P.push([0,3.2]);const b=shape(P,.01);fill(g,moved(b,k*.05,.05),sh(c,-.42));V(g,b,cc,{k:.5});khau(g,k*(x1-.27),-2.7,k*(x1-.27),2.7,'#fff3da',.075)}g.restore();T(g,box(-.17,-h/2+.12,.34,h-.24,.17),sh(c,.22),.8);
 if(o.khoi){T(g,box(.75,-1.9,.8,.8,.16),'#f0e4d0',.7);fill(g,ell(1.15,-1.5,.2,.2),'#59616e')}
 if(o.cua)for(const y of [-1.3,1.2]){T(g,box(-1.75,y-.5,.95,1,.16),WHITE,.6);T(g,box(-1.62,y-.37,.69,.74,.1),GL,.6)}
 if(o.pin){T(g,box(-1.9,-.9,1.45,2,.12),WHITE,.5);for(let i=0;i<2;i++)for(let j=0;j<3;j++)T(g,box(-1.8+i*.65,-.8+j*.62,.58,.54,.06),'#3f5f93',.4)}
 if(o.va)va(g,-1.1,-1.3,1.05,1.2,o.va,.1,.1);if(o.bon){T(g,ell(1.1,1.45,.58,.58),'#e3e8ea',.8);T(g,ell(1.1,1.45,.2,.2),'#c5cdd2',.5)}}
VE.nha_nho_1=g=>mai(g,CORAL,{khoi:1});VE.nha_nho_2=g=>mai(g,SKY,{cua:1});VE.nha_nho_3=g=>mai(g,'#a8443c',{khoi:1,pin:1});VE.nha_nho_4=g=>mai(g,'#b59a74',{bon:1,va:SKY});
const dieuhoa=(g,x,y)=>{const p=box(x-.75,y-.55,1.5,1.1,.2);shadow(g,s,p);T(g,p,WHITE,.9);T(g,ell(x-.2,y,.38,.38),'#8b97a5',.5);for(let i=0;i<3;i++)ln(g,x-.2,y,x-.2+Math.cos(i*2.1)*.28,y+Math.sin(i*2.1)*.28,.1,'#e6eaec');ln(g,x+.42,y-.28,x+.42,y+.28,.07,'#b9c2ca')};
const pinmt=(g,x,y)=>{const p=box(x-1.25,y-.85,2.5,1.7,.16);shadow(g,s,p);T(g,p,WHITE,.7);for(let i=0;i<4;i++)for(let j=0;j<2;j++)T(g,box(x-1.14+i*.58,y-.73+j*.75,.52,.69,.07),'#3f5f93',.45)};
const bon=(g,x,y)=>{const p=ell(x,y,.95,.95);shadow(g,s,p);T(g,p,'#e3e8ea',1.4);T(g,ell(x,y,.5,.5),'#f3f5f5',.9);fill(g,ell(x,y,.14,.14),'#9aa5af')};
const chau=(g,x,y)=>{T(g,box(x-.5,y-.5,1,1,.25),WOOD,.7);cay(g,x,y,.36,1)};
function toa(g,c,f){const w=8,h=9,p=box(-w/2,-h/2,w,h,.8);g.save();g.translate(.5,.6);g.globalAlpha=.2;fill(g,p,'#0b1422');for(let i=1;i<=5;i++){g.globalAlpha=.035;edge(g,p,'#0b1422',i*.09)}g.restore();T(g,p,sh(c,-.06),1.6);
 const q=box(-w/2+.5,-h/2+.5,w-1,h-1,.5);T(g,q,sh(c,.2),1);crescent(g,q,.12,.16,sh(c,-.22)); // sàn mái thấp hơn lan can
 f&&f()}
VE.toa_nha_1=g=>toa(g,'#7f9a76',()=>{pinmt(g,-1.5,-2.4);pinmt(g,1.5,-2.4);dieuhoa(g,-1.9,.9);dieuhoa(g,.1,.9);bon(g,2,2.5);chau(g,-2.6,3.1);chau(g,-1.3,3.1)});
VE.toa_nha_2=g=>toa(g,'#6f8fb0',()=>{bon(g,-1.9,-2.5);pinmt(g,1.5,-2.5);dieuhoa(g,-1.9,2.7);dieuhoa(g,1.9,2.7);const p=box(-2.7,-.85,5.4,1.7,.45);shadow(g,s,p);T(g,p,WHITE,1.1);word(g,'PHỞ BÒ',0,.02,1.15,'#b8392e',4.6)});
VE.toa_nha_3=g=>toa(g,'#c07c62',()=>{const p=box(-2.8,-3.3,2.6,2.4,.35);shadow(g,s,p);T(g,p,'#f3dcc6',1.2);T(g,box(-1.9,-1.6,.8,.5,.12),GL,.6);pinmt(g,1.6,-2.4);bon(g,-1.8,1.7);dieuhoa(g,1.5,.9);dieuhoa(g,1.5,2.6)});
VE.toa_nha_mai_tron=g=>toa(g,'#a98083');
const den=(g,d)=>{const p=box(-.1,-.1,2.75,.2,.1);at2(g,0,0,d>0?0:Math.PI,()=>{shadow(g,s,p);V(g,p,'#8f8c98');const q=box(1.85,-.36,1.1,.72,.34);shadow(g,s,q);T(g,q,'#5b6675',.7);fill(g,box(2.0,-.22,.8,.44,.22),'#fff1bd');fill(g,box(2.1,-.14,.35,.13,.06),'#fffdf0')})};
VE.cot_den_duong=g=>{den(g,1);T(g,ell(0,0,.38,.38),'#5b6675',.8);peg(g,0,0,.17)};
VE.cot_den_hai_can=g=>{den(g,1);den(g,-1);T(g,ell(0,0,.38,.38),'#5b6675',.8);peg(g,0,0,.17)};
const busIcon=(g,x,y,k,c,c2)=>at2(g,x,y,0,()=>{g.scale(k,k);fill(g,box(-.5,-.32,1,.58,.12),c);for(let i=0;i<4;i++)fill(g,box(-.42+i*.215,-.23,.17,.2,.03),c2);for(const q of [-.27,.27]){fill(g,ell(q,.27,.12,.12),c2);fill(g,ell(q,.27,.085,.085),c)}});
VE.tram_xe_buyt=g=>{const Y='#ffc83d',S='#e9b02c';T(g,box(-1.9,-8.2,3.6,16.4,.25),ASPH,1,{th:ROADTH});T(g,box(1.65,-8.2,2.35,16.4,.25),WALK,1,{th:sh(WALK,-.28)});for(let y=-7.2;y<8;y+=.9)ln(g,1.9,y,3.75,y,.035,sh(WALK,-.14));V(g,box(1.56,-8.15,.22,16.3,.08),WHITE,{k:.3});
 seg(g,[[1.25,-7.75],[-1.5,-7.75]],.16,Y);seg(g,[[-1.5,-7.75],[-1.5,7.75]],.16,Y,[1.3,.85],'butt');seg(g,[[-1.5,7.75],[1.25,7.75]],.16,Y);const Z=[];for(let i=0;i<=16;i++)Z.push([i%2?.6:1.25,-7.75+i*15.5/16]);seg(g,Z,.16,Y);
 at2(g,-.55,0,-Math.PI/2,()=>word(g,'BUS',0,.05,1.7,Y));
 const p=box(2.0,-3.6,1.75,7.2,.4);shadow(g,s,p);T(g,p,SKY,1.1);const q=box(2.2,-3.35,1.35,6.7,.28);T(g,q,'#c9dbe6',.8);for(let i=1;i<6;i++)ln(g,2.28,-3.35+i*6.7/6,3.47,-3.35+i*6.7/6,.05,'#a3bccb');at2(g,2.88,0,Math.PI/2,()=>word(g,'TRẠM XE BUÝT',0,0,.84,'#24506f',6));
 const b=box(1.85,4.1,2.1,2.1,.35);shadow(g,s,b);fill(g,b,'#1c5cb8');edge(g,box(1.95,4.2,1.9,1.9,.28),WHITE,.07);fill(g,box(2.2,4.45,1.4,1.4,.16),WHITE);busIcon(g,2.9,5.15,1.2,INKT,WHITE)};
VE.bai_giu_xe=g=>{const p=box(-10.1,-12.1,20.2,24.2,.7);shadow(g,s,p);V(g,p,WALK,{k:1.4});T(g,box(-9.7,-11.7,19.4,23.4,.45),ASPH,1,{th:ROADTH});g.fillStyle=ASPH;g.fillRect(-10.2,-2.9,.8,5.2);
 const ys=[...Array(9)].map((_,i)=>-10.9+i*2.6);for(const y of ys)for(const k of [-1,1])if(!(k<0&&y>-2.95&&y<2.6))seg(g,[[k*9.4,y],[k*4.5,y]],.13,WHITE);
 const pk=(k,i,c)=>at2(g,k*6.95,-10.9+2.6*(i+.5),k<0?Math.PI/2:-Math.PI/2,()=>car(g,s,1.9,4.4,c));pk(-1,1,LAV);pk(-1,2,MINT);pk(-1,6,BUTTER);pk(1,2,BUTTER);pk(1,3,SKY);pk(1,5,CORAL);pk(1,6,CREAM);
 word(g,'BÃI GIỮ XE',0,-9.6,1.35,WHITE);for(const [y,r] of [[-1,0],[5,0]])at2(g,0,y,r,()=>{seg(g,[[0,1.1],[0,-.5]],.28,'#ffffffcc',null,'butt');fill(g,shape([[0,-1.3],[.6,-.35],[-.6,-.35]],.06),'#ffffffcc')});
 const b=box(-10.2,-2.75,.36,5.0,.18);shadow(g,s,b);fill(g,b,WHITE);g.save();g.clip(b);for(let i=0;i<4;i++){g.fillStyle='#d0392f';g.fillRect(-10.3,-2.75+i*1.36,.7,.68)}g.restore();const q=box(-10.6,2.15,2,2,.4);shadow(g,s,q);T(g,q,WHITE,1);T(g,box(-10.25,2.5,1.3,1.3,.25),CORAL,.8);T(g,ell(-10.02,2.2,.36,.36),INKT,.6);
 const P=box(-11,-5.2,2,2,.4);shadow(g,s,P);fill(g,P,'#1c5cb8');edge(g,box(-10.88,-5.08,1.76,1.76,.32),WHITE,.09);word(g,'P',-10,-4.2,1.5,WHITE)};
VE.loi_re_vao_bai=g=>{T(g,box(-1.6,-3.95,4.65,7.9,.2),WALK,1,{th:sh(WALK,-.28)});const p=new Path2D('M-3.1 -4.2 Q-2 -2.95 -.8 -2.95 L3.05 -2.95 L3.05 2.95 L-.8 2.95 Q-2 2.95 -3.1 4.2 Z');p.b=[-3.1,-4.2,3.05,4.2];V(g,p,ASPH);for(const k of [-1,1])khau(g,-.7,k*2.66,2.85,k*2.66,ROADTH,.13);khau(g,2.86,-2.5,2.86,2.5,ROADTH,.13);for(const k of [-1,1]){g.strokeStyle='#fbf6ea';g.lineWidth=.16;g.lineCap='round';g.beginPath();g.moveTo(-2.95,k*4.05);g.quadraticCurveTo(-2,k*2.95,-.8,k*2.95);g.lineTo(3,k*2.95);g.stroke()}
 seg(g,[[-2.95,-3],[-2.95,3.3]],.17,WHITE,[1,.75],'butt');word(g,'LỐI VÀO',.3,-1.3,1.15,'#ffd35a');seg(g,[[-1,.95],[1,.95]],.32,WHITE,null,'butt');fill(g,shape([[.9,.3],[2.05,.95],[.9,1.6]],.06),WHITE)};
VE.tieu_dao=g=>{const P=(a,b,d)=>{const p=new Path2D(`M${-a} ${-b} L${a} ${-b} Q${d} ${-b*.28} ${-a} ${b} Z`);p.b=[-a,-b,a,b];return p};const p=P(1.5,2.5,-.35);g.lineJoin='round';g.save();g.translate(.06,.09);g.globalAlpha=.25;edge(g,p,'#0b1422',.36);g.restore();edge(g,p,'#fbf5e8',.36);V(g,p,WALK);
 const lech=(a,b,d,q)=>{const C=[[-a,-b],[a,-b]];for(let i=1;i<=24;i++){const u=i/24,v=1-u;C.push([v*v*a+2*v*u*d+u*u*-a,v*v*-b+2*v*u*-b*.28+u*u*b])}const n=C.length;return C.map((c,i)=>{const A=C[(i+n-1)%n],B=C[(i+1)%n],N=(p,r)=>{const L=Math.hypot(r[0]-p[0],r[1]-p[1])||1;return [-(r[1]-p[1])/L,(r[0]-p[0])/L]},m=N(A,c),o=N(c,B),k=Math.min(2.2,1/Math.max(.2,1+m[0]*o[0]+m[1]*o[1]));return [c[0]+(m[0]+o[0])*q*k,c[1]+(m[1]+o[1])*q*k]})};
 const dk=(pts,c,q)=>{const z=new Path2D();pts.forEach((c,i)=>i?z.lineTo(...c):z.moveTo(...c));z.closePath();dashEdge(g,z,c,q*.4,[q*1.35,q*1.05])};dk(lech(1.5,2.5,-.35,.0),'#b9604a',.12);
 g.save();g.translate(-.3,-.5);const q=P(.84,1.5,-.3);V(g,q,'#86a565');dk(lech(.84,1.5,-.3,.09),'#e9f0c4',.08);g.restore();cay(g,-.72,-1.55,.4,0);cay(g,-.1,-1.74,.22,2);cay(g,-.92,-.72,.24,1)};
VE.vong_xuyen=g=>{const d=Math.PI/180;for(let i=0;i<4;i++){const a=(26+i*90)*d,b=(64+i*90)*d;arc(g,18.25,a,b,2.1,WALK);arc(g,18.9,a+.02,b-.02,.12,sh(WALK,-.28),[.5,.4]);arc(g,17.2,a-.005,b+.005,.34,'#fbf6ea')}
 V(g,ell(0,0,17.05,17.05),ASPH,{k:1});for(let i=0;i<4;i++)arc(g,16.05,(27+i*90)*d,(63+i*90)*d,.1,ROADTH,[.5,.4]);for(let i=0;i<4;i++)arc(g,16.5,(26+i*90)*d,(64+i*90)*d,.2,WHITE);arc(g,12,0,7,.18,WHITE,[1.45,1.69]);
 for(let i=0;i<4;i++)at2(g,0,0,i*Math.PI/2,()=>{arc(g,14.4,-58*d,-32*d,.42,WHITE);const a=-59*d;at2(g,Math.cos(a)*14.4,Math.sin(a)*14.4,a,()=>fill(g,shape([[-.85,.3],[.85,.3],[0,-1.5]],.1),WHITE));for(let j=0;j<7;j++)fill(g,shape([[-7.3+j*1.07,-17.65],[-6.5+j*1.07,-17.65],[-6.9+j*1.07,-18.5]],.06),WHITE)});
 const I=ell(0,0,7,7);shadow(g,s,I);T(g,I,'#f6efdf',2);T(g,ell(0,0,6.5,6.5),'#86a565',2.4);T(g,ell(0,0,4.9,4.9),'#a0b878',1.6);cuc(g,0,0,1.7,'#e8c06a');
 for(let i=0;i<7;i++){const a=i*Math.PI*2/7-.4;cay(g,Math.cos(a)*(i%2?4.4:3.9),Math.sin(a)*(i%2?4.4:3.9),i%2?1.0:1.35,i)}for(let i=0;i<14;i++){const a=i*Math.PI/7+.2;peg(g,Math.cos(a)*5.72,Math.sin(a)*5.72,.28,[CORAL,BUTTER,LAV][i%3])}};
VE.ho_lan=g=>{const p=box(-.13,-6.05,.36,12.1,.12);shadow(g,s,p);for(let y=-5.6;y<=5.7;y+=1.6)V(g,box(-.24,y-.16,.36,.32,.06),WOOD,{k:.3});V(g,p,'#cfd0d2',{k:.5});ln(g,.05,-5.85,.05,5.85,.06,'#98a5b0');for(let y=-5.6;y<=5.7;y+=1.6){fill(g,ell(.05,y,.07,.07),'#7c8996')}for(const y of [-5.85,5.85])fill(g,box(-.1,y-.12,.3,.24,.08),CORAL)};
VE.ruong_lua=g=>{const p=box(-6,-5.5,12,11,.5);shadow(g,s,p);T(g,p,'#a97f55',1.4);const X=[-5.45,-1.75,1.85,5.45],Y=[-4.95,-.1,4.95],C=['#8fae58','#c2ac4c','#7a9a55','#a9b85a','#6f9463','#d0b04e'];
 for(let i=0;i<3;i++)for(let j=0;j<2;j++){const c=C[i+j*3],x=X[i],y=Y[j],w=X[i+1]-x,h=Y[j+1]-y;V(g,box(x,y,w,h,.1),c,{k:1});for(let r=0;r<5;r++)for(let q=0;q<5;q++){const a=x+.5+q*(w-1)/4+(r%2?.12:-.12),b=y+.62+r*(h-1.15)/4,k=(i+j)%2?'#fff0b8':'#e6efbe';for(const z of [-.2,0,.2])ln(g,a,b+.2,a+z,b-.2+Math.abs(z)*.5,.065,k)}}
 for(const x of [X[1],X[2]])cheo(g,x,Y[0],x,Y[2],'#fff3da',.16);cheo(g,X[0],Y[1],X[3],Y[1],'#fff3da',.16)};
const dai=(g,w,c)=>{const p=box(-w/2,-8,w,16,Math.min(w/2,.75));shadow(g,s,p);T(g,p,c,Math.min(1,w));return p};
const dau=(g,y0=7.75)=>{for(const y of [-y0,y0])T(g,ell(0,y,.2,.2),'#ffc83d',.5)};
VE.dai_phan_cach_be_tong=g=>{dai(g,.62,'#e4dac6');khau(g,0,-7.3,0,7.3,'#b9604a',.1);for(let y=-6;y<=6;y+=2)ln(g,-.24,y,.24,y,.05,'#c4bba8');dau(g,7.72)};
VE.dai_phan_cach_rao_sat=g=>{dai(g,.5,'#7f8794');ln(g,-.1,-7.3,-.1,7.3,.07,'#f2f5f7');ln(g,.1,-7.3,.1,7.3,.07,'#f2f5f7');for(let y=-6.4;y<=6.5;y+=1.6)T(g,ell(0,y,.2,.2),WHITE,.45);dau(g,7.72)};
const co=g=>{dai(g,2.9,'#f1e9d8');const q=box(-1.12,-7.65,2.24,15.3,.5);T(g,q,'#86a565',1,{th:'#e9f0c4'});return q};
VE.dai_phan_cach_tham_co=g=>{co(g);for(let i=0;i<30;i++){const x=((i*7)%5-2)*.4,y=-6.9+i*.47;for(const a of [-.16,0,.16])ln(g,x,y+.14,x+a,y-.1,.07,i%2?'#c9d79a':'#5f8048')}dau(g)};
VE.dai_phan_cach_cay_xanh=g=>{co(g);[-5.5,-1.85,1.85,5.5].forEach((y,i)=>cay(g,0,y,1.25,i));for(const y of [-3.67,0,3.67])for(const k of [-1,1])peg(g,k*.4,y,.16,k<0?CORAL:BUTTER);dau(g)};
VE.dai_phan_cach_cay_bui=g=>{co(g);for(let i=0;i<9;i++)cay(g,(i%2?1:-1)*.36,-6.4+i*1.6,.58,i);for(let i=0;i<8;i++)peg(g,(i%2?1:-1)*.62,-5.6+i*1.6,.13,[CORAL,LAV,BUTTER][i%3]);dau(g)};

/* ---- đèn tín hiệu ---- */
const RED='#ff3b30',YEL='#ffc21a',GRN='#25c95f',HS='#45434e';
const vo=(g,x,y,w,h,r=.5)=>{const p=box(x,y,w,h,r);shadow(g,s,p);T(g,p,HS,1.1);return p};
const bong=(g,x,y,c,r=.56)=>{if(c)glow(g,x,y,r*1.75,c,r);fill(g,ell(x,y,r+.07,r+.07),'#2c343f');const p=ell(x,y,r,r);if(c){V(g,p,c,{k:.3});const z=ell(x,y,r*.8,r*.8);dashEdge(g,z,sh(c,.7),.045,[.13,.1]);fill(g,ell(x-r*.3,y-r*.32,r*.22,r*.15),'#ffffffd9')}else{V(g,p,'#33323a',{k:.3});crescent(g,p,.06,.07,'#2a323c');fill(g,ell(x-r*.34,y-r*.36,r*.2,r*.14),'#5d6877')}};
const so=(g,x,y,w,h,t,c,z)=>{const p=box(x-w/2,y-h/2,w,h,Math.min(.55,h*.25));shadow(g,s,p);T(g,p,CREAM,1.1);const q=box(x-w/2+.16,y-h/2+.16,w-.32,h-.32,Math.min(.42,h*.2));fill(g,q,'#272e38');word(g,t,x,y+.04,z,c)};
const doc=g=>{vo(g,-.85,-2.3,1.7,4.6,.6);bong(g,0,-1.45,RED);bong(g,0,0);bong(g,0,1.45);so(g,0,-3.68,2.7,2.3,'15',RED,1.85)};
VE.den_3_mau_doc=doc;
VE.den_3_mau_ngang=g=>{vo(g,-2.3,-.85,4.6,1.7,.6);bong(g,-1.45,0);bong(g,0,0);bong(g,1.45,0,GRN);so(g,0,-2.2,2.7,2.25,'10',GRN,1.85)};
const re=(g,x,y,k,c)=>at2(g,x,y,0,()=>{g.scale(k,k);seg(g,[[-.32,.5],[-.32,-.12],[.1,-.12]],.24,c);fill(g,shape([[.08,-.5],[.62,-.12],[.08,.26]],.05),c)});
VE.den_co_mui_ten=g=>{doc(g);vo(g,.98,.7,1.6,1.6,.45);re(g,1.74,1.5,.92,GRN);so(g,1.83,-.36,2.1,1.75,'10',GRN,1.35)};
VE.den_2_mau=g=>{vo(g,-.85,-1.58,1.7,3.16,.6);bong(g,0,-.73);bong(g,0,.73,GRN);so(g,0,-3,2.7,2.3,'10',GRN,1.85)};
VE.den_vang_nhay=g=>{vo(g,-.85,-.85,1.7,1.7,.55);bong(g,0,0,YEL,.6)};
const nguoi=(g,y,c,di)=>at2(g,0,y,0,()=>{g.scale(.94,.94);fill(g,ell(0,-.58,.16,.16),c);if(di){seg(g,[[0,-.3],[.02,.08]],.24,c);seg(g,[[.02,.08],[.3,.58]],.15,c);seg(g,[[.0,.08],[-.28,.58]],.15,c);seg(g,[[-.03,-.3],[-.34,-.02]],.12,c);seg(g,[[.05,-.3],[.36,-.14]],.12,c)}else{seg(g,[[0,-.28],[0,.1]],.28,c);for(const k of [-1,1]){seg(g,[[k*.07,.1],[k*.09,.58]],.14,c);seg(g,[[k*.2,-.3],[k*.24,.08]],.1,c)}}});
VE.den_nguoi_di_bo=g=>{vo(g,-.88,-1.68,1.76,3.36,.6);for(const y of [-.78,.78])fill(g,ell(0,y,.72,.72),'#2c343f');nguoi(g,-.78,'#566170',0);glow(g,0,.78,.85,GRN,.4);nguoi(g,.78,GRN,1);so(g,0,-3,2.7,2.2,'10',GRN,1.8)};

/* ---- giá long môn ---- */
const mui=(g,x,y,c,r)=>{seg(g,[[x,y+.62],[x,y-.1]],.21,c,null,'butt');fill(g,shape([[x,y-.6],[x+.33,y-.05],[x-.33,y-.05]],.04),c);if(r){seg(g,[[x,y+.2],[x+.45,y+.2]],.2,c,null,'butt');fill(g,shape([[x+.42,y-.12],[x+.95,y+.2],[x+.42,y+.52]],.04),c)}};
const otoIcon=(g,x,y,k,c,bg)=>at2(g,x,y,0,()=>{g.scale(k,k);fill(g,shape([[-.4,-.48],[.4,-.48],[.6,0],[-.6,0]],.1),c);fill(g,shape([[-.31,-.38],[.31,-.38],[.43,-.06],[-.43,-.06]],.05),bg);fill(g,box(-.72,-.06,1.44,.46,.16),c);for(const q of [-1,1]){fill(g,box(q*.48-.14,.3,.28,.27,.08),c);fill(g,ell(q*.47,.16,.1,.1),bg)}});
const haiBanh=(g,x,y,k,c,may)=>at2(g,x,y,0,()=>{g.scale(k,k);for(const q of [-.45,.45])edge(g,ell(q,.2,.24,.24),c,may?.13:.075);if(may){seg(g,[[-.45,.12],[-.1,.14],[.16,.14],[.36,-.38],[.2,-.42]],.12,c);fill(g,shape([[-.62,-.12],[-.02,-.16],[.06,.12],[-.4,.14]],.08),c)}else{seg(g,[[-.45,.2],[-.2,-.2],[.28,-.2],[.02,.2],[-.45,.2]],.07,c);seg(g,[[.02,.2],[-.24,-.32]],.07,c);seg(g,[[-.36,-.33],[-.12,-.33]],.08,c);seg(g,[[.45,.2],[.24,-.36],[.42,-.4]],.07,c)}});
VE.gia_long_mon=g=>{const ST='#8f8c98';for(const k of [-1,1]){g.strokeStyle='#8794a3';g.lineWidth=.2;g.lineCap='round';g.beginPath();g.moveTo(k*7,1.45);g.quadraticCurveTo(k*7,.42,k*5.8,.36);g.stroke()}
 const b=box(-7,-.4,14,.8,.2);g.save();g.translate(.15,.5);g.globalAlpha=.14;fill(g,b,'#0b1422');g.restore();for(let i=0;i<14;i++){const x=-6.6+i*.943;seg(g,[[x,i%2?-.28:.28],[x+.943,i%2?.28:-.28]],.1,'#c8d0d8')}for(const y of [-.3,.3])T(g,box(-6.9,y-.1,13.8,.2,.1),ST,.5);
 for(const k of [-1,1]){const p=ell(k*7,0,.72,.72);shadow(g,s,p);T(g,p,'#6a6874',1.1);peg(g,k*7,0,.34)}
 const bang=(x,w,c)=>{fill(g,box(x+w/2-.09,-.8,.18,.95,.08),'#7c8996');const p=box(x,-4,w,3.4,.38);shadow(g,s,p);V(g,p,c);return p};
 bang(-5.8,2.8,'#1d5fc0');edge(g,box(-5.66,-3.86,2.52,3.12,.28),WHITE,.1);mui(g,-4.4,-3.02,WHITE);otoIcon(g,-4.4,-1.45,.98,WHITE,'#1d5fc0');
 bang(-2.6,2.8,'#1d5fc0');edge(g,box(-2.46,-3.86,2.52,3.12,.28),WHITE,.1);mui(g,-1.4,-3.05,WHITE,1);haiBanh(g,-1.2,-1.83,.8,WHITE,1);haiBanh(g,-1.2,-1.14,.8,WHITE,0);
 bang(.75,5.3,'#ffb81f');edge(g,box(.9,-3.85,5,3.1,.26),INKT,.09);word(g,'GIỮ KHOẢNG CÁCH',3.4,-2.85,.82,INKT,4.6);word(g,'AN TOÀN',3.4,-1.75,.9,INKT,4.6)};

/* ---- mặc định chỉnh lại ---- */
VE.xe_dap_tre_em=(f=>g=>{f(g);g.save();g.scale(.86,.86);T(g,box(-.15,.3,.3,.26,.07),SKY,.4,{plain:1});khau(g,-.09,.43,.09,.43,'#fff3da',.045);g.restore()})(VE.xe_dap_tre_em);
VE.xe_tai=(f=>g=>{f(g);va(g,-.4,1.9,.85,.8,CORAL,.1);va(g,.48,.2,.65,.7,BUTTER,-.12)})(VE.xe_tai);
VE.xe_ban_tai=(f=>g=>{KHONGSAU=1;f(g);KHONGSAU=0;for(const k of [-1,1])vien(g,box(k*.6-.2,2.45,.4,.1,.05),'#a81d1a',.028)})(VE.xe_ban_tai);
const haumay=f=>g=>{f(g);vien(g,box(-.11,.81,.22,.09,.04),'#b3211c',.022)};VE.xe_may=haumay(VE.xe_may);VE.xe_may_lai_phai=haumay(VE.xe_may_lai_phai);
})();
