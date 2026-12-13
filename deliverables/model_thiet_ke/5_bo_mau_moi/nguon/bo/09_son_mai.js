/* Bộ 9 · Sơn mài: màu son, then, cánh gián rắc vàng, chỉ vàng, vỏ trứng, trống đồng, sóng nước. Nạp sau dan_du.js. */
(()=>{
const s='lacquer',G=GOLD,THEN='#1c1310',SON='#b3201a',LUC='#1d6b47',LAM='#14506a',CG='#5c2a1a',THO='#b9791f',NGA='#efe4cb',DD='#e2331f',VANG='#ffd23f';
const K=(g,p,c,k=1,ink=1)=>RENDER.lacquer(g,p,c,{k,ink});
/* khối trơn bóng (không khảm vỏ trứng), dùng cho chi tiết nhỏ và mảng cần dễ đọc */
const T=(g,p,c,w=.045)=>{const [a,b,d,e]=p.b,q=g.createLinearGradient(a,b,d,e);q.addColorStop(0,sh(c,.22));q.addColorStop(.5,c);q.addColorStop(1,sh(c,-.22));fill(g,p,q);if(w){edge(g,p,THEN,w*2);edge(g,p,G,w)}};
const bong_=(g,p,x=.12,y=.15)=>{g.save();g.translate(x,y);g.globalAlpha=.24;fill(g,p,'#0a0503');for(const w of [.1,.22]){g.globalAlpha=.09;edge(g,p,'#0a0503',w)}g.restore()};
const txt=(g,t,x,y,sz,c,o={})=>{g.save();g.translate(x,y);g.rotate(o.r||0);g.scale(sz/100*(o.sx||1),sz/100);g.font='800 100px "Segoe UI",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';if(o.ink){g.strokeStyle=o.ic||THEN;g.lineWidth=o.ink*100/sz;g.lineJoin='round';g.strokeText(t,0,0)}g.fillStyle=c;g.fillText(t,0,0);g.restore()};
const flat=(g,x,y,X,Y,w,c,dash)=>{g.save();g.setLineDash(dash||[]);g.lineCap='butt';g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();g.restore()};
const put=(g,x,y,r,f,k=1)=>{g.save();g.translate(x,y);g.rotate(r*Math.PI/180);g.scale(k,k);f(g);g.restore()};
/* tạm thay vỏ trứng bằng mặt ngà trơn và bỏ trống đồng: cho xe ưu tiên */
const tron=(f,giuTrong)=>g=>{const e0=eggshell,d0=drum;eggshell=(g,p,c)=>{const [a,b,d,e]=p.b,q=g.createLinearGradient(a,b,d,e);q.addColorStop(0,sh(c,.35));q.addColorStop(.55,c);q.addColorStop(1,mix(c,'#b9a27c',.45));fill(g,p,q)};if(!giuTrong)drum=()=>{};try{f(g)}finally{eggshell=e0;drum=d0}};
/* hoạ tiết sóng nước: vảy cung tròn lồng nhau */
function song(g,p,q,c=G,a=.75){g.save();g.clip(p);g.globalAlpha=a;g.strokeStyle=c;const [x0,y0,x1,y1]=p.b;for(let y=y0,j=0;y<y1+q;y+=q*.5,j++)for(let x=x0+(j%2?q/2:0);x<x1+q;x+=q)for(const r of [.48,.3,.13]){g.lineWidth=q*.045;g.beginPath();g.arc(x,y,q*r,Math.PI*1.08,Math.PI*1.92);g.stroke()}g.restore()}
/* cụm mây xoắn */
function may(g,x,y,k,fx=1,fy=1,c=G){g.save();g.translate(x,y);g.scale(k*fx,k*fy);g.strokeStyle=c;g.lineWidth=.07;g.lineCap='round';for(const [u,v,r] of [[0,0,.3],[.48,.1,.22],[.06,.5,.22]]){g.beginPath();for(let i=0;i<=22;i++){const t=i/22,A=t*Math.PI*3+.6,R=r*(1-t*.78);g[i?'lineTo':'moveTo'](u+Math.cos(A)*R,v+Math.sin(A)*R)}g.stroke()}g.beginPath();g.moveTo(.66,.22);g.quadraticCurveTo(.95,.36,1.25,.22);g.moveTo(.16,.68);g.quadraticCurveTo(.3,.95,.18,1.2);g.stroke();g.restore()}
const bui_=(g,p,n)=>{g.save();g.clip(p);flecks(g,p,n,(x,y,t)=>fill(g,ell(x,y,.02+.025*t,.02+.025*t),t>.5?'#f3cf7a':'#b87a2a'));g.restore()};

/* bánh xe có vành vàng để thấy được trên nhựa tối */
{const f=tyre;tyre=function(g,S,x,y,w,h,a=0){f(g,S,x,y,w,h,a);if(S!=s)return;g.save();g.translate(x,y);g.rotate(a);edge(g,box(-w/2,-h/2,w,h,.08),'#b98a3d',.028);g.restore()}}
/* đèn ưu tiên: tắt mặc định */
let sang=false;
lightbar=function(g,_,y,w,c2='#2f63f0'){const p=box(-w/2,y-.15,w,.3,.1);if(sang)for(const k of [-1,1]){const c=k<0?'#ff2f2f':c2=='#f0312f'?'#ff5a3a':c2,X=k*w*.27;for(const [r,a] of [[.66,.16],[.48,.24],[.32,.42]]){g.globalAlpha=a;fill(g,ell(X,y,r,r),c)}g.globalAlpha=1}
 fill(g,p,THEN);for(const k of [-1,1]){const c=k<0?'#ff3a36':c2,q=box(k<0?-w/2+.05:.03,y-.1,w/2-.08,.2,.05);fill(g,q,sang?c:mix(c,'#1c1310',.62));if(sang)fill(g,box(k<0?-w/2+.14:.12,y-.05,w/2-.28,.07,.03),'#ffffff')}edge(g,p,G,.035)};
const bat=f=>g=>{sang=true;try{f(g)}finally{sang=false}};

/* ---- xe ưu tiên ---- */
const TR='#f4efe2';
const congAn=tron(g=>{const w=1.9,l=4.7,bw=w*CAR[s].w,c='#1f53b5',B=sym(CAR[s].body,bw,l);car(g,s,w,l,TR);
 g.save();g.clip(B);g.beginPath();g.rect(-2,-l*.03,4,l*.3);g.clip();edge(g,B,c,.32);g.restore();edge(g,B,G,.042);
 const h=box(-.52,-l*.385,1.04,.32,.08);T(g,h,c,.03);txt(g,'CSGT',0,-l*.385+.16,.26,'#ffffff');fill(g,box(-.42,l*.385,.84,.15,.05),c);lightbar(g,s,l*.04,w*.6)});
VE.xe_cong_an=congAn;VE.xe_cong_an_bat_den=bat(congAn);
const cuuThuong=tron(g=>{ambulance(g,s,2.05,5.4)});VE.xe_cuu_thuong=cuuThuong;VE.xe_cuu_thuong_bat_den=bat(cuuThuong);
const cuuHoa=tron(g=>{truck(g,s,2.5,8.4,'#c8231b',0,{fire:1,cargo:'#c8231b'})});VE.xe_cuu_hoa=cuuHoa;VE.xe_cuu_hoa_bat_den=bat(cuuHoa);

/* ---- xe thường ---- */
VE.xe_tai=tron(g=>{truck(g,s,2.4,7,LAM,0,{cargo:NGA});const y0=-3.5+1.93,w=2.4*.94;for(const k of [-1,1])flat(g,k*w*.41,y0+.2,k*w*.41,3.2,.04,G);put(g,0,.95,0,g=>drum(g,0,0,.72,'#a06a22'))},1);
VE.xe_buyt=tron(g=>{bus(g,s,2.5,9,SON);const p=box(-.888,-3.55,1.776,7.4,.2);T(g,p,NGA,.035);for(const y of [-2.35,2.5]){const q=box(-.46,y-.5,.92,1,.12);T(g,q,'#d8ccb0',.025);for(let i=-1;i<=1;i++)ln(g,-.26,y+i*.22,.26,y+i*.22,.05,'#7a5c34')}drum(g,0,.08,.68,'#a8321c')},1);
VE.xe_ban_tai=g=>{pickup(g,s,1.95,5.3,LAM);const bw=1.95*.96,l=5.3,p=box(-bw*.39,l*.11,bw*.78,l*.345,.1);T(g,p,'#33231c',.04);for(let i=-3;i<=3;i++)ln(g,i*bw*.1,l*.135,i*bw*.1,l*.43,.04,'#8a6a3a');drum(g,0,-l*.035,.27)};

/* ---- container ---- */
const banh=(g,ys,x=1.06,a=0)=>{for(const y of ys)for(const k of [-1,1])tyre(g,s,k*x,y,.38,.95,a)};
function thung(g,L,c,ax){const y0=-1,y1=L-1,B=box(-1.22,y0,2.44,L,.06);bong_(g,B);banh(g,ax,1.1);T(g,B,c,.05);
 for(let y=y0+.42;y<y1-.3;y+=.42){flat(g,-1,y,1,y,.1,sh(c,-.28));flat(g,-1,y+.085,1,y+.085,.035,mix(c,'#f3cf7a',.55))}
 for(const k of [-1,1])flat(g,k*1.06,y0+.1,k*1.06,y1-.1,.045,G);for(const k of [-1,1])for(const y of [y0+.03,y1-.27])T(g,box(k*1.07-.14,y,.28,.24,.03),THEN,.022);
 for(const k of [-1,1])fill(g,box(k*.78-.26,y1-.14,.52,.13,.04),DD)}
function khung(g,a=0){bong_(g,box(-1.15,-3.05,2.3,4,.3));banh(g,[-2.05],1.02,a);T(g,box(-.52,-1,1.04,4.05,.08),'#7d6a58',.035);banh(g,[1.35,2.45],1.06);const m=ell(0,1.5,.5,.5);T(g,m,'#8a7a66',.03);flat(g,0,1.5,0,2,.14,THEN)}
const ong=(g,y0)=>{for(const k of [-1,1])ln(g,k*.22,y0,k*.3,.55,.06,k<0?'#e2331f':'#3f8fc0')};
function dauBang(g,c){const w=2.34,y=-3.08,p=box(-w/2,y,w,2.3,.3);mirrors(g,s,w,y+.55,THEN,.3);K(g,p,c);windscreen(g,s,w,y+.18);K(g,box(-w*.39,y+.86,w*.78,1.26,.2),sh(c,.06),.7,.75);drum(g,0,y+1.4,.36);for(const k of [-1,1])fill(g,box(k*w*.33-.2,y+.05,.4,.13,.06),'#ffe9b0')}
function dauMy(g,c){const y=-3.08;for(const k of [-1,1])K(g,box(k*.98-.2,-2.72,.4,1.3,.18),c,.5,.8);
 mirrors(g,s,2.2,-1.02,THEN,.3);K(g,shape([[-.62,y],[.62,y],[.84,y+.3],[.95,-1.2],[-.95,-1.2],[-.84,y+.3]],.14),c,.9);
 for(const k of [-1,1]){g.strokeStyle=G;g.lineWidth=.035;g.beginPath();g.moveTo(k*.34,y+.36);g.quadraticCurveTo(k*.62,-2.2,k*.5,-1.45);g.stroke()}ln(g,0,y+.36,0,-1.45,.035,G);
 const gr=box(-.5,y+.03,1,.19,.04);fill(g,gr,THEN);for(let i=-3;i<=3;i++)flat(g,i*.13,y+.05,i*.13,y+.2,.045,G);edge(g,gr,G,.035);
 for(const k of [-1,1]){const f=ell(k*.9,-2.72,.14,.12);fill(g,f,'#ffe9b0');edge(g,f,G,.03)}
 K(g,box(-1.14,-1.25,2.28,1.3,.14),c,.9);glass(g,s,shape([[-1,-1.18],[0,-1.36],[1,-1.18],[.9,-.82],[0,-.95],[-.9,-.82]],.06));K(g,box(-.88,-.72,1.76,.66,.1),sh(c,.06),.6,.7);
 for(let i=-2;i<=2;i++)fill(g,ell(i*.3,-.6,.05,.05),'#ffd04a');for(const k of [-1,1]){T(g,ell(k*1.14,-.12,.17,.17),'#d8b36a',.025);fill(g,ell(k*1.14,-.12,.08,.08),THEN)}}
const cont=(L,c,ax,dau,cd)=>g=>{khung(g);dau(g,cd);ong(g,dau==dauMy?.05:-.75);put(g,0,1.5,0,g=>thung(g,L,c,ax))};
VE.container_dau_bang_40=cont(12.3,SON,[7.6,8.8,10],dauBang,LAM);VE.container_dau_bang_20=cont(6.85,LUC,[3.9,5],dauBang,THO);
VE.container_dau_my_40=cont(12.3,'#e6dabd',[7.9,9.1,10.3],dauMy,SON);
VE.container_dau_my_re=g=>{khung(g,.5);ong(g,.05);g.save();g.translate(0,1.5);g.rotate(-.607);thung(g,6.9,'#e6dabd',[3.8,4.9]);g.restore();dauMy(g,SON)};

/* ---- xe quân sự ---- */
VE.xe_quan_su=tron(g=>{const c='#5c6b35',l=6.8,bw=2.4*.94,yb=-l/2+1.93,hb=l-1.93,B=box(-bw/2,yb,bw,hb,.07);truck(g,s,2.4,l,c,0,{cargo:c});T(g,B,c,.05);
 g.save();g.clip(B);for(const [x,y,r,q] of [[-.75,.1,.55,0],[.6,.75,.6,1],[-.3,1.7,.6,0],[.85,2.3,.45,0],[-.95,2.85,.5,1],[.2,-.75,.55,1],[1,-.5,.4,0],[-.8,-1.2,.4,1]])fill(g,shape([[x-r,y],[x-r*.4,y-r*.55],[x+r*.5,y-r*.4],[x+r,y+r*.1],[x+r*.3,y+r*.55],[x-r*.5,y+r*.45]]),q?'#39451f':'#8f9850');g.restore();
 for(let i=1;i<5;i++)flat(g,-bw/2+.06,yb+hb*i/5,bw/2-.06,yb+hb*i/5,.06,'#2a3118');for(const k of [-1,1])fill(g,box(k*bw*.36-.2,l/2-.17,.4,.12,.05),DD);
 const t=ell(0,-2.2,.36,.36);fill(g,t,'#17110e');edge(g,t,'#8a7a50',.035);T(g,ell(0,-2.2,.16,.16),'#8f9850',.02);
 const st=shape([...Array(10)].map((_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?.2:.48;return [Math.cos(a)*r,1+Math.sin(a)*r]}),0);edge(g,st,THEN,.1);fill(g,st,VANG)});

/* ---- mở cửa ---- */
VE.o_to_mo_cua=g=>{car(g,s,1.9,4.4,SON);const o=box(-.86,-.42,.2,1.02,.07);fill(g,o,THEN);edge(g,o,G,.03);T(g,box(-.8,.02,.22,.46,.08),THO,.02);
 g.save();g.translate(-.9,-.42);g.rotate(2.78);const d=box(-.03,-.1,1.18,.22,.09);bong_(g,d,-.12,-.08);K(g,d,SON,.35,.9);const kg=box(.3,-.04,.66,.1,.05);fill(g,kg,THEN);edge(g,kg,G,.02);g.restore()};

/* ---- hai bánh, người ---- */
const non=(g,y,R=.32)=>{const p=ell(0,y,R,R);T(g,p,'#e6c98a',.03);for(const r of [.72,.44]){g.strokeStyle='#a8742e';g.lineWidth=.014;g.beginPath();g.arc(0,y,R*r,0,7);g.stroke()}for(let i=0;i<12;i++){const a=i*Math.PI/6;ln(g,Math.cos(a)*R*.16,y+Math.sin(a)*R*.16,Math.cos(a)*R*.9,y+Math.sin(a)*R*.9,.013,'#a8742e')}fill(g,ell(0,y,R*.14,R*.14),SON)};
const dau=(g,y,kind,R)=>kind=='nonla'?non(g,y):kind=='hair'?(fill(g,ell(0,y-.07,R*.86,R*.86),SKIN),T(g,ell(0,y+.015,R,R*.96),'#2d2420',.022)):tron(g=>head(g,s,y,kind,R))(g);
VE.xe_may=tron(g=>moto(g,s,.8,2,SON,0,{shirt:'#2f6f8c'}));VE.xe_may_lai_phai=tron(g=>moto(g,s,.8,2,LUC,.4,{shirt:THO}));
function xeDap(g,col,sc,kieu){for(const y of [.53,-.57]){const b=box(-.05,y-.31,.1,.62,.05);fill(g,b,THEN);edge(g,b,'#b98a3d',.018)}
 const L=(P,w,c)=>{limb(g,s,P,w+.035,THEN);limb(g,s,P,w,c)};
 L([[0,-.36],[0,.5]],.07,sh(col,.15));L([[-.17,.16],[.17,.04]],.035,G);L([[-.32,-.28],[0,-.37],[.32,-.28]],.045,G);
 for(const k of [-1,1]){L([[k*.1,.36],[k*.17,.1+k*-.06]],.12,'#4a3a4a');L([[k*.2,.2],[k*.32,0],[k*.3,-.26]],.1,sc);fill(g,ell(k*.3,-.28,.06,.06),SKIN)}torso(g,s,.24,.52,.32,sc);dau(g,.1,kieu,.18)}
VE.xe_dap_mu_bao_hiem=g=>xeDap(g,LAM,LUC,'#f4efe2');VE.xe_dap_non_la=g=>xeDap(g,SON,'#2f6f8c','nonla');VE.xe_dap_tre_em=g=>{g.save();g.scale(.86,.86);xeDap(g,THO,SON,'hair');T(g,box(-.15,.28,.3,.26,.08),LAM,.02);g.restore()};
function nguoi_(g,col,kieu,f){const L=(P,w,c)=>{limb(g,s,P,w+.035,THEN);limb(g,s,P,w,c)};for(const k of [-1,1]){L([[k*.1,0],[k*.1,k*.22]],.14,'#4a3a4a');const b=ell(k*.1,k*.28,.08,.13);fill(g,b,THEN);edge(g,b,'#8a6a3a',.018)}
 for(const k of [-1,1]){L([[k*.24,0],[k*.34,-k*.17]],.11,sh(col,.08));fill(g,ell(k*.35,-k*.21,.065,.065),SKIN)}K(g,ell(0,0,.31,.17),sh(col,.08),.6,.6);f&&f(g);dau(g,-.03,kieu,.18)}
VE.nguoi_di_bo_nguoi_lon=g=>nguoi_(g,LAM,'hair');VE.nguoi_di_bo_non_la=g=>nguoi_(g,SON,'nonla');VE.nguoi_di_bo_mu_bao_hiem=g=>nguoi_(g,THO,'#f4efe2');
VE.nguoi_di_bo_tre_em=g=>{g.save();g.scale(.82,.82);nguoi_(g,SON,'hair',g=>T(g,box(-.17,.04,.34,.27,.09),THO,.022));g.restore()};
VE.xe_may_nga=g=>{g.save();g.rotate(.5);g.scale(.9,.9);bong_(g,box(-.28,-.95,.56,1.9,.25));for(const y of [.72,-.72]){const e=ell(0,y,.2,.31);fill(g,e,'#14100e');edge(g,e,G,.028);T(g,ell(0,y,.1,.18),'#8a7a66',.015)}
 limb(g,s,[[-.02,-.5],[.36,-.36],[.5,-.16]],.07,G);limb(g,s,[[.06,.2],[.3,.34]],.06,'#8a7a66');K(g,shape([[.02,-.72],[.17,-.5],[.16,-.2],[.27,.16],[.2,.6],[.02,.86],[-.16,.66],[-.2,.2],[-.16,-.2],[-.15,-.55]]),LUC,.6,.75);fill(g,shape([[-.1,.1],[.07,.12],[.08,.55],[-.04,.64],[-.12,.5]]),THEN);fill(g,ell(.03,-.6,.08,.06),'#ffe9b0');g.restore();
 g.save();g.translate(1.22,-.72);g.rotate(.95);bong_(g,ell(0,0,.28,.4),.1,.06);const P='#4a3a4a',A='#2f6f8c',L=(Q,w,c)=>{limb(g,s,Q,w+.035,THEN);limb(g,s,Q,w,c)};
 L([[-.1,.3],[-.22,.62],[-.1,.88]],.15,P);L([[.1,.3],[.2,.68],[.34,.9]],.15,P);for(const [x,y] of [[-.06,.94],[.39,.95]]){const b=ell(x,y,.09,.1);fill(g,b,THEN);edge(g,b,'#8a6a3a',.018)}
 L([[-.2,-.14],[-.46,-.2],[-.6,-.42]],.12,A);L([[.2,-.14],[.46,.02],[.62,.22]],.12,A);for(const [x,y] of [[-.62,-.46],[.65,.26]])fill(g,ell(x,y,.07,.07),SKIN);K(g,ell(0,.06,.27,.36),A,.6,.7);dau(g,-.46,'#f4efe2',.2);g.restore()};

/* ---- cây, nhà ---- */
const cay=(g,x,y,R)=>put(g,x,y,0,g=>tree(g,s,R));
function bui(g,x,y,r){const p=ell(x,y,r,r);bong_(g,p,.08,.1);T(g,p,'#2b7a4b',.04);for(let i=0;i<8;i++){const a=i*Math.PI/4;ln(g,x+Math.cos(a)*r*.25,y+Math.sin(a)*r*.25,x+Math.cos(a)*r*.75,y+Math.sin(a)*r*.75,.035,G)}}
const W=4.5,H=5.9;
function ngoi(g,c,hip){const p=box(-W/2,-H/2,W,H,.08),t=hip?1.5:0;bong_(g,p,.2,.24);fill(g,p,c);
 const M=(P,k,ve)=>{const q=shape(P,.001);g.save();g.clip(q);fill(g,q,sh(c,k));ve&&ve();g.restore()};
 const vay=k=>()=>{for(let x=-W/2,j=0;x<=W/2+.1;x+=.375,j++)for(let y=-H/2;y<H/2+.4;y+=.42){const Y=y+(j%2?.21:0),X=k<0?x:-x;g.strokeStyle=sh(c,k<0?.3:.12);g.lineWidth=.035;g.beginPath();g.arc(X,Y,.21,k<0?Math.PI/2:-Math.PI/2,k<0?Math.PI*1.5:Math.PI/2);g.stroke()}};
 M([[-W/2,-H/2],[0,-H/2+t],[0,H/2-t],[-W/2,H/2]],.1,vay(-1));M([[W/2,-H/2],[0,-H/2+t],[0,H/2-t],[W/2,H/2]],-.22,vay(1));
 if(hip){M([[-W/2,-H/2],[W/2,-H/2],[0,-H/2+t]],.24);M([[-W/2,H/2],[W/2,H/2],[0,H/2-t]],-.4);for(const k of [-1,1])for(const q of [-1,1]){ln(g,0,q*(H/2-t),k*W/2,q*H/2,.15,THEN);ln(g,0,q*(H/2-t),k*W/2,q*H/2,.08,G)}may(g,-.35,-H/2+.42,.55);may(g,.35,H/2-.42,.55,-1,-1)}
 const a=-H/2+t+(hip?0:.05),b=H/2-t-(hip?0:.05);ln(g,0,a,0,b,.3,THEN);ln(g,0,a,0,b,.2,G);if(!hip)for(const y of [a+.15,b-.15])fill(g,ell(0,y,.2,.2),SON),edge(g,ell(0,y,.2,.2),G,.06);
 edge(g,p,THEN,.15);edge(g,p,G,.08)}
const dieuHoa=(g,x,y,k=1)=>{const p=box(x-.55*k,y-.42*k,1.1*k,.84*k,.1*k);bong_(g,p,.09,.11);T(g,p,'#d9cdb2',.035);const q=ell(x+.1*k,y,.28*k,.28*k);fill(g,q,'#2a1e19');for(const a of [.5,2.07]){const c=Math.cos(a)*.22*k,n=Math.sin(a)*.22*k;ln(g,x+.1*k-c,y-n,x+.1*k+c,y+n,.05,'#d8b36a')}};
const bonNuoc=(g,x,y,r)=>{const p=ell(x,y,r,r);bong_(g,p,.2,.24);T(g,p,'#b9ad98',.06);for(const q of [.74,.48]){g.strokeStyle='#7a6a52';g.lineWidth=.045;g.beginPath();g.arc(x,y,r*q,0,7);g.stroke()}T(g,ell(x,y,r*.24,r*.24),'#e6dabd',.03)};
const pin=(g,x,y,w,h)=>{const p=box(x,y,w,h,.04);bong_(g,p,.12,.15);const q=g.createLinearGradient(x,y,x+w,y+h);q.addColorStop(0,'#3a7aa6');q.addColorStop(.4,'#143c66');q.addColorStop(1,'#0c2644');fill(g,p,q);for(let i=1;i<4;i++)flat(g,x+w*i/4,y,x+w*i/4,y+h,.04,'#9fc4dd');flat(g,x,y+h/2,x+w,y+h/2,.04,'#9fc4dd');edge(g,p,G,.06)};
VE.nha_nho_1=g=>{ngoi(g,'#a93a22',false);const o=box(.85,-1.9,.6,.6,.05);bong_(g,o);T(g,o,'#d9b98a',.04);fill(g,box(1.02,-1.73,.26,.26,.03),THEN)};
VE.nha_nho_2=g=>{const p=box(-W/2,-H/2,W,H,.1);bong_(g,p,.2,.24);K(g,p,LAM,1,1.8);const f=box(-1.85,-2.55,3.7,5.1,.06);eggshell(g,f,NGA);edge(g,f,G,.06);bonNuoc(g,-.75,-1.35,.68);dieuHoa(g,.95,-1.75,.85);K(g,box(.3,-.5,1.2,1.15,.05),SON,.6,1);for(let i=0;i<3;i++)bui(g,-1.15+i*1.1,1.8,.42)};
VE.nha_nho_3=g=>ngoi(g,'#2a5f55',true);
VE.nha_nho_4=g=>{const p=box(-W/2,-H/2,W,H,.06),c='#7d5a3c';bong_(g,p,.2,.24);T(g,p,c,0);g.save();g.clip(p);for(let x=-W/2+.2;x<W/2;x+=.45){flat(g,x,-H/2,x,H/2,.16,sh(c,-.24));flat(g,x-.12,-H/2,x-.12,H/2,.035,'#d8b36a')}g.restore();ln(g,-W/2,0,W/2,0,.24,THEN);ln(g,-W/2,0,W/2,0,.15,G);edge(g,p,THEN,.15);edge(g,p,G,.08);const t=box(-1.4,-2.1,1,.9,.05);T(g,t,'#8fb4c0',.04);dieuHoa(g,1.05,1.7,.85)};
/* tòa nhà 8 x 9: lan can có hàng triện vàng */
function toa(g,c,f){const p=box(-4,-4.5,8,9,.12);g.save();g.translate(.75,.85);g.globalAlpha=.3;fill(g,p,'#0a0503');g.restore();K(g,p,c,1.3,2.2);const q=box(-3.4,-3.9,6.8,7.8,.06),d=g.createLinearGradient(-3.4,-3.9,3.4,3.9),i=mix(c,'#e8d6ae',.5);d.addColorStop(0,sh(i,.14));d.addColorStop(1,sh(i,-.12));fill(g,q,d);
 g.save();g.clip(q);g.globalAlpha=.3;fill(g,box(-3.4,-3.9,6.8,.35,0),'#0a0503');fill(g,box(-3.4,-3.9,.3,7.8,0),'#0a0503');g.restore();bui_(g,q,60);edge(g,q,THEN,.1);edge(g,q,G,.055);
 const tr=(x,y)=>{g.strokeStyle=G;g.lineWidth=.05;g.beginPath();g.moveTo(x-.2,y+.13);g.lineTo(x-.2,y-.13);g.lineTo(x+.2,y-.13);g.lineTo(x+.2,y+.13);g.lineTo(x-.06,y+.13);g.lineTo(x-.06,y);g.lineTo(x+.06,y);g.stroke()};
 for(let x=-3.3;x<3.4;x+=.66)for(const y of [-4.2,4.2])tr(x,y);for(let y=-3.54;y<3.6;y+=.644)for(const x of [-3.7,3.7])put(g,x,y,90,()=>tr(0,0));f&&f(g)}
const cau=(g,x,y,c)=>{const p=box(x,y,1.9,1.6,.06);bong_(g,p,.2,.24);K(g,p,c,1,1.1);const d=box(x+.55,y+1.08,.8,.46,.03);fill(g,d,THEN);edge(g,d,G,.035)};
VE.toa_nha_1=g=>toa(g,LUC,g=>{pin(g,-2.8,-3.1,2.5,1.5);pin(g,-2.8,-1.25,2.5,1.5);bonNuoc(g,1.75,-2.2,.95);cau(g,.85,1.6,SON);dieuHoa(g,-2,2.5);dieuHoa(g,-.6,2.5)});
VE.toa_nha_2=g=>toa(g,LAM,g=>{bonNuoc(g,-1.8,-2.35,.95);pin(g,.35,-3.1,2.5,1.5);const p=box(-2.95,-.95,5.9,1.75,.2);bong_(g,p,.16,.2);K(g,p,SON,.8,1.8);txt(g,'PHỞ BÒ',0,.04,1.05,'#ffe3a0',{ink:.12});dieuHoa(g,-1.9,2.4);dieuHoa(g,-.4,2.4);cau(g,1,1.55,CG)});
VE.toa_nha_3=g=>toa(g,SON,g=>{cau(g,-2.7,-3.1,LAM);dieuHoa(g,1.1,-2.5);dieuHoa(g,2.4,-2.5);pin(g,-2.8,1.3,2.5,1.5);bonNuoc(g,1.9,1.9,.9);for(const y of [-.95,.05])for(const x of [-2.6,-1.65])bui(g,x,y,.42);const b=box(.1,-.95,2.7,1.4,.06);eggshell(g,b,NGA);edge(g,b,G,.06)});
VE.toa_nha_mai_tron=g=>toa(g,CG,g=>{for(const [x,y] of [[-1,-1],[1,-1],[-1,1],[1,1]])may(g,x*3,y*3.45,.75,-x,-y,'#8a5a26');const q=g.createLinearGradient(-2.6,-2.6,2.6,2.6);q.addColorStop(.3,'#ffffff00');q.addColorStop(.45,'#ffffff55');q.addColorStop(.52,'#ffffff00');fill(g,box(-3.4,-3.9,6.8,7.8,.06),q)});

/* ---- cột đèn ---- */
const tay=(g,k)=>{ln(g,0,0,k*2.1,0,.2,THEN);ln(g,0,0,k*2.1,0,.12,G);const p=k>0?box(1.85,-.28,1,.56,.2):box(-2.85,-.28,1,.56,.2);T(g,p,SON,.045);const q=box(k*2.37-.3,-.14,.6,.28,.12);fill(g,q,'#fff0b8');edge(g,q,'#8a5a26',.03)};
const goc=g=>{T(g,ell(0,0,.38,.38),CG,.04);drum(g,0,0,.25)};
VE.cot_den_duong=g=>{bong_(g,box(0,-.1,2.7,.2,.1),.08,.12);tay(g,1);goc(g)};VE.cot_den_hai_can=g=>{bong_(g,box(-2.7,-.1,5.4,.2,.1),.08,.12);tay(g,1);tay(g,-1);goc(g)};

/* ---- trạm xe buýt ---- */
const busIcon=(g,x,y,k)=>{g.save();g.translate(x,y);g.scale(k,k);fill(g,box(-.62,-.38,1.24,.68,.1),THEN);for(let i=0;i<4;i++)fill(g,box(-.54+i*.28,-.28,.22,.24,.03),'#fff');for(const q of [-.34,.34]){fill(g,ell(q,.32,.15,.15),THEN);fill(g,ell(q,.32,.06,.06),'#fff')}g.restore()};
VE.tram_xe_buyt=g=>{const y=VANG;fill(g,box(-1.75,-8.1,3.5,16.2,0),SET.road);fill(g,box(1.75,-8.1,2.3,16.2,0),SET.side);for(let i=-7.4,n=0;i<8;i+=.9,n++){flat(g,1.95,i,4.05,i,.035,'#8f7850');flat(g,n%2?2.6:3.3,i,n%2?2.6:3.3,i+.9,.035,'#8f7850')}fill(g,box(1.75,-8.1,.22,16.2,0),NGA);const R=box(-1.75,-8.1,5.8,16.2,.05);edge(g,R,THEN,.12);edge(g,R,G,.06);
 flat(g,-1.45,-7.8,-1.45,7.8,.18,y,[1.4,.8]);for(const q of [-7.8,7.8])flat(g,-1.54,q,1.45,q,.18,y);g.strokeStyle=y;g.lineWidth=.18;g.lineJoin='miter';g.beginPath();for(let i=0;i<=16;i++)g[i?'lineTo':'moveTo'](i%2?.75:1.4,-7.8+i*15.6/16);g.stroke();txt(g,'BUS',-.38,0,1.75,y,{r:-Math.PI/2});
 const p=box(2.15,-3.7,1.65,7.4,.16);bong_(g,p,.2,.25);K(g,p,SON,.8,1.3);const b=box(2.5,-3.1,.95,6.2,.1);T(g,b,NGA,.035);txt(g,'TRẠM XE BUÝT',2.95,0,.66,'#8f1a14',{r:Math.PI/2});for(const q of [-3.4,3.4])for(const x of [2.6,2.975,3.35])fill(g,ell(x,q,.07,.07),G);
 const n=box(2,4.35,2,2,.14);bong_(g,n,.14,.18);fill(g,n,'#1f63d0');edge(g,n,THEN,.1);edge(g,n,G,.05);fill(g,box(2.3,4.65,1.4,1.4,.08),'#fff');busIcon(g,3,5.35,.95)};

/* ---- bãi giữ xe, lối rẽ ---- */
VE.bai_giu_xe=g=>{const N=box(-10.15,-12.1,20.2,24.2,.2);T(g,N,NGA,.12);const R=box(-9.7,-11.65,19.3,23.3,.1);fill(g,R,SET.road);bui_(g,R,90);edge(g,R,G,.07);
 for(const y of [-11.2,-8.6,-6,-3.4,-.8,1.8,4.4,7,9.6]){if(y<-3||y>4)flat(g,-9.4,y,-4.4,y,.16,'#fff');flat(g,4.4,y,9.3,y,.16,'#fff')}txt(g,'BÃI GIỮ XE',0,-9.9,1.35,'#ffffff');
 for(const [x,y,r,c] of [[-6.9,-7.3,90,CG],[-6.9,-4.7,90,LUC],[6.85,-4.7,-90,THO],[6.85,-2.1,-90,LAM],[6.85,3.1,-90,NGA],[6.85,5.7,-90,SON]])put(g,x,y,r,g=>car(g,s,1.9,4.4,c));
 for(const [y,r] of [[-5,0],[8.2,180]])put(g,-.5,y,r,g=>fill(g,shape([[-.2,1.5],[-.2,-.3],[-.65,-.3],[0,-1.5],[.65,-.3],[.2,-.3],[.2,1.5]],.01),'#fff'));
 fill(g,box(-10.4,-2.95,.8,5.2,0),SET.road);const bar=box(-10.17,-2.75,.36,5.3,.1);bong_(g,bar,.2,.2);fill(g,bar,'#fff');g.save();g.clip(bar);for(let i=0;i<4;i++){g.fillStyle='#e2231f';g.fillRect(-10.3,-2.75+i*1.4,.7,.7)}g.restore();edge(g,bar,THEN,.06);
 const b=box(-10.75,2.25,2.1,2.1,.15);bong_(g,b,.2,.25);T(g,b,NGA,.1);T(g,box(-10.3,2.7,1.2,1.2,.06),SON,.06);T(g,ell(-9.99,2.5,.34,.34),THEN,.05);
 const p=box(-10.98,-5.1,1.85,1.85,.2);bong_(g,p,.16,.2);fill(g,p,'#1f63d0');edge(g,p,G,.11);txt(g,'P',-10.05,-4.13,1.6,'#fff')};
VE.loi_re_vao_bai=g=>{T(g,box(-1.6,-3.85,4.6,7.7,.06),NGA,.06);fill(g,box(-1.6,-3.55,4.5,7.1,0),SET.side);for(const k of [-1,1])song(g,box(-1.3,k>0?2.95:-3.55,4.2,.6,0),.6,'#8f7850',.8);
 fill(g,new Path2D('M-3.1 -4.2 Q-1.9 -2.95 -1 -2.9 L3 -2.9 L3 2.9 L-1 2.9 Q-1.9 2.95 -3.1 4.2 Z'),SET.road);for(const k of [-1,1])for(const [c,w] of [[THEN,.15],[G,.08]]){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(-3.1,k*4.2);g.quadraticCurveTo(-1.9,k*2.95,-1,k*2.9);g.lineTo(3,k*2.9);g.stroke()}
 flat(g,-3.02,-3.7,-3.02,3.9,.17,'#fff',[1,.75]);txt(g,'LỐI VÀO',.45,-1.2,1.05,VANG);fill(g,shape([[-1.2,.75],[.8,.75],[.8,.2],[2.05,1.1],[.8,2],[.8,1.45],[-1.2,1.45]],.02),'#fff')};

/* ---- đảo, vòng xuyến ---- */
VE.tieu_dao=g=>{const D=(d,e)=>{const p=new Path2D();p.moveTo(-1.55+d,-2.5+d);p.lineTo(1.5-e*2.1,-2.5+d);p.quadraticCurveTo(-.5-e*.25,-.6-e*.2,-1.55+d,2.5-e*3.4);p.closePath();p.b=[-1.55,-2.5,1.5,2.5];return p};
 const A=D(0,0);bong_(g,A,.12,.14);T(g,A,NGA,.045);const C=D(.3,.3);fill(g,C,LUC);song(g,C,.62);edge(g,C,G,.05)};
VE.vong_xuyen=g=>{const D=Math.PI/180,arc=(r,a,b,w,c,d)=>{g.save();g.setLineDash(d||[]);g.lineCap='butt';g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(0,0,r,a,b);g.stroke();g.restore()};
 fill(g,ell(0,0,17,17),SET.road);for(let i=0;i<4;i++)put(g,0,0,i*90,g=>{fill(g,box(-7.45,-18.6,14.9,6,0),SET.road);for(const x of [-.25,.25])flat(g,x,-18.6,x,-17.1,.16,VANG)});
 for(let i=0;i<4;i++){const a=(i*90+26)*D,b=(i*90+64)*D,p=new Path2D();p.arc(0,0,17.1,a,b);p.arc(0,0,19.25,b,a,true);p.closePath();p.b=[-19,-19,19,19];fill(g,p,SET.side);song(g,p,1.8,'#8a6f42',.8);edge(g,p,THEN,.34);edge(g,p,G,.18);arc(16.45,a,b,.2,'#fff')}
 arc(12,0,7,.2,'#fff',[1.5,1.515]);
 for(let i=0;i<4;i++)put(g,0,0,i*90,g=>{arc(14.2,-54*D,-34*D,.4,'#fff');for(let j=0;j<7;j++){const x=-6.95+j*1.02;fill(g,shape([[x-.42,-17.55],[x+.42,-17.55],[x,-18.45]],0),'#fff')}g.rotate(-55*D);fill(g,shape([[13.35,.15],[15.05,.15],[14.2,-1.55]],.02),'#fff')});
 const O=ell(0,0,7,7);bong_(g,O,.4,.5);T(g,O,NGA,.14);const C=ell(0,0,6.3,6.3);fill(g,C,'#1d5c43');song(g,C,1.5,G,.6);edge(g,C,G,.14);for(let i=0;i<8;i++){const a=i*Math.PI/4+.39;cay(g,Math.cos(a)*4.85,Math.sin(a)*4.85,1.15)}
 const M=ell(0,0,3.2,3.2);bong_(g,M,.2,.25);T(g,M,'#7a2318',.12);drum(g,0,0,2.75)};

/* ---- hộ lan, ruộng, dải phân cách ---- */
VE.ho_lan=g=>{const p=box(-.17,-6.05,.34,12.1,.1);bong_(g,p,.14,.12);for(let y=-5.6;y<6;y+=1.6)T(g,box(-.25,y-.14,.2,.28,.04),CG,.02);T(g,p,'#cfc4ac',.035);flat(g,-.02,-5.95,-.02,5.95,.07,'#8a7a62');for(const y of [-5.75,-2.9,0,2.9,5.75])fill(g,box(-.1,y-.16,.2,.32,.05),y%5.75?VANG:DD)};
VE.ruong_lua=g=>{const p=box(-6,-5.5,12,11,.15);T(g,p,'#8a5a30',.08);const q=box(-5.5,-5,11,10,.08);const d=g.createLinearGradient(-5,-5,5,5);d.addColorStop(0,'#6f9a3e');d.addColorStop(1,'#3f6f35');fill(g,q,d);g.save();g.clip(q);for(let y=-4.6,n=0;y<5.2;y+=.95,n++){flat(g,-5.5,y+.4,5.5,y+.4,.1,'#24502e');for(let x=-5.2+(n%2)*.45;x<5.5;x+=.9){ln(g,x,y+.3,x-.22,y-.1,.075,'#24502e');ln(g,x,y+.3,x+.22,y-.1,.075,'#24502e');ln(g,x,y+.3,x+.03,y-.24,.075,'#f0c860');fill(g,ell(x+.05,y-.26,.07,.1),'#f0c860')}}g.restore();edge(g,q,G,.06)};
const mui=g=>{for(const y of [-7.6,7.7]){const p=ell(0,y,.22,.22);fill(g,p,'#ffc928');edge(g,p,THEN,.06)}};
VE.dai_phan_cach_be_tong=g=>{const p=box(-.32,-7.95,.64,16,.16);bong_(g,p);T(g,p,'#d9cdb2',.04);flat(g,0,-7.2,0,7.3,.14,'#9a8a6c');for(let y=-6;y<7;y+=2)flat(g,-.28,y,.28,y,.05,'#6a5638');mui(g)};
VE.dai_phan_cach_rao_sat=g=>{const p=box(-.32,-7.95,.64,16,.16);bong_(g,p);T(g,p,'#4a3026',.04);flat(g,0,-7.2,0,7.3,.12,G);for(let y=-6.4;y<7;y+=1.6)T(g,ell(0,y,.17,.17),NGA,.03);mui(g)};
const boCo=g=>{const p=box(-1.5,-7.95,3,16,.5);bong_(g,p,.18,.22);T(g,p,NGA,.06);const q=box(-1.18,-7.35,2.36,14.8,.35),d=g.createLinearGradient(-1,0,1.2,0);d.addColorStop(0,'#3f8a55');d.addColorStop(1,'#245c3c');fill(g,q,d);edge(g,q,G,.055);return q};
VE.dai_phan_cach_tham_co=g=>{song(g,boCo(g),.78,G,.7);mui(g)};
VE.dai_phan_cach_cay_xanh=g=>{boCo(g);for(const y of [-5.2,-1.7,1.8,5.3])cay(g,0,y,1.15);mui(g)};
VE.dai_phan_cach_cay_bui=g=>{boCo(g);for(let i=0;i<9;i++)bui(g,i%2?.4:-.4,-6.4+i*1.62,.52);mui(g)};

/* ---- đèn tín hiệu: vỏ then, chỉ vàng ---- */
const TL={d:'#ff3333',v:'#ffd21f',x:'#27e36b'};
const vo=(g,x,y,w,h,r=.3)=>{const p=box(x,y,w,h,r);bong_(g,p,.1,.12);const q=g.createLinearGradient(x,y,x+w,y+h);q.addColorStop(0,'#4a342a');q.addColorStop(.4,THEN);q.addColorStop(1,'#0c0807');fill(g,p,q);edge(g,p,THEN,.12);edge(g,p,G,.06)};
const bong=(g,x,y,c,on,r=.52)=>{if(on)for(const [k,a] of on==2?[[1.85,.12],[1.5,.2],[1.25,.3]]:[[1.65,.14],[1.4,.22],[1.2,.3]]){g.globalAlpha=a;fill(g,ell(x,y,r*k,r*k),c)}g.globalAlpha=1;const p=ell(x,y,r,r);if(on){const q=g.createRadialGradient(x-r*.3,y-r*.35,0,x,y,r);q.addColorStop(0,sh(c,.55));q.addColorStop(.45,c);q.addColorStop(1,sh(c,-.12));fill(g,p,q)}else fill(g,p,mix(c,'#140d0a',.8));edge(g,p,on?G:'#7a5a2c',.045);fill(g,shape([[x-r*.6,y-r*.1],[x-r*.45,y-r*.5],[x-r*.05,y-r*.65],[x-r*.2,y-r*.35]]),on?'#ffffffcc':'#ffffff26')};
const so=(g,n,x,y,w,h,c)=>{vo(g,x-w/2,y-h/2,w,h,.34);const p=box(x-w/2+.17,y-h/2+.17,w-.34,h-.34,.22);fill(g,p,'#080504');edge(g,p,c,.05);txt(g,n,x,y-.02,h*.82,c)};
const doc3=g=>{vo(g,-.82,-2.28,1.64,4.56);bong(g,0,-1.42,TL.d,1);bong(g,0,0,TL.v);bong(g,0,1.42,TL.x)};
VE.den_3_mau_doc=g=>{doc3(g);so(g,'15',0,-3.62,2.8,2.35,TL.d)};
VE.den_3_mau_ngang=g=>{vo(g,-2.28,-.82,4.56,1.64);bong(g,-1.42,0,TL.d);bong(g,0,0,TL.v);bong(g,1.42,0,TL.x,1);so(g,'10',0,-2.15,2.8,2.35,TL.x)};
VE.den_co_mui_ten=g=>{doc3(g);so(g,'15',0,-3.62,2.8,2.35,TL.d);vo(g,1.02,.62,1.66,1.66);g.strokeStyle=TL.x;g.lineWidth=.24;g.lineCap='butt';g.lineJoin='round';g.beginPath();g.moveTo(1.52,2.02);g.lineTo(1.52,1.3);g.lineTo(1.95,1.3);g.stroke();fill(g,shape([[1.92,.88],[2.46,1.3],[1.92,1.72]],.02),TL.x);so(g,'10',1.92,-.38,2.1,1.7,TL.x)};
VE.den_2_mau=g=>{vo(g,-.82,-1.55,1.64,3.1);bong(g,0,-.73,TL.d);bong(g,0,.73,TL.x,1);so(g,'10',0,-2.9,2.8,2.35,TL.x)};
VE.den_vang_nhay=g=>{for(const [r,a] of [[1.38,.14],[1.2,.24]]){g.globalAlpha=a;fill(g,ell(0,0,r,r),'#ffc400')}g.globalAlpha=1;vo(g,-.92,-.92,1.84,1.84,.4);bong(g,0,0,TL.v,2,.64)};
const nguoi=(g,x,y,c,di)=>{fill(g,ell(x,y-.48,.15,.15),c);const L=(P,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();P.forEach((q,i)=>g[i?'lineTo':'moveTo'](x+q[0],y+q[1]));g.stroke()};L([[0,-.24],[0,.12]],.24);
 if(di){L([[0,.12],[.26,.56]],.14);L([[0,.12],[-.12,.36],[-.32,.56]],.14);L([[.02,-.26],[.24,-.06],[.38,-.12]],.1);L([[-.02,-.26],[-.24,-.12],[-.34,.1]],.1)}else for(const q of [-1,1]){L([[q*.08,.1],[q*.09,.58]],.14);L([[q*.14,-.26],[q*.24,.14]],.1)}};
VE.den_nguoi_di_bo=g=>{vo(g,-.85,-1.62,1.7,3.24);for(const y of [-.78,.78]){const p=box(-.66,y-.69,1.32,1.38,.12);fill(g,p,'#080504');edge(g,p,'#7a5a2c',.03)}nguoi(g,0,-.78,mix(TL.d,'#140d0a',.74));nguoi(g,0,.78,TL.x,1);so(g,'10',0,-2.95,2.8,2.35,TL.x)};

/* ---- giá long môn ---- */
const bien=(g,x,y,w,h,c,v)=>{const p=box(x,y,w,h,.16);bong_(g,p,.18,.22);fill(g,p,c);edge(g,p,THEN,.12);edge(g,p,G,.06);edge(g,box(x+.17,y+.17,w-.34,h-.34,.08),v,.07)};
const xeTruoc=(g,x,y,k)=>put(g,x,y,0,g=>{fill(g,shape([[-.42,-.42],[.42,-.42],[.6,.02],[-.6,.02]],.08),'#fff');fill(g,box(-.72,-.05,1.44,.44,.14),'#fff');for(const q of [-1,1])fill(g,box(q*.5-.14,.3,.28,.26,.05),'#fff');fill(g,shape([[-.32,-.32],[.32,-.32],[.42,-.04],[-.42,-.04]],.04),'#1f63d0');for(const q of [-1,1])fill(g,ell(q*.5,.16,.1,.1),'#1f63d0')},k);
const haiBanh=(g,x,y,may,k)=>put(g,x,y,0,g=>{g.strokeStyle='#fff';g.lineCap='round';g.lineJoin='round';const L=(P,w)=>{g.lineWidth=w;g.beginPath();P.forEach((q,i)=>g[i?'lineTo':'moveTo'](...q));g.stroke()};for(const q of [-.4,.4]){g.lineWidth=may?.12:.07;g.beginPath();g.arc(q,.1,may?.15:.2,0,7);g.stroke()}
 if(may){L([[-.4,-.12],[-.1,-.12],[.05,.08],[.2,.06],[.3,-.3]],.15);L([[.18,-.32],[.34,-.32]],.08)}else{L([[-.4,.1],[-.14,-.2],[.22,-.2],[0,.1],[-.4,.1]],.06);L([[.4,.1],[.2,-.32],[.34,-.34]],.06);L([[0,.1],[-.17,-.28]],.06);L([[-.26,-.28],[-.1,-.28]],.07)}},k);
VE.gia_long_mon=g=>{bong_(g,box(-7,-.1,14,.65,.1),.28,.45);for(const x of [-4.5,-1.25,3.45])for(const d of [-.6,.6]){ln(g,x+d,-.8,x+d,.1,.2,THEN);ln(g,x+d,-.8,x+d,.1,.1,G)}
 for(const k of [-1,1])for(const [w,c] of [[.28,THEN],[.15,G]]){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(k*6,.55);g.quadraticCurveTo(k*7,.6,k*7.1,1.4);g.stroke()}
 const Q=box(-7,-.1,14,.65,.06);fill(g,Q,'#3a241b');g.save();g.clip(Q);for(let x=-7;x<7;x++){ln(g,x+.5,0,x,.5,.08,G);ln(g,x+.5,0,x+1,.5,.08,G)}g.restore();edge(g,Q,THEN,.14);edge(g,Q,G,.07);
 for(const k of [-1,1]){const p=ell(k*7.12,.22,.58,.58);T(g,p,SON,.06);drum(g,k*7.12,.22,.38)}
 const B='#1f63d0';bien(g,-5.95,-4,2.9,3.35,B,'#fff');bien(g,-2.7,-4,2.9,3.35,B,'#fff');bien(g,.6,-4,5.75,3.35,'#ffb71c',THEN);
 fill(g,shape([[-4.63,-2.3],[-4.63,-3.05],[-4.95,-3.05],[-4.5,-3.65],[-4.05,-3.05],[-4.37,-3.05],[-4.37,-2.3]],.01),'#fff');xeTruoc(g,-4.5,-1.5,1.05);
 fill(g,shape([[-1.6,-2.45],[-1.6,-3.15],[-1.88,-3.15],[-1.48,-3.68],[-1.08,-3.15],[-1.36,-3.15],[-1.36,-2.45]],.01),'#fff');fill(g,shape([[-1.4,-2.72],[-.82,-2.72],[-.82,-2.46],[-.32,-2.84],[-.82,-3.22],[-.82,-2.94],[-1.4,-2.94]],.01),'#fff');haiBanh(g,-1.25,-1.95,1,1);haiBanh(g,-1.25,-1.2,0,1);
 txt(g,'GIỮ KHOẢNG CÁCH',3.475,-2.85,.82,THEN,{sx:.66});txt(g,'AN TOÀN',3.475,-1.75,1,THEN)};
})();
