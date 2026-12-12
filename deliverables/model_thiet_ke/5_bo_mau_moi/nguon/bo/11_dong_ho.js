/* Bộ 11 · Tranh Đông Hồ: nét khắc gỗ dày mỏng, mảng phẳng lệch nét, hạt điệp, sen, mây, sóng. Nạp sau dan_du.js. */
(()=>{
const s='dongho',I=INKD,GIAY='#f2e6c6',SON='#c8452e',HOE='#dfa32c',CHAM='#3d6680',LA='#6f8a3c',GACH='#a8673f',HONG='#e39a86',TR='#fffaf0',DO='#d8241c',VG='#ffd435';
SET.road='#9a8767'; // sẫm hơn một nấc để xe giấy điệp và vạch trắng, vạch vàng nổi lên
const K=(g,p,c,ink=1)=>RENDER.dongho(g,p,c,{ink});
/* nét khắc cho khối lớn: dày mỏng xen kẽ theo chiều dài */
const net=(g,p,w)=>{edge(g,p,I,w*.7);dashEdge(g,moved(p,w*.14,w*.16),I,w,[w*11,w*6,w*5,w*8],w*3)};
const KL=(g,p,c,w=.16)=>{fill(g,p,GIAY);g.save();g.clip(p);fill(g,moved(p,.07,.08),c);hat(g,p,c);g.restore();net(g,p,w)};
const hat=(g,p,c,m=2.2,k=1.8)=>{const n=Math.min(150,m*(p.b[2]-p.b[0])*(p.b[3]-p.b[1])+4);g.save();g.clip(p);g.globalAlpha=.42;flecks(g,p,n,(x,y,t,i)=>fill(g,ell(x,y,(.02+.03*t)*k,(.012+.016*t)*k),i%3?'#fff6dc':sh(c,-.3)));g.restore()};
const bong_=(g,p,x=.12,y=.15)=>fill(g,moved(p,x,y),'#2b211a3d');
const txt=(g,t,x,y,sz,c,o={})=>{g.save();g.translate(x,y);g.rotate(o.r||0);g.scale(sz/100*(o.sx||1),sz/100);g.font='800 100px "Segoe UI",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';if(o.ink){g.strokeStyle=o.ic||I;g.lineWidth=o.ink*100/sz;g.lineJoin='round';g.strokeText(t,0,0)}g.fillStyle=c;g.fillText(t,0,0);g.restore()};
const flat=(g,x,y,X,Y,w,c,dash)=>{g.save();g.setLineDash(dash||[]);g.lineCap='butt';g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();g.restore()};
const put=(g,x,y,r,f,k=1)=>{g.save();g.translate(x,y);g.rotate(r*Math.PI/180);g.scale(k,k);f(g);g.restore()};
/* sen nhìn từ trên: hai lớp cánh nhọn bản rộng, gân cánh, gương sen có hạt */
const sen=(g,x,y,R,f=HONG,w=.06)=>{g.save();g.translate(x,y);for(const [n,r,b,c,o] of [[8,1,.34,f,0],[8,.68,.25,sh(f,.38),Math.PI/8]])for(let i=0;i<n;i++){g.save();g.rotate(o+i*2*Math.PI/n);const p=new Path2D();p.moveTo(0,0);p.bezierCurveTo(R*b*1.15,-R*r*.35,R*b,-R*r*.72,0,-R*r);p.bezierCurveTo(-R*b,-R*r*.72,-R*b*1.15,-R*r*.35,0,0);fill(g,p,c);edge(g,p,I,R*w);ln(g,0,-R*r*.5,0,-R*r*.82,R*w*.6,I);g.restore()}
 const q=ell(0,0,R*.27,R*.27);fill(g,q,'#8d9c3f');edge(g,q,I,R*w);for(let i=0;i<6;i++){const a=i*Math.PI/3;fill(g,ell(Math.cos(a)*R*.15,Math.sin(a)*R*.15,R*.035,R*.035),'#f6dfa0')}fill(g,ell(0,0,R*.035,R*.035),'#f6dfa0');g.restore()};
/* Người dùng yêu cầu 13/12/2026: KHÔNG vẽ hoa trên xe. Nóc xe chỉ có hai nét khắc mảnh. Sen chỉ còn ở cảnh quan. */
lotus=(g,x,y,R)=>{for(const k of [-1,1])flat(g,x+k*R*.82,y-R*.8,x+k*R*.82,y+R*1.15,.032,I,[.5,.07,.25,.05])};
STY.dongho.glass='#27373d'; // kính sẫm hơn để tách khỏi thân xe chàm
SET.sub='Như tranh khắc gỗ dân gian: nét đen dày mỏng, màu son, hòe, chàm trên giấy điệp. Xe để trơn, không hoa.';
const boSen=f=>g=>{const l0=lotus;lotus=()=>{};try{f(g)}finally{lotus=l0}};
/* sóng vảy cá và mây xoắn */
function song(g,p,q,c,w=.07){g.save();g.clip(p);g.strokeStyle=c;g.lineCap='round';const [x0,y0,x1,y1]=p.b;for(let y=y0,j=0;y<y1+q;y+=q*.5,j++)for(let x=x0+(j%2?q/2:0);x<x1+q;x+=q)for(const r of [.47,.25]){g.lineWidth=q*w;g.beginPath();g.arc(x,y,q*r,Math.PI*1.1,Math.PI*1.9);g.stroke()}g.restore()}
function may(g,x,y,k,fx=1,fy=1,c=TR){g.save();g.translate(x,y);g.scale(k*fx,k*fy);const p=shape([[-1,.25],[-.75,-.2],[-.3,-.15],[0,-.5],[.45,-.35],[.6,0],[1.05,-.05],[1.2,.28],[.5,.35],[-.4,.36]]);fill(g,p,c);edge(g,p,I,.085);for(const [u,v] of [[.1,-.12],[-.6,.06],[.85,.13]]){g.strokeStyle=I;g.lineWidth=.06;g.lineCap='round';g.beginPath();for(let i=0;i<=14;i++){const t=i/14,A=t*8,R=.17*(1-t*.8);g[i?'lineTo':'moveTo'](u+Math.cos(A)*R,v+Math.sin(A)*R)}g.stroke()}g.restore()}

/* đèn hậu có quầng giấy và nét mực: không chìm vào thân xe đỏ */
{const f=lampsOf;lampsOf=(g,S,w,l,o={})=>{if(S==s)for(const k of [-1,1])fill(g,ell(k*w*.33,l*.435,.225,.165),I),fill(g,ell(k*w*.33,l*.435,.2,.14),'#fbeecb');f(g,S,w,l,o);if(S==s&&o.brake)for(const k of [-1,1])edge(g,ell(k*w*.33,l*.435,.2,.14),'#fff3d6',.04)}}
{const f=rearL;rearL=(g,S,w,l)=>{if(S!=s)return f(g,S,w,l);for(const k of [-1,1]){const p=box(k*w*.35-.24,l/2-.22,.48,.18,.06);fill(g,p,DO);edge(g,p,'#fbeecb',.07);edge(g,p,I,.022)}}}
{const f=blink;blink=(g,w,l,k)=>{f(g,w,l,k);for(const q of k)for(const y of [-l*.46,l*.46]){const p=ell(q*w*.45,y,.19,.19);fill(g,p,'#ffc21a');edge(g,p,I,.04)}}}
/* đèn ưu tiên: tắt mặc định; nền giấy để nổi trên cabin đỏ */
let sang=false;
lightbar=function(g,_,y,w,c2='#2f63f0'){const do2=c2=='#f0312f',p=box(-w/2,y-.17,w,.34,.1);if(sang)for(const k of [-1,1]){const c=k<0||do2?'#ff2a24':c2,X=k*w*.27;for(const [r,a] of [[.68,.22],[.5,.32],[.34,.45]]){g.globalAlpha=a;fill(g,ell(X,y,r,r),do2?(r>.5?'#ffd98a':r>.4?'#ffb066':c):c)}g.globalAlpha=1;for(let i=0;i<5;i++){const a=(k<0?Math.PI:0)+(i-2)*.5;ln(g,X+Math.cos(a)*.46,y+Math.sin(a)*.46,X+Math.cos(a)*.66,y+Math.sin(a)*.66,.055,do2?'#fff1c4':c)}}
 fill(g,p,'#fbeecb');edge(g,p,I,.06);for(const k of [-1,1]){const c=k<0||do2?'#ff2f28':c2,q=box(k<0?-w/2+.07:.035,y-.1,w/2-.105,.2,.05);fill(g,q,sang?c:mix(c,'#3a2c26',.62));edge(g,q,I,.03);if(sang)fill(g,box(k<0?-w/2+.17:.135,y-.055,w/2-.3,.065,.03),'#ffffff')}};
const bat=f=>g=>{sang=true;try{f(g)}finally{sang=false}};

/* ---- ô tô và xe ưu tiên ---- */
const congAn=boSen(g=>{const w=1.9,l=4.7,bw=w*CAR[s].w,c='#1f53b5',B=sym(CAR[s].body,bw,l);car(g,s,w,l,'#fbf6e8');
 g.save();g.clip(B);g.beginPath();g.rect(-2,-l*.04,4,l*.32);g.clip();edge(g,B,c,.34);g.restore();net(g,B,.08);
 const h=box(-.5,-l*.385,1,.33,.06);fill(g,h,c);edge(g,h,I,.045);txt(g,'CSGT',0,-l*.385+.17,.26,'#ffffff');lightbar(g,s,l*.04,w*.62)});
VE.xe_cong_an=congAn;VE.xe_cong_an_bat_den=bat(congAn);
const cuuThuong=boSen(g=>ambulance(g,s,2.05,5.4));VE.xe_cuu_thuong=cuuThuong;VE.xe_cuu_thuong_bat_den=bat(cuuThuong);
const cuuHoa=g=>truck(g,s,2.5,8.4,'#cc2f22',0,{fire:1,cargo:'#cc2f22'});VE.xe_cuu_hoa=cuuHoa;VE.xe_cuu_hoa_bat_den=bat(cuuHoa);

/* ---- xe thường ---- */
VE.xe_tai=g=>{truck(g,s,2.4,7,CHAM,0,{cargo:GIAY});const w=2.4*.94,B=box(-w/2,-1.57,w,5.07,.07);K(g,B,GIAY);for(let i=1;i<6;i++){const y=-1.57+i*.845;flat(g,-w*.43,y,w*.43,y,.035,'#8a734f',[.5,.12])}rearL(g,s,w,7)};
VE.xe_buyt=g=>{bus(g,s,2.5,9,HOE);const p=box(-.888,-3.55,1.776,7.35,.16);K(g,p,GIAY,.8);for(const y of [-2.35,2.5]){const q=box(-.46,y-.5,.92,1,.1);K(g,q,'#c9bd9c',.6);for(let i=-1;i<=1;i++)ln(g,-.26,y+i*.22,.26,y+i*.22,.05,I)}};
VE.xe_ban_tai=g=>{pickup(g,s,1.95,5.3,CHAM);const bw=1.95*.96,l=5.3,q=box(-bw*.41,l*.1,bw*.82,l*.37,.1);fill(g,q,CHAM);lampsOf(g,s,bw,l);const p=box(-bw*.39,l*.11,bw*.78,l*.28,.06);K(g,p,'#7a5a3c',.8);for(let i=-3;i<=3;i++)flat(g,i*bw*.1,l*.13,i*bw*.1,l*.38,.035,I,[.5,.1])};
/* ---- container ---- */
const banh=(g,ys,x=1.06,a=0)=>{for(const y of ys)for(const k of [-1,1])tyre(g,s,k*x,y,.38,.95,a)};
function thung(g,L,c,ax){const y0=-1,y1=L-1,B=box(-1.22,y0,2.44,L,.05);bong_(g,B);banh(g,ax,1.12);K(g,B,c,1.3);
 for(let y=y0+.45;y<y1-.35;y+=.45){flat(g,-1.02,y,1.02,y,.055,I,[.9,.08,.5,.08]);flat(g,-1,y+.09,1,y+.09,.05,sh(c,.3))}
 for(const k of [-1,1])for(const y of [y0+.04,y1-.26]){const q=box(k*1.07-.13,y,.26,.22,.03);fill(g,q,GIAY);edge(g,q,I,.035)}flat(g,0,y1-.36,0,y1,.04,I);
 for(const k of [-1,1]){const q=box(k*.62-.24,y1-.2,.48,.16,.05);fill(g,q,DO);edge(g,q,'#fbeecb',.06);edge(g,q,I,.02)}}
function khung(g,a=0){bong_(g,box(-1.15,-3.05,2.3,4,.3));banh(g,[-2.05],1.04,a);K(g,box(-.52,-1,1.04,4.05,.06),'#8c7a62',.8);banh(g,[1.35,2.45],1.08);K(g,ell(0,1.5,.5,.5),'#b5a482',.7);flat(g,0,1.5,0,2,.14,I)}
const ong=(g,y0)=>{[SON,HOE,CHAM].forEach((c,i)=>{const P=[[(i-1)*.24,y0],[(i-1)*.36,(y0+.6)/2],[(i-1)*.2,.62]];limb(g,'x',P,.105,I);limb(g,'x',P,.06,c)})};
function dauBang(g,c){const w=2.34,y=-3.08,p=box(-w/2,y,w,2.3,.28);mirrors(g,s,w,y+.55,I,.3);K(g,p,c,1.1);windscreen(g,s,w,y+.2);K(g,box(-w*.38,y+.88,w*.76,1.22,.16),sh(c,.12),.8);for(const k of [-1,1]){const q=box(k*w*.33-.2,y+.05,.4,.14,.06);fill(g,q,'#f7d977');edge(g,q,I,.03)}}
function dauMy(g,c){const y=-3.08;for(const k of [-1,1])K(g,box(k*.98-.2,-2.72,.4,1.3,.18),c,.8);mirrors(g,s,2.2,-1.02,I,.3);
 K(g,shape([[-.62,y],[.62,y],[.84,y+.3],[.95,-1.2],[-.95,-1.2],[-.84,y+.3]],.12),c,1.1);for(const k of [-1,1]){g.strokeStyle=I;g.lineWidth=.05;g.beginPath();g.moveTo(k*.34,y+.36);g.quadraticCurveTo(k*.6,-2.2,k*.46,-1.45);g.stroke()}
 const gr=box(-.5,y+.04,1,.2,.04);fill(g,gr,GIAY);for(let i=-3;i<=3;i++)flat(g,i*.13,y+.05,i*.13,y+.23,.04,I);edge(g,gr,I,.04);for(const k of [-1,1]){const f=ell(k*.9,-2.72,.14,.12);fill(g,f,'#f7d977');edge(g,f,I,.035)}
 K(g,box(-1.14,-1.25,2.28,1.3,.12),c,1.1);glass(g,s,shape([[-1,-1.18],[0,-1.36],[1,-1.18],[.9,-.82],[0,-.95],[-.9,-.82]],.05));K(g,box(-.88,-.72,1.76,.66,.1),sh(c,.12),.7);for(let i=-2;i<=2;i++)fill(g,ell(i*.3,-.58,.055,.055),VG);
 for(const k of [-1,1]){K(g,ell(k*1.14,-.12,.18,.18),'#cfc3a4',.6);fill(g,ell(k*1.14,-.12,.085,.085),I)}}
const cont=(L,c,ax,dau,cd)=>g=>{khung(g);dau(g,cd);ong(g,dau==dauMy?.05:-.75);put(g,0,1.5,0,g=>thung(g,L,c,ax))};
VE.container_dau_bang_40=cont(12.3,SON,[7.6,8.8,10],dauBang,CHAM);VE.container_dau_bang_20=cont(6.85,LA,[3.9,5],dauBang,HOE);VE.container_dau_my_40=cont(12.3,GIAY,[7.9,9.1,10.3],dauMy,SON);
VE.container_dau_my_re=g=>{khung(g,.5);ong(g,.05);g.save();g.translate(0,1.5);g.rotate(-.607);thung(g,6.9,GIAY,[3.8,4.9]);g.restore();dauMy(g,SON)};
/* ---- xe quân sự ---- */
VE.xe_quan_su=g=>{const c='#6b7a3a',l=6.8,bw=2.4*.94,yb=-l/2+1.93,hb=l-1.93,B=box(-bw/2,yb,bw,hb,.07);truck(g,s,2.4,l,c,0,{cargo:c});K(g,B,c);
 g.save();g.clip(B);for(const [x,y,r,q] of [[-.75,.1,.55,0],[.6,.75,.6,1],[-.3,1.7,.6,0],[.85,2.3,.45,0],[-.95,2.75,.5,1],[.2,-.75,.55,1],[1,-.5,.4,0],[-.8,-1.2,.4,1]])fill(g,shape([[x-r,y],[x-r*.4,y-r*.55],[x+r*.5,y-r*.4],[x+r,y+r*.1],[x+r*.3,y+r*.55],[x-r*.5,y+r*.45]]),q?'#48552a':'#9da35c');g.restore();
 for(let i=1;i<5;i++)flat(g,-bw/2+.06,yb+hb*i/5,bw/2-.06,yb+hb*i/5,.055,I,[.7,.1]);net(g,B,.085);rearL(g,s,bw,l);K(g,ell(0,-2.2,.36,.36),'#3a2f28',.7);K(g,ell(0,-2.2,.15,.15),'#9da35c',.5);
 const st=shape([...Array(10)].map((_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?.2:.48;return [Math.cos(a)*r,1+Math.sin(a)*r]}),0);edge(g,st,I,.12);fill(g,st,VG)};
/* ---- mở cửa ---- */
VE.o_to_mo_cua=g=>{car(g,s,1.9,4.4,SON);const o=box(-.88,-.42,.22,1.02,.06);fill(g,o,I);K(g,box(-.8,.02,.2,.46,.07),HOE,.4);g.save();g.translate(-.9,-.42);g.rotate(2.78);const d=box(-.03,-.1,1.18,.23,.08);bong_(g,d,-.12,-.08);K(g,d,SON,.85);const k=box(.3,-.04,.66,.1,.04);fill(g,k,STY[s].glass);edge(g,k,I,.03);g.restore()};

/* ---- hai bánh, người ---- */
/* bóng ôm dáng xe thay cho khối chữ nhật; nét mảnh hơn cho vật nhỏ */
const nho=f=>g=>{const r0=RENDER.dongho;RENDER.dongho=(g,p,c,o={})=>r0(g,p,c,{...o,ink:(o.ink||1)*.58});try{f(g)}finally{RENDER.dongho=r0}};
const xeMay=(c,a,o)=>nho(g=>{const b=shadow;for(const p of [shape([[0,-.95],[.2,-.6],[.16,-.2],[.3,.3],[.14,.95],[-.14,.95],[-.3,.3],[-.16,-.2],[-.2,-.6]]),ell(0,.25,.42,.24)])bong_(g,p,.1,.12);shadow=()=>{};try{moto(g,s,.8,2,c,a,o);const d=box(-.13,.8,.26,.12,.04);fill(g,d,DO);edge(g,d,'#fbeecb',.035);edge(g,d,I,.012)}finally{shadow=b}});
VE.xe_may=xeMay(SON,0,{shirt:CHAM,helmet:'#f7efd9'});VE.xe_may_lai_phai=xeMay(LA,.4,{shirt:GACH,helmet:HOE});
const L_=(g,P,w,c)=>{limb(g,'x',P,w+.045,I);limb(g,'x',P,w,c)};
const tayNguoi=(g,x,y,r)=>{const p=ell(x,y,r,r);fill(g,p,SKIN);edge(g,p,I,.022)};
function dau(g,y,kind,R){if(kind=='hair'){const f=ell(0,y-.07,R*.88,R*.88);fill(g,f,SKIN);edge(g,f,I,.03);K(g,ell(0,y+.015,R,R*.96),'#332823',.5);return}if(kind=='nonla'){const r=.245;K(g,ell(0,y,r,r),'#e8c87c',.5);for(const q of [.68,.38]){g.strokeStyle='#8a5f24';g.lineWidth=.014;g.beginPath();g.arc(0,y,r*q,0,7);g.stroke()}for(let i=0;i<10;i++){const a=i*Math.PI/5;ln(g,Math.cos(a)*r*.15,y+Math.sin(a)*r*.15,Math.cos(a)*r*.86,y+Math.sin(a)*r*.86,.013,'#8a5f24')}fill(g,ell(0,y,.04,.04),SON);return}head(g,s,y,kind,R)}
function xeDap(g,col,sc,kieu){for(const y of [.53,-.57]){const b=box(-.05,y-.31,.1,.62,.05);fill(g,b,I);flat(g,0,y-.24,0,y+.24,.02,'#b5a482',[.07,.05])}
 L_(g,[[0,-.36],[0,.5]],.07,col);L_(g,[[-.17,.16],[.17,.04]],.03,GIAY);L_(g,[[-.32,-.28],[0,-.37],[.32,-.28]],.045,'#8c7a62');
 for(const k of [-1,1]){L_(g,[[k*.1,.36],[k*.17,.1-k*.06]],.12,'#54453c');L_(g,[[k*.2,.2],[k*.33,0],[k*.3,-.26]],.1,sc);tayNguoi(g,k*.3,-.28,.06)}K(g,ell(0,.25,.27,.17),sc,.65);dau(g,.12,kieu,.18)}
VE.xe_dap_mu_bao_hiem=g=>xeDap(g,CHAM,LA,'#f7efd9');VE.xe_dap_non_la=g=>xeDap(g,SON,CHAM,'nonla');VE.xe_dap_tre_em=g=>{g.save();g.scale(.86,.86);xeDap(g,HOE,SON,'hair');K(g,box(-.15,.29,.3,.25,.07),CHAM,.5);g.restore()};
function nguoi_(g,col,kieu,f){for(const k of [-1,1]){L_(g,[[k*.1,0],[k*.1,k*.22]],.14,'#54453c');const b=ell(k*.1,k*.29,.08,.13);fill(g,b,'#3a2f28');edge(g,b,I,.03)}
 for(const k of [-1,1]){L_(g,[[k*.24,0],[k*.36,-k*.19]],.11,col);tayNguoi(g,k*.37,-k*.23,.065)}K(g,ell(0,0,.33,.18),col,.7);f&&f(g);dau(g,-.03,kieu,.18)}
VE.nguoi_di_bo_nguoi_lon=g=>nguoi_(g,CHAM,'hair');VE.nguoi_di_bo_non_la=g=>nguoi_(g,SON,'nonla');VE.nguoi_di_bo_mu_bao_hiem=g=>nguoi_(g,LA,'#f7efd9');
VE.nguoi_di_bo_tre_em=g=>{g.save();g.scale(.82,.82);nguoi_(g,SON,'hair',g=>K(g,box(-.17,.05,.34,.27,.08),HOE,.55));g.restore()};
VE.xe_may_nga=g=>{g.save();g.rotate(.5);g.scale(.9,.9);for(const y of [.72,-.72]){K(g,ell(0,y,.2,.31),'#3a2f28',.7);fill(g,ell(0,y,.09,.17),'#b5a482')}L_(g,[[-.02,-.5],[.36,-.36],[.5,-.16]],.05,'#8c7a62');L_(g,[[.06,.2],[.3,.34]],.05,'#8c7a62');
 const B=shape([[.02,-.72],[.17,-.5],[.16,-.2],[.27,.16],[.2,.6],[.02,.86],[-.16,.66],[-.2,.2],[-.16,-.2],[-.15,-.55]]);bong_(g,B);K(g,B,LA,.9);fill(g,shape([[-.1,.1],[.07,.12],[.08,.55],[-.04,.64],[-.12,.5]]),I);fill(g,ell(.03,-.6,.08,.06),'#f7d977');fill(g,box(-.05,.72,.13,.07,.02),DO);g.restore();
 g.save();g.translate(1.22,-.72);g.rotate(.95);bong_(g,ell(0,0,.28,.4),.1,.06);L_(g,[[-.1,.3],[-.22,.62],[-.1,.88]],.15,'#54453c');L_(g,[[.1,.3],[.2,.68],[.34,.9]],.15,'#54453c');for(const [x,y] of [[-.06,.94],[.39,.95]])fill(g,ell(x,y,.1,.11),I);
 L_(g,[[-.2,-.14],[-.46,-.2],[-.6,-.42]],.12,CHAM);L_(g,[[.2,-.14],[.46,.02],[.62,.22]],.12,CHAM);tayNguoi(g,-.62,-.46,.07);tayNguoi(g,.65,.26,.07);K(g,ell(0,.06,.27,.36),CHAM,.8);dau(g,-.46,'#f7efd9',.2);g.restore()};

for(const k of ['xe_dap_mu_bao_hiem','xe_dap_non_la','xe_dap_tre_em','nguoi_di_bo_nguoi_lon','nguoi_di_bo_non_la','nguoi_di_bo_mu_bao_hiem','nguoi_di_bo_tre_em','xe_may_nga'])VE[k]=nho(VE[k]);

/* ---- cây, nhà ---- */
const cay=(g,x,y,R)=>put(g,x,y,0,g=>tree(g,s,R));
function bui(g,x,y,r){const p=shape([...Array(12)].map((_,i)=>{const a=i*Math.PI/6,q=r*(i%2?.88:1.06);return [x+Math.cos(a)*q,y+Math.sin(a)*q]}));bong_(g,p,.07,.09);fill(g,p,'#7f9a45');edge(g,p,I,.07);for(let i=0;i<5;i++){const a=i*1.257;ln(g,x+Math.cos(a)*r*.2,y+Math.sin(a)*r*.2,x+Math.cos(a)*r*.66,y+Math.sin(a)*r*.66,.05,'#d9dc93')}}
const W=4.5,H=5.9;
function ngoi(g,c,hip){const p=box(-W/2,-H/2,W,H,.06),t=hip?1.5:0;bong_(g,p,.2,.24);fill(g,p,c);const M=(P,k,v)=>{const q=shape(P,.001);g.save();g.clip(q);fill(g,q,sh(c,k));v&&v();g.restore()};
 const vay=k=>()=>{for(let x=0,j=0;x<=W/2+.4;x+=.46,j++)for(let y=-H/2;y<H/2+.6;y+=.56){const Y=y+(j%2?.28:0),X=k*x;g.strokeStyle=I;g.globalAlpha=.75;g.lineWidth=.045;g.beginPath();g.arc(X,Y,.27,k<0?Math.PI/2:-Math.PI/2,k<0?Math.PI*1.5:Math.PI/2);g.stroke()}g.globalAlpha=1};
 M([[-W/2,-H/2],[0,-H/2+t],[0,H/2-t],[-W/2,H/2]],.1,vay(-1));M([[W/2,-H/2],[0,-H/2+t],[0,H/2-t],[W/2,H/2]],-.16,vay(1));
 if(hip){M([[-W/2,-H/2],[W/2,-H/2],[0,-H/2+t]],.26);M([[-W/2,H/2],[W/2,H/2],[0,H/2-t]],-.28);for(const k of [-1,1])for(const q of [-1,1])ln(g,0,q*(H/2-t),k*W/2,q*H/2,.13,I);may(g,-.02,-H/2+.5,.5);may(g,.02,H/2-.5,.5,-1)}
 hat(g,p,c,3);const a=-H/2+t+(hip?0:.1),b=H/2-t-(hip?0:.1);ln(g,0,a,0,b,.36,I);ln(g,0,a,0,b,.2,GIAY);for(let y=a+.3;y<b;y+=.5)ln(g,-.1,y,.1,y,.05,I);net(g,p,.15)}
const dieuHoa=(g,x,y,k=1)=>{const p=box(x-.55*k,y-.42*k,1.1*k,.84*k,.08*k);bong_(g,p,.1,.12);fill(g,p,GIAY);edge(g,p,I,.08);const q=ell(x+.1*k,y,.28*k,.28*k);fill(g,q,CHAM);edge(g,q,I,.06);for(const a of [.5,2.07]){const c=Math.cos(a)*.2*k,n=Math.sin(a)*.2*k;ln(g,x+.1*k-c,y-n,x+.1*k+c,y+n,.06,GIAY)}};
const bonNuoc=(g,x,y,r)=>{const p=ell(x,y,r,r);bong_(g,p,.18,.22);fill(g,p,'#c9c0a6');for(const q of [.72,.46]){g.strokeStyle=I;g.lineWidth=.05;g.beginPath();g.arc(x,y,r*q,.3,5.6);g.stroke()}net(g,p,.12);const t=ell(x,y,r*.2,r*.2);fill(g,t,GIAY);edge(g,t,I,.06)};
const pin=(g,x,y,w,h)=>{const p=box(x,y,w,h,.03);bong_(g,p,.12,.15);fill(g,p,'#2f5273');for(let i=1;i<4;i++)flat(g,x+w*i/4,y,x+w*i/4,y+h,.055,'#e3d7b4');flat(g,x,y+h/2,x+w,y+h/2,.055,'#e3d7b4');net(g,p,.11)};
const ongKhoi=(g,x,y)=>{const o=box(x,y,.65,.65,.04);bong_(g,o);fill(g,o,HOE);edge(g,o,I,.09);fill(g,box(x+.19,y+.19,.27,.27,.02),I)};
VE.nha_nho_1=g=>{ngoi(g,SON,false);ongKhoi(g,.95,-1.95)};
VE.nha_nho_2=g=>{const p=box(-W/2,-H/2,W,H,.08);bong_(g,p,.2,.24);KL(g,p,CHAM);const f=box(-1.8,-2.5,3.6,5,.04);KL(g,f,GIAY,.1);bonNuoc(g,-.75,-1.35,.66);dieuHoa(g,.95,-1.75,.85);const t=box(.3,-.5,1.2,1.1,.04);bong_(g,t);KL(g,t,SON,.09);for(let i=0;i<3;i++)bui(g,-1.1+i*1.1,1.75,.43)};
VE.nha_nho_3=g=>ngoi(g,'#5f7f74',true);
VE.nha_nho_4=g=>{const p=box(-W/2,-H/2,W,H,.05),c='#d2b06a';bong_(g,p,.2,.24);fill(g,p,c);g.save();g.clip(p);for(let y=-H/2,j=0;y<H/2;y+=.62,j++){for(let x=-W/2+(j%2)*.09;x<W/2;x+=.19){const k=hash(x*3,y,1);ln(g,x,y+.06,x+(k-.5)*.07,y+.4+.18*k,.04,k>.5?'#8f6d2d':'#b48d41')}flat(g,-W/2,y+.02,W/2,y+.02,.05,'#6f5323',[.6,.12])}g.restore();ln(g,-W/2,0,W/2,0,.38,I);ln(g,-W/2,0,W/2,0,.22,'#e8cf8e');for(let x=-2;x<2.2;x+=.5)ln(g,x,-.1,x+.14,.1,.05,I);net(g,p,.15);dieuHoa(g,1.05,1.75,.85)};
function toa(g,c,f){const p=box(-4,-4.5,8,9,.08);bong_(g,p,.75,.85);KL(g,p,c,.22);const q=box(-3.4,-3.9,6.8,7.8,.04),i=mix(c,GIAY,.62);fill(g,q,i);g.save();g.clip(q);g.globalAlpha=.16;fill(g,box(-3.4,-3.9,6.8,.35,0),I);fill(g,box(-3.4,-3.9,.3,7.8,0),I);g.restore();hat(g,q,i,1.6,2.2);net(g,q,.12);
 for(let x=-3.4;x<3.5;x+=.68)for(const y of [-4.2,4.2])ln(g,x-.17,y,x+.17,y,.12,GIAY);for(let y=-3.4;y<3.5;y+=.68)for(const x of [-3.7,3.7])ln(g,x,y-.17,x,y+.17,.12,GIAY);f&&f(g)}
const cau=(g,x,y,c)=>{const p=box(x,y,1.9,1.6,.05);bong_(g,p,.2,.24);KL(g,p,c,.12);fill(g,box(x+.55,y+1.08,.8,.5,.03),I)};
VE.toa_nha_1=g=>toa(g,LA,g=>{pin(g,-2.8,-3.1,2.5,1.5);pin(g,-2.8,-1.2,2.5,1.5);bonNuoc(g,1.75,-2.2,.95);cau(g,.85,1.6,SON);dieuHoa(g,-2,2.5);dieuHoa(g,-.6,2.5)});
VE.toa_nha_2=g=>toa(g,CHAM,g=>{bonNuoc(g,-1.8,-2.35,.95);pin(g,.35,-3.1,2.5,1.5);const p=box(-2.95,-.95,5.9,1.75,.12);bong_(g,p,.16,.2);KL(g,p,SON,.17);txt(g,'PHỞ BÒ',0,.0,1.05,'#fff3cf',{ink:.16});dieuHoa(g,-1.9,2.4);dieuHoa(g,-.4,2.4);cau(g,1,1.55,HOE)});
VE.toa_nha_3=g=>toa(g,SON,g=>{cau(g,-2.7,-3.1,CHAM);dieuHoa(g,1.1,-2.5);dieuHoa(g,2.4,-2.5);pin(g,-2.8,1.3,2.5,1.5);bonNuoc(g,1.9,1.9,.9);for(const y of [-.95,.05])for(const x of [-2.6,-1.65])bui(g,x,y,.43);const b=box(.1,-.95,2.7,1.4,.04);KL(g,b,HOE,.1);song(g,b,.7,'#8a5f24',.09)});
VE.toa_nha_mai_tron=g=>toa(g,GACH);

/* ---- cột đèn ---- */
const tay=(g,k)=>{ln(g,0,0,k*2.1,0,.22,I);ln(g,0,0,k*2.1,0,.11,'#b5a482');const p=k>0?box(1.85,-.28,1,.56,.18):box(-2.85,-.28,1,.56,.18);K(g,p,SON,1.1);const q=box(k*2.37-.3,-.14,.6,.28,.12);fill(g,q,'#ffeeb0');edge(g,q,I,.05)},goc=g=>{K(g,ell(0,0,.38,.38),CHAM,1.1);fill(g,ell(0,0,.15,.15),GIAY);edge(g,ell(0,0,.15,.15),I,.05)};
VE.cot_den_duong=g=>{bong_(g,box(0,-.1,2.7,.2,.1),.08,.12);tay(g,1);goc(g)};VE.cot_den_hai_can=g=>{bong_(g,box(-2.7,-.1,5.4,.2,.1),.08,.12);tay(g,1);tay(g,-1);goc(g)};

/* ---- trạm xe buýt ---- */
const busIcon=(g,x,y,k)=>{g.save();g.translate(x,y);g.scale(k,k);fill(g,box(-.62,-.38,1.24,.68,.1),'#17130f');for(let i=0;i<4;i++)fill(g,box(-.54+i*.28,-.28,.22,.24,.03),'#fff');for(const q of [-.34,.34]){fill(g,ell(q,.32,.15,.15),'#17130f');fill(g,ell(q,.32,.06,.06),'#fff')}g.restore()};
const nhua=(g,p)=>{fill(g,p,SET.road);hat(g,p,SET.road,1,1.6)};
VE.tram_xe_buyt=g=>{const R=box(-1.75,-8.1,5.8,16.2,.04);bong_(g,R);nhua(g,R);fill(g,box(1.75,-8.1,2.3,16.2,0),SET.side);for(let i=-7.4,n=0;i<8;i+=.9,n++){flat(g,1.95,i,4.05,i,.045,'#8a734f',[.8,.1]);flat(g,n%2?2.6:3.3,i,n%2?2.6:3.3,Math.min(8.1,i+.9),.045,'#8a734f')}fill(g,box(1.7,-8.1,.26,16.2,0),TR);flat(g,1.96,-8.1,1.96,8.1,.06,I);net(g,R,.14);
 const V=(w,c)=>{flat(g,-1.4,-7.75,-1.4,7.75,w,c,[1.4,.8]);for(const q of [-7.7,7.7])flat(g,-1.45,q,1.4,q,w,c);g.strokeStyle=c;g.lineWidth=w;g.lineJoin='miter';g.beginPath();for(let i=0;i<=16;i++)g[i?'lineTo':'moveTo'](i%2?.75:1.35,-7.7+i*15.4/16);g.stroke()};V(.32,I+'88');V(.19,VG);txt(g,'BUS',-.36,0,1.75,VG,{r:-Math.PI/2,ink:.16});
 const p=box(2.12,-3.7,1.72,7.4,.1);bong_(g,p,.2,.25);KL(g,p,CHAM,.13);const b=box(2.47,-3.2,1.02,6.4,.06);fill(g,b,GIAY);edge(g,b,I,.06);txt(g,'TRẠM XE BUÝT',2.95,0,.7,I,{r:Math.PI/2});
 const n=box(2,4.35,2,2,.12);bong_(g,n,.14,.18);fill(g,n,'#1f63d0');edge(g,n,I,.11);fill(g,box(2.3,4.65,1.4,1.4,.06),'#fff');busIcon(g,3,5.35,.95)};

/* ---- bãi giữ xe, lối rẽ ---- */
VE.bai_giu_xe=g=>{const N=box(-10.15,-12.1,20.2,24.2,.15);fill(g,N,GIAY);net(g,N,.28);const R=box(-9.6,-11.55,19.1,23.1,.06);nhua(g,R);edge(g,R,I,.1);
 for(const y of [-11,-8.6,-6,-3.4,-.8,1.8,4.4,7,9.6]){if(y<-3||y>4)flat(g,-9.4,y,-4.4,y,.2,TR);flat(g,4.4,y,9.3,y,.2,TR)}txt(g,'BÃI GIỮ XE',0,-9.8,1.45,TR,{ink:.3});
 for(const [x,y,r,c] of [[-6.9,-7.3,90,GACH],[-6.9,-4.7,90,LA],[6.85,-4.7,-90,HOE],[6.85,-2.1,-90,CHAM],[6.85,3.1,-90,GIAY],[6.85,5.7,-90,SON]])put(g,x,y,r,g=>car(g,s,1.9,4.4,c));
 for(const [y,r] of [[-5,0],[8.2,180]])put(g,-.5,y,r,g=>{const m=shape([[-.22,1.5],[-.22,-.3],[-.7,-.3],[0,-1.5],[.7,-.3],[.22,-.3],[.22,1.5]],.01);edge(g,m,I,.22);fill(g,m,TR)});
 fill(g,box(-10.4,-2.95,.9,5.2,0),SET.road);const bar=box(-10.17,-2.75,.36,5.3,.08);bong_(g,bar,.2,.2);fill(g,bar,'#fff');g.save();g.clip(bar);for(let i=0;i<4;i++){g.fillStyle=DO;g.fillRect(-10.3,-2.75+i*1.4,.7,.7)}g.restore();edge(g,bar,I,.1);
 const b=box(-10.75,2.25,2.1,2.1,.1);bong_(g,b,.2,.25);KL(g,b,HOE,.17);const t=box(-10.3,2.8,1.2,1.1,.04);fill(g,t,SON);edge(g,t,I,.1);fill(g,ell(-9.99,2.5,.34,.34),I);
 const p=box(-10.98,-5.1,1.85,1.85,.16);bong_(g,p,.16,.2);fill(g,p,'#1f63d0');edge(g,p,I,.15);txt(g,'P',-10.05,-4.17,1.6,'#fff')};
VE.loi_re_vao_bai=g=>{const N=box(-1.6,-3.85,4.6,7.7,.04);fill(g,N,SET.side);for(const k of [-1,1])song(g,box(-1.5,k>0?2.95:-3.8,4.4,.85,0),.7,'#a08a5e',.08);net(g,N,.11);
 const R=new Path2D('M-3.1 -4.2 Q-1.9 -2.95 -1 -2.9 L3 -2.9 L3 2.9 L-1 2.9 Q-1.9 2.95 -3.1 4.2 Z');R.b=[-3.1,-4.2,3,4.2];nhua(g,R);for(const k of [-1,1])for(const [c,w] of [[I,.24],[TR,.11]]){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(-3,k*4.1);g.quadraticCurveTo(-1.9,k*2.95,-1,k*2.9);g.lineTo(2.95,k*2.9);g.stroke()}
 flat(g,-2.98,-3.7,-2.98,3.9,.2,TR,[1,.75]);txt(g,'LỐI VÀO',.45,-1.2,1.08,VG,{ink:.17});const m=shape([[-1.2,.75],[.8,.75],[.8,.15],[2.1,1.1],[.8,2.05],[.8,1.45],[-1.2,1.45]],.02);edge(g,m,I,.16);fill(g,m,TR)};

/* ---- đảo, vòng xuyến ---- */
VE.tieu_dao=g=>{const D=(d,e)=>{const p=new Path2D();p.moveTo(-1.55+d,-2.5+d);p.lineTo(1.5-e*2.1,-2.5+d);p.quadraticCurveTo(-.5-e*.25,-.6-e*.2,-1.55+d,2.5-e*3.4);p.closePath();p.b=[-1.55,-2.5,1.5,2.5];return p};
 const A=D(0,0);bong_(g,A,.12,.14);fill(g,A,GIAY);net(g,A,.085);const C=D(.3,.3);fill(g,C,'#8fa653');song(g,C,.62,'#4c6126',.07);edge(g,C,I,.06);bui(g,-.78,-1.72,.33)};
VE.vong_xuyen=g=>{const D=Math.PI/180,arc=(r,a,b,w,c,d)=>{g.save();g.setLineDash(d||[]);g.lineCap='butt';g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(0,0,r,a,b);g.stroke();g.restore()};
 for(let i=0;i<4;i++)put(g,0,0,i*90,g=>fill(g,box(-7.45,-18.6,14.9,6,0),SET.road));const V=ell(0,0,17,17);nhua(g,V);for(let i=0;i<4;i++)put(g,0,0,i*90,g=>{for(const k of [-1,1])flat(g,k*7.45,-18.6,k*7.45,-15.6,.2,I);for(const x of [-.25,.25])flat(g,x,-18.6,x,-17.1,.2,VG)});
 for(let i=0;i<4;i++){const a=(i*90+26)*D,b=(i*90+64)*D,p=new Path2D();p.arc(0,0,17.1,a,b);p.arc(0,0,19.25,b,a,true);p.closePath();p.b=[-19,-19,19,19];fill(g,p,SET.side);song(g,p,1.8,'#a08a5e',.07);edge(g,p,I,.28);arc(16.4,a,b,.24,TR)}
 arc(12,0,7,.26,TR,[1.5,1.515]);
 for(let i=0;i<4;i++)put(g,0,0,i*90,g=>{arc(14.2,-54*D,-34*D,.46,TR);for(let j=0;j<7;j++){const x=-6.7+j*.98;fill(g,shape([[x-.42,-17.5],[x+.42,-17.5],[x,-18.4]],0),TR)}g.rotate(-55*D);fill(g,shape([[13.3,.15],[15.1,.15],[14.2,-1.6]],.02),TR)});
 const O=ell(0,0,7,7);bong_(g,O,.4,.5);fill(g,O,GIAY);net(g,O,.28);const C=ell(0,0,6.2,6.2);fill(g,C,'#a3b463');song(g,C,1.7,'#6c8136',.06);edge(g,C,I,.17);for(let i=0;i<8;i++){const a=i*Math.PI/4+.39;cay(g,Math.cos(a)*4.75,Math.sin(a)*4.75,1.15)}
 const M=ell(0,0,3.15,3.15);fill(g,M,'#5e8a94');song(g,M,1,'#d5e0cf',.06);edge(g,M,I,.2);sen(g,0,0,2.6,'#e08a78',.055)};

/* ---- hộ lan, ruộng, dải phân cách ---- */
VE.ho_lan=g=>{const p=box(-.2,-6.05,.4,12.1,.08);bong_(g,p,.14,.12);for(let y=-5.6;y<6;y+=1.6){const q=box(-.29,y-.15,.22,.3,.03);fill(g,q,GACH);edge(g,q,I,.05)}fill(g,p,'#e2d7b8');edge(g,p,I,.075);flat(g,0,-5.95,0,5.95,.05,I,[.8,.1]);for(const y of [-5.75,-2.9,0,2.9,5.75])fill(g,box(-.14,y-.17,.28,.34,.03),y%5.75?VG:DO)};
VE.ruong_lua=g=>{const p=box(-6,-5.5,12,11,.1);KL(g,p,'#a8673f',.17);const q=box(-5.45,-4.95,10.9,9.9,.04);fill(g,q,'#a5ad4d');g.save();g.clip(q);for(let y=-4.5,n=0;y<5.2;y+=1.1,n++){if(n%2)fill(g,box(-5.5,y-.65,11,1.1,0),'#c9b04a');flat(g,-5.5,y+.45,5.5,y+.45,.07,I,[1.4,.2]);for(let x=-5.1+(n%2)*.5;x<5.5;x+=1){for(const d of [-.26,0,.26]){g.strokeStyle='#4a5a22';g.lineWidth=.085;g.lineCap='round';g.beginPath();g.moveTo(x,y+.34);g.quadraticCurveTo(x+d*.3,y,x+d,y-.3+Math.abs(d)*.6);g.stroke()}fill(g,ell(x+.06,y-.33,.085,.13),'#f2cd5c')}}g.restore();edge(g,q,I,.1)};
const mui=g=>{for(const y of [-7.6,7.7]){const p=ell(0,y,.22,.22);fill(g,p,'#ffc21a');edge(g,p,I,.07)}};
VE.dai_phan_cach_be_tong=g=>{const p=box(-.34,-7.95,.68,16,.1);bong_(g,p);fill(g,p,GIAY);hat(g,p,GIAY,3,.8);edge(g,p,I,.085);flat(g,0,-7.2,0,7.3,.06,'#8a734f');for(let y=-6;y<7;y+=2)flat(g,-.3,y,.3,y,.07,I);mui(g)};
VE.dai_phan_cach_rao_sat=g=>{const p=box(-.34,-7.95,.68,16,.1);bong_(g,p);fill(g,p,CHAM);edge(g,p,I,.085);flat(g,0,-7.2,0,7.3,.2,I);flat(g,0,-7.2,0,7.3,.1,GIAY);for(let y=-6.4;y<7;y+=1.6){const q=ell(0,y,.18,.18);fill(g,q,GIAY);edge(g,q,I,.06)}mui(g)};
const boCo=g=>{const p=box(-1.5,-7.95,3,16,.4);bong_(g,p,.18,.22);KL(g,p,GIAY,.13);const q=box(-1.1,-7.3,2.2,14.7,.25);fill(g,q,'#a3b463');edge(g,q,I,.08);return q};
const coLa=(g,n)=>{for(let i=0;i<n;i++){const y=-6.7+i*13.6/n,x=(hash(i,3)-.5)*1.5;for(const d of [-.15,0,.15])ln(g,x,y+.14,x+d,y-.14+Math.abs(d)*.5,.055,'#4c6126')}};
VE.dai_phan_cach_tham_co=g=>{const q=boCo(g);song(g,q,.8,'#6c8136',.075);mui(g)};
VE.dai_phan_cach_cay_xanh=g=>{boCo(g);coLa(g,14);for(const y of [-5.2,-1.7,1.8,5.3])cay(g,0,y,1.12);mui(g)};
VE.dai_phan_cach_cay_bui=g=>{boCo(g);coLa(g,14);for(let i=0;i<9;i++){const x=i%2?.36:-.36,y=-6.35+i*1.6;i%3==1?sen(g,x,y,.55,HONG,.09):bui(g,x,y,.52)}mui(g)};

/* ---- đèn tín hiệu ---- */
const TL={d:'#ff2f2a',v:'#ffcf1a',x:'#22dd66'};
const vo=(g,x,y,w,h,r=.22)=>{const p=box(x,y,w,h,r);bong_(g,p,.12,.14);fill(g,p,'#3a2f28');hat(g,p,'#3a2f28',5,.8);edge(g,inset(p,.1),'#c9a45a',.045);net(g,p,.12)};
const bong=(g,x,y,c,on,r=.52)=>{if(on)for(const [k,a] of [[1.6,.2],[1.32,.34]]){g.globalAlpha=a;fill(g,ell(x,y,r*k,r*k),c)}g.globalAlpha=1;const p=ell(x,y,r,r);fill(g,p,on?c:mix(c,'#1a1410',.76));edge(g,p,on?'#fff3cf':'#1a1410',.07);if(on){g.strokeStyle='#ffffffdd';g.lineWidth=r*.16;g.lineCap='round';g.beginPath();g.arc(x,y,r*.66,Math.PI*1.05,Math.PI*1.45);g.stroke()}};
const so=(g,n,x,y,w,h,c)=>{vo(g,x-w/2,y-h/2,w,h,.26);const p=box(x-w/2+.2,y-h/2+.2,w-.4,h-.4,.14);fill(g,p,'#120d0a');edge(g,p,c,.05);txt(g,n,x,y-.02,h*.8,c)};
const doc3=g=>{vo(g,-.82,-2.28,1.64,4.56);bong(g,0,-1.42,TL.d,1);bong(g,0,0,TL.v);bong(g,0,1.42,TL.x)};
VE.den_3_mau_doc=g=>{doc3(g);so(g,'15',0,-3.62,2.8,2.35,TL.d)};
VE.den_3_mau_ngang=g=>{vo(g,-2.28,-.82,4.56,1.64);bong(g,-1.42,0,TL.d);bong(g,0,0,TL.v);bong(g,1.42,0,TL.x,1);so(g,'10',0,-2.15,2.8,2.35,TL.x)};
VE.den_co_mui_ten=g=>{doc3(g);so(g,'15',0,-3.62,2.8,2.35,TL.d);vo(g,1.02,.62,1.66,1.66);g.strokeStyle=TL.x;g.lineWidth=.24;g.lineCap='butt';g.lineJoin='round';g.beginPath();g.moveTo(1.52,2);g.lineTo(1.52,1.3);g.lineTo(1.95,1.3);g.stroke();fill(g,shape([[1.92,.9],[2.44,1.3],[1.92,1.7]],.02),TL.x);so(g,'10',1.92,-.38,2.1,1.7,TL.x)};
VE.den_2_mau=g=>{vo(g,-.82,-1.55,1.64,3.1);bong(g,0,-.73,TL.d);bong(g,0,.73,TL.x,1);so(g,'10',0,-2.9,2.8,2.35,TL.x)};
VE.den_vang_nhay=g=>{g.globalAlpha=.3;fill(g,ell(0,0,1.3,1.3),'#ffc400');g.globalAlpha=1;for(let i=0;i<12;i++){const a=i*Math.PI/6+.26;ln(g,Math.cos(a)*1.16,Math.sin(a)*1.16,Math.cos(a)*1.36,Math.sin(a)*1.36,.07,'#e59a00')}vo(g,-.88,-.88,1.76,1.76,.3);bong(g,0,0,TL.v,1,.6)};
const nguoi=(g,x,y,c,di)=>{fill(g,ell(x,y-.48,.15,.15),c);const L=(P,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();P.forEach((q,i)=>g[i?'lineTo':'moveTo'](x+q[0],y+q[1]));g.stroke()};L([[0,-.24],[0,.12]],.24);
 if(di){L([[0,.12],[.26,.56]],.14);L([[0,.12],[-.12,.36],[-.32,.56]],.14);L([[.02,-.26],[.24,-.06],[.38,-.12]],.1);L([[-.02,-.26],[-.24,-.12],[-.34,.1]],.1)}else for(const q of [-1,1]){L([[q*.08,.1],[q*.09,.58]],.14);L([[q*.14,-.26],[q*.24,.14]],.1)}};
VE.den_nguoi_di_bo=g=>{vo(g,-.85,-1.62,1.7,3.24);for(const y of [-.74,.74]){const p=box(-.62,y-.67,1.24,1.34,.08);fill(g,p,'#120d0a')}nguoi(g,0,-.74,mix(TL.d,'#1a1410',.68));nguoi(g,0,.74,TL.x,1);so(g,'10',0,-2.95,2.8,2.35,TL.x)};

/* ---- giá long môn ---- */
const bien=(g,x,y,w,h,c,v)=>{const p=box(x,y,w,h,.12);bong_(g,p,.18,.22);fill(g,p,c);net(g,p,.15);edge(g,box(x+.2,y+.2,w-.4,h-.4,.05),v,.07)};
const xeTruoc=(g,x,y,k)=>put(g,x,y,0,g=>{fill(g,shape([[-.42,-.42],[.42,-.42],[.6,.02],[-.6,.02]],.08),'#fff');fill(g,box(-.72,-.05,1.44,.44,.14),'#fff');for(const q of [-1,1])fill(g,box(q*.5-.14,.3,.28,.26,.05),'#fff');fill(g,shape([[-.32,-.32],[.32,-.32],[.42,-.04],[-.42,-.04]],.04),'#1f63d0');for(const q of [-1,1])fill(g,ell(q*.5,.16,.1,.1),'#1f63d0')},k);
const haiBanh=(g,x,y,may,k)=>put(g,x,y,0,g=>{g.strokeStyle='#fff';g.lineCap='round';g.lineJoin='round';const L=(P,w)=>{g.lineWidth=w;g.beginPath();P.forEach((q,i)=>g[i?'lineTo':'moveTo'](...q));g.stroke()};for(const q of [-.4,.4]){g.lineWidth=may?.12:.07;g.beginPath();g.arc(q,.1,may?.15:.2,0,7);g.stroke()}
 if(may){L([[-.4,-.12],[-.1,-.12],[.05,.08],[.2,.06],[.3,-.3]],.15);L([[.18,-.32],[.34,-.32]],.08)}else{L([[-.4,.1],[-.14,-.2],[.22,-.2],[0,.1],[-.4,.1]],.06);L([[.4,.1],[.2,-.32],[.34,-.34]],.06);L([[0,.1],[-.17,-.28]],.06);L([[-.26,-.28],[-.1,-.28]],.07)}},k);
VE.gia_long_mon=g=>{bong_(g,box(-7,-.1,14,.65,.1),.28,.45);for(const x of [-4.5,-1.25,3.45])for(const d of [-.6,.6]){ln(g,x+d,-.8,x+d,.1,.22,I);ln(g,x+d,-.8,x+d,.1,.09,GIAY)}
 for(const k of [-1,1])for(const [w,c] of [[.3,I],[.14,GIAY]]){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(k*6,.55);g.quadraticCurveTo(k*7,.6,k*7.1,1.4);g.stroke()}
 const Q=box(-7,-.1,14,.65,.04);fill(g,Q,GIAY);g.save();g.clip(Q);for(let x=-7;x<7;x++){ln(g,x+.5,0,x,.5,.09,SON);ln(g,x+.5,0,x+1,.5,.09,SON)}g.restore();net(g,Q,.12);for(const k of [-1,1]){const p=ell(k*7.12,.22,.58,.58);fill(g,p,CHAM);net(g,p,.13);const q=ell(k*7.12,.22,.22,.22);fill(g,q,GIAY);edge(g,q,I,.07)}
 const B='#1f63d0';bien(g,-5.95,-4,2.9,3.35,B,'#fff');bien(g,-2.7,-4,2.9,3.35,B,'#fff');bien(g,.6,-4,5.75,3.35,'#ffb71c',I);
 fill(g,shape([[-4.63,-2.3],[-4.63,-3.05],[-4.95,-3.05],[-4.5,-3.65],[-4.05,-3.05],[-4.37,-3.05],[-4.37,-2.3]],.01),'#fff');xeTruoc(g,-4.5,-1.5,1.05);
 fill(g,shape([[-1.6,-2.45],[-1.6,-3.1],[-1.88,-3.1],[-1.48,-3.63],[-1.08,-3.1],[-1.36,-3.1],[-1.36,-2.45]],.01),'#fff');fill(g,shape([[-1.4,-2.72],[-.82,-2.72],[-.82,-2.46],[-.32,-2.84],[-.82,-3.22],[-.82,-2.94],[-1.4,-2.94]],.01),'#fff');haiBanh(g,-1.25,-1.95,1,1);haiBanh(g,-1.25,-1.24,0,1);
 txt(g,'GIỮ KHOẢNG CÁCH',3.475,-2.85,.82,I,{sx:.64});txt(g,'AN TOÀN',3.475,-1.75,1,I)};
})();
