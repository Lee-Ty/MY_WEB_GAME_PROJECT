/* Bộ 13 · Phấn bảng: phấn màu trên bảng xanh. Nạp sau dan_du.js; ghi đè VE và vài hàm nền cho riêng bộ này.
   Viền đứt hạt, tô gạch chéo, kính để nền bảng tối. Màu đặc và quầng chỉ dành cho đèn thật (phanh, ưu tiên, tín hiệu). */
(()=>{
const s='chalk',D0='#20352c',W='#eef3ee',PINK='#ffa9c4',YEL='#ffe07a',BLUE='#86c5ff',GRN='#9ee6a0',PUR='#d3a8ff',CY='#a9e4ea',ORG='#ffb37a',DIM='#c3cdc6',RED='#ff2b2b',PDO='#ff8577',ROAD='#1c2d26',CO='#4f8560',LE='#4d6c5f';
/* ---- chất phấn: phủ phấn mịn, gạch chéo, hạt bảng lộ ra, viền đứt hạt và vệt bụi lệch một bên ---- */
const vien=(g,p,c,w,a=1)=>{g.save();g.globalAlpha=.4*a;dashEdge(g,moved(p,w*.32,-w*.24),c,w*.9,[w*6,w*1.3,w*2.4,w,w*10,w*1.4],w*4);g.globalAlpha=.97*a;dashEdge(g,p,c,w,[w*13,w*1.15,w*6,w*1.3,w*3,w*1.1]);g.restore()};
const gach=(g,p,c,q,a0,a1)=>{const [a,b,d,e]=p.b,H=e-b;g.lineCap='round';g.strokeStyle=c;for(let x=a-H,i=0;x<d;x+=q,i++){const j=(hash(i,a,3)-.5)*q*.45;g.globalAlpha=a0+(a1-a0)*hash(i,b,4);g.lineWidth=q*(.3+.3*hash(i,d,5));g.setLineDash([q*(4+5*hash(i,1)),q*.4,q*(2+3*hash(i,2)),q*.5]);path(g,[[x+j,e],[x+H+j,b]]);g.stroke()}g.setLineDash([])};
RENDER.chalk=(g,p,c,o={})=>{const k=o.ink||1,q=.105*Math.max(1,k*.8),[a,b,d,e]=p.b;if(lum(c)<.3)c=mix(c,'#c3cdc6',.45);g.save();g.globalAlpha=.1;edge(g,moved(p,.05*k,.06*k),c,.16*k);g.restore();fill(g,p,D0);g.save();g.clip(p);g.globalAlpha=.6;fill(g,p,c);gach(g,p,sh(c,.22),q,.35,.8);
 flecks(g,p,Math.min(160,16*(d-a)*(e-b)),(x,y,t)=>{g.globalAlpha=.3;const r=(.007+.011*t)*Math.max(1,k*.8);fill(g,ell(x,y,r*1.5,r),D0)});g.restore();vien(g,p,sh(c,.62),.05*k)};
glass=(f=>(g,S,p)=>{if(S!=s)return f(g,S,p);fill(g,p,'#14211c');g.save();g.clip(p);gach(g,p,'#86b9c9',.17,.16,.42);g.restore();vien(g,p,'#c9edf2',.038)})(glass);
const N=(g,p,c,ink=1)=>RENDER.chalk(g,p,c,{ink});
const O=(g,p,c,ink=1,a=1)=>vien(g,p,sh(c,.25),.058*ink,a); // chỉ viền
const path=(g,P)=>{g.beginPath();P.forEach((q,i)=>g[i?'lineTo':'moveTo'](...q))};
const flat=(g,x,y,X,Y,w,c,dash)=>{g.save();g.setLineDash(dash||[]);g.lineCap='butt';g.strokeStyle=c;g.lineWidth=w;path(g,[[x,y],[X,Y]]);g.stroke();g.restore()};
const ong=(g,P,w,c,cap='round')=>{g.save();g.lineCap=cap;g.lineJoin='round';g.strokeStyle=sh(c,.3);g.globalAlpha=.4;g.lineWidth=w*1.25;path(g,P.map(q=>[q[0]+w*.3,q[1]-w*.2]));g.setLineDash([w*5,w*1.7,w*2,w*1.5]);g.stroke();g.globalAlpha=1;g.setLineDash([w*11,w*1.2,w*5,w*1.4]);g.lineWidth=w;path(g,P);g.stroke();g.restore()}; // một nét phấn
const txt=(g,t,x,y,sz,c,o={})=>{g.save();g.translate(x,y);g.rotate(o.r||0);g.scale(sz/100*(o.sx||1),sz/100);g.font=`${o.w||700} 100px "Segoe UI",Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.fillStyle=o.in||c;if(o.glow!==0){g.globalAlpha=.35;g.fillText(t,3.5,-2.5);g.globalAlpha=1}g.fillText(t,0,0);g.restore()};
const put=(g,x,y,r,f,k=1)=>{g.save();g.translate(x,y);g.rotate(r*Math.PI/180);g.scale(k,k);f(g);g.restore()};
const quang=(g,x,y,r,c,a=.16)=>{g.save();for(const k of [1,.78,.58]){g.globalAlpha=a;fill(g,ell(x,y,r*k,r*k),c)}g.restore()}; // chỉ dùng cho đèn thật đang sáng

/* ---- hàm nền cho bộ phấn bảng ---- */
tyre=(f=>(g,S,x,y,w,h,a=0)=>{if(S!=s)return f(g,S,x,y,w,h,a);g.save();g.translate(x,y);g.rotate(a);const p=box(-w/2,-h/2,w,h,.09);fill(g,p,'#14211c');for(let i=-2;i<=2;i++)ln(g,-w*.28,i*h*.17,w*.28,i*h*.17-.03,.03,'#8fa398');vien(g,p,'#dfe8e2',.045);g.restore()})(tyre);
limb=(f=>(g,S,P,w,c)=>{if(S!=s)return f(g,S,P,w,c);if(lum(c)<.4)c='#a9b8b0';g.save();g.lineCap=g.lineJoin='round';path(g,P);for(const [q,k] of [[w+.03,sh(c,.6)],[w-.03,mix(D0,c,.78)]]){if(q<=0)continue;g.strokeStyle=k;g.lineWidth=q;g.stroke()}g.restore()})(limb);
// đèn hậu nằm trên mảng bảng tối nên tách khỏi thân xe đỏ; khi phanh mới sáng và có quầng
const DEN=(X,Y,k,q)=>shape(q.map(([a,b])=>[k*a*X,b*Y]));
lampsOf=(f=>(g,S,w,l,o={})=>{if(S!=s)return f(g,S,w,l,o);const X=w/2,Y=l/2;for(const k of [-1,1]){const a=DEN(X,Y,k,[[.5,-.955],[.72,-.925],[.88,-.83],[.885,-.74],[.74,-.8],[.54,-.87]]),r=DEN(X,Y,k,[[.42,.965],[.74,.935],[.91,.83],[.89,.75],[.7,.84],[.42,.885]]);edge(g,a,'#14211c',.1);fill(g,a,'#fff3b0');vien(g,a,'#ffffff',.025);
 if(o.brake)quang(g,k*X*.68,Y*.89,.44,'#ff2a1f',.3);edge(g,r,'#14211c',.15);fill(g,r,o.brake?'#ff2a22':'#d3231d');edge(g,r,o.brake?'#ffd9d2':'#ff9a8d',.028);if(o.brake){ln(g,k*X*.5,Y*.925,k*X*.74,Y*.885,.07,'#fff');for(let i=0;i<3;i++){const q=[-.15,.4,.95][i],x=k*X*.66,y=Y*.88;ln(g,x+k*Math.cos(q)*.4,y+Math.sin(q)*.4,x+k*Math.cos(q)*.53,y+Math.sin(q)*.53,.045,'#ff9a8d')}}}})(lampsOf);
moto=(f=>(g,S,w,l,c,a=0,o={})=>{f(g,S,w,l,c,a,o);if(S!=s)return;const d=box(-.11,.81,.22,.1,.04);edge(g,d,'#14211c',.07);fill(g,d,'#d3231d');edge(g,d,'#ff9a8d',.018);g.save();g.translate(0,-l*.2);g.rotate(a*.8);for(const k of [-1,1])N(g,ell(k*.44,-.19,.1,.065),'#e3ebe5',.4);g.restore()})(moto);
head=(f=>(g,S,y,k,R=.21)=>{if(S!=s)return f(g,S,y,k,R);if(k=='nonla'){const r=.27;N(g,ell(0,y,r,r),'#f3dc97',.6);for(let i=0;i<10;i++){const a=i*Math.PI/5;ln(g,Math.cos(a)*.07,y+Math.sin(a)*.07,Math.cos(a)*r*.84,y+Math.sin(a)*r*.84,.016,'#8a6a30')}fill(g,ell(0,y,.04,.04),'#8a6a30');return}if(k=='hair'){fill(g,ell(0,y-.07,R*.88,R*.88),SKIN);const p=ell(0,y+.015,R,R*.96);fill(g,p,'#1b2622');g.save();g.clip(p);gach(g,p,'#8fa398',.07,.2,.5);g.restore();vien(g,p,'#e3ebe5',.026);return}N(g,ell(0,y,R,R*1.1),k,.6);g.save();g.clip(ell(0,y,R*.86,R*.95));g.fillStyle='#14211c';g.fillRect(-R,y-R*1.2,R*2,R*.66);ln(g,-R*.5,y-R*.62,R*.2,y-R*.82,.03,'#a9e4ea');g.restore()})(head);
let sang=false;
lightbar=(f=>(g,S,y,w,c2='#2f63f0')=>{if(S!=s)return f(g,S,y,w,c2);const p=box(-w/2,y-.15,w,.3,.12);
 if(sang)for(const k of [-1,1]){const c=k<0?RED:c2=='#f0312f'?RED:'#2f6bff';quang(g,k*w*.29,y,.78,c,.24);for(let i=-2;i<=2;i++){const a=i*.42,X=k*w*.3,r=.5,R=.82;ln(g,X+k*Math.cos(a)*r,y+Math.sin(a)*r,X+k*Math.cos(a)*R,y+Math.sin(a)*R,.06,sh(c,.35))}}edge(g,p,'#14211c',.16);fill(g,p,'#14211c');
 for(const k of [-1,1]){const c=k<0?RED:c2=='#f0312f'?RED:'#2f6bff',q=box(k<0?-w/2+.05:.03,y-.1,w/2-.08,.2,.08);fill(g,q,sang?c:mix('#14211c',c,.4));if(sang)fill(g,box(k<0?-w/2+.14:.12,y-.045,w/2-.26,.09,.045),'#ffffff')}
 vien(g,p,sang?'#ffffff':'#b9c4bd',.04)})(lightbar);
const bat=f=>g=>{sang=true;try{f(g)}finally{sang=false}};
const duoi=(g,w,l)=>{for(const k of [-1,1]){fill(g,box(k*w*.36-.25,l/2-.23,.5,.2,.07),'#14211c');const p=box(k*w*.36-.2,l/2-.19,.4,.12,.05);fill(g,p,'#d3231d');edge(g,p,'#ff9a8d',.025)}}; // đèn hậu thường, không quầng

/* ---- ô tô và trạng thái: thân phấn đỏ nhạt, đèn hậu đỏ thẫm trên nền bảng ---- */
const oto=(a,o,c=PDO)=>g=>car(g,s,1.9,4.4,c,a,o);
VE.o_to=oto(0,{});VE.o_to_lai_trai=oto(-.5,{});VE.o_to_xi_nhan_trai=oto(0,{blink:[-1]});VE.o_to_den_khan_cap=oto(0,{blink:[-1,1]});
VE.o_to_phanh=oto(0,{brake:1});
VE.xe_ban_tai=g=>{pickup(g,s,1.95,5.3,BLUE);const T=box(-.73,.58,1.46,1.83,.1);fill(g,T,'#14211c');for(let i=-3;i<=3;i++)ln(g,i*.19,.72,i*.19,2.27,.03,'#8fa398');O(g,T,BLUE,.7)};
VE.xe_tai=g=>{truck(g,s,2.4,7,BLUE,0,{cargo:W});for(let i=1;i<6;i++)flat(g,-1,-1.57+i*5.07/6,1,-1.57+i*5.07/6,.06,'#5f7469');duoi(g,2.26,7)};
VE.xe_buyt=g=>{bus(g,s,2.5,9,YEL);for(const k of [-1,1])for(let i=0;i<6;i++)fill(g,box(k*1.08-.05,-3.42+i*1.15,.1,.9,.05),'#6fe3ff')};
function congAn(g){const w=1.9*CAR.chalk.w,l=4.7,c='#2f7bff',B=sym(CAR.chalk.body,w,l);car(g,s,1.9,l,W);g.save();g.clip(B);g.beginPath();g.rect(-2,-l*.07,4,l*.36);g.clip();edge(g,B,c,.34);vien(g,B,'#cfe2ff',.05);g.restore();
 {const q=box(-.47,-l*.345-.17,.94,.34,.07);fill(g,q,'#1f5fd6');vien(g,q,'#ffffff',.03);txt(g,'CSGT',0,-l*.345,.29,'#fff',{w:800,glow:0})};lightbar(g,s,l*.05,w*.56)}
VE.xe_cong_an=congAn;VE.xe_cong_an_bat_den=bat(congAn);
function cuuThuong(g){const w=2.05,l=5.4,bw=w*.95,y=-l/2,R='#e8322a';const B=shape([[-bw*.3,y],[bw*.3,y],[bw*.46,y+.25],[bw*.5,y+.9],[bw*.5,l/2],[-bw*.5,l/2],[-bw*.5,y+.9],[-bw*.46,y+.25]],.22);wheels4(g,s,bw,l,0,[-.62,.58],.32,.76);mirrors(g,s,bw,y+1.15,W);N(g,B,W);windscreen(g,s,bw,y+.62);
 N(g,box(-bw*.38,y+1.45,bw*.76,l-1.8,.16),W,.45);for(const k of [-1,1]){fill(g,box(k*bw*.44-.04,y+1.5,.08,l-2,.03),R);fill(g,box(k*bw*.25-.17,y+.08,.34,.13,.06),'#fff')}
 const c=shape([[-.15,.15],[.15,.15],[.15,.55],[.55,.55],[.55,.85],[.15,.85],[.15,1.25],[-.15,1.25],[-.15,.85],[-.55,.85],[-.55,.55],[-.15,.55]],.02);fill(g,c,R);vien(g,c,'#ffd9d2',.035);lightbar(g,s,y+1.75,bw*.64);duoi(g,bw,l)}
VE.xe_cuu_thuong=cuuThuong;VE.xe_cuu_thuong_bat_den=bat(cuuThuong);
function cuuHoa(g){const w=2.5,l=8.4,bw=w*.94,y=-l/2,C='#f0564a',yb=y+1.95,hb=l-1.95;wheels4(g,s,bw,l,0,[-.7,.42,.68],.36,.86);mirrors(g,s,bw,y+.62,C,.3);N(g,box(-bw/2,y,bw,1.8,.3),C);windscreen(g,s,bw,y+.2);N(g,box(-bw/2,yb,bw,hb,.12),C);
 for(const k of [-1,1]){fill(g,box(k*bw*.32-.18,y+.06,.36,.12,.06),'#fff');flat(g,k*bw*.42,yb+.25,k*bw*.42,l/2-.3,.08,YEL)}
 for(let q=yb+.45;q<l/2-.5;q+=.36)ln(g,-.46,q,.46,q,.05,'#b9d8ea');for(const k of [-1,1])ong(g,[[k*.46,yb+.28],[k*.46,l/2-.48]],.065,W);const nen=box(-bw*.43,y+.9,bw*.86,.82,.12);fill(g,nen,'#14211c');vien(g,nen,'#ffc9c1',.035);lightbar(g,s,y+1.31,bw*.64,'#f0312f');duoi(g,bw,l)}
VE.xe_cuu_hoa=cuuHoa;VE.xe_cuu_hoa_bat_den=bat(cuuHoa);
VE.xe_quan_su=g=>{const c='#a9c27a',w=2.4,l=6.8,bw=w*.94,y=-l/2,yb=y+1.95,hb=l-1.95;wheels4(g,s,bw,l,0,[-.68,.4,.7],.36,.86);mirrors(g,s,bw,y+.62,c,.3);N(g,box(-bw/2,y,bw,1.8,.22),c);windscreen(g,s,bw,y+.2);const B=box(-bw/2,yb,bw,hb,.08);N(g,B,c);
 g.save();g.clip(B);for(const [X,Y,r,q] of [[-.7,.1,.5,0],[.6,.8,.55,1],[-.35,1.8,.55,0],[.8,2.4,.42,0],[-.9,2.8,.42,1],[.2,-.75,.5,1],[.95,-.45,.35,0]]){const p=shape([[X-r,Y],[X-r*.4,Y-r*.55],[X+r*.5,Y-r*.4],[X+r,Y+r*.1],[X+r*.3,Y+r*.55],[X-r*.5,Y+r*.45]]);fill(g,p,q?'#4a5c34':'#7d9450');edge(g,p,'#a9c27a66',.03)}g.restore();
 for(let i=1;i<5;i++)flat(g,-bw/2+.08,yb+hb*i/5,bw/2-.08,yb+hb*i/5,.045,'#e3efc0');O(g,ell(0,y+1.22,.3,.3),'#e3efc0',.6);for(const k of [-1,1])fill(g,box(k*bw*.32-.18,y+.06,.36,.12,.06),'#fff');
 const st=shape([...Array(10)].map((_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?.2:.48;return [Math.cos(a)*r,1+Math.sin(a)*r]}),0);O(g,st,YEL,.5);fill(g,st,YEL);duoi(g,bw,l)};
VE.o_to_mo_cua=g=>{car(g,s,1.9,4.4,PDO);const o=box(-.93,-.42,.22,1.04,.06);fill(g,o,'#0c1411');edge(g,o,'#6fe3ff',.03);fill(g,box(-.84,.05,.2,.42,.07),'#8fa398');g.save();g.translate(-.94,-.42);g.rotate(2.78);N(g,box(-.03,-.1,1.16,.2,.08),PDO,.8);ln(g,.28,0,.98,0,.05,'#a8f0ff');g.restore()};

/* ---- container ---- */
const banh=(g,ys,x=1.06,a=0)=>{for(const y of ys)for(const k of [-1,1])tyre(g,s,k*x,y,.38,.95,a)};
function thung(g,L,c,ax){const y0=-1,y1=L-1;banh(g,ax,1.1);N(g,box(-1.22,y0,2.44,L,.07),c,1.1);for(let y=y0+.4;y<y1-.25;y+=.4){flat(g,-1,y,1,y,.085,mix(D0,c,.22));flat(g,-1,y-.07,1,y-.07,.04,sh(c,.5))};for(const k of [-1,1]){flat(g,k*1.03,y0+.12,k*1.03,y1-.12,.035,c);for(const y of [y0+.06,y1-.24])fill(g,box(k*1.05-.12,y,.24,.18,.03),c);fill(g,box(k*.75-.24,y1-.11,.48,.1,.04),'#e0281f')}}
function khung(g,a=0){banh(g,[-2.05],1.02,a);N(g,box(-.5,-1,1,4.05,.08),DIM,.55);banh(g,[1.35,2.45]);const m=ell(0,1.5,.46,.46);N(g,m,YEL,.6);fill(g,ell(0,1.5,.12,.12),YEL)}
const dayHoi=(g,y0)=>{for(const k of [-1,1])ong(g,[[k*.22,y0],[k*.32,.55]],.04,k<0?ORG:BLUE)};
function dauBang(g,c){const w=2.34,y=-3.08;mirrors(g,s,w,y+.55,c,.3);N(g,box(-w/2,y,w,2.3,.28),c);windscreen(g,s,w,y+.18);N(g,box(-w*.38,y+.88,w*.76,1.2,.18),c,.55);ong(g,[[-.6,y+1.7],[.6,y+1.7]],.05,c);for(const k of [-1,1])fill(g,box(k*w*.33-.2,y+.07,.4,.12,.06),'#fff')}
function dauMy(g,c){const y=-3.08;for(const k of [-1,1])N(g,box(k*.98-.19,-2.72,.38,1.3,.17),c,.6);mirrors(g,s,2.2,-1.02,c,.3);N(g,shape([[-.62,y],[.62,y],[.84,y+.3],[.95,-1.2],[-.95,-1.2],[-.84,y+.3]],.14),c,.9);for(const k of [-1,1])ln(g,k*.4,y+.35,k*.54,-1.45,.04,c);
 for(let i=-3;i<=3;i++)flat(g,i*.13,y+.06,i*.13,y+.24,.045,W);for(const k of [-1,1])fill(g,ell(k*.86,-2.66,.14,.1),'#fff');N(g,box(-1.14,-1.25,2.28,1.3,.14),c,.9);glass(g,s,shape([[-1,-1.15],[0,-1.3],[1,-1.15],[.9,-.8],[0,-.92],[-.9,-.8]],.06));N(g,box(-.86,-.7,1.72,.62,.1),c,.45);
 for(let i=-2;i<=2;i++)fill(g,ell(i*.3,-.58,.05,.05),'#ffb814');for(const k of [-1,1]){N(g,ell(k*1.14,-.1,.16,.16),W,.6);fill(g,ell(k*1.14,-.1,.05,.05),W)}}
const cont=(L,c,ax,dau,cd)=>g=>{khung(g);dau(g,cd);dayHoi(g,dau==dauMy?.05:-.75);g.save();g.translate(0,1.5);thung(g,L,c,ax);g.restore()};
VE.container_dau_bang_40=cont(12.3,ORG,[7.6,8.8,10],dauBang,BLUE);VE.container_dau_bang_20=cont(6.85,GRN,[3.9,5],dauBang,YEL);VE.container_dau_my_40=cont(12.3,W,[7.9,9.1,10.3],dauMy,PUR);
VE.container_dau_my_re=g=>{khung(g,.5);dayHoi(g,.05);g.save();g.translate(0,1.5);g.rotate(-.607);thung(g,6.9,W,[3.8,4.9]);g.restore();dauMy(g,PUR)};

/* ---- hai bánh, người ---- */
VE.xe_may=g=>moto(g,s,.8,2,PDO,0,{shirt:BLUE});VE.xe_may_lai_phai=g=>moto(g,s,.8,2,GRN,.42,{helmet:W,shirt:PUR});
VE.xe_may_nga=g=>{g.save();g.rotate(.5);g.scale(.9,.9);for(const y of [.72,-.72]){const x=y>0?-.06:.02;N(g,ell(x,y,.2,.31),'#e3ebe5',.55);O(g,ell(x,y,.09,.17),'#e3ebe5',.4)}limb(g,s,[[-.02,-.5],[.36,-.36],[.5,-.16]],.06,'#c3cdc6');
 N(g,shape([[.02,-.72],[.17,-.5],[.16,-.2],[.27,.16],[.2,.6],[.02,.86],[-.16,.66],[-.2,.2],[-.16,-.2],[-.15,-.55]]),GRN,.7);O(g,shape([[-.1,.1],[.07,.12],[.08,.55],[-.04,.64],[-.12,.5]]),DIM,.4);fill(g,ell(.03,-.58,.08,.05),'#fff');g.restore();
 for(const [x,y,X,Y] of [[.62,.12,.82,.3],[.5,.3,.62,.54],[.78,-.02,1.02,.08]])ong(g,[[x,y],[X,Y]],.035,YEL);
 g.save();g.translate(1.22,-.72);g.rotate(.95);limb(g,s,[[-.1,.3],[-.22,.62],[-.1,.9]],.15,DIM);limb(g,s,[[.1,.3],[.2,.68],[.34,.92]],.15,DIM);limb(g,s,[[-.2,-.14],[-.46,-.2],[-.6,-.42]],.12,BLUE);limb(g,s,[[.2,-.14],[.46,.02],[.62,.22]],.12,BLUE);for(const [x,y] of [[-.62,-.46],[.65,.26]])fill(g,ell(x,y,.07,.07),SKIN);N(g,ell(0,.06,.27,.36),BLUE,.7);head(g,s,-.46,'#f4f5f6',.2);g.restore()};
function xeDap(g,col,sc,kieu){for(const y of [.53,-.57]){const b=box(-.05,y-.31,.1,.62,.05);fill(g,b,'#14211c');O(g,b,W,.5)}limb(g,s,[[0,-.36],[0,.5]],.08,col);limb(g,s,[[-.18,.16],[.18,.04]],.04,W);limb(g,s,[[-.32,-.28],[0,-.37],[.32,-.28]],.06,W);
 for(const k of [-1,1]){limb(g,s,[[k*.1,.36],[k*.17,.1-k*.06]],.13,DIM);limb(g,s,[[k*.2,.2],[k*.32,0],[k*.3,-.26]],.1,sc);fill(g,ell(k*.3,-.28,.06,.06),SKIN)}torso(g,s,.24,.52,.32,sc);head(g,s,.1,kieu,.18)}
VE.xe_dap_mu_bao_hiem=g=>xeDap(g,BLUE,GRN,'#f4f5f6');VE.xe_dap_non_la=g=>xeDap(g,PINK,CY,'nonla');VE.xe_dap_tre_em=g=>{g.save();g.scale(.86,.86);xeDap(g,YEL,PINK,'hair');N(g,box(-.14,.29,.28,.24,.07),BLUE,.5);g.restore()};
function nguoi(g,col,kieu){for(const k of [-1,1]){limb(g,s,[[k*.1,0],[k*.1,k*.22]],.15,'#c3cdc6');N(g,ell(k*.1,k*.28,.085,.14),'#e3ebe5',.4)}for(const k of [-1,1]){limb(g,s,[[k*.24,0],[k*.34,-k*.17]],.11,col);fill(g,ell(k*.35,-k*.21,.065,.065),SKIN)}N(g,ell(0,0,.31,.17),col,.65);head(g,s,-.03,kieu,.18)}
VE.nguoi_di_bo_nguoi_lon=g=>nguoi(g,BLUE,'hair');VE.nguoi_di_bo_non_la=g=>nguoi(g,PINK,'nonla');VE.nguoi_di_bo_mu_bao_hiem=g=>nguoi(g,PUR,'#f4f5f6');
VE.nguoi_di_bo_tre_em=g=>{g.save();g.scale(.8,.8);nguoi(g,GRN,'hair');N(g,box(-.17,.07,.34,.25,.09),YEL,.5);g.restore()};

/* ---- nhà ---- */
// tán cây: nhiều nét vòng cung như quẹt phấn
tree=(f=>(g,S,R)=>{if(S!=s)return f(g,S,R);const p=shape([...Array(18)].map((_,i)=>{const a=i*Math.PI/9,q=R*(i%2?.86:1.03);return [Math.cos(a)*q,Math.sin(a)*q]}));N(g,p,GRN,.9*Math.max(1,R*.75));g.save();g.lineCap='round';for(let i=0;i<13;i++){const a=i*2.4,r=R*.72*Math.sqrt((i+.3)/13),q=R*.17;g.strokeStyle=i%3?'#2f6142':'#f0fbe6';g.lineWidth=R*.04;g.beginPath();g.arc(Math.cos(a)*r,Math.sin(a)*r,q,Math.PI*1.05,Math.PI*1.95);g.stroke()}g.restore()})(tree);
const cay=(g,x,y,R)=>put(g,x,y,0,g=>tree(g,s,R));
const bui=(g,x,y,r)=>{const p=shape([...Array(12)].map((_,i)=>{const a=i*Math.PI/6,q=r*(i%2?.88:1.08);return [x+Math.cos(a)*q,y+Math.sin(a)*q]}));N(g,p,'#9ee6a0',.9);fill(g,ell(x,y,r*.25,r*.25),'#5fb06c')};
function mai(g,c,hip){const w=4.5,h=5.9,p=box(-w/2,-h/2,w,h,.1),t=hip?1.5:0;N(g,p,c,1.6);g.save();g.clip(p);for(let y=-h/2+.45;y<h/2;y+=.45)for(const k of [-1,1]){const e=hip?Math.max(0,Math.min(1,(h/2-Math.abs(y))/t))*w/2:0,x0=hip?w/2-e:0;flat(g,k*(hip?w/2-Math.min(w/2,(h/2-Math.abs(y))/t*w/2):0),y,k*w/2,y,.035,mix(D0,c,.5))}g.restore();
 if(hip)for(const k of [-1,1])for(const q of [-1,1])ong(g,[[0,q*(h/2-t)],[k*w/2,q*h/2]],.06,c);ong(g,[[0,-h/2+t],[0,h/2-t]],.1,c)}
const dieuHoa=(g,x,y,k=1)=>{N(g,box(x-.55*k,y-.42*k,1.1*k,.84*k,.12*k),W,.8*k);const r=.27*k,X=x+.08*k;fill(g,ell(X,y,r,r),'#14211c');vien(g,ell(X,y,r,r),W,.04);for(const a of [.5,2.07])ln(g,X-Math.cos(a)*r*.8,y-Math.sin(a)*r*.8,X+Math.cos(a)*r*.8,y+Math.sin(a)*r*.8,.045,CY)};
const bonNuoc=(g,x,y,r)=>{N(g,ell(x,y,r,r),CY,1.1);O(g,ell(x,y,r*.62,r*.62),CY,.6);fill(g,ell(x,y,r*.22,r*.22),W)};
const pin=(g,x,y,w,h)=>{const p=box(x,y,w,h,.06);fill(g,p,'#1b3a63');for(let i=1;i<4;i++)flat(g,x+w*i/4,y,x+w*i/4,y+h,.045,'#9cc8ff');flat(g,x,y+h/2,x+w,y+h/2,.045,'#9cc8ff');O(g,p,'#9cc8ff',1)};
const cau=(g,x,y,c)=>{N(g,box(x,y,1.9,1.6,.08),c,1.1);const d=box(x+.55,y+1,.8,.45,.04);fill(g,d,'#14211c');vien(g,d,W,.04)};
VE.nha_nho_1=g=>{mai(g,ORG,false);N(g,box(.85,-1.95,.62,.62,.06),YEL,.8);fill(g,box(1.02,-1.78,.28,.28,.04),YEL)};
VE.nha_nho_2=g=>{N(g,box(-2.25,-2.95,4.5,5.9,.14),BLUE,1.6);O(g,box(-1.9,-2.6,3.8,5.2,.08),BLUE,.6);bonNuoc(g,-.75,-1.35,.68);dieuHoa(g,.95,-1.75,.85);for(let i=0;i<3;i++)bui(g,-1.15+i*1.1,1.8,.42);N(g,box(.3,-.45,1.2,1.15,.06),YEL,.9)};
VE.nha_nho_3=g=>mai(g,PINK,true);
VE.nha_nho_4=g=>{const c='#c9d4ee',p=box(-2.25,-2.95,4.5,5.9,.1);N(g,p,c,1.5);for(let x=-1.95;x<2.2;x+=.39)flat(g,x,-2.8,x,2.8,.045,mix(D0,c,.5));ong(g,[[-2.2,0],[2.2,0]],.08,c);N(g,box(-1.4,-2.1,1,.9,.06),CY,.8);dieuHoa(g,1.05,1.7,.85)};

/* ---- tòa nhà 8 x 9, lan can là vòng đèn đôi ---- */
function toa(g,c,f){N(g,box(-4,-4.5,8,9,.16),c,2.2);const q=box(-3.45,-3.95,6.9,7.9,.08);fill(g,q,mix('#20352c',c,.1));O(g,q,c,.9);for(let x=-3.1;x<3.2;x+=1.03)for(const y of [-4.22,4.22])fill(g,ell(x,y,.08,.08),sh(c,.5));for(let y=-3.5;y<3.6;y+=1.16)for(const x of [-3.72,3.72])fill(g,ell(x,y,.08,.08),sh(c,.5));f(g)}
VE.toa_nha_1=g=>toa(g,GRN,g=>{pin(g,-2.8,-3.1,2.5,1.4);pin(g,-2.8,-1.25,2.5,1.4);bonNuoc(g,1.75,-2.2,.95);cau(g,.75,1.6,YEL);dieuHoa(g,-2.1,2.5);dieuHoa(g,-.6,2.5)});
VE.toa_nha_2=g=>toa(g,BLUE,g=>{bonNuoc(g,-1.8,-2.4,.95);pin(g,.35,-3.15,2.5,1.4);const p=box(-2.95,-.95,5.9,1.75,.3);N(g,p,YEL,1.5);txt(g,'PHỞ BÒ',0,-.04,1.25,'#a3160f',{w:800,glow:0});dieuHoa(g,-2,2.4);dieuHoa(g,-.5,2.4);cau(g,1,1.6,PUR)});
VE.toa_nha_3=g=>toa(g,ORG,g=>{cau(g,-2.7,-3.1,PUR);dieuHoa(g,1,-2.5);dieuHoa(g,2.45,-2.5);pin(g,-2.8,1.45,2.5,1.4);bonNuoc(g,1.9,1.9,.9);for(const y of [-.75,.3])for(const x of [-2.4,-1.4])bui(g,x,y,.4);N(g,box(.1,-.95,2.7,1.3,.1),CY,.9)});
VE.toa_nha_mai_tron=g=>toa(g,PUR,g=>{ong(g,[[-2.7,2.2],[-2.7,-1.1],[-.9,-3]],.08,PUR);ong(g,[[-2.1,1.4],[-2.1,-.7],[-.7,-2.2]],.04,PUR)});

/* ---- cột đèn: bóng sáng ấm là điểm sáng nhất ---- */
const tay=(g,k)=>{ong(g,[[k*.35,0],[k*1.85,0]],.07,DIM);N(g,k>0?box(1.85,-.25,1,.5,.2):box(-2.85,-.25,1,.5,.2),'#e3ebe5',.6);fill(g,box(k*2.37-.34,-.14,.68,.28,.12),'#fff3b0')};
const goc=g=>{N(g,ell(0,0,.34,.34),'#e3ebe5',.8);fill(g,ell(0,0,.12,.12),W)};
VE.cot_den_duong=g=>{tay(g,1);goc(g)};VE.cot_den_hai_can=g=>{tay(g,1);tay(g,-1);goc(g)};

/* ---- trạm buýt, bãi xe, lối rẽ ---- */
const NAVY='#1f4fd0';
const busIcon=(g,x,y,k)=>put(g,x,y,0,g=>{fill(g,box(-.62,-.38,1.24,.68,.1),'#16241e');for(let i=0;i<4;i++)fill(g,box(-.54+i*.28,-.28,.22,.24,.03),'#fff');for(const q of [-.34,.34]){fill(g,ell(q,.32,.15,.15),'#16241e');fill(g,ell(q,.32,.06,.06),'#fff')}},k);
VE.tram_xe_buyt=g=>{const y='#ffd23f';fill(g,box(-1.75,-8.1,3.5,16.2,0),ROAD);fill(g,box(1.75,-8.1,2.3,16.2,0),'#4d6c5f');for(let i=-7;i<8;i+=1.35)flat(g,1.95,i,4.05,i,.04,'#7d998c');flat(g,1.82,-8.1,1.82,8.1,.1,'#e3ebe5');edge(g,box(-1.75,-8.1,5.8,16.2,.05),'#b9c4bd',.08);
 flat(g,-1.45,-7.8,-1.45,7.8,.18,y,[1.4,.8]);for(const q of [-7.8,7.8])flat(g,-1.54,q,1.45,q,.18,y);g.strokeStyle=y;g.lineWidth=.18;g.lineJoin='miter';path(g,[...Array(17)].map((_,i)=>[i%2?.75:1.4,-7.8+i*15.6/16]));g.stroke();txt(g,'BUS',-.38,0,1.75,y,{r:-Math.PI/2,glow:0});
 N(g,box(2.15,-3.7,1.65,7.4,.25),CY,1.1);for(let i=1;i<6;i++)flat(g,2.25,-3.7+i*1.23,3.7,-3.7+i*1.23,.04,'#5f97a8');const b=box(2.6,-3,.76,6,.14);fill(g,b,'#16304a');O(g,b,CY,.5);txt(g,'TRẠM XE BUÝT',2.98,0,.7,'#e9fbff',{r:Math.PI/2});
 const n=box(2,4.35,2,2,.18);fill(g,n,NAVY);O(g,n,'#fff',.8);fill(g,box(2.3,4.65,1.4,1.4,.08),'#fff');busIcon(g,3,5.35,.95)};
VE.bai_giu_xe=g=>{fill(g,box(-10.15,-12.1,20.2,24.2,.25),'#4d6c5f');const R=box(-9.7,-11.65,19.3,23.3,.12);fill(g,R,ROAD);O(g,R,CY,2.2);for(const y of [-11.2,-8.6,-6,-3.4,-.8,1.8,4.4,7,9.6]){if(y<-3||y>4)flat(g,-9.4,y,-4.4,y,.16,'#fff');flat(g,4.4,y,9.3,y,.16,'#fff')}
 txt(g,'BÃI GIỮ XE',0,-9.9,1.35,CY,{in:'#effcff'});for(const [x,y,r,c] of [[-6.9,-7.3,90,PUR],[-6.9,-4.7,90,GRN],[6.85,-4.7,-90,YEL],[6.85,-2.1,-90,BLUE],[6.85,3.1,-90,W],[6.85,5.7,-90,PINK]])put(g,x,y,r,g=>car(g,s,1.9,4.4,c));
 for(const [y,r] of [[-5,0],[7.8,180]])put(g,-.5,y,r,g=>fill(g,shape([[-.2,1.5],[-.2,-.3],[-.65,-.3],[0,-1.5],[.65,-.3],[.2,-.3],[.2,1.5]],.01),'#fff'));
 fill(g,box(-10.4,-2.95,1.1,5.2,0),ROAD);const bar=box(-10.17,-2.75,.36,5.3,.1);fill(g,bar,'#fff');g.save();g.clip(bar);for(let i=0;i<4;i++){g.fillStyle='#e0322c';g.fillRect(-10.3,-2.75+i*1.4,.7,.7)}g.restore();edge(g,bar,W,.07);
 N(g,box(-10.75,2.25,2.1,2.1,.25),W,1.6);O(g,box(-10.3,2.7,1.2,1.2,.12),ORG,1);fill(g,ell(-9.99,2.5,.26,.26),W);const p=box(-10.98,-5.1,1.85,1.85,.28);fill(g,p,NAVY);O(g,p,'#fff',1.1);txt(g,'P',-10.05,-4.13,1.6,'#fff',{w:800,glow:0})};
VE.loi_re_vao_bai=g=>{fill(g,box(-1.6,-3.85,4.6,7.7,.12),'#4d6c5f');edge(g,box(-1.6,-3.85,4.6,7.7,.12),'#b9c4bd',.07);const P=new Path2D('M-3.1 -4.2 Q-1.9 -2.95 -1 -2.9 L3 -2.9 L3 2.9 L-1 2.9 Q-1.9 2.95 -3.1 4.2 Z');fill(g,P,ROAD);
 for(const k of [-1,1])for(const [w,a] of [[.13,.35],[.09,1]]){g.globalAlpha=a;g.setLineDash(a<1?[.5,.2]:[1.1,.07,.5,.09]);g.strokeStyle=W;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(-3.1,k*4.2);g.quadraticCurveTo(-1.9,k*2.95,-1,k*2.9);g.lineTo(3,k*2.9);g.stroke()}g.globalAlpha=1;g.setLineDash([]);
 flat(g,-3.02,-3.7,-3.02,3.9,.17,'#fff',[1,.75]);txt(g,'LỐI VÀO',.45,-1.2,1.05,YEL);fill(g,shape([[-1.2,.75],[.8,.75],[.8,.2],[2.05,1.1],[.8,2],[.8,1.45],[-1.2,1.45]],.02),'#fff')};

/* ---- đảo, vòng xuyến ---- */
VE.tieu_dao=g=>{const T=(d,e)=>{const p=new Path2D();p.moveTo(-1.55+d,-2.5+d);p.lineTo(1.5-e*2.1,-2.5+d);p.quadraticCurveTo(-.5-e*.25,-.6-e*.2,-1.55+d,2.5-e*3.4);p.closePath();p.b=[-1.55,-2.5,1.5,2.5];return p};N(g,T(0,0),W,1.1);N(g,T(.5,.5),CO,.8);bui(g,-.62,-1.6,.28)};
VE.vong_xuyen=g=>{const A=(r,a,b,w,c,d)=>{g.save();g.setLineDash(d||[]);g.lineCap='butt';g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(0,0,r,a,b);g.stroke();g.restore()},Q=Math.PI/180;
 fill(g,ell(0,0,17,17),ROAD);for(let i=0;i<4;i++){g.save();g.rotate(i*Math.PI/2);fill(g,box(-7.45,-18.6,14.9,6,0),ROAD);for(const x of [-.25,.25])flat(g,x,-18.6,x,-17.1,.16,'#ffd23f');g.restore()}
 for(let i=0;i<4;i++){const a=(i*90+26)*Q,b=(i*90+64)*Q,p=new Path2D();p.arc(0,0,17.1,a,b);p.arc(0,0,19.25,b,a,true);p.closePath();fill(g,p,'#4d6c5f');O(g,p,'#c3cdc6',2);A(16.45,a,b,.2,'#fff')}
 A(12,0,7,.2,'#fff',[1.5,1.515]);for(let i=0;i<4;i++){g.save();g.rotate(i*Math.PI/2);A(14.2,-54*Q,-34*Q,.4,'#fff');g.rotate(-55*Q);fill(g,shape([[13.35,.15],[15.05,.15],[14.2,-1.55]],.02),'#fff');g.restore();g.save();g.rotate(i*Math.PI/2);for(let j=0;j<7;j++){const x=-6.95+j*1.02;fill(g,shape([[x-.42,-17.55],[x+.42,-17.55],[x,-18.45]],0),'#fff')}g.restore()}
 N(g,ell(0,0,7,7),CY,3.4);N(g,ell(0,0,6.1,6.1),CO,1.8);for(let i=0;i<8;i++){const a=i*Math.PI/4+.3;cay(g,Math.cos(a)*4.5,Math.sin(a)*4.5,i%2?1.05:1.25)}N(g,ell(0,0,2.6,2.6),PINK,2);O(g,ell(0,0,1.7,1.7),YEL,1.6);fill(g,ell(0,0,.6,.6),YEL)};

/* ---- hộ lan, ruộng, dải phân cách ---- */
VE.ho_lan=g=>{for(let y=-5.6;y<6;y+=1.6)fill(g,box(-.28,y-.14,.2,.28,.04),'#c3cdc6');N(g,box(-.17,-6.05,.34,12.1,.1),W,.8);for(const y of [-5.7,-2.9,0,2.9,5.7])fill(g,box(-.09,y-.2,.18,.4,.05),'#ffb814')};
VE.ruong_lua=g=>{N(g,box(-6,-5.5,12,11,.2),'#e0b98a',1.8);const q=box(-5.45,-4.95,10.9,9.9,.12);fill(g,q,'#2c5238');g.save();g.clip(q);for(let y=-4.5,n=0;y<5.2;y+=.97,n++){flat(g,-5.5,y+.38,5.5,y+.38,.05,'#5f9a6a');for(let x=-5.1+(n%2)*.45;x<5.5;x+=.9){for(const d of [-.2,.2])ln(g,x,y+.28,x+d,y-.14,.06,'#9ee6a0');ln(g,x,y+.28,x,y-.26,.06,'#e2f7b4')}}g.restore();O(g,q,'#9ee6a0',1)};
const dau=g=>{for(const y of [-7.65,7.75]){fill(g,ell(0,y,.17,.17),'#ffc928')}};
VE.dai_phan_cach_be_tong=g=>{N(g,box(-.32,-7.95,.64,16,.18),W,1);for(let y=-6;y<7;y+=2)flat(g,-.28,y,.28,y,.06,W);dau(g)};
VE.dai_phan_cach_rao_sat=g=>{N(g,box(-.32,-7.95,.64,16,.18),DIM,.9);ong(g,[[0,-7.2],[0,7.3]],.07,CY);for(let y=-6.4;y<7;y+=1.6)fill(g,ell(0,y,.16,.16),W);dau(g)};
const boCo=g=>{N(g,box(-1.5,-7.95,3,16,.55),W,1.1);N(g,box(-1.12,-7.3,2.24,14.7,.4),CO,.7)};
VE.dai_phan_cach_tham_co=g=>{boCo(g);for(let i=0;i<19;i++){const x=(i*7%5-2)*.36,y=-6.6+i*.74;for(const d of [-.15,0,.15])ln(g,x,y+.14,x+d,y-.16,.055,'#9ee6a0')}dau(g)};
VE.dai_phan_cach_cay_xanh=g=>{boCo(g);for(const y of [-5.2,-1.7,1.8,5.3])cay(g,0,y,1.2);dau(g)};
VE.dai_phan_cach_cay_bui=g=>{boCo(g);for(let i=0;i<9;i++)bui(g,i%2?.36:-.36,-6.35+i*1.6,.55);dau(g)};

/* ---- đèn tín hiệu: vỏ viền nhạt, bóng sáng có lõi trắng và quầng lớn ---- */
const TL={d:'#ff2a2a',v:'#ffd21f',x:'#1fe36b'};
const vo=(g,x,y,w,h,r=.35)=>{const p=box(x,y,w,h,r);fill(g,p,'#14201b');edge(g,p,'#8fa398',.09);edge(g,p,'#eef3ee',.03)};
const bong=(g,x,y,c,on,r=.52)=>{const p=ell(x,y,r,r);if(!on){fill(g,p,mix(D0,c,.14));edge(g,p,mix(D0,c,.42),.05);return}quang(g,x,y,r*1.75,c,.22);fill(g,p,c);const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'#ffffff');q.addColorStop(.35,sh(c,.45));q.addColorStop(.8,c+'00');fill(g,p,q)};
const so=(g,n,x,y,w,h,c)=>{vo(g,x-w/2,y-h/2,w,h,.4);const p=box(x-w/2+.17,y-h/2+.17,w-.34,h-.34,.26);fill(g,p,'#0c1411');O(g,p,c,.6,.8);txt(g,n,x,y-.02,h*.8,c,{w:800})};
const doc3=g=>{vo(g,-.82,-2.28,1.64,4.56);bong(g,0,-1.42,TL.d,1);bong(g,0,0,TL.v);bong(g,0,1.42,TL.x)};
VE.den_3_mau_doc=g=>{doc3(g);so(g,'15',0,-3.62,2.8,2.35,TL.d)};
VE.den_3_mau_ngang=g=>{vo(g,-2.28,-.82,4.56,1.64);bong(g,-1.42,0,TL.d);bong(g,0,0,TL.v);bong(g,1.42,0,TL.x,1);so(g,'10',0,-2.15,2.8,2.35,TL.x)};
VE.den_co_mui_ten=g=>{doc3(g);so(g,'15',0,-3.62,2.8,2.35,TL.d);vo(g,1.02,.62,1.66,1.66);const P=(w,a)=>{g.globalAlpha=a;g.strokeStyle=TL.x;g.lineWidth=w;g.lineCap='butt';g.lineJoin='round';path(g,[[1.52,2.02],[1.52,1.3],[1.95,1.3]]);g.stroke();g.globalAlpha=1};P(.55,.16);P(.4,.22);P(.24,1);fill(g,shape([[1.92,.88],[2.46,1.3],[1.92,1.72]],.02),TL.x);so(g,'10',1.92,-.38,2.1,1.7,TL.x)};
VE.den_2_mau=g=>{vo(g,-.82,-1.55,1.64,3.1);bong(g,0,-.73,TL.d);bong(g,0,.73,TL.x,1);so(g,'10',0,-2.9,2.8,2.35,TL.x)};
VE.den_vang_nhay=g=>{quang(g,0,0,1.38,'#ffc400',.26);vo(g,-.9,-.9,1.8,1.8,.45);bong(g,0,0,TL.v,1,.6)};
const hinh=(g,y,c,di)=>{fill(g,ell(0,y-.48,.15,.15),c);const L=(P,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';path(g,P.map(q=>[q[0],y+q[1]]));g.stroke()};L([[0,-.22],[0,.12]],.24);if(di){L([[0,.12],[.26,.56]],.14);L([[0,.12],[-.12,.36],[-.32,.56]],.14);L([[.02,-.24],[.24,-.06],[.38,-.12]],.1);L([[-.02,-.24],[-.24,-.12],[-.34,.1]],.1)}else for(const q of [-1,1]){L([[q*.08,.1],[q*.09,.56]],.14);L([[q*.14,-.24],[q*.24,.14]],.1)}};
VE.den_nguoi_di_bo=g=>{vo(g,-.85,-1.62,1.7,3.24);for(const y of [-.78,.78]){const p=box(-.66,y-.69,1.32,1.38,.16);fill(g,p,'#0c1411');edge(g,p,'#6b8578',.04)}hinh(g,-.78,mix(D0,TL.d,.34));quang(g,0,.78,.66,TL.x,.1);hinh(g,.76,TL.x,1);so(g,'10',0,-2.95,2.8,2.35,TL.x)};

/* ---- giá long môn: nền biển giữ xanh và vàng chuẩn ---- */
const bien=(g,x,y,w,h,c,v)=>{const p=box(x,y,w,h,.2);fill(g,p,c);O(g,p,c=='#ffb71c'?'#ffe08a':'#ffffff',.9);edge(g,box(x+.17,y+.17,w-.34,h-.34,.1),v,.08)};
const xeTruoc=(g,x,y,k)=>put(g,x,y,0,g=>{fill(g,shape([[-.42,-.42],[.42,-.42],[.6,.02],[-.6,.02]],.08),'#fff');fill(g,box(-.72,-.05,1.44,.44,.14),'#fff');for(const q of [-1,1])fill(g,box(q*.5-.14,.3,.28,.26,.05),'#fff');fill(g,shape([[-.32,-.32],[.32,-.32],[.42,-.04],[-.42,-.04]],.04),NAVY);for(const q of [-1,1])fill(g,ell(q*.5,.16,.1,.1),NAVY)},k);
const haiBanh=(g,may)=>{g.strokeStyle='#fff';g.lineCap=g.lineJoin='round';const L=(P,w)=>{g.lineWidth=w;path(g,P);g.stroke()};for(const q of [-.38,.38]){g.lineWidth=may?.11:.065;g.beginPath();g.arc(q,.1,may?.15:.19,0,7);g.stroke()}if(may){L([[-.4,-.1],[-.1,-.1],[.05,.08],[.2,.06],[.3,-.28]],.14);L([[.2,-.3],[.34,-.3]],.07)}else{L([[-.38,.1],[-.14,-.2],[.22,-.2],[0,.1],[-.38,.1]],.06);L([[.38,.1],[.2,-.32],[.34,-.34]],.06);L([[0,.1],[-.17,-.28]],.06);L([[-.25,-.28],[-.1,-.28]],.06)}};
VE.gia_long_mon=g=>{const C='#e3ebe5';for(const x of [-4.5,-1.25,3.45])for(const d of [-.6,.6])ln(g,x+d,-.8,x+d,.1,.14,'#6b8578');for(const k of [-1,1])for(const [w,c] of [[.3,'#6b8578'],[.12,C]]){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(k*6,.55);g.quadraticCurveTo(k*7,.6,k*7.1,1.4);g.stroke()}
 const T=box(-7,-.1,14,.65,.1);fill(g,T,'#16241e');g.save();g.clip(T);for(let x=-7;x<7;x+=1){ln(g,x,.5,x+.5,0,.07,C);ln(g,x+.5,0,x+1,.5,.07,C)}g.restore();O(g,T,C,1.1);for(const k of [-1,1]){N(g,ell(k*7.15,.22,.6,.6),C,1.2);fill(g,ell(k*7.15,.22,.24,.24),W)}
 bien(g,-5.95,-4,2.9,3.35,NAVY,'#fff');bien(g,-2.7,-4,2.9,3.35,NAVY,'#fff');bien(g,.6,-4,5.75,3.35,'#ffb71c','#16241e');
 fill(g,shape([[-4.63,-2.3],[-4.63,-3.05],[-4.95,-3.05],[-4.5,-3.65],[-4.05,-3.05],[-4.37,-3.05],[-4.37,-2.3]],.01),'#fff');xeTruoc(g,-4.5,-1.5,1.05);
 fill(g,shape([[-1.6,-2.25],[-1.6,-3.1],[-1.88,-3.1],[-1.48,-3.65],[-1.08,-3.1],[-1.36,-3.1],[-1.36,-2.25]],.01),'#fff');fill(g,shape([[-1.4,-2.62],[-.82,-2.62],[-.82,-2.34],[-.32,-2.75],[-.82,-3.16],[-.82,-2.86],[-1.4,-2.86]],.01),'#fff');put(g,-1.25,-1.85,0,g=>haiBanh(g,1),1.05);put(g,-1.25,-1.13,0,g=>haiBanh(g,0),1);
 txt(g,'GIỮ KHOẢNG CÁCH',3.475,-2.8,.78,'#16241e',{sx:.68,w:800,glow:0});txt(g,'AN TOÀN',3.475,-1.75,.95,'#16241e',{w:800,glow:0})};
})();
