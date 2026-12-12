/* BỘ 14: Kẹo thạch. Khối trong, rìa đậm lòng sáng, vệt bóng mềm. Bố cục cảnh quan dùng chung khung với bộ 2, chất liệu và nhà, cây, xe thùng vẽ riêng. */
(()=>{
const s='jelly',CREAM=P_(0),CORAL=P_(1),BUTTER=P_(2),SKY=P_(3),MINT=P_(4),LAV=P_(5),WOOD='#ffcf5e',INKT='#3c4a78',GL='#3f78ad',ASPH='#66719a',WALK='#e6e0f5',WHITE='#ffffff';
/* chất thạch: k = độ dày rìa. Vệt bóng chạy dọc cạnh trái, mờ hai đầu, dài theo vật nên không đè đèn pha */
RENDER.jelly=(g,p,c,o={})=>{const k=o.k||1,[a,b,d,e]=p.b,w=d-a,h=e-b,m=Math.min(w,h),big=m>.5,q=g.createLinearGradient(a,b,a+w*.75,e);q.addColorStop(0,sh(c,-.04));q.addColorStop(.45,sh(c,.2));q.addColorStop(1,sh(c,.42));g.save();g.globalAlpha=.95;fill(g,p,q);g.globalAlpha=1;g.clip(p);
 const R=Math.min(.34,m*.2)*k;for(const [W,A] of [[1.7,.1],[1.1,.13],[.6,.18],[.25,.34]]){g.globalAlpha=A;edge(g,p,sh(c,-.38),R*W)}g.globalAlpha=.38;crescent(g,p,-R*.22,-R*.24,'#ffffff');g.globalAlpha=1;
 if(m>.16){const V=h>=w,L=Math.max(w,h),t0=V?b:a,G=V?g.createLinearGradient(0,b+L*.16,0,b+L*.84):g.createLinearGradient(a+L*.16,0,a+L*.84,0);G.addColorStop(0,'#ffffff00');G.addColorStop(.25,'#ffffffb8');G.addColorStop(.7,'#ffffff70');G.addColorStop(1,'#ffffff00');const z=Math.min(.16,m*.1),off=Math.min(.24,m*.17);
  if(L/m>1.25)fill(g,V?box(a+off,b+L*.16,z,L*.68,z/2):box(a+L*.16,b+off,L*.68,z,z/2),G);else{g.save();g.translate(a+w*.33,b+h*.27);g.rotate(-.6);const S=Math.min(m,2.6);fill(g,ell(0,0,S*.15,S*.07),'#ffffffd0');g.restore();if(big)fill(g,ell(a+w*.2,b+h*.43,S*.035,S*.045),'#ffffffb0')}}
 g.restore()};
const T=(g,p,c,k=1)=>RENDER.jelly(g,p,c,{k});
const font=(g,t,x,y,sz,c,w=800)=>{g.font=`${w} ${sz}px "Segoe UI",Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(t,x,y)};
// chữ cỡ mét rất nhỏ: vẽ ở cỡ 100 rồi thu lại để nét không bị làm tròn
const word=(g,t,x,y,sz,c,maxW,w)=>{g.save();g.translate(x,y);g.scale(sz/100,sz/100);g.font=`${w||800} 100px "Segoe UI",Arial,sans-serif`;const m=g.measureText(t).width,q=maxW?Math.min(1,maxW/(m*sz/100)):1;g.scale(q,1);font(g,t,0,0,100,c,w);g.restore()};
const seg=(g,P,w,c,d,cap='round')=>{g.save();g.strokeStyle=c;g.lineWidth=w;g.lineCap=cap;g.lineJoin='round';if(d)g.setLineDash(d);g.beginPath();P.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke();g.restore()};
const arc=(g,r,a,b,w,c,d,cap='butt')=>{g.save();g.strokeStyle=c;g.lineWidth=w;g.lineCap=cap;if(d)g.setLineDash(d);g.beginPath();g.arc(0,0,r,a,b);g.stroke();g.restore()};
const at2=(g,x,y,r,f)=>{g.save();g.translate(x,y);g.rotate(r);f();g.restore()};
const peg=(g,x,y,r,c=WOOD)=>T(g,ell(x,y,r,r),c,Math.min(1,r*2.2));
const glow=(g,x,y,R,c,r0)=>{for(let i=0;i<8;i++){g.globalAlpha=.06;fill(g,ell(x,y,r0+(R-r0)*(1-i/8),r0+(R-r0)*(1-i/8)),c)}g.globalAlpha=1};

/* bóng đổ co theo cỡ vật, mép mịn hơn; lốp có mép sáng theo bề rộng */
shadow=function(g,_s,p){const b=p.b,k=Math.min(1.15,Math.min(b[2]-b[0],b[3]-b[1])*.62);if(b[3]-b[1]==2&&Math.abs(b[2]-b[0]-.56)<1e-6)p=ell(0,.1,.24,.86);g.save();g.translate(.11*k,.14*k);g.globalAlpha=.17;fill(g,p,'#27305c');g.lineJoin='round';for(let i=1;i<=7;i++){g.globalAlpha=.034;edge(g,p,'#27305c',i*.055*k)}g.restore()};
tyre=function(g,_s,x,y,w,h,a=0){g.save();g.translate(x,y);g.rotate(a);const p=box(-w/2,-h/2,w,h,w*.48);fill(g,p,'#2e3964');crescent(g,p,w*.14,w*.1,'#7482b8');g.restore()};
/* thanh đèn ưu tiên: tắt thì kính sẫm, bật thì sáng và có quầng */
let ON=false;
lightbar=function(g,_s,y,w,c2='#2f63f0'){const fire=c2=='#f0312f',b=box(-w/2-.09,y-.25,w+.18,.5,.25);fill(g,b,'#ffffff');edge(g,b,'#aebbd6',.03);const p=box(-w/2,y-.16,w,.32,.16);fill(g,p,'#2e3964');for(const k of [-1,1]){const c=k<0?'#f0312f':c2,q=box(k<0?-w/2+.05:.03,y-.12,w/2-.08,.24,.12);if(ON){glow(g,k*w*.27,y,.78,fire?'#ffe9b0':c,.1);if(fire)glow(g,k*w*.27,y,.5,'#ffffff',.1);fill(g,q,c);ln(g,k*w*.26-.13,y-.03,k*w*.26+.13,y-.03,.07,'#ffffff')}else{fill(g,q,k<0||fire?'#7c3145':'#33437d');ln(g,k*w*.26-.12,y-.05,k*w*.26+.1,y-.05,.035,'#ffffff55')}}};
const on=f=>g=>{ON=true;f(g);ON=false};

/* ---- xe ưu tiên, xe quân sự ---- */
const congan=g=>{const bw=1.9,l=4.7,c='#2f62c4';car(g,s,1.9,l,'#f6f5f0');for(const k of [-1,1])fill(g,box(k*bw*.462-.055,-l*.12,.11,l*.42,.05),c);fill(g,box(-.5,-l*.4,1,.24,.12),c);lightbar(g,s,l*.04,1.18)};
VE.xe_cong_an=congan;VE.xe_cong_an_bat_den=on(congan);
const cuuthuong=g=>{const bw=1.98,y=-2.7,R='#e2483f',B=shape([[-.62,y],[.62,y],[.93,y+.3],[.99,y+1],[.99,2.35],[.8,2.7],[-.8,2.7],[-.99,2.35],[-.99,y+1],[-.93,y+.3]],.4),W='#f7f6f2';shadow(g,s,B);wheels4(g,s,bw,5.4,0,[-.6,.6],.34,.84);mirrors(g,s,bw,y+1.1,W);T(g,B,W);windscreen(g,s,bw,y+.64);
 for(const k of [-1,1]){const f=ell(k*.62,y+.3,.16,.16);fill(g,f,'#fff3c9');edge(g,f,'#e3ded2',.04);fill(g,box(k*.9-.05,y+1.6,.1,3.3,.05),R);lampRear(g,k*.64,2.5,.18,.085)}
 T(g,box(-.8,y+1.42,1.6,3.72,.3),'#ffffff',.8);fill(g,box(-.17,.1,.34,1.24,.1),R);fill(g,box(-.62,.55,1.24,.34,.1),R);lightbar(g,s,y+1.72,1.36)};
VE.xe_cuu_thuong=cuuthuong;VE.xe_cuu_thuong_bat_den=on(cuuthuong);
const cuuhoa=g=>{truck(g,s,2.5,8.4,'#dd4a40',0,{fire:1,cargo:'#dd4a40'});T(g,ell(0,3.45,.36,.36),'#f7f1e5',.8);fill(g,ell(0,3.45,.13,.13),INKT);for(const k of [-1,1])for(const y of [-1.2,.4,2])T(g,box(k*.83-.16,y,.32,.9,.1),'#e6766a',.5)};
VE.xe_cuu_hoa=cuuhoa;VE.xe_cuu_hoa_bat_den=on(cuuhoa);
VE.xe_quan_su=g=>{const G='#7fa14a',D='#628a3a',w=2.26,l=6.8,y=-3.4,yb=-1.35,hb=4.75;shadow(g,s,box(-w/2,y,w,l,.3));wheels4(g,s,w,l,0,[-.68,.38,.7],.38,.92);mirrors(g,s,w,y+.62,INKT,.3);fill(g,box(-.65,y+1.7,1.3,.5,.05),'#2b333b');cab(g,s,w,y,1.85,G);
 T(g,ell(0,y+1.28,.4,.4),INKT,.7);fill(g,ell(0,y+1.28,.17,.17),'#a7b389');const B=box(-w/2,yb,w,hb,.36);T(g,B,D);g.save();g.clip(B);for(let i=1;i<6;i++){const q=yb+hb*i/6;ln(g,-w/2,q,w/2,q,.13,sh(D,-.18));ln(g,-w/2,q-.08,w/2,q-.08,.04,sh(D,.28))}ln(g,0,yb+.15,0,yb+hb-.15,.05,sh(D,-.18));g.restore();for(const k of [-1,1])for(let i=0;i<6;i++)peg(g,k*(w/2-.13),yb+.42+i*.79,.06,'#d9cfae');rearL(g,s,w,l)};

/* ---- container: gốc = tâm đầu kéo dài 6,2 m; chốt kéo tại KP ---- */
const KP=1.75;
function chassis(g,y0,a){fill(g,box(-.62,y0,1.24,3.1-y0,.18),'#4a525e');for(const k of [-1,1]){tyre(g,s,k*.98,1.35,.42,.92);tyre(g,s,k*.98,2.4,.42,.92);tyre(g,s,k*1.02,-2.1,.38,.95,a)}}
function trailer(g,L,c,ang,hi){at2(g,0,KP,ang,()=>{const y0=-1.2,w=2.4,B=box(-w/2,y0,w,L,.26);shadow(g,s,B);for(const k of [-1,1])for(let i=0;i<(L>10?3:2);i++)tyre(g,s,k*1.08,y0+L-1.15-i*1.12,.4,.95);T(g,B,c);
  const n=Math.round(L/.5);for(let i=1;i<n;i++){const q=y0+L*i/n;ln(g,-.9,q+.03,.9,q+.03,.1,sh(c,-.15));ln(g,-.9,q-.055,.9,q-.055,.05,sh(c,.32))}
  for(const k of [-1,1])for(const q of [y0+.2,y0+L-.2])peg(g,k*1.0,q,.1,hi);T(g,ell(0,0,.3,.3),WOOD,.6);fill(g,ell(0,0,.1,.1),sh(WOOD,-.35));ln(g,0,y0+L-.5,0,y0+L-.1,.05,sh(c,-.3));rearL(g,s,w,2*(y0+L))})}
function hoses(g,y){for(const [x,c] of [[-.22,'#e2483f'],[0,'#f5c869'],[.22,'#82b1dc']]){g.strokeStyle=c;g.lineWidth=.07;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x*2.4,y+.45,x,y+1);g.stroke()}}
function dauBang(g,L,tc){const c=CORAL,h=2.35;shadow(g,s,box(-1.15,-3.1,2.3,h,.4));chassis(g,-1.1,0);for(const k of [-1,1])T(g,box(k*.82-.2,-.6,.4,.8,.14),'#c9d0d6',.5);mirrors(g,s,2.3,-2.5,INKT,.3);cab(g,s,2.3,-3.1,h,c);T(g,box(-.5,-2.02,1,.26,.12),sh(c,.35),.5);hoses(g,-.72);trailer(g,L,tc,0)}
VE.container_dau_bang_40=g=>dauBang(g,12.4);VE.container_dau_bang_20=g=>dauBang(g,7);
function dauMy(g,L,a,ang){const c='#ff5548';shadow(g,s,box(-1.05,-3.1,2.1,3.3,.5));chassis(g,-1.5,a);
 // ca-pô dài, chắn bùn phình, đèn pha tròn
 for(const k of [-1,1]){T(g,shape([[k*.5,-2.95],[k*.98,-2.85],[k*1.14,-2.3],[k*1.12,-1.62],[k*.5,-1.5]],.28),sh(c,-.08),.8)}
 T(g,shape([[-.56,-3.1],[.56,-3.1],[.72,-2.3],[.76,-1.3],[-.76,-1.3],[-.72,-2.3]],.24),c);fill(g,box(-.34,-3.06,.68,.14,.07),'#eef0ee');for(const k of [-1,1]){ln(g,k*.3,-2.75,k*.4,-1.6,.05,sh(c,-.2));const f=ell(k*.82,-2.72,.16,.16);fill(g,f,'#fff3c9');edge(g,f,'#fff',.05)}
 mirrors(g,s,2.0,-1.15,INKT,.3);T(g,box(-1,-1.5,2,1.75,.34),c);glass(g,s,shape([[-.86,-1.2],[-.5,-1.4],[0,-1.46],[.5,-1.4],[.86,-1.2],[.78,-.86],[0,-.95],[-.78,-.86]],.09));T(g,box(-.78,-.72,1.56,.84,.24),sh(c,.16),.7);for(let i=-2;i<=2;i++)fill(g,ell(i*.28,-.62,.055,.055),'#fff3c9');
 for(const k of [-1,1]){T(g,ell(k*1.04,-.02,.17,.17),'#d5dbe0',.6);fill(g,ell(k*1.04,-.02,.085,.085),'#2b333b')} // ống xả
 hoses(g,.28);trailer(g,L,'#e9ecec',ang,'#f5c869')}
VE.container_dau_my_40=g=>dauMy(g,12.4,0,0);VE.container_dau_my_re=g=>dauMy(g,7,.38,-.6);

/* ---- trạng thái xe ---- */
VE.o_to_mo_cua=g=>{const c=CORAL,hx=-.9,hy=-.42;at2(g,hx,hy,1.13,()=>{const p=box(-.1,0,.22,1.2,.1);shadow(g,s,p);T(g,p,c,.7);fill(g,box(-.02,.16,.1,.86,.05),GL);fill(g,ell(-.07,.98,.03,.07),WHITE)});car(g,s,1.9,4.4,c);
 const o=shape([[-.95,-.38],[-.74,-.34],[-.74,.6],[-.95,.64]],.06);fill(g,o,'#2a333e');T(g,box(-.8,-.02,.2,.5,.1),WOOD,.5)};

/* ---- hai bánh và người ---- */
VE.xe_dap_tre_em=g=>{g.scale(.86,.86);bike(g,s,.65,1.75,BUTTER,0,{head:'hair',shirt:CORAL})};
VE.xe_dap_mu_bao_hiem=g=>bike(g,s,.65,1.75,CORAL,0,{head:'#f7f6f2',shirt:MINT});
VE.xe_dap_non_la=g=>bike(g,s,.65,1.75,SKY,0,{shirt:LAV});
VE.nguoi_di_bo_tre_em=g=>{g.scale(.84,.84);const G=ell(0,.14,.21,.17);ped(g,s,CORAL,{head:'hair'});T(g,G,BUTTER,.5);ln(g,-.08,.2,.08,.2,.035,sh(BUTTER,-.3));head(g,s,-.05,'hair',.18)};
VE.xe_may_nga=g=>{// xe nằm nghiêng: thấy hông xe, hai bánh tròn; người nằm sấp bên cạnh
 g.translate(.06,-.02);g.scale(.93,.93);at2(g,.06,-.12,.5,()=>{const all=shape([[-.2,-.95],[.25,-.9],[.36,0],[.25,.95],[-.25,.95],[-.3,0]]);shadow(g,s,all);for(const y of [-.68,.7]){T(g,ell(.1,y,.22,.27),INKT,.5);T(g,ell(.1,y,.11,.14),'#d5dbe0',.4);fill(g,ell(.1,y,.035,.045),INKT)}
  T(g,shape([[-.2,-.62],[0,-.7],[.12,-.42],[.16,-.05],[.22,.35],[.14,.72],[-.1,.86],[-.24,.7],[-.26,.2],[-.12,-.1],[-.22,-.4]]),MINT,.6);T(g,shape([[-.29,.18],[-.16,.16],[-.1,.5],[-.14,.78],[-.27,.72]],.06),'#39424f',.4);limb(g,s,[[-.12,-.52],[-.36,-.62],[-.4,-.44]],.07,INKT);limb(g,s,[[-.12,-.52],[.02,-.36]],.06,INKT);fill(g,ell(-.14,-.66,.06,.08),'#fff3c9');fill(g,box(-.16,.8,.14,.06,.03),'#e2483f')});
 at2(g,1.25,-.72,.62,()=>{const body=ell(0,0,.27,.42);limb(g,s,[[-.12,.3],[-.2,.72],[-.12,1.06]],.17,'#4b586f');limb(g,s,[[.12,.3],[.26,.64],[.5,.86]],.17,'#4b586f');fill(g,ell(-.1,1.12,.09,.12),INKT);at2(g,.56,.9,-.9,()=>fill(g,ell(0,0,.09,.12),INKT));
  shadow(g,s,body);limb(g,s,[[-.2,-.2],[-.5,-.4],[-.46,-.66]],.13,SKY);fill(g,ell(-.45,-.72,.07,.07),SKIN);limb(g,s,[[.2,-.18],[.46,.04],[.38,.3]],.13,SKY);fill(g,ell(.37,.35,.07,.07),SKIN);T(g,body,SKY,.7);head(g,s,-.55,'#f7f6f2',.22)})};

/* ---- cảnh quan ---- */
const cay=(g,x,y,r,k=0)=>at2(g,x,y,0,()=>{const c=['#2fb56e','#4cc765','#7fcf4a'][k%3],n=r>.9?7:5;shadow(g,s,ell(0,0,r*.95,r*.95));fill(g,ell(0,0,r*.7,r*.7),sh(c,-.2));for(let i=0;i<n;i++){const a=i*Math.PI*2/n+.5;T(g,ell(Math.cos(a)*r*.55,Math.sin(a)*r*.55,r*.44,r*.44),i%2?c:sh(c,.14),Math.min(1.6,r))}T(g,ell(-r*.04,-r*.04,r*.5,r*.5),sh(c,.3),Math.min(1.6,r))});
VE.cay=g=>cay(g,0,0,1.75,0);
function mai(g,c,o={}){const w=4.5,h=5.9,p=box(-w/2,-h/2,w,h,.5);shadow(g,s,p);T(g,p,c,1.5);g.save();g.clip(p);g.globalAlpha=.1;g.fillStyle='#1a2433';g.fillRect(.0,-4,4,8);g.globalAlpha=1;
 for(const k of [-1,1])for(let r=0;r<4;r++)for(let y=-h/2+(r%2?.5:.15);y<h/2;y+=.7){const x=k*(.52+r*.47);g.strokeStyle=sh(c,k<0?-.15:-.24);g.lineWidth=.065;g.lineCap='round';g.beginPath();g.ellipse(x-k*.02,y,.3,.3,0,k>0?-1.25:Math.PI-1.25,k>0?1.25:Math.PI+1.25);g.stroke()}g.restore();T(g,box(-.17,-h/2+.12,.34,h-.24,.17),sh(c,.3),.8);
 if(o.khoi){T(g,box(.75,-1.9,.8,.8,.16),'#f0e4d0',.7);fill(g,ell(1.15,-1.5,.2,.2),'#59616e')}
 if(o.cua)for(const y of [-1.3,1.2]){T(g,box(-1.75,y-.5,.95,1,.16),WHITE,.6);T(g,box(-1.62,y-.37,.69,.74,.1),GL,.6)}
 if(o.pin){T(g,box(-1.9,-.9,1.45,2,.12),WHITE,.5);for(let i=0;i<2;i++)for(let j=0;j<3;j++)T(g,box(-1.8+i*.65,-.8+j*.62,.58,.54,.06),'#4a6fa5',.4)}
 if(o.bon){T(g,ell(1.1,1.45,.58,.58),'#e3e8ea',.8);T(g,ell(1.1,1.45,.2,.2),'#c5cdd2',.5)}}
VE.nha_nho_1=g=>mai(g,CORAL,{khoi:1});VE.nha_nho_2=g=>mai(g,SKY,{cua:1});VE.nha_nho_3=g=>mai(g,'#d7796f',{khoi:1,pin:1});VE.nha_nho_4=g=>mai(g,'#d9cbb4',{bon:1});
const dieuhoa=(g,x,y)=>{const p=box(x-.75,y-.55,1.5,1.1,.2);shadow(g,s,p);T(g,p,WHITE,.9);T(g,ell(x-.2,y,.38,.38),'#8b97a5',.5);for(let i=0;i<3;i++)ln(g,x-.2,y,x-.2+Math.cos(i*2.1)*.28,y+Math.sin(i*2.1)*.28,.1,'#e6eaec');ln(g,x+.42,y-.28,x+.42,y+.28,.07,'#b9c2ca')};
const pinmt=(g,x,y)=>{const p=box(x-1.25,y-.85,2.5,1.7,.16);shadow(g,s,p);T(g,p,WHITE,.7);for(let i=0;i<4;i++)for(let j=0;j<2;j++)T(g,box(x-1.14+i*.58,y-.73+j*.75,.52,.69,.07),'#4a6fa5',.45)};
const bon=(g,x,y)=>{const p=ell(x,y,.95,.95);shadow(g,s,p);T(g,p,'#e3e8ea',1.4);T(g,ell(x,y,.5,.5),'#f3f5f5',.9);fill(g,ell(x,y,.14,.14),'#9aa5af')};
const chau=(g,x,y)=>{T(g,box(x-.5,y-.5,1,1,.25),WOOD,.7);cay(g,x,y,.36,1)};
function toa(g,c,f){const w=8,h=9,p=box(-w/2,-h/2,w,h,.8);g.save();g.translate(.5,.6);g.globalAlpha=.2;fill(g,p,'#27305c');for(let i=1;i<=5;i++){g.globalAlpha=.035;edge(g,p,'#27305c',i*.09)}g.restore();T(g,p,sh(c,-.06),1.6);
 const q=box(-w/2+.5,-h/2+.5,w-1,h-1,.5);fill(g,q,sh(c,.42));g.save();g.clip(q);for(const [W,A] of [[1.5,.1],[.9,.14],[.4,.2]]){g.globalAlpha=A;edge(g,q,sh(c,-.15),W)}g.restore();crescent(g,q,.12,.15,sh(c,-.2)); // sàn mái thấp hơn lan can
 for(let x=-3;x<=3.01;x+=1.2)for(const y of [-h/2+.25,h/2-.25])peg(g,x,y,.17,['#ffffff',CORAL,BUTTER][Math.round(Math.abs(x+y)*5)%3]);for(let y=-3.6;y<=3.7;y+=1.2)for(const x of [-w/2+.25,w/2-.25])peg(g,x,y,.17,['#ffffff',CORAL,BUTTER][Math.round(Math.abs(x+y)*5)%3]);f&&f()}
VE.toa_nha_1=g=>toa(g,'#3fcf8e',()=>{pinmt(g,-1.5,-2.4);pinmt(g,1.5,-2.4);dieuhoa(g,-1.9,.9);dieuhoa(g,.1,.9);bon(g,2,2.5);chau(g,-2.6,3.1);chau(g,-1.3,3.1)});
VE.toa_nha_2=g=>toa(g,'#5aa2ff',()=>{bon(g,-1.9,-2.5);pinmt(g,1.5,-2.5);dieuhoa(g,-1.9,2.7);dieuhoa(g,1.9,2.7);const p=box(-2.7,-.85,5.4,1.7,.45);shadow(g,s,p);T(g,p,WHITE,1.1);word(g,'PHỞ BÒ',0,.02,1.15,'#d24a3e',4.6)});
VE.toa_nha_3=g=>toa(g,'#ff9a5c',()=>{const p=box(-2.8,-3.3,2.6,2.4,.35);shadow(g,s,p);T(g,p,'#f3dcc6',1.2);T(g,box(-1.9,-1.6,.8,.5,.12),GL,.6);pinmt(g,1.6,-2.4);bon(g,-1.8,1.7);dieuhoa(g,1.5,.9);dieuhoa(g,1.5,2.6)});
VE.toa_nha_mai_tron=g=>toa(g,'#c58aff');
const den=(g,d)=>{const p=box(-.1,-.1,2.75,.2,.1);at2(g,0,0,d>0?0:Math.PI,()=>{shadow(g,s,p);T(g,p,'#9aa6b4',.5);const q=box(1.85,-.36,1.1,.72,.34);shadow(g,s,q);T(g,q,'#5b6675',.7);fill(g,box(2.0,-.22,.8,.44,.22),'#fff1bd');fill(g,box(2.1,-.14,.35,.13,.06),'#fffdf0')})};
VE.cot_den_duong=g=>{den(g,1);T(g,ell(0,0,.38,.38),'#5b6675',.8);peg(g,0,0,.17)};
VE.cot_den_hai_can=g=>{den(g,1);den(g,-1);T(g,ell(0,0,.38,.38),'#5b6675',.8);peg(g,0,0,.17)};
const busIcon=(g,x,y,k,c,c2)=>at2(g,x,y,0,()=>{g.scale(k,k);fill(g,box(-.5,-.32,1,.58,.12),c);for(let i=0;i<4;i++)fill(g,box(-.42+i*.215,-.23,.17,.2,.03),c2);for(const q of [-.27,.27]){fill(g,ell(q,.27,.12,.12),c2);fill(g,ell(q,.27,.085,.085),c)}});
VE.tram_xe_buyt=g=>{const Y='#ffd23f';T(g,box(-1.8,-8.2,3.6,16.4,.3),ASPH,.5);fill(g,box(-1.8,-8.2,3.5,16.4,.3),ASPH);fill(g,box(1.65,-8.1,2.3,16.2,.3),WALK);for(let y=-7.2;y<8;y+=.9)ln(g,1.75,y,3.85,y,.035,'#cbbfa9');fill(g,box(1.6,-8.1,.2,16.2,.1),'#fbf6ea');
 seg(g,[[1.35,-8.05],[-1.65,-8.05]],.16,Y);seg(g,[[-1.65,-8.05],[-1.65,8.05]],.16,Y,[1.3,.85],'butt');seg(g,[[-1.65,8.05],[1.35,8.05]],.16,Y);const Z=[];for(let i=0;i<=16;i++)Z.push([i%2?.65:1.35,-8.05+i*16.1/16]);seg(g,Z,.16,Y);
 at2(g,-.55,0,-Math.PI/2,()=>word(g,'BUS',0,.05,1.7,Y));
 const p=box(2.0,-3.6,1.75,7.2,.4);shadow(g,s,p);T(g,p,'#5f9cc9',1.1);const q=box(2.2,-3.35,1.35,6.7,.28);T(g,q,'#bfe0f2',.8);for(let i=1;i<6;i++)ln(g,2.28,-3.35+i*6.7/6,3.47,-3.35+i*6.7/6,.05,'#8fc3e0');at2(g,2.88,0,Math.PI/2,()=>word(g,'TRẠM XE BUÝT',0,0,.84,'#24506f',6));
 const b=box(1.85,4.1,2.1,2.1,.35);shadow(g,s,b);fill(g,b,'#1c5cb8');edge(g,box(1.95,4.2,1.9,1.9,.28),WHITE,.07);fill(g,box(2.2,4.45,1.4,1.4,.16),WHITE);busIcon(g,2.9,5.15,1.2,INKT,WHITE)};
VE.bai_giu_xe=g=>{const p=box(-10.1,-12.1,20.2,24.2,.7);shadow(g,s,p);T(g,p,WALK,1.4);fill(g,box(-9.7,-11.7,19.4,23.4,.45),ASPH);g.fillStyle=ASPH;g.fillRect(-10.2,-2.9,.8,5.2);
 const ys=[...Array(9)].map((_,i)=>-10.9+i*2.6);for(const y of ys)for(const k of [-1,1])if(!(k<0&&y>-2.95&&y<2.6))seg(g,[[k*9.4,y],[k*4.5,y]],.13,WHITE);
 const pk=(k,i,c)=>at2(g,k*6.95,-10.9+2.6*(i+.5),k<0?Math.PI/2:-Math.PI/2,()=>car(g,s,1.9,4.4,c));pk(-1,1,LAV);pk(-1,2,MINT);pk(-1,6,BUTTER);pk(1,2,BUTTER);pk(1,3,SKY);pk(1,5,CORAL);pk(1,6,CREAM);
 word(g,'BÃI GIỮ XE',0,-9.6,1.35,WHITE);for(const [y,r] of [[-1,0],[5,0]])at2(g,0,y,r,()=>{seg(g,[[0,1.1],[0,-.5]],.28,'#ffffffcc',null,'butt');fill(g,shape([[0,-1.3],[.6,-.35],[-.6,-.35]],.06),'#ffffffcc')});
 const b=box(-10.2,-2.75,.36,5.0,.18);shadow(g,s,b);fill(g,b,WHITE);g.save();g.clip(b);for(let i=0;i<4;i++){g.fillStyle='#e2483f';g.fillRect(-10.3,-2.75+i*1.36,.7,.68)}g.restore();const q=box(-10.6,2.15,2,2,.4);shadow(g,s,q);T(g,q,'#f7ead2',1);T(g,box(-10.25,2.5,1.3,1.3,.25),CORAL,.8);T(g,ell(-10.02,2.2,.36,.36),INKT,.6);
 const P=box(-11,-5.2,2,2,.4);shadow(g,s,P);fill(g,P,'#1c5cb8');edge(g,box(-10.88,-5.08,1.76,1.76,.32),WHITE,.09);word(g,'P',-10,-4.2,1.5,WHITE)};
VE.loi_re_vao_bai=g=>{fill(g,box(-1.6,-3.95,4.65,7.9,.2),WALK);const p=new Path2D('M-3.1 -4.2 Q-2 -2.95 -.8 -2.95 L3.05 -2.95 L3.05 2.95 L-.8 2.95 Q-2 2.95 -3.1 4.2 Z');fill(g,p,ASPH);for(const k of [-1,1]){g.strokeStyle='#fbf6ea';g.lineWidth=.16;g.lineCap='round';g.beginPath();g.moveTo(-2.95,k*4.05);g.quadraticCurveTo(-2,k*2.95,-.8,k*2.95);g.lineTo(3,k*2.95);g.stroke()}
 seg(g,[[-2.95,-3],[-2.95,3.3]],.17,WHITE,[1,.75],'butt');word(g,'LỐI VÀO',.3,-1.3,1.15,'#ffd35a');seg(g,[[-1,.95],[1,.95]],.32,WHITE,null,'butt');fill(g,shape([[.9,.3],[2.05,.95],[.9,1.6]],.06),WHITE)};
VE.tieu_dao=g=>{const P=(a,b,d)=>{const p=new Path2D(`M${-a} ${-b} L${a} ${-b} Q${d} ${-b*.28} ${-a} ${b} Z`);p.b=[-a,-b,a,b];return p};const p=P(1.5,2.5,-.35);g.lineJoin='round';g.save();g.translate(.06,.09);g.globalAlpha=.25;edge(g,p,'#27305c',.36);g.restore();edge(g,p,'#fbf6ea',.36);fill(g,p,WALK);
 g.save();g.translate(-.27,-.42);const q=P(.86,1.6,-.3);edge(g,q,'#9cca8c',.22);fill(g,q,'#9cca8c');g.restore();cay(g,-.68,-1.55,.42,0);cay(g,-.02,-1.76,.24,2);cay(g,-.88,-.6,.27,1)};
VE.vong_xuyen=g=>{const d=Math.PI/180;for(let i=0;i<4;i++){const a=(26+i*90)*d,b=(64+i*90)*d;arc(g,18.25,a,b,2.1,WALK);arc(g,17.2,a-.005,b+.005,.34,'#fbf6ea')}
 for(let i=0;i<4;i++)at2(g,0,0,i*Math.PI/2,()=>fill(g,box(-7.6,-18.6,15.2,6,.5),ASPH));fill(g,ell(0,0,17.05,17.05),ASPH);for(let i=0;i<4;i++)arc(g,16.5,(26+i*90)*d,(64+i*90)*d,.2,WHITE);arc(g,12,0,7,.18,WHITE,[1.45,1.69]);
 for(let i=0;i<4;i++)at2(g,0,0,i*Math.PI/2,()=>{arc(g,14.4,-58*d,-32*d,.42,WHITE);const a=-59*d;at2(g,Math.cos(a)*14.4,Math.sin(a)*14.4,a,()=>fill(g,shape([[-.85,.3],[.85,.3],[0,-1.5]],.1),WHITE));for(let j=0;j<7;j++)fill(g,shape([[-7.3+j*1.07,-17.65],[-6.5+j*1.07,-17.65],[-6.9+j*1.07,-18.5]],.06),WHITE)});
 const I=ell(0,0,7,7);shadow(g,s,I);T(g,I,'#f6efdf',2);T(g,ell(0,0,6.5,6.5),'#a3cf92',2.4);T(g,ell(0,0,4.6,4.6),'#b9dda6',1.6);T(g,ell(0,0,1.5,1.5),'#f3dcc6',1.6);T(g,ell(0,0,1.05,1.05),'#9ccbe6',1);fill(g,ell(-.25,-.25,.3,.3),'#e4f4fb');
 for(let i=0;i<7;i++){const a=i*Math.PI*2/7-.4;cay(g,Math.cos(a)*(i%2?4.4:3.9),Math.sin(a)*(i%2?4.4:3.9),i%2?1.0:1.35,i)}for(let i=0;i<14;i++){const a=i*Math.PI/7+.2;peg(g,Math.cos(a)*5.95,Math.sin(a)*5.95,.2,[CORAL,BUTTER,LAV][i%3])}};
VE.ho_lan=g=>{const p=box(-.13,-6.05,.36,12.1,.12);shadow(g,s,p);for(let y=-5.6;y<=5.7;y+=1.6)T(g,box(-.24,y-.16,.36,.32,.09),WOOD,.5);T(g,p,'#d3dade',.7);ln(g,.05,-5.85,.05,5.85,.06,'#98a5b0');for(let y=-5.6;y<=5.7;y+=1.6){fill(g,ell(.05,y,.07,.07),'#7c8996')}for(const y of [-5.85,5.85])fill(g,box(-.1,y-.12,.3,.24,.08),CORAL)};
VE.ruong_lua=g=>{const p=box(-6,-5.5,12,11,.6);shadow(g,s,p);T(g,p,'#cfa878',1.4);const q=box(-5.5,-5,11,10,.4);fill(g,q,'#a9cf7f');crescent(g,q,.1,.13,'#86ad62');g.save();g.clip(q);for(let j=0;j<10;j++){const y=-4.45+j*.99;ln(g,-5.1,y+.28,5.1,y+.28,.1,'#8fbb6b');for(let i=0;i<14;i++){const x=-4.95+i*.76+(j%2)*.1;for(const a of [-.5,0,.5])ln(g,x,y+.2,x+a*.42,y-.2+Math.abs(a)*.16,.1,i%3?'#d2e8a0':'#c2de90')}}g.restore();T(g,box(-.35,-5.5,.7,.5,.1),'#8fc7dd',.5)};
const dai=(g,w,c)=>{const p=box(-w/2,-8,w,16,Math.min(w/2,.75));shadow(g,s,p);T(g,p,c,Math.min(1,w));return p};
const dau=(g,y0=7.75)=>{for(const y of [-y0,y0])T(g,ell(0,y,.2,.2),'#ffc83d',.5)};
VE.dai_phan_cach_be_tong=g=>{dai(g,.62,'#e9e2d3');ln(g,0,-7.3,0,7.3,.12,'#c4bba8');for(let y=-6;y<=6;y+=2)ln(g,-.24,y,.24,y,.05,'#c4bba8');dau(g,7.72)};
VE.dai_phan_cach_rao_sat=g=>{dai(g,.5,'#a9b4c0');ln(g,-.1,-7.3,-.1,7.3,.07,'#f2f5f7');ln(g,.1,-7.3,.1,7.3,.07,'#f2f5f7');for(let y=-6.4;y<=6.5;y+=1.6)T(g,ell(0,y,.2,.2),WHITE,.45);dau(g,7.72)};
const co=g=>{dai(g,2.9,'#f1e9d8');const q=box(-1.12,-7.65,2.24,15.3,.5);T(g,q,'#a3cf92',1);return q};
VE.dai_phan_cach_tham_co=g=>{co(g);for(let i=0;i<30;i++){const x=((i*7)%5-2)*.4,y=-6.9+i*.47;for(const a of [-.16,0,.16])ln(g,x,y+.14,x+a,y-.1,.07,i%2?'#c6e5b4':'#84b874')}dau(g)};
VE.dai_phan_cach_cay_xanh=g=>{co(g);[-5.5,-1.85,1.85,5.5].forEach((y,i)=>cay(g,0,y,1.25,i));for(const y of [-3.67,0,3.67])for(const k of [-1,1])peg(g,k*.4,y,.16,k<0?CORAL:BUTTER);dau(g)};
VE.dai_phan_cach_cay_bui=g=>{co(g);for(let i=0;i<9;i++)cay(g,(i%2?1:-1)*.36,-6.4+i*1.6,.58,i);for(let i=0;i<8;i++)peg(g,(i%2?1:-1)*.62,-5.6+i*1.6,.13,[CORAL,LAV,BUTTER][i%3]);dau(g)};

/* ---- đèn tín hiệu ---- */
const RED='#ff3b30',YEL='#ffc21a',GRN='#22d364',HS='#2c3760';
const vo=(g,x,y,w,h,r=.5)=>{const p=box(x,y,w,h,r);shadow(g,s,p);fill(g,p,HS);g.save();g.clip(p);for(const [W,A] of [[.5,.25],[.3,.35],[.14,.6]]){g.globalAlpha=A;edge(g,p,'#141a38',W)}g.globalAlpha=1;crescent(g,p,-.05,-.06,'#7f8fd0');g.restore();edge(g,inset(p,.1),'#ffffff2e',.04);return p};
const bong=(g,x,y,c,r=.56)=>{if(c)glow(g,x,y,r*1.75,c,r);fill(g,ell(x,y,r+.07,r+.07),'#2c343f');const p=ell(x,y,r,r);if(c){fill(g,p,c);crescent(g,p,-.07,-.09,sh(c,-.2));fill(g,ell(x-r*.34,y-r*.36,r*.24,r*.17),'#ffffffd9')}else{fill(g,p,'#39424f');crescent(g,p,.06,.07,'#2a323c');fill(g,ell(x-r*.34,y-r*.36,r*.2,r*.14),'#5d6877')}};
const so=(g,x,y,w,h,t,c,z)=>{const p=box(x-w/2,y-h/2,w,h,Math.min(.55,h*.25));shadow(g,s,p);T(g,p,c==RED?'#ff9aa0':'#8fe6ae',1.1);const q=box(x-w/2+.16,y-h/2+.16,w-.32,h-.32,Math.min(.42,h*.2));fill(g,q,'#272e38');word(g,t,x,y+.04,z,c)};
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
VE.gia_long_mon=g=>{const ST='#5f6fb0';for(const k of [-1,1]){g.strokeStyle='#8794a3';g.lineWidth=.2;g.lineCap='round';g.beginPath();g.moveTo(k*7,1.45);g.quadraticCurveTo(k*7,.42,k*5.8,.36);g.stroke()}
 const b=box(-7,-.4,14,.8,.2);g.save();g.translate(.15,.5);g.globalAlpha=.14;fill(g,b,'#27305c');g.restore();for(let i=0;i<14;i++){const x=-6.6+i*.943;seg(g,[[x,i%2?-.28:.28],[x+.943,i%2?.28:-.28]],.11,'#7c8ccc')}for(const y of [-.3,.3])T(g,box(-6.9,y-.1,13.8,.2,.1),ST,.5);
 for(const k of [-1,1]){const p=ell(k*7,0,.72,.72);shadow(g,s,p);T(g,p,'#6a7686',1.1);peg(g,k*7,0,.34)}
 const bang=(x,w,c)=>{fill(g,box(x+w/2-.09,-.8,.18,.95,.08),'#7c8996');const p=box(x,-4,w,3.4,.38);shadow(g,s,p);fill(g,p,c);crescent(g,p,-.06,-.07,sh(c,-.16));return p};
 bang(-5.8,2.8,'#1c62c4');edge(g,box(-5.66,-3.86,2.52,3.12,.28),WHITE,.1);mui(g,-4.4,-3.02,WHITE);otoIcon(g,-4.4,-1.45,.98,WHITE,'#1c62c4');
 bang(-2.6,2.8,'#1c62c4');edge(g,box(-2.46,-3.86,2.52,3.12,.28),WHITE,.1);mui(g,-1.4,-3.05,WHITE,1);haiBanh(g,-1.2,-1.83,.8,WHITE,1);haiBanh(g,-1.2,-1.14,.8,WHITE,0);
 bang(.75,5.3,'#ffb81f');edge(g,box(.9,-3.85,5,3.1,.26),INKT,.09);word(g,'GIỮ KHOẢNG CÁCH',3.4,-2.85,.82,INKT,4.6);word(g,'AN TOÀN',3.4,-1.75,.9,INKT,4.6)};

/* ==== phần riêng của kẹo thạch: thay các model cần hình khối khác hẳn ==== */
/* đèn pha là giọt sữa, đèn hậu đỏ sẫm có viền trắng nên không chìm vào thân xe đỏ */
const lampRear=(g,x,y,rx,ry,br)=>{const r=ell(x,y,rx,ry);if(br){for(const [q,a] of [[.62,.13],[.4,.2],[.2,.32]]){g.globalAlpha=a;edge(g,r,'#ff1f2e',q)}g.globalAlpha=1}edge(g,r,'#ffffff',.075);fill(g,r,br?'#ff2a35':'#b50f2c');fill(g,ell(x-rx*.25,y-ry*.3,rx*.42,ry*.3),br?'#ffffff':'#ff8c9a')};
lampsOf=(g,_s,w,l,o={})=>{const X=w/2,Y=l/2;for(const k of [-1,1]){const f=ell(k*X*.6,-Y*.83,.18,.17);fill(g,f,'#fff6c9');edge(g,f,'#ffffff',.05);fill(g,ell(k*X*.6-.05,-Y*.83-.05,.06,.045),'#ffffff');lampRear(g,k*X*.62,Y*.865,.19,.1,o.brake)}};
rearL=(g,_s,w,l)=>{for(const k of [-1,1])lampRear(g,k*w*.34,l/2-.16,.2,.075)};
/* kẹo viên: một ô gối phồng */
const goi=(g,x,y,w,h,c,k=.8)=>T(g,box(x,y,w,h,Math.min(w,h)*.34),c,k);

/* xe tải, buýt: thùng là hàng viên thạch, không dùng vạch thẳng */
const ong=(g,p,c,n,x,y,w,h,cc)=>{T(g,p,c,1);const st=h/n;for(let i=0;i<n;i++)goi(g,x,y+i*st+.05,w,st-.1,cc,.7)};
VE.xe_tai=g=>{const w=2.26,l=7,y=-3.5;shadow(g,s,box(-w/2,y,w,l,.5));wheels4(g,s,w,l,0,[-.68,.42,.7],.38,.88);mirrors(g,s,w,y+.62,SKY,.3);fill(g,box(-.62,y+1.6,1.24,.5,.1),'#4a5478');cab(g,s,w,y,1.78,SKY);ong(g,box(-w/2,y+1.95,w,l-1.95,.4),'#e9f0fa',5,-.92,y+2.12,1.84,l-2.42,'#ffffff');rearL(g,s,w,l)};
VE.xe_buyt=g=>{const w=2.4,l=9,y=-4.5,c=BUTTER;shadow(g,s,box(-w/2,y,w,l,.7));wheels4(g,s,w,l,0,[-.62,.56],.38,.95);mirrors(g,s,w,y+.45,c,.32);T(g,box(-w/2,y,w,l,.7),c);windscreen(g,s,w,y+.16);
 for(const k of [-1,1]){for(let i=0;i<6;i++)fill(g,box(k*1.08-.065,y+1.2+i*1.12,.13,.92,.065),'#3f78ad');const f=ell(k*.82,y+.17,.17,.08);fill(g,f,'#fff6c9');edge(g,f,'#fff',.035)}
 T(g,box(-.88,y+1.02,1.76,7.3,.5),sh(c,.5),.9);for(const q of [-1.6,1.9]){goi(g,-.5,q-.6,1,1.2,'#ffffff',.7);for(let i=-1;i<=1;i++)ln(g,-.24,q+i*.24,.24,q+i*.24,.06,'#b9c6dc')}
 goi(g,-.28,-.1,.56,.56,CORAL,.5);rearL(g,s,w,l)};
VE.xe_ban_tai=g=>{const c=MINT,w=1.9,l=5.3,B=sym(CAR.jelly.body,w,l);shadow(g,s,B);wheels4(g,s,w,l,0,[-.62,.62],.36,.82);mirrors(g,s,w,-.5,c);T(g,B,c);fill(g,box(-.28,-2.5,.56,.11,.055),sh(c,-.35));lampsOf(g,s,w,l);
 glass(g,s,sym([[0,-.46],[.42,-.445],[.72,-.36],[.83,-.18],[.8,.04],[.6,.13],[0,.14]],w,l));T(g,sym([[0,-.2],[.4,-.195],[.6,-.12],[.6,0],[.42,.06],[0,.065]],w,l),c,.7);
 const t=box(-.72,.5,1.44,1.68,.3);fill(g,t,'#3c4a68');crescent(g,t,.07,.09,'#222d47');for(let i=-2;i<=2;i++)ln(g,i*.26,.72,i*.26,1.96,.07,'#62739c')};

/* nhà: 4 kiểu kẹo khác nhau */
const cham=(g,x,y,r,c)=>T(g,ell(x,y,r,r),c,Math.min(.8,r*2));
const than=(g,c,r=.95)=>{const p=box(-2.25,-2.95,4.5,5.9,r);shadow(g,s,p);T(g,p,c,1.6);return p};
VE.nha_nho_1=g=>{than(g,CORAL);for(let i=0;i<3;i++)for(let j=0;j<4;j++)goi(g,-1.86+i*1.26,-2.52+j*1.28,1.18,1.2,i==2&&j==0?'#fff1c8':sh(CORAL,.14),.8);cham(g,1.25,-1.92,.26,'#8a5a44')};
VE.nha_nho_2=g=>{const p=than(g,SKY);g.save();g.clip(inset(p,.3));for(let i=-5;i<6;i++){g.globalAlpha=.6;ln(g,-3,i*1.3+1.5,3,i*1.3-1.5,.5,'#eaf2ff')}g.restore();for(const y of [-1.3,1.3]){const q=box(-.62,y-.55,1.24,1.1,.3);shadow(g,s,q);T(g,q,'#ffffff',.7);T(g,box(-.45,y-.38,.9,.76,.2),'#3f78ad',.6)}};
VE.nha_nho_3=g=>{than(g,LAV,1.3);const q=ell(0,-.1,1.72,1.72);shadow(g,s,q);T(g,q,'#ffffff',1);g.save();g.clip(ell(0,-.1,1.6,1.6));g.translate(0,-.1);for(let i=0;i<6;i++){g.save();g.rotate(i*Math.PI/3);g.fillStyle=i%2?'#ff7ea0':CORAL;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(.95,-.5,1.0,-1.6);g.lineTo(1.9,-1.1);g.quadraticCurveTo(1,.1,0,0);g.fill();g.restore()}g.restore();cham(g,0,-.1,.32,BUTTER);for(const [x,y] of [[-1.6,-2.3],[1.6,-2.3],[-1.6,2.3],[1.6,2.3]])cham(g,x,y,.28,BUTTER)};
VE.nha_nho_4=g=>{than(g,'#ffe2b0');T(g,box(-1.7,-2.4,3.4,4.8,.7),'#fff1d4',1.1);for(let i=0;i<20;i++){const x=-1.2+(i%4)*.8+(hash(i,1)-.5)*.35,y=-1.95+(i/4|0)*.58+(hash(i,2)-.5)*.2,a=hash(i,3)*3.1;ln(g,x-Math.cos(a)*.12,y-Math.sin(a)*.12,x+Math.cos(a)*.12,y+Math.sin(a)*.12,.1,[CORAL,SKY,MINT,LAV,BUTTER][i%5])}for(const [f,x,y] of [[bon,.8,1.6],[dieuhoa,-.75,1.65]]){g.save();g.translate(x,y);g.scale(.72,.72);f(g,0,0);g.restore()}};

/* cây: chùm thạch tròn */
/* container: thùng là dãy thỏi thạch nối nhau */
trailer=function(g,L,c,ang,hi){at2(g,0,KP,ang,()=>{const y0=-1.2,w=2.4,B=box(-w/2,y0,w,L,.4);shadow(g,s,B);for(const k of [-1,1])for(let i=0;i<(L>10?3:2);i++)tyre(g,s,k*1.08,y0+L-1.15-i*1.12,.4,.95);T(g,B,c);const n=Math.round(L/.78),st=(L-.7)/n;for(let i=0;i<n;i++)goi(g,-.98,y0+.2+i*st+.04,1.96,st-.08,sh(c,.12),.7);rearL(g,s,w,2*(y0+L))})};
VE.container_dau_bang_40=g=>dauBang(g,12.4,'#ff9a3d');VE.container_dau_bang_20=g=>dauBang(g,7,SKY);
/* xe cứu hỏa: đỏ tươi trong, thang trắng, thanh đèn nền trắng */
const lua=g=>{const R='#f3262b',w=2.36,l=8.4,y=-4.2,yb=y+2;shadow(g,s,box(-w/2,y,w,l,.5));wheels4(g,s,w,l,0,[-.7,.45,.7],.38,.92);mirrors(g,s,w,y+.62,INKT,.3);fill(g,box(-.62,y+1.6,1.24,.5,.1),'#4a5478');cab(g,s,w,y,1.82,R);T(g,box(-w/2,yb,w,l-2,.4),R);
 for(const k of [-1,1]){fill(g,box(k*1.07-.05,yb+.4,.1,l-2.9,.05),'#ffd94a');for(let i=0;i<4;i++)goi(g,k*.78-.19,yb+.35+i*1.42,.38,1.2,'#ff7a6e',.6)}
 for(let q=yb+.45;q<3.1;q+=.4)ln(g,-.38,q,.38,q,.09,'#ffffff');for(const k of [-1,1])ln(g,k*.38,yb+.25,k*.38,3.25,.13,'#ffffff');T(g,ell(0,3.62,.32,.32),'#ffffff',.8);fill(g,ell(0,3.62,.12,.12),INKT);lightbar(g,s,y+1.24,1.5,'#f0312f');rearL(g,s,w,l)};
VE.xe_cuu_hoa=lua;VE.xe_cuu_hoa_bat_den=on(lua);
})();
