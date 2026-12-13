/* BỘ 12: Khối 3D. Mọi vật là khối đùn theo MỘT hướng cố định trên màn hình (xuống dưới, lệch phải), sáng từ trên trái.
   Hướng được tính ngược từ ma trận hiện tại, nên xe xoay hướng nào thành bên vẫn đổ cùng phía. */
(()=>{
const s='solid',RED_=P_(1),YEL_=P_(2),BLUE=P_(3),JADE=P_(4),VIO=P_(5),WHITE='#f8fafc',INKT='#26303c',GL='#2f4a68',ASPH=SET.road,WALK=SET.side;
const DX=.55;
const dir=g=>{const m=g.getTransform(),d=m.a*m.d-m.b*m.c||1e-9,k=Math.sqrt(Math.abs(d));return [(m.d*DX-m.c)*k/d,(m.a-m.b*DX)*k/d,k]};
/* đùn khối cao H mét: thành bên tối dần xuống chân, mặt trên chuyển sáng, cạnh vát trắng phía nắng */
function ext(g,p,c,H=.2,o={}){const [ux,uy,k]=dir(g),n=Math.max(3,Math.min(70,Math.ceil(H*k/1.3))),w=o.wall||c;for(let i=n;i>0;i--)fill(g,moved(p,ux*H*i/n,uy*H*i/n),mix(sh(w,-.54),sh(w,-.27),1-i/n));o.side&&o.side();
 const [a,b,d,e]=p.b,x=(a+d)/2,y=(b+e)/2,R=Math.hypot(d-a,e-b)/2.4,q=g.createLinearGradient(x-ux*R,y-uy*R,x+ux*R,y+uy*R);q.addColorStop(0,sh(c,.27));q.addColorStop(.5,sh(c,.05));q.addColorStop(1,sh(c,-.12));fill(g,p,q);
 const t=o.b??Math.min(.07,Math.min(d-a,e-b)*.06);crescent(g,p,ux*t,uy*t*.8,sh(c,.64));crescent(g,p,-ux*t*.8,-uy*t*.6,sh(c,-.16))}
RENDER.solid=(g,p,c,o={})=>ext(g,p,c,o.H??.2*((o.k||1)>=.75?Math.min(1,o.k||1):(o.k||1)*.55));
/* bóng đổ: bắt đầu từ chân khối, kéo thêm cùng hướng */
const sha=(g,p,H=.2)=>{const [ux,uy,k]=dir(g),L=H*.8+.06,n=Math.max(8,Math.min(34,Math.ceil(L*k/1.6)));g.save();g.globalAlpha=1-Math.pow(.56,1/n);for(let i=1;i<=n;i++)fill(g,moved(p,ux*(H*.95+L*i/n),uy*(H*.78+L*.6*i/n)),'#000000');g.restore()};
shadow=(g,_s,p)=>sha(g,p,Math.min(.2,Math.min(p.b[2]-p.b[0],p.b[3]-p.b[1])*.2));
/* khối hộp thẳng trục: thành phải tối hơn thành trước */
const khoi=(g,x,y,w,h,r,c,H,o={})=>ext(g,box(x,y,w,h,r),c,H,{...o,side(){const [ux,uy]=dir(g),q=r*.55,X=x+w;g.fillStyle='#0b142438';g.beginPath();g.moveTo(X,y+q);g.lineTo(X+ux*H,y+q+uy*H);g.lineTo(X+ux*H,y+h-q*.5+uy*H);g.lineTo(X,y+h-q*.5);g.fill();o.side&&o.side()}});
/* ô cửa trên thành trước (mặt nam) và thành phải (mặt đông) */
const cuaNam=(g,x0,x1,y,H,n,u0,u1,c,gap=.28)=>{const [ux,uy]=dir(g),w=(x1-x0)/n;g.fillStyle=c;for(let i=0;i<n;i++){const a=x0+w*(i+gap/2),b=a+w*(1-gap);g.beginPath();g.moveTo(a+ux*H*u0,y+uy*H*u0);g.lineTo(b+ux*H*u0,y+uy*H*u0);g.lineTo(b+ux*H*u1,y+uy*H*u1);g.lineTo(a+ux*H*u1,y+uy*H*u1);g.fill()}};
const cuaDong=(g,x,y0,y1,H,n,u0,u1,c,gap=.28)=>{const [ux,uy]=dir(g),w=(y1-y0)/n;g.fillStyle=c;for(let i=0;i<n;i++){const a=y0+w*(i+gap/2),b=a+w*(1-gap);g.beginPath();g.moveTo(x+ux*H*u0,a+uy*H*u0);g.lineTo(x+ux*H*u0,b+uy*H*u0);g.lineTo(x+ux*H*u1,b+uy*H*u1);g.lineTo(x+ux*H*u1,a+uy*H*u1);g.fill()}};
const word=(g,t,x,y,sz,c,maxW,w=800)=>{g.save();g.translate(x,y);g.scale(sz/100,sz/100);g.font=`${w} 100px "Segoe UI",Arial,sans-serif`;const m=g.measureText(t).width,q=maxW?Math.min(1,maxW/(m*sz/100)):1;g.scale(q,1);g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(t,0,0);g.restore()};
const seg=(g,P,w,c,d,cap='round')=>{g.save();g.strokeStyle=c;g.lineWidth=w;g.lineCap=cap;g.lineJoin='round';if(d)g.setLineDash(d);g.beginPath();P.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke();g.restore()};
const arc=(g,r,a,b,w,c,d)=>{g.save();g.strokeStyle=c;g.lineWidth=w;if(d)g.setLineDash(d);g.beginPath();g.arc(0,0,r,a,b);g.stroke();g.restore()};
const at2=(g,x,y,r,f)=>{g.save();g.translate(x,y);g.rotate(r);f();g.restore()};
const glow=(g,x,y,R,c,r0=.1)=>{for(let i=0;i<9;i++){const r=r0+(R-r0)*(1-i/9);g.globalAlpha=.07;fill(g,ell(x,y,r,r),c)}g.globalAlpha=1};

/* ---- ghi đè chi tiết nền cho đúng khối ---- */
{const f=limb;limb=(g,_s,P,w,c)=>{const [ux,uy]=dir(g),H=Math.min(.07,w*.5);for(let i=3;i>0;i--)seg(g,P.map(q=>[q[0]+ux*H*i/3,q[1]+uy*H*i/3]),w,sh(c,-.4));seg(g,P,w,c);seg(g,P.map(q=>[q[0]-ux*w*.16,q[1]-uy*w*.16]),w*.28,sh(c,.3))}}
{const f=head;head=(g,_s,y,kind,R)=>{if(kind!='nonla')return f(g,s,y,kind,R);f(g,s,y,'hair',.17);g.save();g.translate(0,y+.02);g.scale(.84,.84);f(g,s,0,kind);g.restore()}}
/* đèn pha, đèn hậu nằm trong hốc sẫm nên tách khỏi mọi màu thân xe */
lampsOf=(g,_s,w,l,o={})=>{const X=w/2,Y=l/2;for(const k of [-1,1]){g.save();g.scale(k,1);const f=shape([[X*.42,-Y*.945],[X*.8,-Y*.87],[X*.85,-Y*.75],[X*.5,-Y*.84]],.04),r=shape([[X*.36,Y*.94],[X*.8,Y*.9],[X*.88,Y*.77],[X*.74,Y*.79],[X*.36,Y*.85]],.04);
 edge(g,f,'#1c2430',.07);fill(g,f,'#fff4c9');fill(g,shape([[X*.46,-Y*.925],[X*.66,-Y*.885],[X*.62,-Y*.85],[X*.5,-Y*.87]],.02),'#ffffff');
 if(o.brake)for(const [q,a] of [[.62,.12],[.42,.18],[.24,.3]]){g.globalAlpha=a;edge(g,r,'#ff2418',q)}g.globalAlpha=1;edge(g,r,o.brake?'#ffd9d4':'#1c2430',.07);fill(g,r,o.brake?'#ff3a2c':'#c4141c');
 if(o.brake)ln(g,X*.45,Y*.9,X*.72,Y*.865,.07,'#fff0ea');else ln(g,X*.45,Y*.885,X*.7,Y*.85,.03,'#ff8a80');g.restore()}};
rearL=(g,_s,w,l)=>{for(const k of [-1,1]){const p=box(k*w*.36-.22,l/2-.17,.44,.14,.05);edge(g,p,'#1c2430',.06);fill(g,p,'#e0262a')}};
let ON=false;
lightbar=(g,_s,y,w,c2='#2f63f0')=>{const fire=c2=='#f0312f',b=box(-w/2-.07,y-.22,w+.14,.44,.09);ext(g,b,fire?'#f4f6f8':'#39424f',.12);const on=[ '#ff2a24',c2 ],off=['#7a2a2e',fire?'#7a2a2e':'#2b3d72'];
 if(ON)for(const k of [-1,1])glow(g,k*w*.26,y,fire?.95:.85,fire?'#ffd0c0':k<0?'#ff2a24':c2,.15);for(const k of [-1,1]){const q=box(k<0?-w/2+.02:.03,y-.15,w/2-.05,.27,.07),c=(ON?on:off)[k<0?0:1];if(ON){fill(g,q,c);crescent(g,q,-.02,-.03,sh(c,-.25));fill(g,box(k*w*.26-w*.13,y-.075,w*.26,.08,.04),'#ffffff')}else{fill(g,q,c);crescent(g,q,.025,.03,sh(c,.35))}}};
const on=f=>g=>{ON=true;f(g);ON=false};
const banh=(g,x,y,w,h,a=0)=>tyre(g,s,x,y,w,h,a);
const guong=(g,w,y)=>{for(const k of [-1,1]){seg(g,[[k*w/2,y],[k*(w/2+.2),y-.04]],.07,INKT);ext(g,box(k*(w/2+.2)-.08,y-.2,.16,.36,.06),'#3a4553',.1)}};
const denTruoc=(g,w,y)=>{for(const k of [-1,1]){const f=box(k*w*.29-.2,y+.07,.4,.14,.06);edge(g,f,'#1c2430',.05);fill(g,f,'#fff4c9')}};

/* ---- xe thùng: cabin thấp, thùng cao hơn ---- */
function cabin(g,w,y,h,c,H=.3){khoi(g,-w/2,y,w,h,.3,c,H,{side(){cuaDong(g,w/2,y+.75,y+h-.1,H,1,.15,.62,GL,.1)}});windscreen(g,s,w,y+.22);khoi(g,-w*.37,y+.86,w*.74,h-1.02,.16,sh(c,.06),.1);denTruoc(g,w,y)}
function thung(g,x,y,w,h,c,H,f){khoi(g,x,y,w,h,.09,c,H);f&&f()}
function xeTai(g,w,l,c,f,H=.5){const y=-l/2,hc=1.8,yb=y+hc+.22,hb=l/2-H*.8-yb,x=-w/2,tw=w-DX*H*.6;sha(g,box(-w/2,y,w,l-.35,.2),.4);wheels4(g,s,w,l,0,[-.68,.42,.68],.36,.86);guong(g,w,y+.6);fill(g,box(-w*.32,y+hc-.1,w*.64,.6,.05),'#232a33');cabin(g,w-.1,y,hc,c);f(x,yb,tw,hb,H)}
VE.xe_tai=g=>xeTai(g,2.28,7,BLUE,(x,y,w,h,H)=>thung(g,x,y,w,h,'#eef1f4',H,()=>{for(let i=1;i<7;i++){const q=y+h*i/7;ln(g,x+.14,q,x+w-.14,q,.045,'#c5ccd4');ln(g,x+.14,q+.045,x+w-.14,q+.045,.03,'#ffffff');const [ux,uy]=dir(g);ln(g,x+w,q,x+w+ux*H,q+uy*H,.03,'#00000030')}duoi(g,x,w,y+h,H)}));
/* đèn hậu và khe cửa nằm trên thành sau của thùng */
const duoi=(g,x,w,y,H)=>{const [ux,uy]=dir(g),P=(a,u)=>[a+ux*H*u,y+uy*H*u];seg(g,[P(x+w/2,.08),P(x+w/2,.92)],.04,'#00000055');for(const k of [0,1]){const a=k?x+w-.5:x+.12;seg(g,[P(a,.78),P(a+.36,.78)],.16,'#1c2430');seg(g,[P(a,.78),P(a+.36,.78)],.1,'#ff3a34')}};
const cuuhoa=g=>{xeTai(g,2.4,8.4,'#d9342e',(x,y,w,h,H)=>thung(g,x,y,w,h,'#d9342e',H,()=>{cuaDong(g,x+w,y+.2,y+h-.1,H,5,.25,.85,'#eef1f4',.2);for(const k of [0,1])fill(g,box(k?x+w-.2:x+.1,y+.2,.1,h-.4,.03),'#ffd23f');const L=-.48+x+w/2,y0=y+.35,y1=y+h-.55;fill(g,box(L-.06,y0,1.08,y1-y0,.06),'#8f1d1a');const [ux,uy]=dir(g);for(const [c,d] of [['#4b1513',.13],['#f6f8fa',0]]){for(let q=y0+.2;q<y1;q+=.38)ln(g,L+ux*d,q+uy*d,L+.96+ux*d,q+uy*d,.08,c);for(const k of [0,.96])ln(g,L+k+ux*d,y0+uy*d,L+k+ux*d,y1+uy*d,.12,c)}ext(g,ell(x+w/2,y+h-.4,.27,.27),'#e9edf1',.12);fill(g,ell(x+w/2,y+h-.4,.1,.1),INKT);duoi(g,x,w,y+h,H)}),.48);lightbar(g,s,-4.2+1.22,1.4,'#f0312f')};
VE.xe_cuu_hoa=cuuhoa;VE.xe_cuu_hoa_bat_den=on(cuuhoa);
VE.xe_quan_su=g=>{const G='#7f9457',D='#667f48';xeTai(g,2.28,6.8,G,(x,y,w,h,H)=>{khoi(g,x,y,w,h,.22,D,H);const p=box(x,y,w,h,.22);g.save();g.clip(p);flecks(g,p,16,(a,b,t,i)=>{g.globalAlpha=.5;fill(g,ell(a,b,.25+.3*t,.2+.2*t),i%2?'#51683a':'#8f9a5d')});g.globalAlpha=1;for(let i=1;i<6;i++){const q=y+h*i/6;ln(g,x,q,x+w,q,.12,sh(D,-.3));ln(g,x,q-.09,x+w,q-.09,.05,sh(D,.35))}g.restore();duoi(g,x,w,y+h,H)});ext(g,ell(0,-2.06,.4,.4),'#333b45',.14);fill(g,ell(0,-2.06,.2,.2),'#8b979f');fill(g,ell(0,-2.06,.08,.08),INKT)};
VE.xe_buyt=g=>{const w=2.2,l=8.5,y=-4.5,H=.5,c=YEL_;sha(g,box(-1.15,y,w,l,.35),H);wheels4(g,s,2.4,9,0,[-.62,.5],.36,.95);guong(g,2.3,y+.45);khoi(g,-1.17,y,w,l,.36,c,H,{side(){cuaDong(g,-1.17+w,y+.8,y+l-.3,H,7,.14,.58,GL,.16);cuaNam(g,-.95,.8,y+l,H,1,.14,.5,GL,.02)}});g.save();g.translate(-.07,0);windscreen(g,s,w,y+.16);denTruoc(g,w,y-.02);
 khoi(g,-.82,y+1.05,1.64,l-1.65,.24,sh(c,.45),.1);for(const q of [-1.6,1.5]){khoi(g,-.48,q-.6,.96,1.1,.14,'#e8ecf0',.2);for(let i=-1;i<=1;i++)ln(g,-.27,q-.06+i*.22,.27,q-.06+i*.22,.06,'#8894a1')}g.restore();const [ux,uy]=dir(g);for(const a of [-1,.72])seg(g,[[a+ux*H*.8,y+l+uy*H*.8],[a+.3+ux*H*.8,y+l+uy*H*.8]],.12,'#ff3a34')};
const cuuthuong=g=>{const W='#f4f7fa',R='#e0322c',B=shape([[-.62,-2.7],[.62,-2.7],[.9,-2.4],[.97,-1.75],[.97,2.35],[-.97,2.35],[-.97,-1.75],[-.9,-2.4]],.18);sha(g,B,.35);wheels4(g,s,1.95,5.4,0,[-.6,.52],.32,.78);mirrors(g,s,1.95,-1.5,W);ext(g,B,W,.35);denTruoc(g,1.45,-2.7);windscreen(g,s,1.9,-2.08);
 khoi(g,-.86,-1.28,1.6,3.5,.12,'#ffffff',.22,{side(){cuaDong(g,.74,-1.2,2.15,.22,1,.2,.8,R,.02)}});fill(g,box(-.8,-1.2,.09,3.34,.03),R);fill(g,box(.59,-1.2,.09,3.34,.03),R);fill(g,box(-.2,-.1,.28,1.16,.03),R);fill(g,box(-.64,.34,1.16,.28,.03),R);g.save();g.translate(-.06,0);lightbar(g,s,-.86,1.24);g.restore();for(const k of [-1,1]){const p=box(k*.66-.1,2.44,.4,.14,.05);edge(g,p,'#1c2430',.05);fill(g,p,'#e0262a')}};
VE.xe_cuu_thuong=cuuthuong;VE.xe_cuu_thuong_bat_den=on(cuuthuong);
const congan=g=>{const l=4.7,bw=1.9*CAR[s].w,c='#1f57c0';car(g,s,1.9,l,'#f3f6f9');for(const k of [-1,1])fill(g,box(k*bw*.435-.05,-l*.16,.1,l*.45,.04),c);fill(g,box(-.46,-l*.395,.92,.3,.07),c);word(g,'CSGT',0,-l*.395+.155,.24,'#ffffff',.8);lightbar(g,s,l*.06,1.02)};
VE.xe_cong_an=congan;VE.xe_cong_an_bat_den=on(congan);
VE.xe_ban_tai=g=>{const w=1.95*.96,l=5.3,c=BLUE,B=sym(CAR.solid.body,w,l-.15,.2);g.translate(0,-.06);sha(g,B,.25);wheels4(g,s,w,l,0,[-.62,.6],.34,.8);mirrors(g,s,w,-l*.17,c);ext(g,B,c,.24);lampsOf(g,s,w,l-.15);for(const k of [-1,1])ln(g,k*.36,-1.4,k*.3,-2.25,.035,sh(c,-.24));fill(g,box(-.34,-2.57,.68,.1,.04),INKT);
 glass(g,s,sym([[0,-.47],[.66,-.46],[.82,-.32],[.82,.04],[.74,.13],[0,.13]],w,l,.12));for(const k of [-1,1])ln(g,k*.69,-1.02,k*.52,-.5,.08,c);ext(g,box(-.58,-.56,1.16,.8,.14),c,.16);
 const T=box(-.76,.48,1.52,1.4,.08);fill(g,T,'#222a34');g.save();g.clip(T);crescent(g,T,.16,.28,'#0f151d');for(let i=-3;i<=3;i++)ln(g,i*.2,.8,i*.2,1.85,.045,'#46525f');g.restore();edge(g,T,sh(c,.3),.04)};

/* ---- container: gốc = tâm đầu kéo 6,2 m; chốt kéo tại KP ---- */
const KP=1.75;
function khung(g,y0,a){ext(g,box(-.5,y0,1,3.0-y0,.08),'#3b4552',.12);for(const k of [-1,1]){banh(g,k*.96,1.35,.4,.92);banh(g,k*.96,2.4,.4,.92);banh(g,k*1.0,-2.1,.36,.95,a)}}
function romooc(g,L,c,ang){at2(g,0,KP,ang,()=>{const H=.5,w=2.2,y0=-1.2,h=L-H*(ang?.3:.85),B=box(-w/2-.08,y0,w,h,.06);sha(g,B,H);for(const k of [-1,1])for(let i=0;i<(L>10?3:2);i++)banh(g,k*1.06,y0+L-1.5-i*1.12,.38,.95);
 const [ux,uy]=dir(g),X0=-w/2-.08,X1=X0+w,n=Math.round(h/.4);ang?ext(g,B,c,H):khoi(g,X0,y0,w,h,.06,c,H);
 for(let i=1;i<n;i++){const q=y0+h*i/n;ln(g,X0+.16,q,X1-.16,q,.1,sh(c,-.17));ln(g,X0+.16,q-.07,X1-.16,q-.07,.05,sh(c,.36));if(ux>0)ln(g,X1,q,X1+ux*H,q+uy*H,.05,'#00000038');else ln(g,X0,q,X0+ux*H,q+uy*H,.05,'#00000038')}
 for(const a of [X0+.1,X1-.1])for(const q of [y0+.1,y0+h-.1])ext(g,box(a-.1,q-.1,.2,.2,.03),'#d9dfe5',.05);duoi(g,X0,w,y0+h,H)})}
const day=(g,y)=>{for(const [x,c] of [[-.22,'#ff5a4e'],[0,'#ffc83d'],[.22,'#58a6ff']]){g.strokeStyle=c;g.lineWidth=.06;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x*2.6,y+.45,x,y+.95);g.stroke()}};
function dauBang(g,L,c,t){sha(g,box(-1.12,-3.1,2.24,2.3,.3),.35);khung(g,-1.1,0);for(const k of [-1,1])ext(g,box(k*.8-.18,-.55,.36,.8,.1),'#ccd4dc',.12);guong(g,2.2,-2.5);cabin(g,2.2,-3.1,2.1,c,.35);khoi(g,-.55,-1.62,1.1,.28,.08,sh(c,.3),.14);day(g,-.62);romooc(g,L,t,0)}
VE.container_dau_bang_40=g=>dauBang(g,12.4,RED_,'#e07a45');VE.container_dau_bang_20=g=>dauBang(g,7,JADE,'#3f78c9');
function dauMy(g,L,a,ang){const c='#d63c3c';sha(g,box(-1,-3.1,2,3.1,.3),.3);khung(g,-1.5,a);for(const k of [-1,1])ext(g,shape([[k*.5,-2.92],[k*.94,-2.82],[k*1.06,-2.3],[k*1.04,-1.6],[k*.5,-1.5]],.14),sh(c,-.06),.16);ext(g,shape([[-.52,-3.1],[.52,-3.1],[.66,-2.4],[.72,-1.25],[-.72,-1.25],[-.66,-2.4]],.1),c,.24);fill(g,box(-.36,-3.07,.72,.14,.04),'#eef2f5');for(const k of [-1,1]){ln(g,k*.28,-2.75,k*.38,-1.5,.04,sh(c,-.3));const f=ell(k*.8,-2.66,.13,.13);edge(g,f,'#1c2430',.05);fill(g,f,'#fff4c9')}
 guong(g,1.96,-1.1);khoi(g,-.98,-1.45,1.96,1.6,.2,c,.34);windscreen(g,s,1.9,-1.4);khoi(g,-.72,-.74,1.44,.76,.14,sh(c,.1),.14);for(let i=-2;i<=2;i++)fill(g,ell(i*.26,-.66,.05,.05),'#ffd98a');for(const k of [-1,1]){ext(g,ell(k*1.1,-.1,.15,.15),'#dde4ea',.3);fill(g,ell(k*1.1,-.1,.075,.075),INKT)}day(g,.14);romooc(g,L,'#e6ebf0',ang)}
VE.container_dau_my_40=g=>dauMy(g,12.4,0,0);VE.container_dau_my_re=g=>dauMy(g,7,.38,-.6);

VE.o_to_mo_cua=g=>{const c=RED_;at2(g,-.88,-.42,1.13,()=>{const p=box(-.09,0,.2,1.15,.06);sha(g,p,.16);ext(g,p,c,.16);fill(g,box(-.03,.16,.09,.8,.04),GL)});car(g,s,1.9,4.4,c);const o=shape([[-.9,-.36],[-.72,-.32],[-.72,.58],[-.9,.62]],.04);fill(g,o,'#161d27');ext(g,box(-.8,0,.15,.46,.06),'#5b6878',.05)};

/* ---- hai bánh và người ---- */
const denMay=g=>{const p=box(-.11,.81,.22,.09,.03);edge(g,p,'#1c2430',.05);fill(g,p,'#e0262a')};VE.xe_may=g=>{moto(g,s,.8,2,RED_,0,{shirt:BLUE});denMay(g)};VE.xe_may_lai_phai=g=>{moto(g,s,.8,2,JADE,.4,{shirt:VIO,helmet:YEL_});denMay(g)};
const bongNguoi=(g,a=.3,b=.22,y=0)=>sha(g,ell(0,y,a,b),.11);
const xeDap=(g,c,o)=>{sha(g,box(-.06,-.85,.12,1.7,.05),.12);bongNguoi(g,.26,.2,.22);bike(g,s,.65,1.75,c,0,o)};
VE.xe_dap_mu_bao_hiem=g=>xeDap(g,BLUE,{head:'#f4f5f6',shirt:YEL_});VE.xe_dap_non_la=g=>xeDap(g,RED_,{shirt:JADE});VE.xe_dap_tre_em=g=>{g.scale(.86,.86);xeDap(g,YEL_,{head:'hair',shirt:RED_});ext(g,box(-.14,.3,.28,.24,.07),BLUE,.1)};
const nguoi=(g,c,h)=>{bongNguoi(g);ped(g,s,c,{head:h})};
VE.nguoi_di_bo_nguoi_lon=g=>nguoi(g,BLUE,'hair');VE.nguoi_di_bo_non_la=g=>nguoi(g,RED_,'nonla');VE.nguoi_di_bo_mu_bao_hiem=g=>nguoi(g,VIO,'#f4f5f6');VE.nguoi_di_bo_tre_em=g=>{g.scale(.82,.82);nguoi(g,RED_,'hair');ext(g,box(-.16,.09,.32,.24,.08),YEL_,.1);ln(g,-.08,.2,.08,.2,.03,sh(YEL_,-.35))};
VE.xe_may_nga=g=>{g.translate(.05,-.03);g.scale(.92,.92);at2(g,.06,-.12,.5,()=>{sha(g,shape([[-.25,-.85],[.25,-.85],[.3,0],[.22,.9],[-.22,.9],[-.28,0]],.15),.18);for(const y of [-.68,.7]){ext(g,ell(.1,y,.21,.26),'#333b46',.1);ext(g,ell(.1,y,.11,.14),'#d3dae1',.03);fill(g,ell(.1,y,.035,.045),INKT)}
 ext(g,shape([[-.2,-.6],[0,-.68],[.12,-.42],[.16,-.05],[.22,.35],[.14,.7],[-.1,.82],[-.24,.66],[-.26,.2],[-.12,-.1],[-.22,-.4]],.06),JADE,.14);fill(g,shape([[-.24,.2],[-.14,.18],[-.08,.5],[-.12,.7],[-.22,.64]],.04),'#222a34');limb(g,s,[[-.12,-.5],[-.36,-.6],[-.4,-.44]],.065,INKT);limb(g,s,[[-.12,-.5],[.04,-.36]],.06,INKT);fill(g,ell(-.1,-.6,.06,.07),'#fff4c9');fill(g,box(-.14,.73,.14,.06,.02),'#ff3a34')});
 at2(g,1.25,-.72,.62,()=>{const b=box(-.25,-.4,.5,.78,.18);limb(g,s,[[-.12,.3],[-.2,.72],[-.12,1.04]],.16,'#44516a');limb(g,s,[[.12,.3],[.26,.64],[.5,.86]],.16,'#44516a');ext(g,ell(-.1,1.1,.09,.12),'#222a34',.05);at2(g,.56,.9,-.9,()=>ext(g,ell(0,0,.09,.12),'#222a34',.05));sha(g,b,.16);limb(g,s,[[-.2,-.22],[-.5,-.4],[-.46,-.66]],.12,BLUE);fill(g,ell(-.45,-.72,.07,.07),SKIN);limb(g,s,[[.2,-.2],[.46,.04],[.38,.3]],.12,BLUE);fill(g,ell(.37,.35,.07,.07),SKIN);ext(g,b,BLUE,.14);head(g,s,-.56,'#f4f5f6',.21)})};

/* ---- cảnh quan ---- */
/* cây: ba tầng tán xếp chồng, tầng trên dịch ngược hướng đùn nên thấy độ cao */
const cay=(g,x,y,r,k=0)=>at2(g,x,y,0,()=>{const c=[['#2c8350','#3f9f60','#62bd78'],['#3b8f4a','#59aa58','#86c873'],['#247a5c','#35967a','#58b597']][k%3],[ux,uy]=dir(g),b=(R,n,u)=>{const h=r*u;return shape([...Array(n*2)].map((_,i)=>{const a=i*Math.PI/n+u*2,q=R*(i%2?.93:1.07);return [Math.cos(a)*q-ux*h,Math.sin(a)*q-uy*h]}))};
 const p=b(r*.95,8,0);sha(g,p,r*.32);ext(g,p,c[0],r*.22,{b:r*.05});ext(g,b(r*.68,7,.22),c[1],r*.2,{b:r*.05});ext(g,b(r*.38,5,.42),c[2],r*.18,{b:r*.05})});
VE.cay=g=>{g.translate(0,-.05);cay(g,.05,.1,1.6)};
/* nhà nhỏ: tường có cửa, mái dốc thật (mặt mái tô theo hướng nắng) */
const mat=(g,P,c)=>{const p=new Path2D();P.forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));p.closePath();const xs=P.map(q=>q[0]),ys=P.map(q=>q[1]);p.b=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];fill(g,p,c);edge(g,p,c,.02);return p};
function nha(g,c,wall,kieu,f){const x0=-2.25,y0=-2.75,w=3.9,h=4.75,H=1.0,x1=x0+w,y1=y0+h,[ux,uy]=dir(g);sha(g,box(x0,y0,w,h,.05),H);khoi(g,x0+.12,y0+.12,w-.24,h-.24,.04,wall,H,{side(){cuaNam(g,x0+.3,x1-.3,y1-.12,H,4,.28,.72,GL,.45);cuaDong(g,x1-.12,y0+.4,y1-.3,H,4,.28,.72,GL,.5)}});
 const E=box(x0,y0,w,h,.04);ext(g,E,sh(c,-.1),.16);
 if(kieu=='phang'){fill(g,box(x0+.28,y0+.28,w-.56,h-.56,.04),sh(c,-.2));const q=box(x0+.28,y0+.28,w-.56,h-.56,.04);crescent(g,q,ux*.3,uy*.26,sh(c,-.42));f&&f();return}
 const z=.5,cx=(x0+x1)/2-ux*z,hip=kieu=='hip'?1.5:0,t0=y0+hip-uy*z*(hip?1:.0),t1=y1-hip-uy*z*(hip?1:.0);
 const L=mat(g,[[x0,y0],[cx,t0],[cx,t1],[x0,y1]],sh(c,.2)),R=mat(g,[[x1,y0],[cx,t0],[cx,t1],[x1,y1]],sh(c,-.18));
 for(const [p,k,d] of [[L,-1,sh(c,.04)],[R,1,sh(c,-.33)]]){g.save();g.clip(p);if(kieu=='ton')for(let y=y0+.2;y<y1;y+=.28)ln(g,x0,y,x1,y,.06,d);else{for(let y=y0+.3;y<y1;y+=.42)ln(g,x0,y,x1,y,.05,d);for(let y=y0+.3,j=0;y<y1;y+=.42,j++)for(let i=0;i<9;i++)ln(g,x0+.22+i*.48+(j%2)*.24,y,x0+.22+i*.48+(j%2)*.24,y-.42,.035,d)}g.restore()}
 if(hip){mat(g,[[x0,y0],[cx,t0],[x1,y0]],sh(c,.36));mat(g,[[x0,y1],[cx,t1],[x1,y1]],sh(c,-.05));for(const [X,Y,T] of [[x0,y0,t0],[x1,y0,t0],[x0,y1,t1],[x1,y1,t1]])ln(g,X,Y,cx,T,.07,sh(c,.5))}
 ln(g,cx+.05,t0+.06,cx+.05,t1+.02,.15,sh(c,-.45));ln(g,cx,t0,cx,t1,.14,sh(c,.55));f&&f()}
const ongKhoi=(g,x,y)=>{khoi(g,x,y,.6,.6,.06,'#e4d6c4',.5);fill(g,box(x+.14,y+.14,.32,.32,.03),'#39424f')};
VE.nha_nho_1=g=>nha(g,'#dd6f4e','#f3e6d4','gable',()=>ongKhoi(g,.4,-2.1));VE.nha_nho_2=g=>nha(g,'#5c8fd0','#eef2f6','ton',()=>{khoi(g,.25,-1.6,.85,1,.05,'#f4f7fa',.08);fill(g,box(.35,-1.5,.65,.8,.04),'#8ecbf0')});
VE.nha_nho_3=g=>nha(g,'#b8455a','#f1e2d6','hip',()=>0);VE.nha_nho_4=g=>nha(g,'#cfd5dc','#e9dfd0','phang',()=>{bon(g,-1.15,-1.6,.55);dieuhoa(g,.65,-1.5);khoi(g,-.1,.1,1.25,1.2,.06,'#e2c9a8',.5);cay(g,-1.4,1.2,.4,1);cay(g,-.65,1.35,.34,2)});
function dieuhoa(g,x,y){sha(g,box(x-.55,y-.42,1.1,.84,.08),.3);khoi(g,x-.55,y-.42,1.1,.84,.08,WHITE,.3);const p=ell(x-.12,y,.3,.3);fill(g,p,'#4b5866');for(let i=0;i<3;i++)ln(g,x-.12,y,x-.12+Math.cos(i*2.1)*.23,y+Math.sin(i*2.1)*.23,.08,'#c3ccd5');ln(g,x+.35,y-.22,x+.35,y+.22,.06,'#aab4bf')}
const pinmt=(g,x,y)=>{sha(g,box(x-1.1,y-.7,2.2,1.4,.04),.28);khoi(g,x-1.1,y-.7,2.2,1.4,.04,'#e8edf2',.22);for(let i=0;i<4;i++)for(let j=0;j<2;j++){const p=box(x-1.02+i*.52,y-.62+j*.64,.48,.6,.02);fill(g,p,'#245aa6');crescent(g,p,.14,.16,'#4f8ad6')}};
function bon(g,x,y,r=.75){const p=ell(x,y,r,r);sha(g,p,r*.8);ext(g,p,'#dfe6ec',r*.8,{b:.07});ext(g,ell(x,y,r*.45,r*.45),'#f3f6f8',.1);fill(g,ell(x,y,r*.14,r*.14),'#8d99a6')}
function toa(g,c,f){const x0=-4.1,y0=-4.55,w=7.3,h=7.85,H=1.75,x1=x0+w,y1=y0+h,[ux,uy]=dir(g),B=box(x0,y0,w,h,.1);sha(g,B,H*.85);khoi(g,x0,y0,w,h,.1,c,H,{wall:sh(c,.12),side(){for(const [a,b] of [[.16,.48],[.6,.92]]){cuaNam(g,x0+.25,x1-.25,y1,H,7,a,b,'#27415f',.36);cuaDong(g,x1,y0+.3,y1-.2,H,7,a,b,'#1d324c',.4);cuaNam(g,x0+.25,x1-.25,y1,H,7,a,a+.1,'#8fb9de',.36)}}});
 const q=box(x0+.42,y0+.42,w-.84,h-.84,.06);fill(g,q,sh(c,.3));crescent(g,q,ux*.5,uy*.42,sh(c,-.2));crescent(g,q,-.05,-.05,sh(c,.6));f&&f()}
VE.toa_nha_1=g=>toa(g,'#5fae93',()=>{pinmt(g,-2,-2.7);pinmt(g,-2,-.9);bon(g,1.6,-2.5);dieuhoa(g,-2.3,1.2);dieuhoa(g,-.8,1.2);khoi(g,.7,.5,1.6,1.4,.06,'#f0d9a8',.65,{side(){cuaNam(g,1.1,1.8,1.9,.65,1,.15,1,'#5b4a3a',.05)}})});
VE.toa_nha_2=g=>toa(g,'#5a8fd6',()=>{bon(g,-2.3,-2.5);pinmt(g,1,-2.75);dieuhoa(g,-2.3,1.8);dieuhoa(g,1.2,1.8);const p=box(-3,-1.3,5,1.6,.14);sha(g,p,.4);ext(g,p,WHITE,.4,{wall:'#e0453a'});edge(g,box(-2.88,-1.18,4.76,1.36,.1),'#e0453a',.07);word(g,'PHỞ BÒ',-.5,-.46,1.15,'#d8322a',4.4)});
VE.toa_nha_3=g=>toa(g,'#e28a62',()=>{khoi(g,-3.2,-3.6,2.2,1.9,.06,'#f3dfc6',.7,{side(){cuaNam(g,-2.6,-1.7,-1.7,.7,1,.15,1,'#5b4a3a',.05)}});pinmt(g,1.1,-2.7);bon(g,1.3,.3);dieuhoa(g,-2.3,.9);dieuhoa(g,-.8,.9);for(let i=0;i<3;i++){khoi(g,-3.1+i*.95,1.75,.72,.72,.06,'#b9764c',.22);cay(g,-2.74+i*.95,2.05,.36,i)}});
VE.toa_nha_mai_tron=g=>toa(g,'#a58fd0');
const den=(g,d)=>{const X=d*1.9,p=box(Math.min(0,X),-.1,1.9,.2,.08);sha(g,p,.35);ext(g,p,'#aab6c3',.12);const q=box(d>0?1.75:-2.75,-.3,1,.6,.16);sha(g,q,.35);ext(g,q,'#5a6879',.2);const r=box(d>0?1.9:-2.6,-.17,.7,.34,.1);fill(g,r,'#fff0b0');crescent(g,r,-.03,-.04,'#ffd764')};
const tru=g=>{ext(g,ell(0,0,.36,.36),'#4d5b6c',.22);ext(g,ell(0,0,.17,.17),'#c8d1da',.06)};
VE.cot_den_duong=g=>{den(g,1);tru(g)};VE.cot_den_hai_can=g=>{den(g,1);den(g,-1);tru(g)};
const busIcon=(g,x,y,k,c,c2)=>at2(g,x,y,0,()=>{g.scale(k,k);fill(g,box(-.5,-.32,1,.58,.1),c);for(let i=0;i<4;i++)fill(g,box(-.42+i*.215,-.23,.17,.2,.02),c2);for(const q of [-.27,.27]){fill(g,ell(q,.27,.12,.12),c2);fill(g,ell(q,.27,.085,.085),c)}});
VE.tram_xe_buyt=g=>{const Y='#ffc928';fill(g,box(-1.75,-8.15,3.35,16.3,.05),ASPH);khoi(g,1.6,-8.15,2.4,16.1,.06,WALK,.16);for(let y=-7.2;y<7.8;y+=.95)ln(g,1.75,y,3.9,y,.035,'#b5bdc7');ln(g,1.68,-8.05,1.68,7.85,.1,'#f6f8fa');
 seg(g,[[1.3,-8],[-1.6,-8]],.16,Y);seg(g,[[-1.6,-8],[-1.6,8]],.16,Y,[1.3,.85],'butt');seg(g,[[-1.6,8],[1.3,8]],.16,Y);const Z=[];for(let i=0;i<=16;i++)Z.push([i%2?.65:1.3,-8+i]);seg(g,Z,.16,Y);at2(g,-.55,0,-Math.PI/2,()=>word(g,'BUS',0,.05,1.7,Y));
 // nhà chờ: mái kính nâng trên cột, nhìn thấy ghế phía dưới
 const x=1.95,y=-3.9,w=1.45,h=6.9,H=.85,[ux,uy]=dir(g);fill(g,moved(box(x,y,w,h,.1),ux*H+.12,uy*H+.1),'#0a101a50');khoi(g,x+.95,y+1.4,.45,5,.06,'#c98d55',.18);for(const a of [x+.1,x+w-.1])for(const b of [y+.15,y+h-.1])ln(g,a,b,a+ux*H,b+uy*H,.13,'#5a6879');
 khoi(g,x,y,w,h,.12,'#3b82d8',.16);const q=box(x+.16,y+.16,w-.32,h-.32,.08);fill(g,q,'#d8ecfb');crescent(g,q,.06,.08,'#8fbde6');at2(g,x+w/2,y+h/2,Math.PI/2,()=>word(g,'TRẠM XE BUÝT',0,.02,.86,'#1c4f8f',6.1));
 const b=box(1.95,4.75,1.8,1.8,.16);sha(g,b,.3);ext(g,b,'#1c5fc4',.25);edge(g,box(2.04,4.84,1.62,1.62,.12),WHITE,.07);fill(g,box(2.25,5.05,1.2,1.2,.08),WHITE);busIcon(g,2.85,5.65,1.05,INKT,WHITE)};
VE.bai_giu_xe=g=>{khoi(g,-10.1,-12.1,20,23.8,.2,'#dfe4ea',.4);const A=box(-9.7,-11.7,19.2,23,.1);fill(g,A,ASPH);crescent(g,A,.14,.22,sh(ASPH,-.3));g.fillStyle=ASPH;g.fillRect(-10.2,-2.9,.8,5.2);
 const ys=[...Array(9)].map((_,i)=>-10.9+i*2.6);for(const y of ys)for(const k of [-1,1])if(!(k<0&&y>-2.95&&y<2.6))seg(g,[[k*9.3,y],[k*4.5,y]],.13,WHITE);
 const pk=(k,i,c)=>at2(g,k*6.95,-10.9+2.6*(i+.5),k<0?Math.PI/2:-Math.PI/2,()=>car(g,s,1.9,4.4,c));pk(-1,1,VIO);pk(-1,2,JADE);pk(-1,6,YEL_);pk(1,2,YEL_);pk(1,3,BLUE);pk(1,5,RED_);pk(1,6,P_(0));
 word(g,'BÃI GIỮ XE',0,-9.6,1.35,WHITE);for(const y of [-1,5])at2(g,0,y,0,()=>{seg(g,[[0,1.1],[0,-.5]],.28,'#ffffffdd',null,'butt');fill(g,shape([[0,-1.3],[.6,-.35],[-.6,-.35]],.04),'#ffffffdd')});
 const b=box(-10.2,-2.75,.4,5.0,.06);sha(g,b,.6);ext(g,b,WHITE,.22);g.save();g.clip(b);for(let i=0;i<4;i++){g.fillStyle='#e0322c';g.fillRect(-10.3,-2.75+i*1.36,.7,.68)}g.restore();khoi(g,-10.7,2.1,1.9,1.8,.14,'#f3ead9',.8,{side(){cuaNam(g,-10.5,-9,3.9,.8,2,.2,.65,GL,.25)}});khoi(g,-10.5,2.3,1.5,1.4,.1,RED_,.16);
 const P=box(-11.05,-5.3,1.9,1.9,.2);sha(g,P,.5);ext(g,P,'#1c5fc4',.4);edge(g,box(-10.93,-5.18,1.66,1.66,.14),WHITE,.09);word(g,'P',-10.1,-4.33,1.5,WHITE)};
VE.loi_re_vao_bai=g=>{for(const y of [-3.95,2.95])khoi(g,-1.5,y,4.5,.95,.05,WALK,.14);const p=new Path2D('M-3.1 -4.15 Q-2 -2.95 -.8 -2.95 L3.05 -2.95 L3.05 2.95 L-.8 2.95 Q-2 2.95 -3.1 4.15 Z');fill(g,p,ASPH);const [ux,uy]=dir(g);for(const k of [-1,1])for(const [c,d] of [['#8b95a1',.14],['#f4f7fa',0]]){g.strokeStyle=c;g.lineWidth=.18;g.lineCap='round';g.beginPath();g.moveTo(-2.95+ux*d,k*4.0+uy*d);g.quadraticCurveTo(-2+ux*d,k*2.95+uy*d,-.8+ux*d,k*2.95+uy*d);g.lineTo(2.95+ux*d,k*2.95+uy*d);g.stroke()}
 seg(g,[[-2.95,-3],[-2.95,3.3]],.17,WHITE,[1,.75],'butt');word(g,'LỐI VÀO',.3,-1.3,1.15,'#ffd23f');seg(g,[[-1,.95],[1,.95]],.32,WHITE,null,'butt');fill(g,shape([[.9,.3],[2.05,.95],[.9,1.6]],.04),WHITE)};
VE.tieu_dao=g=>{const P=(a,b,d,x=0,y=0)=>{const p=new Path2D(`M${x-a} ${y-b} L${x+a} ${y-b} Q${x+d} ${y-b*.28} ${x-a} ${y+b} Z`);p.b=[x-a,y-b,x+a,y+b];return p};const p=P(1.55,2.5,-.3,-.05,-.12);sha(g,p,.25);ext(g,p,'#eef1f4',.25);const r=P(1.2,2.0,-.42,-.26,-.4);fill(g,r,WALK);const q=P(.88,1.5,-.4,-.42,-.68);ext(g,q,'#83c46f',.1);cay(g,-.85,-1.72,.36,0);cay(g,-.2,-1.92,.22,1);cay(g,-1.02,-.95,.24,2)};
VE.vong_xuyen=g=>{const d=Math.PI/180,A=(r0,r1,a,b)=>{const p=new Path2D();p.arc(0,0,r1,a,b);p.arc(0,0,r0,b,a,true);p.closePath();p.b=[Math.min(Math.cos(a),Math.cos(b))*r1,Math.min(Math.sin(a),Math.sin(b))*r1,Math.max(Math.cos(a),Math.cos(b))*r1,Math.max(Math.sin(a),Math.sin(b))*r1];return p};
 for(let i=0;i<4;i++)at2(g,0,0,i*Math.PI/2,()=>fill(g,box(-7.4,-18.5,14.8,8,.02),ASPH));fill(g,ell(0,0,17.1,17.1),ASPH);for(let i=0;i<4;i++){const a=(26+i*90)*d,b=(64+i*90)*d;ext(g,A(17.1,19.1,a,b),WALK,.35,{b:.15});arc(g,16.5,a,b,.2,WHITE)}arc(g,12,0,7,.18,WHITE,[1.45,1.69]);
 for(let i=0;i<4;i++)at2(g,0,0,i*Math.PI/2,()=>{arc(g,14.4,-58*d,-32*d,.42,WHITE);const a=-59*d;at2(g,Math.cos(a)*14.4,Math.sin(a)*14.4,a,()=>fill(g,shape([[-.85,.3],[.85,.3],[0,-1.5]],.08),WHITE));for(let j=0;j<7;j++)fill(g,shape([[-7.1+j,-17.5],[-6.3+j,-17.5],[-6.7+j,-18.35]],.05),WHITE);for(const x of [-.12,.12])seg(g,[[x,-18.4],[x,-17.2]],.1,'#ffd23f',null,'butt')});
 const I=ell(0,0,7,7);sha(g,I,.7);ext(g,I,'#eef1f4',.7,{b:.2});ext(g,ell(0,0,6.3,6.3),'#83c46f',.2,{b:.18});const V=ell(0,-.2,2.3,2.3);ext(g,V,'#dfe5eb',.5,{b:.12});fill(g,ell(0,-.2,1.9,1.9),'#4f9fdc');fill(g,ell(-.3,-.5,1.1,1.0),'#7cc0ee');ext(g,ell(0,-.45,.6,.6),'#eef2f6',.6,{b:.08});fill(g,ell(0,-.45,.28,.28),'#a9dcf8');
 [...Array(8)].map((_,i)=>i*Math.PI/4+.39).sort((a,b)=>Math.sin(a)-Math.sin(b)).forEach((a,i)=>cay(g,Math.cos(a)*4.5,Math.sin(a)*4.5,1.2,i))};
VE.ho_lan=g=>{const p=box(-.16,-6.1,.3,12,.05);sha(g,p,.3);for(let y=-5.5;y<=5.7;y+=1.6)ext(g,box(-.26,y-.13,.22,.28,.03),'#7c8896',.28);ext(g,p,'#d4dce4',.3,{b:.05});ln(g,0,-5.9,0,5.75,.06,'#93a0ae');for(let y=-5.3,i=0;y<=5.5;y+=2.2,i++)fill(g,box(-.07,y-.1,.14,.2,.02),i%2?'#ffc928':'#e0322c')};
VE.ruong_lua=g=>{khoi(g,-6,-5.5,11.8,10.6,.12,'#c08f5f',.4);const q=box(-5.45,-4.95,10.7,9.5,.06);fill(g,q,'#7bb54e');crescent(g,q,.18,.3,'#557f36');g.save();g.clip(q);for(let j=0;j<9;j++){const y=-4.15+j*1.04;fill(g,box(-5.45,y+.05,10.7,.32,.02),'#5d963a');for(let i=0;i<19;i++){const x=-5.15+i*.56+(j%2)*.15,t=hash(i,j,2);for(const a of [-.5,0,.5])ln(g,x,y+.18,x+a*.34,y-.36+Math.abs(a)*.24,.09,a<0?'#c8ec8a':t>.5?'#a5d967':'#93cc58')}}g.restore()};
const dai=(g,w,c,H)=>{const p=box(-w/2-.04,-8.05,w,15.8,Math.min(w*.4,.35));sha(g,p,H);ext(g,p,c,H)};
const dau=g=>{for(const y of [-7.78,7.5])ext(g,ell(-.04,y,.16,.16),'#ffc21a',.1)};
VE.dai_phan_cach_be_tong=g=>{dai(g,.56,'#e6eaee',.32);ln(g,-.04,-7.4,-.04,7.1,.14,'#ffffff');for(let y=-6;y<=6.2;y+=2){ln(g,-.3,y,.22,y,.05,'#98a3af')}dau(g)};
VE.dai_phan_cach_rao_sat=g=>{dai(g,.5,'#9aa6b3',.12);for(let y=-6.6;y<=6.6;y+=1.65)ext(g,box(-.14,y-.1,.2,.2,.03),'#eef2f5',.28);for(const x of [-.12,.05]){ln(g,x+.06,-7.3,x+.06,7.2,.06,'#3f4b5a');ln(g,x,-7.4,x,7.1,.07,'#ffffff')}dau(g)};
const co=(g,c='#7fc06a')=>{dai(g,2.85,'#eef1f4',.3);const q=box(-1.22,-7.7,2.36,15.1,.2);ext(g,q,c,.08)};
VE.dai_phan_cach_tham_co=g=>{co(g);for(let i=0;i<34;i++){const x=-.04+(hash(i,3)-.5)*1.8,y=-7+i*.42;for(const a of [-.15,0,.15])ln(g,x,y+.12,x+a,y-.12,.07,i%2?'#b5e49c':'#5fa14d')}dau(g)};
VE.dai_phan_cach_cay_xanh=g=>{co(g);[-5.6,-1.9,1.75,5.4].forEach((y,i)=>cay(g,-.04,y,1.15,i));dau(g)};
VE.dai_phan_cach_cay_bui=g=>{co(g);for(let i=0;i<9;i++)cay(g,(i%2?.36:-.44),-6.4+i*1.57,.56,i);dau(g)};

/* ---- đèn tín hiệu ---- */
const RED='#ff3226',YEL='#ffc21a',GRN='#1fd15f',HS='#3d4959';
const vo=(g,x,y,w,h)=>{const p=box(x,y,w,h,.3);sha(g,p,.26);ext(g,p,HS,.26)};
const bong=(g,x,y,c,r=.54)=>{if(c)glow(g,x,y,r*1.9,c,r);ext(g,ell(x,y,r+.1,r+.1),'#2a333f',.05);const p=ell(x,y,r,r);if(c){const q=g.createRadialGradient(x-r*.3,y-r*.35,r*.1,x,y,r);q.addColorStop(0,sh(c,.6));q.addColorStop(.5,c);q.addColorStop(1,sh(c,-.15));fill(g,p,q);fill(g,ell(x-r*.34,y-r*.4,r*.26,r*.16),'#ffffffdd')}else{fill(g,p,'#151b24');crescent(g,p,-.06,-.08,'#3a4655');fill(g,ell(x-r*.34,y-r*.4,r*.2,r*.12),'#566274')}
 // mái che bóng đèn nhô ra
 g.strokeStyle='#1a212b';g.lineWidth=.13;g.lineCap='round';g.beginPath();g.arc(x,y,r+.07,Math.PI*1.12,Math.PI*1.88);g.stroke();g.strokeStyle='#6b7889';g.lineWidth=.04;g.beginPath();g.arc(x,y,r+.12,Math.PI*1.12,Math.PI*1.88);g.stroke()};
const so=(g,x,y,w,h,t,c,z)=>{const p=box(x-w/2,y-h/2,w,h,.24);sha(g,p,.24);ext(g,p,'#5a6879',.24);const q=box(x-w/2+.15,y-h/2+.15,w-.3,h-.3,.14);fill(g,q,'#0e131a');crescent(g,q,.05,.07,'#000000');edge(g,q,c,.05);word(g,t,x,y+.02,z,c)};
const doc=g=>{vo(g,-.85,-2.3,1.7,4.5);bong(g,0,-1.45,RED);bong(g,0,-.02);bong(g,0,1.42);so(g,0,-3.72,2.7,2.25,'15',RED,1.85)};
VE.den_3_mau_doc=doc;VE.den_3_mau_ngang=g=>{vo(g,-2.3,-.85,4.5,1.7);bong(g,-1.47,0);bong(g,-.05,0);bong(g,1.38,0,GRN);so(g,0,-2.25,2.7,2.2,'10',GRN,1.85)};
const re=(g,x,y,k,c)=>at2(g,x,y,0,()=>{g.scale(k,k);seg(g,[[-.32,.5],[-.32,-.12],[.1,-.12]],.24,c,null,'butt');fill(g,shape([[.08,-.5],[.62,-.12],[.08,.26]],.03),c)});
VE.den_co_mui_ten=g=>{doc(g);vo(g,1.08,.68,1.5,1.5);fill(g,box(1.22,.82,1.22,1.22,.16),'#10161e');glow(g,1.83,1.44,.7,GRN,.4);re(g,1.75,1.44,.86,GRN);so(g,1.85,-.42,1.95,1.65,'10',GRN,1.3)};
VE.den_2_mau=g=>{vo(g,-.85,-1.58,1.7,3.1);bong(g,0,-.73);bong(g,0,.7,GRN);so(g,0,-3.02,2.7,2.25,'10',GRN,1.85)};
VE.den_vang_nhay=g=>{vo(g,-.9,-.92,1.7,1.7);g.translate(-.05,-.06);bong(g,0,0,YEL,.6)};
const hinh=(g,y,c,di)=>at2(g,0,y,0,()=>{g.scale(.9,.9);fill(g,ell(0,-.58,.16,.16),c);if(di){seg(g,[[0,-.3],[.02,.08]],.24,c);seg(g,[[.02,.08],[.3,.58]],.15,c);seg(g,[[0,.08],[-.28,.58]],.15,c);seg(g,[[-.03,-.3],[-.34,-.02]],.12,c);seg(g,[[.05,-.3],[.36,-.14]],.12,c)}else{seg(g,[[0,-.28],[0,.1]],.28,c);for(const k of [-1,1]){seg(g,[[k*.07,.1],[k*.09,.58]],.14,c);seg(g,[[k*.2,-.3],[k*.24,.08]],.1,c)}}});
VE.den_nguoi_di_bo=g=>{vo(g,-.88,-1.68,1.76,3.28);for(const y of [-.82,.74]){const q=box(-.68,y-.7,1.36,1.4,.14);fill(g,q,'#10161e');crescent(g,q,-.04,-.05,'#566274')}hinh(g,-.82,'#5a2b30',0);glow(g,0,.74,.75,GRN,.4);hinh(g,.74,GRN,1);so(g,0,-3.02,2.7,2.15,'10',GRN,1.8)};

/* ---- giá long môn ---- */
const mui=(g,x,y,c,r)=>{seg(g,[[x,y+.62],[x,y-.1]],.21,c,null,'butt');fill(g,shape([[x,y-.6],[x+.33,y-.05],[x-.33,y-.05]],.03),c);if(r){seg(g,[[x,y+.2],[x+.45,y+.2]],.2,c,null,'butt');fill(g,shape([[x+.42,y-.12],[x+.95,y+.2],[x+.42,y+.52]],.03),c)}};
const otoIcon=(g,x,y,k,c,bg)=>at2(g,x,y,0,()=>{g.scale(k,k);fill(g,shape([[-.4,-.48],[.4,-.48],[.6,0],[-.6,0]],.08),c);fill(g,shape([[-.31,-.38],[.31,-.38],[.43,-.06],[-.43,-.06]],.04),bg);fill(g,box(-.72,-.06,1.44,.46,.12),c);for(const q of [-1,1]){fill(g,box(q*.48-.14,.3,.28,.27,.05),c);fill(g,ell(q*.47,.16,.1,.1),bg)}});
const haiBanh=(g,x,y,k,c,may)=>at2(g,x,y,0,()=>{g.scale(k,k);for(const q of [-.45,.45])edge(g,ell(q,.2,.24,.24),c,may?.13:.075);if(may){seg(g,[[-.45,.12],[-.1,.14],[.16,.14],[.36,-.38],[.2,-.42]],.12,c);fill(g,shape([[-.62,-.12],[-.02,-.16],[.06,.12],[-.4,.14]],.06),c)}else{seg(g,[[-.45,.2],[-.2,-.2],[.28,-.2],[.02,.2],[-.45,.2]],.07,c);seg(g,[[.02,.2],[-.24,-.32]],.07,c);seg(g,[[-.36,-.33],[-.12,-.33]],.08,c);seg(g,[[.45,.2],[.24,-.36],[.42,-.4]],.07,c)}});
VE.gia_long_mon=g=>{const [ux,uy]=dir(g);for(const k of [-1,1]){seg(g,[[k*7,.1],[k*7,1.35]],.3,'#5a6879');seg(g,[[k*7-.05,.1],[k*7-.05,1.3]],.09,'#b9c4cf')}fill(g,moved(box(-6.9,-.35,13.8,.7,.1),ux*.9,uy*.9),'#0a101a30');
 for(let i=0;i<14;i++){const x=-6.6+i*.943;seg(g,[[x,i%2?-.28:.28],[x+.943,i%2?.28:-.28]],.1,'#8592a1')}for(const y of [-.32,.28])ext(g,box(-6.9,y-.1,13.8,.2,.04),'#c3cdd7',.12);for(const k of [-1,1]){const p=ell(k*7,-.05,.62,.62);sha(g,p,.4);ext(g,p,'#66758a',.35);ext(g,ell(k*7,-.05,.3,.3),'#cdd6df',.1)}
 const bang=(x,w,c)=>{for(const q of [.3,.7])fill(g,box(x+w*q-.07,-.95,.14,.8,.03),'#66758a');const p=box(x,-4.05,w,3.25,.14);sha(g,p,.3);ext(g,p,c,.26,{wall:'#8592a1'})};
 bang(-5.8,2.75,'#1c62c8');edge(g,box(-5.67,-3.92,2.49,2.99,.1),WHITE,.1);mui(g,-4.42,-3.12,WHITE);otoIcon(g,-4.42,-1.62,.95,WHITE,'#1c62c8');bang(-2.6,2.75,'#1c62c8');edge(g,box(-2.47,-3.92,2.49,2.99,.1),WHITE,.1);mui(g,-1.42,-3.15,WHITE,1);haiBanh(g,-1.22,-1.98,.8,WHITE,1);haiBanh(g,-1.22,-1.28,.8,WHITE,0);
 bang(.75,5.3,'#ffb81f');edge(g,box(.9,-3.9,5,2.95,.1),INKT,.09);word(g,'GIỮ KHOẢNG CÁCH',3.4,-2.95,.82,INKT,4.6);word(g,'AN TOÀN',3.4,-1.85,.9,INKT,4.6)};
})();
