/* Bộ 1 "Sứ bóng": phần model bổ sung. Đơn vị mét, gốc = tâm xoay. */
(()=>{
const s='gloss',C=SET.pal.map(p=>p[1]),RED=C[2],BLUE=C[3],GOLD=C[4],DARK=C[5];
const gl=(g,p,c)=>RENDER.gloss(g,p,c),sd=(g,p)=>shadow(g,s,p);
const lg=(g,x,y,X,Y,st)=>{const q=g.createLinearGradient(x,y,X,Y);st.forEach(([t,c])=>q.addColorStop(t,c));return q};
const rg=(g,x,y,r,st,hx=0,hy=0)=>{const q=g.createRadialGradient(x+hx,y+hy,0,x,y,r);st.forEach(([t,c])=>q.addColorStop(t,c));return q};
const text=(g,t,x,y,sz,c,o={})=>{g.save();g.translate(x,y);if(o.r)g.rotate(o.r);g.scale(.01*(o.sx||1),.01);g.font=`${o.w||800} ${sz*100}px "Segoe UI",Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(t,0,0);g.restore()};
const pl=(g,P,c)=>{g.fillStyle=c;g.beginPath();P.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fill()};
const seg=(g,P,w,c,d)=>{g.save();g.setLineDash(d||[]);g.lineCap='butt';g.lineJoin='miter';g.strokeStyle=c;g.lineWidth=w;g.beginPath();P.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke();g.restore()};
const METAL=[[0,'#6f7a84'],[.25,'#e8edf1'],[.5,'#b4bec6'],[1,'#56616b']];
const barH=(g,x0,x1,y,h,r=h/2)=>{const p=box(x0,y-h/2,x1-x0,h,r);g.fillStyle=lg(g,0,y-h/2,0,y+h/2,METAL);g.fill(p);edge(g,p,'#3d4750',.02)};

/* ---- đèn ưu tiên: bản thường tắt, bản bật đèn sáng + quầng ---- */
let LIT=false;
lightbar=function(g,st,y,w,c2='#2f63f0'){const p=box(-w/2,y-.14,w,.28,.12);fill(g,box(-w/2+.04,y-.08,w,.28,.12),'#00000040');fill(g,p,'#161c23');
 for(const k of [-1,1]){const c=k<0?'#f0312f':c2,b=box(k<0?-w/2+.05:.025,y-.09,w/2-.075,.18,.07),cx=k*w*.25;
  if(LIT){g.fillStyle=rg(g,cx,y,1.15,[[0,c+'cc'],[.35,c+'66'],[1,c+'00']]);g.fill(ell(cx,y,1.15,1.15));fill(g,b,mix(c,'#ffffff',.12));fill(g,box(cx-w*.11,y-.045,w*.22,.09,.045),'#ffffffd0')}
  else{fill(g,b,mix(c,'#10151b',.58));fill(g,box(cx-w*.14,y-.065,w*.2,.035,.017),'#ffffff40')}}
 edge(g,p,'#07090c',.02)};
/* công an: mui trắng liền, không cửa sổ trời nằm dưới thanh đèn */
function ca(g){car(g,s,1.9,4.7,'#f2f4f6');const w=1.9*CAR.gloss.w,l=4.7,c='#1f53b5';gl(g,sym(CAR.gloss.roof,w,l),'#f7f9fa');fill(g,box(-w*.26,-l*.37,w*.52,.2,.08),c);for(const k of [-1,1])fill(g,shape([[k*w*.462,-l*.1],[k*w*.425,-l*.09],[k*w*.425,l*.28],[k*w*.468,l*.3]],.02),c);lightbar(g,s,l*.03,w*.62)}
/* bóng mềm nhỏ cho người, xe hai bánh */
const bongNho=(g,x,y,a,b)=>{g.save();g.translate(x+.05,y+.07);g.scale(a,b);g.fillStyle=rg(g,0,0,1,[[0,'#050a1270'],[.6,'#050a1240'],[1,'#050a1200']]);g.fill(ell(0,0,1,1));g.restore()};
const di=(g,c,o)=>{bongNho(g,0,0,.5,.42);ped(g,s,c,o)},dap=(g,c,o)=>{bongNho(g,0,.05,.36,1);bike(g,s,.65,1.75,c,0,o)};
const may=(g,c,a,o)=>{const k=shadow;bongNho(g,0,0,.5,1.12);shadow=()=>{};moto(g,s,.8,2,c,a,o);shadow=k};
const lit=f=>g=>{LIT=true;f(g);LIT=false};

/* ---- cứu thương: đầu vát tròn kiểu xe van ---- */
function amb(g){const w=1.95,l=5.4,y=-l/2,B=sym([[0,-1],[.45,-.99],[.78,-.94],[.94,-.82],[1,-.62],[1,.0],[1,.6],[.99,.93],[.9,.99],[0,1]],w,l);sd(g,B);wheels4(g,s,w,l,0,[-.62,.58],.32,.76);mirrors(g,s,w,y+1.12,'#2a323a',.2);gl(g,B,'#f1f3f5');
 fill(g,box(-w*.2,y+.06,w*.4,.07,.03),'#1a222b');for(const k of [-1,1]){const f=shape([[k*w*.24,y+.1],[k*w*.4,y+.2],[k*w*.455,y+.48],[k*w*.4,y+.42],[k*w*.28,y+.24]]);fill(g,f,'#f4f9ff');edge(g,f,'#5d6873',.018)}
 windscreen(g,s,w,y+.62);for(const k of [-1,1])fill(g,shape([[k*w*.47,y+.95],[k*w*.475,y+1.65],[k*w*.43,y+1.62],[k*w*.425,y+1.3]],.02),'#151d26');
 const R=box(-w*.4,y+1.42,w*.8,l-1.72,.18);gl(g,R,'#fbfcfd');for(const k of [-1,1])fill(g,box(k*w*.452-.055,y+1.85,.11,l-2.3,.04),'#d92b2b');
 const cr=new Path2D();cr.roundRect(-.14,.2,.28,1.12,.04);cr.roundRect(-.56,.62,1.12,.28,.04);fill(g,moved(cr,.03,.035),'#00000022');fill(g,cr,'#d92b2b');lightbar(g,s,y+1.72,w*.68);rearL(g,s,w,l)}

/* ---- quân sự: thùng bạt ---- */
function army(g){const w=2.4*.94,l=6.8,y=-l/2,c='#5d6b45',t='#65704b',hc=1.75,yb=y+hc+.28,hb=l-hc-.28;sd(g,box(-w/2,y,w,l,.2));wheels4(g,s,w,l,0,[-.68,.4,.7],.38,.88);mirrors(g,s,w,y+.62,'#2a3026',.3);fill(g,box(-w*.3,y+hc-.1,w*.6,.6,.05),'#20262d');cab(g,s,w,y,hc,c);
 const B=box(-w/2,yb,w,hb,.16);gl(g,B,t);for(let i=0;i<=5;i++){const q=yb+.22+(hb-.44)*i/5;g.strokeStyle=sh(t,-.38);g.lineWidth=.04;g.beginPath();g.moveTo(-w*.47,q);g.quadraticCurveTo(0,q-.07,w*.47,q);g.stroke();g.strokeStyle=sh(t,.28);g.lineWidth=.03;g.beginPath();g.moveTo(-w*.45,q+.05);g.quadraticCurveTo(0,q-.02,w*.45,q+.05);g.stroke()}
 ln(g,0,yb+.1,0,yb+hb-.1,.025,sh(t,-.3));fill(g,ell(.03,y+1.36,.4,.4),'#0004');fill(g,ell(0,y+1.31,.4,.4),'#171b1f');g.strokeStyle='#3c444b';g.lineWidth=.03;g.stroke(ell(0,y+1.31,.31,.31));g.fillStyle=rg(g,0,y+1.31,.2,[[0,'#c9cfc0'],[1,'#69715a']],-.06,-.06);g.fill(ell(0,y+1.31,.19,.19));for(let i=0;i<5;i++){const a=i*1.257;fill(g,ell(Math.cos(a)*.11,y+1.31+Math.sin(a)*.11,.025,.025),'#262c22')}rearL(g,s,w,l)}

/* ---- container: đầu kéo + rơ-moóc xoay quanh chốt KP ---- */
const KP=1.55;
function trailer(g,L,col){const w=2.42,y0=-1.02,y1=L+y0;sd(g,box(-w/2,y0,w,L,.06));for(const y of L>9?[y1-4,y1-2.65,y1-1.3]:[y1-2.35,y1-1])for(const k of [-1,1])tyre(g,s,k*(w/2-.1),y,.36,.95);
 for(const k of [-1,1])fill(g,box(k*w*.36-.21,y1-.04,.42,.12,.04),STY.gloss.lampR);const B=box(-w/2,y0,w,L,.06);gl(g,B,col);
 for(let y=y0+.42;y<y1-.3;y+=.4){fill(g,box(-w*.44,y,w*.88,.13,.03),sh(col,-.2)+'b0');fill(g,box(-w*.44,y+.13,w*.88,.05,.02),sh(col,.42)+'a0')}
 for(const k of [-1,1])ln(g,k*w*.465,y0+.1,k*w*.465,y1-.1,.035,sh(col,-.42));for(const y of [y0+.02,y1-.2])for(const k of [-1,1])fill(g,box(k*w*.46-.09,y,.18,.18,.03),'#aeb7bf');ln(g,0,y1-.5,0,y1-.05,.035,sh(col,-.5))}
function khung(g){fill(g,box(-.46,-.4,.92,3.5,.08),'#20272e');for(const k of [-1,1])ln(g,k*.36,-.3,k*.36,3,.06,'#4a5560');for(const y of [1.1,2.35])for(const k of [-1,1])for(const d of [.98,.66])tyre(g,s,k*d,y,.27,.95);
 fill(g,ell(0,KP,.6,.55),'#39434c');g.fillStyle=rg(g,0,KP,.55,[[0,'#aab4bc'],[.6,'#75808a'],[1,'#4b555e']],-.15,-.15);g.fill(ell(0,KP,.5,.46));pl(g,[[-.1,KP+.5],[.1,KP+.5],[.05,KP],[-.05,KP]],'#1b2127');fill(g,ell(0,KP,.09,.09),'#14191e')}
const ongHoi=(g,x,y,k)=>{g.save();g.translate(x,y);g.strokeStyle='#1c2227';g.lineWidth=.05;for(const [a,c] of [[-.14,'#c43a34'],[0,'#2b6fc0'],[.14,'#22282e']]){g.strokeStyle=c;g.lineWidth=.045;g.beginPath();g.moveTo(a,0);g.bezierCurveTo(a-.12,.12,a+.12,.2,a*.6,k);g.stroke()}g.restore()};
function dauBang(g,L){const w=2.36,c=RED;sd(g,box(-w/2,-3.1,w,2.5,.3));khung(g);for(const k of [-1,1])tyre(g,s,k*(w/2-.1),-1.85,.36,.95);
 for(const k of [-1,1])gl(g,box(k*.82-.2,-.42,.4,.72,.12),'#c3ccd3');g.save();g.translate(0,KP);trailer(g,L,'#a8472f');g.restore();ongHoi(g,0,-.55,1.12);
 mirrors(g,s,w,-2.5,'#2a323a',.3);cab(g,s,w,-3.1,2.45,c);fill(g,box(-w*.3,-1.98,w*.6,.1,.05),sh(c,-.3));for(const x of [-.5,-.17,.17,.5])fill(g,ell(x,-2.14,.05,.035),'#ffd98a')}
function dauMy(g,L,d,wheel){const c=RED,ho=sym([[0,-3.1],[.46,-3.08],[.74,-2.98],[.84,-2.7],[.8,-1.9],[.78,-1.35],[0,-1.35]],2,2);sd(g,box(-1.15,-3.05,2.3,4,.3));khung(g);
 for(const k of [-1,1]){tyre(g,s,k*1,-2.25,.34,.95,wheel);const f=shape([[k*.62,-2.98],[k*.98,-2.95],[k*1.17,-2.6],[k*1.17,-1.95],[k*1.08,-1.55],[k*.72,-1.5]]);gl(g,f,c);const h=ell(k*.95,-2.83,.14,.1);fill(g,h,'#f4f9ff');edge(g,h,'#7b868f',.03)}
 for(const k of [-1,1])gl(g,box(k*.98-.17,-1.1,.34,1.05,.16),'#d4dbe0');
 g.save();g.translate(0,KP);g.rotate(d);trailer(g,L,'#dfe4e8');g.restore();ongHoi(g,0,.28,d?.5:.3);
 fill(g,box(-.62,-3.2,1.24,.17,.08),'#dfe6eb');edge(g,box(-.62,-3.2,1.24,.17,.08),'#66717b',.02);gl(g,ho,c);ln(g,0,-3,0,-1.45,.035,sh(c,.45));for(const k of [-1,1]){ln(g,k*.48,-2.85,k*.58,-1.5,.03,sh(c,-.4));for(let i=0;i<4;i++)ln(g,k*.2,-2.2+i*.1,k*.38,-2.2+i*.1,.028,sh(c,-.45))}
 const cb=sym([[0,-1.42],[.62,-1.4],[.84,-1.24],[.86,-.4],[1.04,-.2],[1.06,.48],[.98,.6],[0,.62]],2,2,.1);gl(g,cb,c);glass(g,s,shape([[-.76,-.98],[-.6,-1.26],[0,-1.36],[.6,-1.26],[.76,-.98],[.66,-.82],[0,-.92],[-.66,-.82]]));ln(g,0,-1.34,0,-.94,.03,sh(c,-.1));
 gl(g,box(-.68,-.62,1.36,1.1,.14),sh(c,.06));for(const x of [-.46,-.23,0,.23,.46])fill(g,ell(x,-.72,.055,.04),'#ffd98a');
 for(const k of [-1,1]){seg(g,[[k*.82,-1.1],[k*1.2,-1.2]],.04,'#222a31');gl(g,box(k*1.22-.07,-1.36,.14,.36,.06),'#39434c');fill(g,ell(k*1.02+.03,-.3+.04,.13,.13),'#0005');g.fillStyle=rg(g,k*1.02,-.34,.13,[[0,'#ffffff'],[.6,'#b9c3ca'],[1,'#5c6771']],-.04,-.05);g.fill(ell(k*1.02,-.34,.13,.13));fill(g,ell(k*1.02,-.34,.07,.07),'#101418')}}

/* ---- ô tô mở cửa trái ---- */
function moCua(g){car(g,s,1.9,4.4,RED);const X=-.885;fill(g,shape([[X-.01,-.5],[X+.2,-.42],[X+.22,.42],[X,.5]],.04),'#12181e');fill(g,box(X+.12,-.2,.2,.5,.08),'#4b555f');
 g.save();g.translate(X+.02,-.5);g.rotate(1.13);const D=shape([[-.07,0],[.07,-.02],[.08,1.02],[.03,1.12],[-.06,1.08]],.04);g.save();g.translate(.05,.02);fill(g,moved(D,.06,.02),'#0004');g.restore();gl(g,D,RED);fill(g,box(-.045,.14,.05,.78,.02),'#18222d');fill(g,box(.02,.72,.04,.18,.02),sh(RED,-.45));g.restore();}

/* ---- xe máy ngã ---- */
function nga(g){const tr=['#22303c','#39445a'];seg(g,[[.15,-.05],[.95,-.62]],.07,'#0002');
 g.save();g.translate(.08,-.02);g.rotate(.46);bongNho(g,0,0,.45,1.05);
 for(const y of [-.68,.6]){g.save();g.translate(-.1,y);g.fillStyle='#14181d';g.fill(ell(0,0,.19,.3));g.fillStyle=rg(g,0,0,.2,[[0,'#e8edf1'],[.5,'#9aa5ae'],[1,'#4b555e']]);g.fill(ell(0,0,.11,.19));for(let i=0;i<6;i++){const a=i*1.047;ln(g,0,0,Math.cos(a)*.1,Math.sin(a)*.18,.014,'#3c464f')}fill(g,ell(0,0,.03,.045),'#2a323a');g.restore()}
 limb(g,s,[[-.06,-.62],[.1,-.2]],.07,'#7e8992');gl(g,shape([[-.12,-.36],[.1,-.5],[.24,-.3],[.2,.1],[.26,.42],[.2,.72],[.02,.74],[-.1,.4],[-.02,.1]]),'#2f8f5b');gl(g,shape([[.16,.06],[.27,.08],[.31,.4],[.25,.62],[.15,.5]]),'#2c333b');gl(g,box(-.16,.06,.16,.34,.05),'#8b96a0');
 limb(g,s,[[.1,-.36],[.34,-.6]],.05,'#20272e');limb(g,s,[[.1,-.36],[-.2,-.52]],.05,'#20272e');fill(g,ell(.06,-.5,.1,.07),'#f4f9ff');edge(g,ell(.06,-.5,.1,.07),'#5d6873',.015);fill(g,box(.06,.68,.13,.07,.03),STY.gloss.lampR);g.restore();
 const c='#3f6ea8';g.save();g.translate(1.36,-.86);g.rotate(.85);g.save();g.translate(.07,.08);fill(g,ell(0,0,.34,.42),'#0002');g.restore();
 limb(g,s,[[-.12,.3],[-.22,.62],[-.1,.92]],.15,tr[1]);limb(g,s,[[.12,.3],[.3,.6],[.36,.9]],.15,tr[1]);fill(g,ell(-.07,1,.075,.12),'#1b2229');fill(g,ell(.39,.99,.075,.12),'#1b2229');
 limb(g,s,[[-.24,-.16],[-.5,-.02],[-.58,-.28]],.115,c);fill(g,ell(-.59,-.35,.07,.07),SKIN);limb(g,s,[[.24,-.16],[.46,.08],[.48,.32]],.115,c);fill(g,ell(.48,.4,.07,.07),SKIN);gl(g,shape([[-.24,-.26],[0,-.32],[.24,-.26],[.28,0],[.2,.36],[0,.4],[-.2,.36],[-.28,0]]),c);ln(g,0,-.26,0,.34,.018,sh(c,-.4));
 g.translate(.04,-.46);g.rotate(.35);fill(g,ell(0,-.02,.17,.18),SKIN);head(g,s,0,'#f4f5f6',.21);g.restore()}

/* ---- trẻ em ---- */
const treEm=g=>{g.save();g.scale(.8,.8);di(g,RED);gl(g,box(-.17,.1,.34,.22,.09),GOLD);ln(g,-.08,.2,.08,.2,.025,sh(GOLD,-.4));head(g,s,-.03,'hair',.2);g.restore()};
const xdTre=g=>{g.save();g.scale(.9,.9);dap(g,GOLD,{head:'hair',shirt:RED});g.restore()};

/* ---- nhà, tòa nhà ---- */
const khoi=(g,p,d)=>{g.save();for(let i=6;i>0;i--){g.globalAlpha=.055;fill(g,moved(p,d[0]*i/6,d[1]*i/6),'#081018')}g.globalAlpha=.16;fill(g,moved(p,d[0],d[1]),'#081018');g.restore()};
const bevel=(g,x,y,w,h,c,t,r=.1)=>{const p=box(x,y,w,h,r);g.fillStyle=lg(g,x,y,x+w,y+h,[[0,sh(c,.34)],[.5,c],[1,sh(c,-.28)]]);g.fill(p);edge(g,p,sh(c,-.5),.03);const q=box(x+t,y+t,w-2*t,h-2*t,r*.5);g.fillStyle=lg(g,x,y,x+w,y+h,[[0,sh(c,-.2)],[.35,sh(c,-.04)],[1,sh(c,.16)]]);g.fill(q);g.save();g.clip(q);g.fillStyle='#0a121a26';g.fillRect(x+t,y+t,w,.26);g.fillRect(x+t,y+t,.22,h);g.restore();edge(g,q,sh(c,-.42),.025)};
const dieuHoa=(g,x,y,k=1)=>{g.save();g.translate(x,y);g.scale(k,k);const p=box(-.55,-.42,1.1,.84,.09);khoi(g,p,[.14,.16]);gl(g,p,'#e6eaed');fill(g,ell(-.12,0,.32,.32),'#39434c');for(let i=0;i<5;i++){g.save();g.translate(-.12,0);g.rotate(i*1.257);fill(g,shape([[.03,0],[.12,-.09],[.28,-.06],[.27,.06],[.1,.05]]),'#98a3ac');g.restore()}fill(g,ell(-.12,0,.06,.06),'#dfe5e9');for(let i=-2;i<=2;i++)ln(g,.3,i*.12,.46,i*.12,.025,'#8d98a1');g.restore()};
const pin=(g,x,y,n=3)=>{g.save();g.translate(x,y);const w=n*.72,p=box(-w/2,-.62,w,1.24,.04);khoi(g,p,[.12,.14]);g.fillStyle=lg(g,-w/2,-.6,w/2,.6,[[0,'#3d72ad'],[.4,'#173a66'],[1,'#0d2342']]);g.fill(p);for(let i=1;i<n*2;i++)ln(g,-w/2+i*.36,-.6,-w/2+i*.36,.6,i%2?.012:.035,i%2?'#6d93bd':'#cdd6de');for(const q of [-.31,0,.31])ln(g,-w/2,q,w/2,q,.012,'#6d93bd');edge(g,p,'#cdd6de',.045);g.restore()};
const bon=(g,x,y)=>{g.save();g.translate(x,y);khoi(g,box(-1,-.5,2,1,.4),[.22,.26]);for(const k of [-.6,.6])fill(g,box(k-.08,-.62,.16,1.24,.02),'#56616b');const p=box(-1,-.5,2,1,.32);g.fillStyle=lg(g,0,-.5,0,.5,[[0,'#7e8a94'],[.2,'#f6f9fb'],[.42,'#c6d0d7'],[.75,'#8d99a3'],[1,'#58636d']]);g.fill(p);edge(g,p,'#46515a',.03);for(const k of [-.72,-.36,.36,.72])ln(g,k,-.48,k,.48,.02,'#6b7680');g.fillStyle=rg(g,0,-.04,.2,[[0,'#fff'],[1,'#8f9aa3']],-.05,-.05);g.fill(ell(0,-.04,.19,.19));edge(g,ell(0,-.04,.19,.19),'#56616b',.02);g.restore()};
const tum=(g,x,y,c)=>{const p=box(x-.85,y-.75,1.7,1.5,.06);khoi(g,p,[.3,.34]);bevel(g,x-.85,y-.75,1.7,1.5,c,.14,.06)};
function toa(g,c,f){khoi(g,box(-4,-4.5,8,9,.12),[.85,.95]);bevel(g,-4,-4.5,8,9,c,.4,.12);g.save();g.beginPath();g.rect(-3.55,-4.05,7.1,8.1);g.clip();for(const y of [-1.35,1.35])ln(g,-3.6,y,3.6,y,.02,sh(c,-.25));ln(g,0,-4.1,0,4.1,.02,sh(c,-.25));g.restore();
 for(const k of [-1,1])for(let y=-3.9;y<=4;y+=1.3)fill(g,box(k*3.8-.06,y-.06,.12,.12,.03),sh(c,-.3));f&&f(g)}
const NH=(g,p)=>{khoi(g,p,[.24,.24])};
function ngoi(g,c,ngang){const p=box(-2.3,-3,4.6,6,.06);NH(g,p);RENDER.fold(g,p,c,{ridge:1});g.save();g.clip(p);for(let y=-3+.28;y<3;y+=.28){g.strokeStyle='#0000001f';g.lineWidth=.03;g.beginPath();for(let x=-2.3;x<2.3;x+=.23){g.moveTo(x,y);g.quadraticCurveTo(x+.115,y+.08,x+.23,y)}g.stroke()}g.restore();
 const R=sh(c,.32);ln(g,0,-.7,0,.7,.13,R);for(const a of [-1,1])for(const b of [-1,1])ln(g,0,b*.7,a*2.24,b*2.94,.09,R);edge(g,p,sh(c,-.5),.05)}
function ton(g,c){const p=box(-2.3,-3,4.6,6,.05);NH(g,p);g.fillStyle=lg(g,-2.3,0,2.3,0,[[0,sh(c,.1)],[.49,sh(c,.36)],[.51,sh(c,-.06)],[1,sh(c,-.28)]]);g.fill(p);for(let y=-2.8;y<3;y+=.25){ln(g,-2.25,y,2.25,y,.03,sh(c,-.3)+'90');ln(g,-2.25,y+.05,2.25,y+.05,.025,sh(c,.5)+'90')}fill(g,box(-.13,-3,.26,6,.04),sh(c,.45));edge(g,p,sh(c,-.5),.05);fill(g,box(.75,-1.7,.9,1.2,.05),'#dff0f7cc');edge(g,box(.75,-1.7,.9,1.2,.05),'#7a8b96',.03)}
function sanThuong(g,c){NH(g,box(-2.3,-3,4.6,6,.08));bevel(g,-2.3,-3,4.6,6,c,.24,.08)}

/* ---- dải phân cách, cây bụi ---- */
const bong=(g,p,d=.16)=>khoi(g,p,[d,d*1.25]);
const coc=(g,y)=>{fill(g,ell(.04,y+.05,.17,.17),'#0004');g.fillStyle=rg(g,0,y,.17,[[0,'#ffe9a8'],[.5,'#f5b51e'],[1,'#b67908']],-.05,-.05);g.fill(ell(0,y,.16,.16))};
function daiCo(g){const p=box(-1.5,-8,3,16,.55);bong(g,p,.28);g.fillStyle=lg(g,-1.5,0,1.5,0,[[0,'#f2f3f1'],[.5,'#d9dcd8'],[1,'#a3a8a5']]);g.fill(p);edge(g,p,'#7e8582',.03);const q=box(-1.24,-7.74,2.48,15.48,.38);g.fillStyle=lg(g,-1.2,0,1.2,0,[[0,'#5f8d52'],[.45,'#7eab69'],[1,'#547f4a']]);g.fill(q);edge(g,q,'#49683f',.03);
 g.save();g.clip(q);for(let i=0;i<150;i++){const x=((i*.618)%1-.5)*2.4,y=((i*.381+.13*(i%7))%1-.5)*15.2;ln(g,x,y,x+.05,y-.14,.03,i%3?'#8fbd78':'#4c7743')}g.restore();for(const y of [-7.87,7.87])coc(g,y)}
const cayO=(g,x,y,R)=>{g.save();g.translate(x,y);tree(g,s,R);g.restore()};

/* ---- đèn tín hiệu ---- */
const R_='#ff3a35',Y_='#ffcf1f',G_='#2be56b';
function vo(g,x,y,w,h,r=.34){const p=box(x,y,w,h,r);g.save();g.translate(.09,.12);fill(g,p,'#0003');g.restore();g.fillStyle=w>h*1.5?lg(g,0,y,0,y+h,[[0,'#56616c'],[.16,'#333d47'],[.6,'#1f272f'],[1,'#0e1318']]):lg(g,x,0,x+w,0,[[0,'#56616c'],[.16,'#3a444e'],[.6,'#20282f'],[1,'#0e1318']]);g.fill(p);edge(g,p,'#0a0d11',.04);edge(g,box(x+.07,y+.07,w-.14,h-.14,r-.06),'#ffffff1f',.025)}
function mat(g,x,y,c,r=.55){fill(g,ell(x,y,r+.09,r+.09),'#0b0f13');if(c){g.fillStyle=rg(g,x,y,r*2.2,[[0,c+'90'],[.42,c+'60'],[1,c+'00']]);g.fill(ell(x,y,r*2.2,r*2.2));g.fillStyle=rg(g,x,y,r,[[0,mix(c,'#ffffff',.5)],[.45,c],[1,mix(c,'#000000',.16)]],-.12,-.14);g.fill(ell(x,y,r,r));fill(g,ell(x-.19,y-.24,.17,.1),'#ffffffc0')}
 else{g.fillStyle=rg(g,x,y,r,[[0,'#4a545e'],[.6,'#252d35'],[1,'#12171c']],-.14,-.16);g.fill(ell(x,y,r,r));fill(g,ell(x-.19,y-.25,.16,.085),'#ffffff2e')}
 g.strokeStyle='#080b0e';g.lineWidth=.07;g.lineCap='round';g.beginPath();g.arc(x,y,r+.08,Math.PI*1.08,Math.PI*1.92);g.stroke()}
function so(g,x,y,w,h,t,c){const p=box(x-w/2,y-h/2,w,h,.38);g.save();g.translate(.09,.12);fill(g,p,'#0003');g.restore();g.fillStyle=lg(g,0,y-h/2,0,y+h/2,[[0,'#262e36'],[.5,'#11161b'],[1,'#07090c']]);g.fill(p);edge(g,p,mix(c,'#0b0f13',.25),.075);g.save();g.clip(p);pl(g,[[x-w/2,y-h/2],[x+w*.1,y-h/2],[x-w*.3,y+h/2],[x-w/2,y+h/2]],'#ffffff0d');g.restore();text(g,t,x,y+h*.015,h*.78,c)}
const nguoi=(g,x,y,k,c,di)=>{g.save();g.translate(x,y);g.scale(k,k);g.strokeStyle=c;g.lineCap=g.lineJoin='round';fill(g,ell(0,-.48,.14,.14),c);const L=(P,w)=>{g.lineWidth=w;g.beginPath();P.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()};if(di){L([[0,-.22],[0,.08]],.2);L([[0,-.2],[-.3,0]],.12);L([[0,-.2],[.32,-.08]],.12);L([[0,.08],[-.28,.46]],.14);L([[0,.08],[.26,.42]],.14)}else{L([[0,-.2],[0,.12]],.24);L([[-.21,-.2],[-.21,.1]],.1);L([[.21,-.2],[.21,.1]],.1);L([[-.08,.12],[-.08,.5]],.13);L([[.08,.12],[.08,.5]],.13)}g.restore()};

/* ---- giá long môn ---- */
function bang(g,x,w,c,vien){const p=box(x,-4,w,3.4,.16);khoi(g,p,[.3,.35]);g.fillStyle=lg(g,x,-4,x+w,-.6,[[0,sh(c,.16)],[.5,c],[1,sh(c,-.12)]]);g.fill(p);edge(g,p,sh(c,-.4),.03);edge(g,box(x+.13,-3.87,w-.26,3.14,.08),vien,.09)}
const mt=(g,x,y,P,w)=>seg(g,P.map(q=>[x+q[0],y+q[1]]),w,'#fff');
function gia(g){const oto=BLUE;g.save();g.globalAlpha=.2;fill(g,box(-6.8,.45,13.9,.4,.1),'#081018');for(const k of [-7,7])fill(g,ell(k+.4,.45,.75,.75),'#081018');g.restore();
 for(const k of [-1,1]){g.strokeStyle='#56616b';g.lineWidth=.2;g.beginPath();g.moveTo(k*7,1.45);g.quadraticCurveTo(k*7,.35,k*5.8,.3);g.stroke();g.strokeStyle='#c9d2d9';g.lineWidth=.07;g.stroke()}
 for(let i=0;i<14;i++){const x=-6.5+i*13/14,X=x+13/14;seg(g,[[x,i%2?.25:-.25],[X,i%2?-.25:.25]],.075,'#87939d');seg(g,[[x,-.27],[x,.27]],.06,'#6f7a84')}barH(g,-6.8,6.8,-.3,.17);barH(g,-6.8,6.8,.3,.17);
 for(const x of [-4.4,-1.2,3.4]){fill(g,box(x-.08,-.75,.16,.8,.03),'#46515a')}
 for(const k of [-7,7]){fill(g,ell(k,0,.72,.72),'#46515a');g.fillStyle=rg(g,k,0,.72,[[0,'#eef2f5'],[.45,'#aeb9c1'],[1,'#57626c']],-.2,-.24);g.fill(ell(k,0,.68,.68));g.fillStyle=rg(g,k,0,.36,[[0,'#ffffff'],[1,'#8f9ba4']],-.1,-.12);g.fill(ell(k,0,.34,.34));for(let i=0;i<6;i++)fill(g,ell(k+Math.cos(i*1.047)*.52,Math.sin(i*1.047)*.52,.05,.05),'#39434c')}
 const B='#1f5fbf';bang(g,-5.8,2.8,B,'#fff');seg(g,[[-4.4,-2.75],[-4.4,-3.3]],.22,'#fff');pl(g,[[-4.4,-3.72],[-4.08,-3.25],[-4.72,-3.25]],'#fff');
 g.save();g.translate(-4.4,-1.62);fill(g,shape([[-.42,-.5],[.42,-.5],[.6,0],[-.6,0]],.06),'#fff');fill(g,box(-.7,-.08,1.4,.5,.14),'#fff');fill(g,shape([[-.34,-.4],[.34,-.4],[.43,-.1],[-.43,-.1]],.03),B);for(const k of [-1,1]){fill(g,ell(k*.47,.15,.1,.1),B);fill(g,box(k*.45-.13,.36,.26,.2,.04),'#fff')}g.restore();
 bang(g,-2.6,2.8,B,'#fff');const X=-1.25;seg(g,[[X,-2.5],[X,-3.3]],.2,'#fff');pl(g,[[X,-3.72],[X+.3,-3.26],[X-.3,-3.26]],'#fff');seg(g,[[X,-2.92],[X+.5,-2.92]],.2,'#fff');pl(g,[[X+.9,-2.92],[X+.46,-2.62],[X+.46,-3.22]],'#fff');
 const xe=(y,dap)=>{g.save();g.translate(-1.2,y);g.strokeStyle='#fff';g.lineJoin=g.lineCap='round';for(const k of [-.36,.36]){g.lineWidth=dap?.05:.085;g.stroke(ell(k,.12,dap?.18:.14,dap?.18:.14))}const L=(P,w)=>{g.lineWidth=w;g.beginPath();P.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()};if(dap){L([[-.36,.12],[-.16,-.16],[.2,-.16],[0,.12],[-.36,.12]],.05);L([[0,.12],[-.19,-.24]],.05);L([[-.27,-.24],[-.11,-.24]],.06);L([[.36,.12],[.17,-.26],[.3,-.28]],.05)}else{L([[-.4,-.1],[-.1,-.1],[.06,.06],[.2,-.06]],.17);L([[.36,.12],[.17,-.28],[.04,-.28]],.07)}g.restore()};xe(-1.92,0);xe(-1.2,1);
 bang(g,.8,5.2,'#f5ab20','#171c22');text(g,'GIỮ KHOẢNG CÁCH',3.4,-2.8,.6,'#171c22',{sx:.74});text(g,'AN TOÀN',3.4,-1.75,.76,'#171c22')}

/* ---- mặt đường chung ---- */
const nhua=(g,x,y,r)=>rg(g,x,y,r,[[0,sh(SET.road,.07)],[1,sh(SET.road,-.06)]]),CONG='#e9ebe9';
const cong=(g,x0,y0,x1,y1,w)=>{seg(g,[[x0,y0],[x1,y1]],w,'#8d9391');seg(g,[[x0,y0],[x1,y1]],w*.7,CONG)};

function vong(g){const R=17.1;for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4,d=.43,p=new Path2D();p.arc(0,0,19.5,a-d,a+d);p.arc(0,0,17.2,a+d,a-d,true);p.closePath();fill(g,p,SET.side);g.save();g.clip(p);for(let t=a-d;t<a+d;t+=.06)ln(g,Math.cos(t)*17,Math.sin(t)*17,Math.cos(t)*20,Math.sin(t)*20,.04,sh(SET.side,-.14));g.strokeStyle=sh(SET.side,-.14);g.lineWidth=.05;g.beginPath();g.arc(0,0,18.4,0,7);g.stroke();g.restore()}
 g.fillStyle=nhua(g,0,0,R);g.fill(ell(0,0,R,R));const arc=(r,a,b,w,c,dash)=>{g.save();g.setLineDash(dash||[]);g.strokeStyle=c;g.lineWidth=w;g.lineCap='butt';g.beginPath();g.arc(0,0,r,a,b);g.stroke();g.restore()};
 for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;arc(17.2,a-.43,a+.43,.36,'#8d9391');arc(17.22,a-.43,a+.43,.26,CONG);arc(16.6,a-.42,a+.42,.15,'#fff');
  arc(14.3,a-.24,a+.2,.34,'#fff');const t=a-.24,x=Math.cos(t)*14.3,y=Math.sin(t)*14.3;g.save();g.translate(x,y);g.rotate(t);pl(g,[[0,-1.15],[.72,.15],[-.72,.15]],'#fff');g.restore()}
 const n=24;arc(12,0,Math.PI*2,.16,'#fff',[12*Math.PI*2/n*.5,12*Math.PI*2/n*.5]);
 for(let i=0;i<6;i++){const q=.6+i*.96;for(let k=0;k<4;k++){g.save();g.rotate(k*Math.PI/2);pl(g,[[17.6,-q-.4],[17.6,-q+.4],[18.5,-q]],'#fff');g.restore()}}
 fill(g,ell(.3,.38,7.1,7.1),'#0003');g.fillStyle=lg(g,-7,-7,7,7,[[0,'#fbfcfb'],[.5,'#dcdfdc'],[1,'#a2a8a5']]);g.fill(ell(0,0,7.05,7.05));edge(g,ell(0,0,7.05,7.05),'#7e8582',.05);g.fillStyle=rg(g,0,0,6.6,[[0,'#93bd7b'],[.6,'#7aa967'],[1,'#5c8b50']],-1.5,-1.8);g.fill(ell(0,0,6.55,6.55));
 g.fillStyle=lg(g,-3,-3,3,3,[[0,'#f3f5f3'],[1,'#b3b9b5']]);g.fill(ell(0,0,3,3));g.fillStyle=rg(g,0,0,2.7,[[0,'#c98a9a'],[.55,'#b45a6e'],[1,'#8d4257']],-.5,-.6);g.fill(ell(0,0,2.68,2.68));for(let i=0;i<46;i++){const a=i*2.4,r=2.5*Math.sqrt(i/46);fill(g,ell(Math.cos(a)*r,Math.sin(a)*r,.17,.17),['#f2b8c4','#e58ba0','#fbe3a0'][i%3])}
 for(const [x,y,r] of [[-3.2,-3.9,1.25],[3.5,-3.6,1.05],[-4.7,1,1],[4.8,.9,1.2],[-2.5,4.4,1.15],[2.7,4.3,1]])cayO(g,x,y,r)}

function baiXe(g){const w=10.2,h=12.2;g.save();fill(g,moved(box(-w,-h,2*w,2*h,.2),.12,.16),'#0003');g.restore();const o=box(-w,-h,2*w,2*h,.2);g.fillStyle=lg(g,-w,-h,w,h,[[0,'#f5f6f4'],[.5,'#dcdfdb'],[1,'#b0b5b2']]);g.fill(o);edge(g,o,'#868d8a',.05);g.fillStyle=nhua(g,0,0,15);g.fillRect(-9.8,-11.8,19.6,23.6);g.fillRect(-10.25,-3.1,.6,5.5);
 for(const k of [-1,1]){seg(g,[[k*4.6,-11.2],[k*4.6,11.9-2.2]],.0001,'#fff');for(let i=0;i<9;i++){const y=-11.2+i*2.6;if(k<0&&y>-3.2&&y<2.8)continue;seg(g,[[k*4.6,y],[k*9.6,y]],.13,'#fff')}}
 const mui=(y,d)=>{seg(g,[[0,y],[0,y+d*1.5]],.22,'#ffffffd0');pl(g,[[-.5,y+d*1.4],[.5,y+d*1.4],[0,y+d*2.4]],'#ffffffd0')};mui(-6.6,1);mui(6.4,1);text(g,'BÃI GIỮ XE',0,-9.9,1.35,'#fff');
 const xe=(x,y,r,c)=>{g.save();g.translate(x,y);g.rotate(r);car(g,s,1.9,4.4,c);g.restore()},q=Math.PI/2;xe(-7.15,-7.3,q,DARK);xe(-7.15,-4.7,q,C[0]);xe(7.15,-4.7,-q,GOLD);xe(7.15,-2.1,-q,BLUE);xe(7.15,3.1,-q,RED);xe(7.15,5.7,-q,C[1]);
 g.save();g.translate(-10,-3);fill(g,box(.1,.1,.26,5.4,.1),'#0003');g.save();const t=box(-.14,0,.28,5.4,.1);g.clip(t);g.fillStyle='#fff';g.fillRect(-1,0,2,6);for(let i=0;i<5;i++){g.fillStyle='#d92b2b';g.fillRect(-1,.1+i*1.1,2,.55)}g.fillStyle=lg(g,-.14,0,.14,0,[[0,'#ffffff55'],[.5,'#ffffff00'],[1,'#00000055']]);g.fillRect(-.2,0,.4,6);g.restore();edge(g,t,'#59636c',.03);g.restore();
 const b=box(-10.55,2.2,2,2,.2);khoi(g,b,[.25,.3]);bevel(g,-10.55,2.2,2,2,'#b5483c',.2,.18);fill(g,ell(-10,2.62,.42,.42),'#2a323a');g.fillStyle=rg(g,-10,2.62,.36,[[0,'#dfe6ea'],[1,'#69747e']],-.1,-.1);g.fill(ell(-10,2.62,.32,.32));
 const p=box(-11.05,-5.5,2,2,.28);khoi(g,p,[.2,.25]);g.fillStyle=lg(g,-11,-5.5,-9,-3.5,[[0,'#3177cf'],[1,'#134a96']]);g.fill(p);edge(g,box(-10.94,-5.39,1.78,1.78,.2),'#fff',.08);text(g,'P',-10.05,-4.48,1.5,'#fff')}

function loiRe(g){fill(g,box(-1.2,-3.95,4.25,7.9,0),SET.side);for(const k of [-1,1]){for(let x=-.9;x<3;x+=.5)ln(g,x,k*2.95,x,k*3.9,.025,sh(SET.side,-.14));ln(g,-1.2,k*3.42,3.05,k*3.42,.025,sh(SET.side,-.14))}
 const p=new Path2D();p.moveTo(-3.1,-4.25);p.quadraticCurveTo(-1.9,-3,-1,-2.85);p.lineTo(3.05,-2.85);p.lineTo(3.05,2.85);p.lineTo(-1,2.85);p.quadraticCurveTo(-1.9,3,-3.1,4.25);p.closePath();const q=new Path2D();for(const k of [-1,1]){q.moveTo(-3.1,k*4.25);q.quadraticCurveTo(-1.9,k*3,-1,k*2.85);q.lineTo(3.05,k*2.85)}
 // phần vỉa hè ôm góc lượn
 for(const k of [-1,1]){const f=new Path2D();f.moveTo(-3.1,k*4.25);f.quadraticCurveTo(-1.9,k*3,-1,k*2.85);f.lineTo(-1,k*3.95);f.lineTo(-2.75,k*3.95);f.closePath();fill(g,f,SET.side)}
 g.fillStyle=nhua(g,0,0,5);g.fill(p);g.strokeStyle='#8d9391';g.lineWidth=.22;g.lineCap='butt';g.stroke(q);g.strokeStyle=CONG;g.lineWidth=.15;g.stroke(q);seg(g,[[-3.03,-3],[-3.03,3.4]],.15,'#fff',[1,.83]);
 text(g,'LỐI VÀO',0,-1.25,.86,'#ffd95a');seg(g,[[-1.45,1.1],[.5,1.1]],.3,'#fff');pl(g,[[1.6,1.1],[.45,.5],[.45,1.7]],'#fff')}

function dao(g){const T=d=>{const p=new Path2D(),x=-1.6+d,y=-2.6+d;p.moveTo(x,y);p.lineTo(1.6-d*2.1,y);p.quadraticCurveTo(-.55-d*.3,-.75-d*.4,-1.6+d,2.6-d*3.1);p.closePath();return p};
 const a=T(0);g.save();g.lineJoin='round';g.translate(.1,.13);edge(g,a,'#0003',.3);g.restore();edge(g,a,'#858c89',.34);edge(g,a,'#e9ebe9',.28);fill(g,a,SET.side);g.save();g.clip(a);for(let i=-3;i<3;i+=.4){ln(g,-2,i,2,i,.02,sh(SET.side,-.15));ln(g,i,-3,i,3,.02,sh(SET.side,-.15))}g.restore();const q=T(.36);g.fillStyle=lg(g,-1.4,-2.4,.6,1,[[0,'#8fbd78'],[1,'#5b8b4f']]);g.fill(q);edge(g,q,'#f1f3f1',.06);
 cayO(g,-.78,-1.78,.36);cayO(g,-.97,-.85,.24)}

function tram(g){const Y='#f2bd2c';fill(g,box(1.65,-8,2.25,16,0),SET.side);for(let y=-7.2;y<8;y+=.8)ln(g,1.7,y,3.88,y,.025,sh(SET.side,-.15));ln(g,2.75,-8,2.75,8,.025,sh(SET.side,-.15));cong(g,1.65,-8,1.65,8,.22);
 seg(g,[[-1.6,-8],[-1.6,8]],.17,Y,[1.45,.65]);seg(g,[[-1.68,-7.95],[1.35,-7.95]],.17,Y);seg(g,[[-1.68,7.95],[1.35,7.95]],.17,Y);const z=[];for(let i=0;i<=16;i++)z.push([i%2?.62:1.36,-7.95+i*15.9/16]);seg(g,z,.15,Y);
 text(g,'BUS',-.48,0,1.85,Y,{sx:.5});
 const p=box(2.02,-3.6,1.75,7.2,.26);khoi(g,p,[.34,.42]);g.fillStyle=lg(g,2,0,3.8,0,[[0,'#2f79b8'],[.5,'#1f5fa8'],[1,'#123f74']]);g.fill(p);const q=box(2.2,-3.4,1.39,6.8,.16);g.fillStyle=lg(g,2.2,-3.4,3.6,3.4,[[0,'#d9eef9'],[.35,'#9fcbe6'],[.6,'#82b5d6'],[1,'#b9dcee']]);g.fill(q);g.save();g.clip(q);for(const y of [-2.5,.6])pl(g,[[2.1,y+1],[3.7,y-.6],[3.7,y],[2.1,y+1.6]],'#ffffff55');g.restore();for(let i=1;i<5;i++)ln(g,2.2,-3.4+i*1.36,3.59,-3.4+i*1.36,.04,'#3f7fae');
 text(g,'TRẠM XE BUÝT',2.9,0,.74,'#0f3560',{r:Math.PI/2});
 const S=box(1.85,3.95,2.1,2.1,.16);khoi(g,S,[.14,.18]);g.fillStyle=lg(g,1.9,4,3.9,6,[[0,'#3177cf'],[1,'#134a96']]);g.fill(S);edge(g,S,'#fff',.05);fill(g,box(2.17,4.27,1.46,1.46,.06),'#fff');fill(g,box(2.3,4.62,1.2,.66,.1),'#11161b');for(let i=0;i<4;i++)fill(g,box(2.37+i*.28,4.7,.21,.22,.03),'#fff');for(const x of [2.58,3.22]){fill(g,ell(x,5.3,.14,.14),'#11161b');fill(g,ell(x,5.3,.06,.06),'#fff')}}

function hoLan(g){const p=box(-.1,-6.1,.22,12.2,.05);g.save();g.translate(.2,.1);fill(g,p,'#0003');g.restore();for(let y=-5.9;y<=6;y+=1.96)gl(g,box(-.22,y-.1,.2,.2,.04),'#8d98a1');g.fillStyle=lg(g,-.1,0,.12,0,[[0,'#5f6a74'],[.18,'#f4f7f9'],[.36,'#98a4ad'],[.5,'#66717b'],[.66,'#f4f7f9'],[.85,'#a5b0b8'],[1,'#56616b']]);g.fill(p);edge(g,p,'#46515a',.02);for(let y=-4.92;y<6;y+=1.96){ln(g,-.1,y,.12,y,.025,'#46515a')}for(let y=-5.9;y<=6;y+=1.96)fill(g,box(-.04,y-.08,.1,.16,.02),'#f2a71b')}

function ruong(g){const p=box(-6,-5.5,12,11,.12);g.fillStyle=lg(g,-6,-5.5,6,5.5,[[0,'#c2a079'],[1,'#8e6f4d']]);g.fill(p);edge(g,p,'#6f5539',.04);const q=box(-5.58,-5.08,11.16,10.16,.1);g.fillStyle=lg(g,-5.6,-5,5.6,5,[[0,'#86a659'],[.5,'#9aba64'],[1,'#749650']]);g.fill(q);edge(g,q,'#5d6f3a',.05);g.save();g.clip(q);
 for(let j=0;j<20;j++){const y=-4.85+j*.51;ln(g,-5.6,y+.14,5.6,y+.14,.09,'#5f7f41');for(let i=0;i<46;i++){const x=-5.5+i*.245+(j%2)*.12,h=.5+.5*Math.sin(i*12.9+j*78.2);g.fillStyle=h>.6?'#c5d67c':h>.3?'#a9c66d':'#87a957';g.beginPath();g.moveTo(x-.1,y+.1);g.quadraticCurveTo(x-.06,y-.08,x-.1,y-.16);g.quadraticCurveTo(x,y-.04,x+.01,y-.2);g.quadraticCurveTo(x+.02,y-.02,x+.12,y-.13);g.quadraticCurveTo(x+.07,y,x+.1,y+.1);g.fill()}}g.restore()}

const cotDen=(g,hai)=>{const X=1.95;g.save();g.translate(.06,.12);g.globalAlpha=.22;fill(g,box(hai?-2.8:0,-.08,hai?5.6:2.8,.16,.08),'#081018');g.restore();barH(g,hai?-X:0,X,0,.15);for(const k of hai?[-1,1]:[1]){g.save();g.scale(k,1);const p=shape([[X-.15,-.12],[X+.2,-.24],[X+.85,-.22],[X+1.02,0],[X+.85,.22],[X+.2,.24],[X-.15,.12]]);g.fillStyle=lg(g,0,-.24,0,.24,METAL);g.fill(p);edge(g,p,'#3d4750',.025);const q=box(X+.24,-.13,.62,.26,.1);g.fillStyle=lg(g,0,-.13,0,.13,[[0,'#fffdf2'],[1,'#ffe19a']]);g.fill(q);edge(g,q,'#8a7a4c',.015);g.restore()}
 fill(g,ell(0,0,.36,.36),'#3d4750');g.fillStyle=rg(g,0,0,.34,[[0,'#f6f9fb'],[.5,'#aab5be'],[1,'#5a656f']],-.1,-.12);g.fill(ell(0,0,.33,.33));g.fillStyle=rg(g,0,0,.16,[[0,'#ffffff'],[1,'#7b8690']],-.05,-.05);g.fill(ell(0,0,.15,.15))};

Object.assign(VE,{
 xe_cuu_thuong:amb,xe_quan_su:army,container_dau_bang_40:g=>dauBang(g,12.25),container_dau_bang_20:g=>dauBang(g,6.9),container_dau_my_40:g=>dauMy(g,12.25,0,0),
 container_dau_my_re:g=>dauMy(g,6.6,-.6,.4),xe_cong_an:ca,xe_cong_an_bat_den:lit(ca),xe_may:g=>may(g,RED,0),xe_may_lai_phai:g=>may(g,GOLD,.4),
 xe_dap_mu_bao_hiem:g=>dap(g,BLUE,{head:'#f4f5f6'}),xe_dap_non_la:g=>dap(g,BLUE),nguoi_di_bo_nguoi_lon:g=>di(g,BLUE),nguoi_di_bo_non_la:g=>di(g,RED,{head:'nonla'}),nguoi_di_bo_mu_bao_hiem:g=>di(g,'#4c9a76',{head:'#f4f5f6'}),xe_cuu_thuong_bat_den:lit(amb),xe_cuu_hoa_bat_den:lit(g=>truck(g,s,2.5,8.4,'#d5302b',0,{fire:1,cargo:'#d5302b'})),
 o_to_mo_cua:moCua,xe_may_nga:nga,xe_dap_tre_em:xdTre,nguoi_di_bo_tre_em:treEm,
 nha_nho_1:g=>ngoi(g,'#b4573f'),nha_nho_2:g=>ton(g,'#6f93ab'),nha_nho_3:g=>{ngoi(g,'#8f3434');const p=box(.75,.9,.7,.7,.06);khoi(g,p,[.16,.18]);gl(g,p,'#d8d3c8');fill(g,box(.92,1.07,.36,.36,.04),'#262c32')},
 nha_nho_4:g=>{sanThuong(g,'#a9a59c');tum(g,-.95,-1.75,'#c4beb2');g.save();g.translate(1.05,-1.95);g.scale(.72,.72);bon(g,0,0);g.restore();dieuHoa(g,1.2,1.9,.85);for(const [x,y] of [[-1.5,2.2],[-1.5,1.4],[-.75,2.25]]){gl(g,box(x-.28,y-.28,.56,.56,.06),'#b5654a');cayO(g,x,y,.24)}},
 toa_nha_1:g=>toa(g,'#7f9488',g=>{pin(g,-1.1,-2.3,4);pin(g,-1.1,-.75,4);tum(g,2.3,-2.5,'#95a89d');dieuHoa(g,-2.3,2.7);dieuHoa(g,-.9,2.7);bon(g,1.9,2.2)}),
 toa_nha_2:g=>toa(g,'#8b98a3',g=>{bon(g,-1.9,-2.8);pin(g,1.9,-2.7,4);dieuHoa(g,-2.4,2.8);dieuHoa(g,-1,2.8);tum(g,2.2,2.6,'#a0acb5');const p=box(-2.7,-.75,5.4,1.6,.2);khoi(g,p,[.2,.25]);g.fillStyle=lg(g,0,-.75,0,.85,[[0,'#ffffff'],[1,'#dfe4e8']]);g.fill(p);edge(g,p,RED,.09);text(g,'PHỞ BÒ',0,.04,1.2,RED)}),
 toa_nha_3:g=>toa(g,'#a56f5c',g=>{tum(g,-2.2,-2.6,'#b98573');bon(g,1.8,-2.7);pin(g,-1.6,1,3);pin(g,-1.6,2.5,3);dieuHoa(g,2.2,.5);dieuHoa(g,2.2,1.7);dieuHoa(g,2.2,2.9)}),
 toa_nha_mai_tron:g=>toa(g,'#a56f5c'),
 cot_den_duong:g=>cotDen(g,0),cot_den_hai_can:g=>cotDen(g,1),tram_xe_buyt:tram,bai_giu_xe:baiXe,loi_re_vao_bai:loiRe,tieu_dao:dao,vong_xuyen:vong,ho_lan:hoLan,ruong_lua:ruong,
 dai_phan_cach_be_tong:g=>{const p=box(-.32,-8,.64,16,.26);bong(g,p);g.fillStyle=lg(g,-.32,0,.32,0,[[0,'#b9bfbc'],[.3,'#f2f4f2'],[.36,'#fbfcfb'],[.64,'#dfe2df'],[.7,'#b5bab7'],[1,'#858c89']]);g.fill(p);edge(g,p,'#737a77',.025);for(let y=-6;y<8;y+=2)ln(g,-.3,y,.3,y,.03,'#7b827f');for(const y of [-7.72,7.72])coc(g,y)},
 dai_phan_cach_rao_sat:g=>{const p=box(-.3,-8,.6,16,.22);bong(g,p);g.fillStyle=lg(g,-.3,0,.3,0,[[0,'#d5dad8'],[.5,'#b9bfbd'],[1,'#878e8b']]);g.fill(p);edge(g,p,'#6b726f',.025);fill(g,box(-.02,-7.5,.16,15,.05),'#0004');const q=box(-.08,-7.5,.16,15,.06);g.fillStyle=lg(g,-.08,0,.08,0,METAL);g.fill(q);edge(g,q,'#46515a',.015);for(let y=-7;y<=7;y+=1.556){fill(g,ell(.04,y+.05,.17,.17),'#0004');g.fillStyle=rg(g,0,y,.17,[[0,'#fff'],[.6,'#b9c3cb'],[1,'#626d77']],-.05,-.05);g.fill(ell(0,y,.16,.16))}for(const y of [-7.72,7.72])coc(g,y)},
 dai_phan_cach_tham_co:daiCo,
 dai_phan_cach_cay_xanh:g=>{daiCo(g);for(const y of [-5.2,0,5.2])cayO(g,0,y,1.12)},
 dai_phan_cach_cay_bui:g=>{daiCo(g);for(let i=0;i<7;i++)cayO(g,i%2?.42:-.42,-6.6+i*2.2,.52)},
 den_3_mau_doc:g=>{so(g,0,-3.75,2.8,2.35,'15',R_);vo(g,-.8,-2.35,1.6,4.7);mat(g,0,-1.45,R_);mat(g,0,0);mat(g,0,1.45)},
 den_3_mau_ngang:g=>{so(g,0,-2.15,2.8,2.35,'10',G_);vo(g,-2.35,-.8,4.7,1.6);mat(g,-1.45,0);mat(g,0,0);mat(g,1.45,0,G_)},
 den_co_mui_ten:g=>{so(g,0,-3.75,2.8,2.35,'15',R_);vo(g,-.8,-2.35,1.6,4.7);mat(g,0,-1.45,R_);mat(g,0,0);mat(g,0,1.45);vo(g,.98,.75,1.6,1.6);const p=new Path2D();p.moveTo(1.36,2.08);p.lineTo(1.36,1.62);p.quadraticCurveTo(1.36,1.3,1.68,1.3);p.lineTo(1.86,1.3);p.lineTo(1.86,1.02);p.lineTo(2.34,1.44);p.lineTo(1.86,1.86);p.lineTo(1.86,1.58);p.lineTo(1.64,1.58);p.lineTo(1.64,2.08);p.closePath();for(const [w,a] of [[.5,'22'],[.28,'33']])edge(g,p,G_+a,w);fill(g,p,G_);so(g,1.8,-.35,2.15,1.8,'10',G_)},
 den_2_mau:g=>{so(g,0,-3,2.8,2.35,'10',G_);vo(g,-.8,-1.6,1.6,3.2);mat(g,0,-.73);mat(g,0,.73,G_)},
 den_vang_nhay:g=>{vo(g,-.82,-.82,1.64,1.64,.36);mat(g,0,0,Y_,.56)},
 den_nguoi_di_bo:g=>{so(g,0,-2.95,2.8,2.35,'10',G_);vo(g,-.86,-1.65,1.72,3.3);fill(g,box(-.66,-1.45,1.32,1.38,.16),'#0b0f13');fill(g,box(-.66,.07,1.32,1.38,.16),'#0b0f13');nguoi(g,0,-.76,1,'#3a2a2e',0);g.fillStyle=rg(g,0,.76,.95,[[0,G_+'44'],[1,G_+'00']]);g.fill(ell(0,.76,.95,.95));nguoi(g,0,.8,1,G_,1)},
 gia_long_mon:gia
});
})();
