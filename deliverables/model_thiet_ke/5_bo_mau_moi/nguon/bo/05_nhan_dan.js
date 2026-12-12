/* Bộ 5: Nhãn dán. Hình phẳng, một viền trắng ĐỀU quanh cả hình (tính từ bóng hình, không viền từng mảnh). */
(()=>{
const S='sticker',c=i=>SET.pal[i][1],INK5='#1f2d3d',RED='#e5322d',TAU=Math.PI*2;
const ROAD=SET.road,SIDE=SET.side,WHITE='#fdfdfd';   // WHITE khác #ffffff để không bị bộ lọc viền bỏ qua
/* halo: vẽ hình ra canvas phụ (bỏ viền trắng từng mảnh của bản nền), nong bóng hình thành viền trắng rồi dán lên */
function halo(g,t,e,draw,sdw=.5){const m=g.getTransform(),k=Math.hypot(m.a,m.b),n=Math.ceil(2*e*k),cv=document.createElement('canvas');cv.width=cv.height=n;const q=cv.getContext('2d'),st=q.stroke.bind(q);
 q.stroke=function(p){if(q.strokeStyle=='#ffffff'&&q.lineWidth>=.1)return;p?st(p):st()};
 q.setTransform(m.a,m.b,m.c,m.d,n/2,n/2);draw(q);
 const solid=col=>{const w=document.createElement('canvas');w.width=w.height=n;const z=w.getContext('2d');z.drawImage(cv,0,0);z.drawImage(cv,0,0);z.globalCompositeOperation='source-in';z.fillStyle=col;z.fillRect(0,0,n,n);return w};
 const stamp=(w,dx,dy)=>{for(const r of [t*k*.55,t*k])for(let i=0;i<28;i++){const a=i*TAU/28;g.drawImage(w,m.e-n/2+Math.cos(a)*r+dx,m.f-n/2+Math.sin(a)*r+dy)}};
 g.save();g.setTransform(1,0,0,1,0,0);
 if(sdw){const L=document.createElement('canvas');L.width=L.height=n;const z=L.getContext('2d'),w=solid('#0b1524');for(let i=0;i<28;i++){const a=i*TAU/28;z.drawImage(w,Math.cos(a)*t*k,Math.sin(a)*t*k)}z.drawImage(w,0,0);g.globalAlpha=.28;g.drawImage(L,m.e-n/2+t*k*sdw,m.f-n/2+t*k*sdw*1.5);g.globalAlpha=1}
 stamp(solid('#ffffff'),0,0);g.drawImage(cv,m.e-n/2,m.f-n/2);g.restore()}
const bx=(g,x,y,w,h,r,col)=>fill(g,box(x,y,w,h,r),col),ci=(g,x,y,r,col)=>fill(g,ell(x,y,r,r),col);
const pl=(g,P,w,col,cap='round',d)=>{g.save();g.strokeStyle=col;g.lineWidth=w;g.lineCap=cap;g.lineJoin='round';if(d)g.setLineDash(d);g.beginPath();P.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke();g.restore()};
const T5=(g,t,x,y,h,col,o={})=>{g.save();g.translate(x,y);g.rotate(o.r||0);g.scale(h/100*(o.sx||1),h/100);g.font=`800 100px ${F}`;g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(t,0,4);g.restore()};
const K=(t,e,f)=>g=>halo(g,t,e,f);

/* ---------- ô tô ---------- */
function bar(g,y,w,c1,c2,on){bx(g,-w/2,y-.16,w,.32,.14,INK5);bx(g,-w/2+.06,y-.1,w/2-.09,.2,.08,on?c1:mix(c1,INK5,.62));bx(g,.03,y-.1,w/2-.09,.2,.08,on?c2:mix(c2,INK5,.62));if(on)for(const k of [-1,1])bx(g,k*w*.25-.13,y-.055,.26,.06,.03,'#ffffffcc')}
function rays(g,y,w,c1,c2){[[-1,c1],[1,c2]].forEach(([k,col])=>{for(const [r,a] of [[.82,.2],[.56,.32]]){g.globalAlpha=a;ci(g,k*w*.32,y,r,col)}g.globalAlpha=1})}
const oto=(col,a=0,o={})=>g=>{halo(g,.12,3.2,q=>{if(o.under)o.under(q);car(q,S,1.9,4.4,col,a);if(o.over)o.over(q)});
 if(o.brake){for(const k of [-1,1]){for(const [d,al] of [[.24,.22],[.13,.4]]){g.globalAlpha=al;bx(g,k*.52-.22-d,1.94-d,.44+2*d,.15+2*d,1,'#ff2a1f')}g.globalAlpha=1;bx(g,k*.52-.23,1.92,.46,.19,.095,'#ff2f25');bx(g,k*.52-.13,1.99,.26,.05,.025,'#ffe3dc')}}
 if(o.blink)blink(g,1.77,4.4,o.blink)};
const hot=c(1);
VE.o_to=oto(hot);VE.o_to_lai_trai=oto(hot,-.45);VE.o_to_phanh=oto(hot,0,{brake:1});VE.o_to_xi_nhan_trai=oto(hot,0,{blink:[-1]});VE.o_to_den_khan_cap=oto(hot,0,{blink:[-1,1]});
VE.o_to_mo_cua=oto(hot,0,{over(g){bx(g,-.885,-.5,.2,1.2,.05,INK5);bx(g,-.84,-.4,.1,1,.04,'#4d6a85');
 g.save();g.translate(-.86,-.42);g.rotate(1.2);bx(g,-.11,-.04,.22,1.2,.09,sh(hot,-.12));bx(g,-.11,-.04,.12,1.2,.06,hot);bx(g,-.03,.3,.1,.72,.04,INK5);g.restore()}});
VE.xe_ban_tai=K(.12,3.6,g=>pickup(g,S,1.95,5.3,c(3)));
const POL='#cddae6',BLUE='#1f53b5';
const congAn=on=>g=>{halo(g,.12,3.4,q=>{car(q,S,1.9,4.7,POL);for(const k of [-1,1])bx(q,k*.79-.07,-.62,.14,2.15,.05,BLUE);bx(q,-.52,-1.83,1.04,.26,.09,BLUE);T5(q,'CÔNG AN',0,-1.7,.2,WHITE,{sx:.95});bar(q,.12,1.14,'#ff3b34','#2f6bff',on)});if(on){rays(g,.12,1.14,'#ff3b34','#2f6bff');bar(g,.12,1.14,'#ff3b34','#2f6bff',1)}};
VE.xe_cong_an=congAn(0);VE.xe_cong_an_bat_den=congAn(1);
const cuuThuong=on=>g=>{halo(g,.12,3.7,q=>{const w=1.95,y=-2.7,B=shape([[-.6,y],[.6,y],[.92,y+.35],[.975,y+1],[.975,2.7],[-.975,2.7],[-.975,y+1],[-.92,y+.35]],.26);wheels4(q,S,w,5.4,0,[-.62,.6],.32,.78);mirrors(q,S,w,y+1.05,POL);fill(q,B,POL);bx(q,-.5,y+.17,1,.32,.1,sh(POL,-.09));windscreen(q,S,w,y+.6);
  bx(q,-.82,y+1.5,1.64,3.72,.18,WHITE);for(const k of [-1,1]){bx(q,k*.9-.05,y+1.5,.1,3.5,.04,RED);bx(q,k*.5-.2,y+.07,.4,.14,.07,WHITE);bx(q,k*.62-.2,2.54,.4,.11,.05,RED)}
  bx(q,-.17,-.1,.34,1.34,.05,RED);bx(q,-.67,.4,1.34,.34,.05,RED);bar(q,y+1.78,1.3,'#ff3b34','#2f6bff',on)});if(on){rays(g,-.92,1.3,'#ff3b34','#2f6bff');bar(g,-.92,1.3,'#ff3b34','#2f6bff',1)}};
VE.xe_cuu_thuong=cuuThuong(0);VE.xe_cuu_thuong_bat_den=cuuThuong(1);

/* ---------- xe thùng ---------- */
const guong=(g,w,y)=>{for(const k of [-1,1]){pl(g,[[k*w/2,y+.08],[k*(w/2+.22),y]],.07,INK5);bx(g,k*(w/2+.25)-.085,y-.2,.17,.42,.07,INK5)}};
const rearL5=(g,w,y)=>{for(const k of [-1,1])bx(g,k*w*.36-.2,y-.15,.4,.11,.05,RED)};
function xeTai(g,w,l,col,o={}){const bw=w*.94,y=-l/2,hc=1.8,yb=y+hc+.22,hb=l-hc-.22;wheels4(g,S,bw,l,0,o.ys||[-.68,.42,.7],.36,.86);guong(g,bw,y+.55);bx(g,-bw*.3,y+hc-.1,bw*.6,.5,.05,'#3b4a5c');cab(g,S,bw,y,hc,col);bx(g,-bw/2,yb,bw,hb,.16,o.cargo);o.body&&o.body(g,bw,yb,hb);rearL5(g,bw,l/2)}
VE.xe_tai=K(.12,4.6,g=>xeTai(g,2.4,7,c(3),{cargo:'#c9d6e3',body(g,w,y,h){bx(g,-w/2+.14,y+.14,w-.28,h-.36,.1,'#dde7f0');for(let i=1;i<6;i++)bx(g,-w/2+.28,y+h*i/6-.03,w-.56,.06,.03,'#b4c4d4')}}));
const FIRE='#e8342c',cuuHoa=on=>g=>{halo(g,.12,5.4,q=>{xeTai(q,2.5,8.4,FIRE,{ys:[-.7,.45,.69],cargo:'#c62822',body(g,w,y,h){bx(g,-w/2+.14,y+.14,w-.28,h-.36,.1,FIRE);for(const k of [-1,1]){bx(g,k*(w/2-.07)-.05,y+.2,.1,h-.5,.04,'#ffd23f');for(let i=0;i<3;i++)bx(g,k*.78-.17,y+.55+i*1.95,.34,1.6,.07,'#b9241f')}
  bx(g,-.5,y+.3,1,h-.85,.1,'#b9241f');for(let v=y+.6;v<y+h-.7;v+=.4)bx(g,-.36,v,.72,.09,.03,'#dfe8ef');for(const k of [-1,1])bx(g,k*.36-.065,y+.35,.13,h-.95,.05,WHITE);ci(g,0,y+h-.95,.36,INK5);ci(g,0,y+h-.95,.26,WHITE)}});bar(q,-3.02,1.5,'#ff3b34','#ff3b34',on)});if(on){rays(g,-3.02,2.3,'#ff8a7a','#ff8a7a');bar(g,-3.02,1.5,'#ff3b34','#ff3b34',1)}};
VE.xe_cuu_hoa=cuuHoa(0);VE.xe_cuu_hoa_bat_den=cuuHoa(1);
VE.xe_quan_su=K(.12,4.5,g=>{const O='#5f8548',D='#4a6b38';xeTai(g,2.4,6.8,O,{cargo:D,body(g,w,y,h){bx(g,-w/2+.12,y+.12,w-.24,h-.3,.18,O);for(let i=1;i<6;i++)bx(g,-w/2+.12,y+h*i/6-.05,w-.24,.1,.04,D);bx(g,-.03,y+.2,.06,h-.5,.03,'#7da264')}});ci(g,0,-2.12,.4,INK5);ci(g,0,-2.12,.2,'#7da264');ci(g,0,-2.12,.08,INK5)});
VE.xe_buyt=K(.12,5.6,g=>{const w=2.4,l=9,y=-4.5,q=c(2),D=sh(q,-.16),L=sh(q,.5);wheels4(g,S,w,l,0,[-.62,.56],.36,.95);guong(g,w,y+.4);bx(g,-w/2,y,w,l,.46,q);windscreen(g,S,w,y+.2);
 for(const k of [-1,1]){for(let i=0;i<6;i++)bx(g,k*1.07-.06,y+1.1+i*1.15,.12,.98,.05,INK5);bx(g,k*.72-.22,y+.05,.44,.12,.06,WHITE)}
 bx(g,-.86,y+1,1.72,l-1.75,.28,L);for(const v of [-1.6,1.7]){bx(g,-.5,v-.6,1,1.2,.18,q);for(let i=-1;i<=1;i++)bx(g,-.28,v+i*.26-.04,.56,.08,.04,WHITE)}bx(g,-.3,-.22,.6,.5,.1,D);bx(g,-.85,l/2-.44,1.7,.2,.08,INK5);rearL5(g,w,l/2+.02)});

/* ---------- container: đầu kéo dài 6,2 m, chốt kéo ở y = 1,8 ---------- */
const KPY=1.8,OV=1.25;
function roMooc(g,len,col){const y0=-OV,y1=len-OV,D=sh(col,-.2),L=sh(col,.16);for(const v of [y1-.95,y1-2.2,y1-3.45])for(const k of [-1,1])if(v>y0+1.2)tyre(g,S,k*1.13,v,.34,.98);
 bx(g,-1.22,y0,2.44,len,.14,D);bx(g,-1.04,y0+.14,2.08,len-.28,.08,col);for(let v=y0+.5;v<y1-.35;v+=.5)bx(g,-.96,v,1.92,.17,.06,L);
 for(const v of [y0+.02,y1-.3])for(const k of [-1,1])bx(g,k*1.08-.14,v,.28,.28,.05,INK5);bx(g,-.04,y1-.75,.08,.7,.02,INK5);for(const k of [-1,1])bx(g,k*.66-.24,y1-.13,.48,.13,.05,RED)}
function khung(g){for(const v of [1.35,2.45])for(const k of [-1,1])tyre(g,S,k*1.02,v,.42,.98);bx(g,-.52,-1.2,1.04,4.25,.1,'#3b4a5c');for(const k of [-1,1])bx(g,k*.36-.06,-1.1,.12,4,.04,'#5d7187')}
function khop(g){ci(g,0,KPY,.66,'#8da2b6');ci(g,0,KPY,.44,INK5);ci(g,0,KPY,.2,WHITE)}
const cap=(g,y)=>{pl(g,[[-.24,y],[-.4,y+.45],[-.16,y+.95]],.085,'#ffc21a');pl(g,[[.24,y],[.08,y+.45],[.3,y+.95]],.085,'#ff5a3c')};
function dauBang(g,col){guong(g,2.3,-2.62);for(const k of [-1,1])tyre(g,S,k*1.06,-1.85,.36,.95);cab(g,S,2.3,-3.1,2.35,col);bx(g,-.5,-1.75,1,.62,.1,sh(col,.26))}
function dauMy(g,col,a=0){const D=sh(col,-.2),L=sh(col,.17);for(const k of [-1,1])tyre(g,S,k*.98,-2.35,.36,.95,a);
 for(const k of [-1,1])bx(g,k*.92-.3,-2.95,.6,1.25,.26,D); // chắn bùn
 fill(g,shape([[-.62,-3.1],[.62,-3.1],[.82,-1.45],[-.82,-1.45]],.2),col);fill(g,shape([[-.3,-2.95],[.3,-2.95],[.4,-1.6],[-.4,-1.6]],.1),L);bx(g,-.46,-3.12,.92,.14,.06,'#dbe5ee');for(const k of [-1,1])bx(g,k*.94-.17,-2.96,.34,.17,.08,WHITE);
 for(const k of [-1,1]){pl(g,[[k*.95,-1.15],[k*1.2,-1.25]],.07,INK5);bx(g,k*1.24-.07,-1.48,.14,.48,.06,INK5)}
 bx(g,-1.02,-1.5,2.04,2.0,.22,col);windscreen(g,S,2.04,-1.5);bx(g,-.82,-.74,1.64,1.08,.16,L);for(let i=-2;i<=2;i++)bx(g,i*.26-.06,-.86,.12,.08,.04,'#ffd23f');
 for(const k of [-1,1]){bx(g,k*1.12-.1,-.72,.2,1.1,.1,'#b9c8d6');ci(g,k*1.12,-.6,.1,INK5);bx(g,k*1.12-.03,-.35,.06,.6,.03,WHITE)}} // ống xả
const congtenno=(my,len,cab_,thung,goc=0,a=0)=>g=>halo(g,.13,goc?11:14.5,q=>{khung(q);if(goc)khop(q);q.save();q.translate(0,KPY);q.rotate(goc);roMooc(q,len,thung);q.restore();if(!my)cap(q,-.72);my?dauMy(q,cab_,a):dauBang(q,cab_)});
VE.container_dau_bang_40=congtenno(0,12.3,c(1),c(4));VE.container_dau_bang_20=congtenno(0,6.85,c(1),c(3));VE.container_dau_my_40=congtenno(1,12.3,c(5),'#b9cadb');VE.container_dau_my_re=congtenno(1,6.5,c(5),'#b9cadb',-.6,.4);

/* ---------- hai bánh, người ---------- */
const B2=(t,f)=>K(t,1.7,f);
VE.xe_may=B2(.05,g=>moto(g,S,.8,2,c(1),0,{shirt:c(3)}));VE.xe_may_lai_phai=B2(.05,g=>moto(g,S,.8,2,c(4),.4,{shirt:c(5),helmet:c(2)}));
VE.xe_dap_mu_bao_hiem=B2(.045,g=>bike(g,S,.65,1.75,c(1),0,{shirt:c(3),head:c(2)}));VE.xe_dap_non_la=B2(.045,g=>bike(g,S,.65,1.75,c(3),0,{shirt:c(4)}));
VE.xe_dap_tre_em=B2(.045,g=>{g.scale(.86,.86);bike(g,S,.65,1.75,c(2),0,{shirt:c(5),head:'hair'});bx(g,-.14,.3,.28,.24,.08,c(4));bx(g,-.08,.4,.16,.07,.03,WHITE)});
const ng=(col,o)=>B2(.04,g=>ped(g,S,col,o));
VE.nguoi_di_bo_nguoi_lon=ng(c(3),{});VE.nguoi_di_bo_non_la=ng(c(1),{head:'nonla'});VE.nguoi_di_bo_mu_bao_hiem=ng(c(5),{head:c(2)});
VE.nguoi_di_bo_tre_em=B2(.04,g=>{g.scale(.84,.84);ped(g,S,c(2));bx(g,-.15,.07,.3,.24,.08,c(4));bx(g,-.09,.17,.18,.06,.03,WHITE)});
VE.xe_may_nga=K(.05,2.8,g=>{const q=c(4);g.save();g.rotate(.46);for(const y of [-.74,.74]){fill(g,ell(0,y,.17,.3),INK5);fill(g,ell(0,y,.09,.19),'#9fb3c6')}
  pl(g,[[-.1,-.48],[.36,-.42]],.085,INK5);ci(g,.38,-.42,.065,INK5);fill(g,ell(.3,-.62,.07,.1),'#3d4954');
  fill(g,shape([[-.05,-.62],[.17,-.45],[.25,.05],[.2,.55],[.06,.78],[-.12,.6],[-.2,.1],[-.18,-.4]]),q);fill(g,shape([[-.02,-.5],[.1,-.4],[.1,-.12],[-.1,-.12],[-.1,-.38]],.05),sh(q,.3));bx(g,-.06,.06,.22,.46,.1,INK5);pl(g,[[-.17,.22],[-.18,.6]],.08,'#9fb3c6');bx(g,-.02,.64,.14,.08,.03,RED);g.restore();
 const P='#39445a',A=c(5),lb=(p,w,col)=>pl(g,p,w,col);
 lb([[1.3,-.8],[1.05,-.72],[.78,-.6]],.17,P);lb([[1.4,-.7],[1.3,-.42],[1.08,-.22]],.17,P);fill(g,ell(.72,-.57,.12,.085),INK5);fill(g,ell(1.04,-.15,.1,.11),INK5);
 lb([[1.5,-1.08],[1.35,-1.2],[1.18,-1.32]],.12,A);ci(g,1.14,-1.35,.07,SKIN);lb([[1.72,-.8],[1.78,-.6],[1.74,-.4]],.12,A);ci(g,1.73,-.34,.07,SKIN);
 g.save();g.translate(1.5,-.9);g.rotate(-.62);fill(g,box(-.32,-.2,.64,.4,.19),A);bx(g,-.2,-.2,.1,.4,.02,sh(A,.35));g.restore();
 g.save();g.translate(1.87,-1.17);g.rotate(.95);ci(g,0,.02,.19,SKIN);head(g,S,-.01,c(2),.2);g.restore()});

/* ---------- cảnh quan ---------- */
const G0='#2aa775',G1='#3cbf8a',G2='#7fdcb3',GRASS='#7fd0a2';
function cay5(g,R,f=0){const D=f?['#1f9a86','#35b7a0','#86dfcd']:[G0,G1,G2],cl=(x,y,r,col)=>{g.fillStyle=col;g.beginPath();for(let i=0;i<8;i++){const a=i*TAU/8+.2;g.moveTo(x+Math.cos(a)*r*.7+r*.36,y+Math.sin(a)*r*.7);g.arc(x+Math.cos(a)*r*.7,y+Math.sin(a)*r*.7,r*.36,0,TAU)}g.fill();ci(g,x,y,r*.8,col)};
 cl(0,0,R,D[0]);cl(-R*.12,-R*.14,R*.68,D[1]);ci(g,-R*.3,-R*.34,R*.25,D[2]);ci(g,R*.16,-R*.02,R*.1,D[2]);ci(g,-R*.2,R*.2,R*.08,D[2])}
VE.cay=K(.14,2.6,g=>cay5(g,1.6));
const nha=(col,f)=>K(.15,4.5,g=>{bx(g,-2.3,-3,4.6,6,.35,col);f(g,col)});
const ngoi=(g,col)=>{for(let y=-2.5;y<2.8;y+=.62)for(const k of [-1,1])bx(g,k*1.13-.92,y,1.84,.07,.03,'#1f2d3d1f')};
VE.nha_nho_1=nha('#f0603f',(g,q)=>{g.save();g.clip(box(-2.3,-3,4.6,6,.35));bx(g,0,-3,2.3,6,0,sh(q,-.15));g.restore();ngoi(g,q);bx(g,-.11,-2.85,.22,5.7,.1,'#ffd9c9');bx(g,.8,-2.2,.75,.75,.12,INK5);bx(g,.93,-2.07,.49,.49,.08,'#ffd9c9')});
VE.nha_nho_2=nha('#4aa3e8',(g,q)=>{g.save();g.clip(box(-2.3,-3,4.6,6,.35));const P=(a,col)=>fill(g,shape(a,.01),col);P([[-2.3,-3],[0,-.9],[0,.9],[-2.3,3]],sh(q,.12));P([[2.3,-3],[0,-.9],[0,.9],[2.3,3]],sh(q,-.16));P([[-2.3,-3],[2.3,-3],[0,-.9]],sh(q,.3));P([[-2.3,3],[2.3,3],[0,.9]],sh(q,-.26));g.restore();for(const [X,Y,x,y] of [[-2.1,-2.8,0,-.9],[2.1,-2.8,0,-.9],[-2.1,2.8,0,.9],[2.1,2.8,0,.9],[0,-.9,0,.9]])ln(g,X,Y,x,y,.13,'#d9eefc')});
VE.nha_nho_3=nha('#c93f5c',(g,q)=>{g.save();g.clip(box(-2.3,-3,4.6,6,.35));bx(g,-2.3,0,4.6,3,0,sh(q,-.15));g.restore();for(let x=-1.85;x<2;x+=.62)for(const k of [-1,1])bx(g,x-.035,k*1.5-1.2,.07,2.4,.03,'#1f2d3d22');bx(g,-2.15,-.11,4.3,.22,.1,'#ffd5dd');for(const x of [-1.35,.45]){bx(g,x,-2,.95,1.2,.12,WHITE);bx(g,x+.1,-1.9,.75,1,.07,'#4d6a85');fill(g,shape([[x+.1,-1.9],[x+.6,-1.9],[x+.1,-1.2]],.02),'#8fb0cb')}});
const dieuHoa=(g,x,y,s=1)=>{g.save();g.translate(x,y);g.scale(s,s);bx(g,-.7,-.5,1.4,1,.14,WHITE);bx(g,-.62,-.42,1.24,.84,.1,'#c9d6e3');ci(g,.15,0,.34,INK5);for(let i=0;i<3;i++){const a=i*TAU/3;pl(g,[[.15,0],[.15+Math.cos(a)*.24,Math.sin(a)*.24]],.1,'#8da2b6')}for(let i=-1;i<=1;i++)bx(g,-.5,i*.2-.035,.24,.07,.03,'#7f95aa');g.restore()};
const bonNuoc=(g,x,y,R)=>{ci(g,x,y,R,'#7f95aa');ci(g,x,y,R*.86,'#dfe9f2');ci(g,x-R*.15,y-R*.15,R*.5,WHITE);ci(g,x,y,R*.18,'#7f95aa')};
const pin=(g,x,y,n=3)=>{bx(g,x,y,n*.8+.1,1.7,.1,WHITE);for(let i=0;i<n;i++)for(let j=0;j<2;j++){bx(g,x+.1+i*.8,y+.1+j*.78,.7,.72,.05,'#1f53b5');pl(g,[[x+.2+i*.8,y+.5+j*.78],[x+.45+i*.8,y+.22+j*.78]],.06,'#7fb0f2')}};
VE.nha_nho_4=nha('#8ea3b8',g=>{bx(g,-2,-2.7,4,5.4,.22,'#c3d1de');bx(g,-1.65,-2.35,1.5,1.5,.14,'#8ea3b8');bx(g,-1.5,-2.2,1.2,1.2,.08,'#ffc21a');bonNuoc(g,.95,-1.5,.72);g.save();g.translate(.75,1.5);dieuHoa(g,0,0,.95);g.restore();for(let i=0;i<3;i++)bx(g,-1.5,.7+i*.45,1.15,.2,.08,'#8ea3b8')});
/* tòa nhà 8 x 9 m, bóng phẳng lệch xuống phải như bản gốc */
const toa=(col,f)=>g=>{g.globalAlpha=.22;bx(g,-3.1,-3.5,8,9,.5,INK5);g.globalAlpha=1;halo(g,.14,6.4,q=>{bx(q,-4,-4.5,8,9,.5,sh(col,-.22));bx(q,-3.86,-4.36,7.72,8.72,.42,sh(col,.5));bx(q,-3.62,-4.12,7.24,8.24,.32,sh(col,-.22));q.save();q.clip(box(-3.52,-3.92,7.04,7.94,.26));bx(q,-3.52,-3.92,7.04,7.94,0,col);f(q,col);q.restore();
 for(const k of [-1,1]){for(let x=-3.2;x<=3.3;x+=1.6)ci(q,x,k*4.24,.085,sh(col,-.3));for(let y=-2.8;y<=2.9;y+=1.4)ci(q,k*3.74,y,.085,sh(col,-.3))}},0)};
const gach=(g,q)=>{for(let x=-2.3;x<3.4;x+=1.2)bx(g,x,-4,.05,8.1,0,sh(q,-.07));for(let y=-2.8;y<4;y+=1.2)bx(g,-3.6,y,7.2,.05,0,sh(q,-.07))};
const thang=(g,x,y,col)=>{bx(g,x+.14,y+.16,1.9,1.6,.16,'#1f2d3d30');bx(g,x,y,1.9,1.6,.16,WHITE);bx(g,x+.14,y+.14,1.62,1.32,.1,col);bx(g,x+.6,y+1.2,.7,.26,.06,INK5)};
VE.toa_nha_1=toa('#43b98d',(g,q)=>{gach(g,q);pin(g,-2.9,-3.2);pin(g,.2,-3.2);pin(g,-2.9,-1.2);pin(g,.2,-1.2);thang(g,-2.9,1.5,'#ffc21a');dieuHoa(g,.6,2.6);dieuHoa(g,2.3,2.6)});
VE.toa_nha_2=toa('#5aa9ea',(g,q)=>{gach(g,q);bonNuoc(g,-2.1,-2.5,1);pin(g,.5,-3.3);bx(g,-2.9,-.78,5.8,1.75,.36,INK5);bx(g,-2.8,-.68,5.6,1.55,.3,WHITE);T5(g,'PHỞ BÒ',0,.1,1.25,'#e5322d');thang(g,-2.9,1.75,'#ff8a5c');dieuHoa(g,.6,2.7);dieuHoa(g,2.35,2.7)});
VE.toa_nha_3=toa('#f58a63',(g,q)=>{gach(g,q);thang(g,.9,-3.3,'#3cbf8a');for(const [x,y] of [[-2.6,-2.9],[-1.5,-2.9],[-2.6,-1.8],[-1.5,-1.8]]){bx(g,x-.45,y-.45,.9,.9,.14,'#8a5a44');ci(g,x,y,.36,G0);ci(g,x-.08,y-.08,.2,G2)}bonNuoc(g,-1.9,2.2,.95);pin(g,.1,.2);dieuHoa(g,1.3,2.9)});
VE.toa_nha_mai_tron=toa('#ee8aa8',(g,q)=>{bx(g,-2.9,-3.3,5.8,6.7,.3,sh(q,.14));bx(g,-2.9,-3.3,5.8,.5,.22,sh(q,.4))});
const den5=(g,d)=>{bx(g,0,-.11,2.35,.22,.1,'#5d7187');bx(g,.3,-.05,1.9,.06,.03,'#9fb3c6');bx(g,2.05,-.3,.95,.6,.26,INK5);bx(g,2.2,-.19,.68,.38,.17,'#ffd84a');bx(g,2.3,-.12,.28,.1,.05,'#fff6c9')};
const chan=g=>{ci(g,0,0,.36,INK5);ci(g,0,0,.22,'#9fb3c6');ci(g,0,0,.09,INK5)};
VE.cot_den_duong=K(.08,3.6,g=>{den5(g);chan(g)});VE.cot_den_hai_can=K(.08,3.6,g=>{den5(g);g.save();g.rotate(Math.PI);den5(g);g.restore();chan(g)});
VE.tram_xe_buyt=K(.14,9.6,g=>{const Y='#ffc21a';bx(g,-1.75,-8.05,3.4,16.1,.2,ROAD);bx(g,1.5,-8.05,2.5,16.1,.2,SIDE);bx(g,1.5,-8.05,.24,16.1,.08,'#eef3f7');for(let y=-6.6;y<8;y+=1.5)bx(g,1.8,y,2.1,.05,0,'#aab9c8');
 pl(g,[[-1.5,-7.75],[1.15,-7.75]],.16,Y,'butt');pl(g,[[-1.5,7.75],[1.15,7.75]],.16,Y,'butt');pl(g,[[-1.5,-7.75],[-1.5,7.75]],.16,Y,'butt',[1.3,.73]);const Z=[];for(let i=0;i<=16;i++)Z.push([i%2?.45:1.15,-7.75+i*15.5/16]);pl(g,Z,.16,Y);
 T5(g,'BUS',-.42,0,1.2,Y,{r:-Math.PI/2,sx:1.15});
 bx(g,2.12,-3.5,1.85,7.2,.3,'#1f2d3d30');bx(g,1.98,-3.65,1.85,7.2,.3,WHITE);bx(g,2.1,-3.53,1.61,6.96,.22,'#2394f2');for(let i=1;i<6;i++)bx(g,2.1,-3.53+i*1.16,1.61,.07,0,'#8fcbfb');bx(g,2.45,-2.75,.92,5.4,.2,WHITE);T5(g,'TRẠM XE BUÝT',2.91,-.05,.62,'#1f53b5',{r:Math.PI/2});
 bx(g,1.95,4.15,1.95,1.95,.22,WHITE);bx(g,2.05,4.25,1.75,1.75,.16,'#1f53b5');bx(g,2.28,4.48,1.29,1.29,.08,WHITE);bx(g,2.4,4.72,1.05,.68,.12,INK5);for(let i=0;i<3;i++)bx(g,2.48+i*.32,4.82,.25,.24,.04,WHITE);for(const x of [2.66,3.2]){ci(g,x,5.42,.14,INK5);ci(g,x,5.42,.06,WHITE)}});
VE.bai_giu_xe=g=>{halo(g,.2,15,g=>{bx(g,-10.2,-12.2,20.4,24.4,.6,SIDE);bx(g,-9.8,-11.8,19.6,23.6,.3,ROAD);bx(g,-10.25,-3,.6,5.6,0,ROAD);
  for(let i=0;i<9;i++)for(const x of [-9.65,4.6])bx(g,x,-11.36+i*2.64-.06,5.05,.12,.05,WHITE);for(const k of [-1,1])bx(g,k*4.6-.06-(k>0?0:0),-11.36,.12,21.2,.05,'#ffffff55');
  T5(g,'BÃI GIỮ XE',0,-10.3,1.35,WHITE);for(const [x,y,r] of [[-2.2,-5.5,0],[-2.2,5,0],[2.2,-2,1],[2.2,8.5,1]]){g.save();g.translate(x,y);if(r)g.rotate(Math.PI);pl(g,[[0,1.5],[0,-.6]],.28,'#ffffffcc','butt');fill(g,shape([[0,-1.6],[.62,-.5],[-.62,-.5]],.05),'#ffffffcc');g.restore()}});
 const X=(x,y,r,col)=>{g.save();g.translate(x,y);g.rotate(r);oto(col)(g);g.restore()},sy=i=>-11.36+(i+.5)*2.64,R=Math.PI/2;X(-7.1,sy(1),R,c(5));X(-7.1,sy(2),R,c(4));X(-7.1,sy(6),R,c(0));X(7.1,sy(2),-R,c(2));X(7.1,sy(3),-R,c(3));X(7.1,sy(5),-R,c(1));X(7.1,sy(6),-R,c(4));
 halo(g,.14,15,g=>{bx(g,-10.2,-2.6,.42,5.2,.15,WHITE);for(let y=-2.3;y<2.2;y+=1.1)bx(g,-10.2,y,.42,.55,0,RED);bx(g,-10.9,2.3,2,2,.3,c(1));bx(g,-10.6,2.6,1.4,1.4,.2,sh(c(1),.4));ci(g,-10,2.35,.4,INK5);ci(g,-10,2.35,.16,WHITE);bx(g,-11,-5.5,2,2,.3,'#1f53b5');T5(g,'P',-10,-4.5,1.75,WHITE)})};
VE.loi_re_vao_bai=K(.12,5.6,g=>{bx(g,-1.6,-3.85,4.7,1.4,.12,SIDE);bx(g,-1.6,2.45,4.7,1.4,.12,SIDE);g.fillStyle=ROAD;g.beginPath();g.moveTo(-3.1,-4.2);g.quadraticCurveTo(-2,-3,-.9,-2.8);g.lineTo(3.1,-2.8);g.lineTo(3.1,2.8);g.lineTo(-.9,2.8);g.quadraticCurveTo(-2,3,-3.1,4.2);g.closePath();g.fill();
 for(const k of [-1,1])pl(g,[[-.8,k*2.68],[3.05,k*2.68]],.14,'#eef3f7');pl(g,[[-2.98,-3.1],[-2.98,3.3]],.18,WHITE,'butt',[1,.8]);T5(g,'LỐI VÀO',.4,-1.2,1.05,'#ffd23f');pl(g,[[-1.3,1.05],[.8,1.05]],.36,WHITE,'butt');fill(g,shape([[1.95,1.05],[.7,.4],[.7,1.7]],.06),WHITE)});
VE.tieu_dao=K(.1,3.8,g=>{const tri=(s,col)=>{g.save();g.translate(-.78,-1.4);g.scale(s,s);g.translate(.78,1.4);g.fillStyle=g.strokeStyle=col;g.lineWidth=.24;g.lineJoin='round';g.beginPath();g.moveTo(-1.5,-2.5);g.lineTo(1.5,-2.5);g.quadraticCurveTo(-.5,-.7,-1.5,2.5);g.closePath();g.fill();g.stroke();g.restore()};tri(1,'#8da2b6');tri(.86,SIDE);tri(.6,G1);tri(.44,GRASS);ci(g,-1,-1.85,.3,G0);ci(g,-1.06,-1.91,.16,G2);for(const [x,y,q] of [[-.35,-2,c(2)],[-1.05,-1.1,c(5)],[-.6,-1.6,WHITE]])ci(g,x,y,.085,q)});
VE.vong_xuyen=g=>{const d=Math.PI/180,arc=(r,a,b,w,col,dash)=>{g.save();g.strokeStyle=col;g.lineWidth=w;g.setLineDash(dash||[]);g.beginPath();g.arc(0,0,r,a*d,b*d);g.stroke();g.restore()};
 halo(g,.25,20.5,g=>{ci(g,0,0,17.3,ROAD);for(let i=0;i<4;i++){g.save();g.rotate(i*90*d);g.fillStyle=SIDE;g.beginPath();g.arc(0,0,19.7,26*d,64*d);g.arc(0,0,17.2,64*d,26*d,true);g.closePath();g.fill();g.restore()}},.3);
 for(let i=0;i<4;i++){const o=i*90;arc(17.35,o+26,o+64,.4,'#eef3f7');arc(16.6,o+26,o+64,.2,WHITE);arc(14.6,o+33,o+56,.42,WHITE);g.save();g.rotate((o+33)*d);fill(g,shape([[14.6,-1.5],[15.4,.15],[13.8,.15]],.05),WHITE);g.restore();
  g.save();g.rotate(o*d);for(let j=0;j<7;j++){const x=-7.3+j*1.1;fill(g,shape([[x,-17.6],[x+.8,-17.6],[x+.4,-18.5]],.04),WHITE)}g.restore()}
 arc(12.1,0,360,.2,WHITE,[1.6,1.57]);halo(g,.25,9,g=>{ci(g,0,0,7,'#8da2b6');ci(g,0,0,6.6,G1);ci(g,0,0,5,GRASS)},0);
 for(const [x,y,q] of [[3.6,-2.6,2],[4.3,-1.4,5],[4.6,.2,2],[4.2,1.8,5],[3.2,3,2],[-1.2,4.6,5],[.4,4.9,2]])ci(g,x,y,.26,c(q));
 for(const [x,y,r,f] of [[-2.6,-3.6,1.5,0],[-4.2,-.6,1.15,1],[.7,-3.1,1.2,1],[-1,-.4,1.9,0],[1.9,.8,1.2,1],[-2.9,2.9,1.2,0]]){g.save();g.translate(x,y);halo(g,.13,3,q=>cay5(q,r,f));g.restore()}};
VE.ho_lan=K(.1,7,g=>{for(let y=-5.4;y<=5.5;y+=1.8)bx(g,-.42,y-.17,.5,.34,.07,INK5);bx(g,-.28,-6,.56,12,.2,'#9fb3c6');bx(g,-.17,-5.85,.13,11.7,.06,WHITE);bx(g,.07,-5.85,.1,11.7,.05,'#6f869c');for(let y=-5.4;y<=5.5;y+=1.8)bx(g,-.11,y-.2,.22,.4,.08,Math.round((y+5.4)/1.8)%2==0?RED:'#ffc21a')});
VE.ruong_lua=K(.13,8.6,g=>{bx(g,-6,-5.5,12,11,.5,'#c9a36a');bx(g,-5.6,-5.1,11.2,10.2,.3,'#8fce5f');for(let j=0;j<9;j++){const y=-4.45+j*1.12;bx(g,-5.4,y+.28,10.8,.2,.1,'#6fb548');for(let i=0;i<14;i++){const x=-5.1+i*.765+(j%2)*.2;for(const k of [-1,0,1])pl(g,[[x,y+.3],[x+k*.17,y-.14-(k?0:.12)]],.09,j%3==1&&i%4==2?'#ffd84a':'#4f9a35')}}});
const dpc=(w,f)=>K(.12,9.8,g=>{bx(g,-w/2,-8,w,16,Math.min(w/2,.5),'#8da2b6');f(g);for(const k of [-1,1]){ci(g,0,k*7.72,w>1?.24:.19,INK5);ci(g,0,k*7.72,w>1?.17:.13,'#ffc21a')}});
VE.dai_phan_cach_be_tong=dpc(.66,g=>{bx(g,-.24,-7.9,.48,15.8,.2,'#dfe9f2');for(let y=-6;y<7;y+=2)bx(g,-.24,y-.03,.48,.07,0,'#8da2b6');bx(g,-.05,-7.2,.1,14.4,.05,'#a9bccd')});
VE.dai_phan_cach_rao_sat=dpc(.6,g=>{bx(g,-.2,-7.9,.4,15.8,.18,'#46586c');bx(g,-.07,-7.6,.14,15.2,.06,'#ffc21a');for(let y=-6.6;y<7;y+=1.2)ci(g,0,y,.17,WHITE)});
const co=g=>{bx(g,-1.18,-7.78,2.36,15.56,.36,'#eef3f7');bx(g,-1.02,-7.62,2.04,15.24,.28,G1)};
VE.dai_phan_cach_tham_co=dpc(2.8,g=>{co(g);for(let y=-6.6;y<7;y+=1.1)for(const k of [-1,0,1]){const x=k*.6+(Math.round(y/1.1)&1?.15:-.15);pl(g,[[x-.12,y-.12],[x,y+.1],[x+.12,y-.12]],.08,G2)}});
VE.dai_phan_cach_cay_xanh=dpc(2.8,g=>{co(g);[-5.2,-1.7,1.8,5.3].forEach((y,i)=>{g.save();g.translate(0,y);ci(g,.1,.16,1.28,'#1f2d3d30');cay5(g,1.25,i%2);g.restore()})});
VE.dai_phan_cach_cay_bui=dpc(2.8,g=>{co(g);for(let i=0;i<9;i++){const x=i%2?.36:-.36,y=-6.6+i*1.65;ci(g,x,y,.62,i%3==1?'#1f9a86':G0);ci(g,x-.12,y-.14,.36,i%3==1?'#35b7a0':'#5fd0a0');ci(g,x-.18,y-.2,.15,G2);if(i%3==2)for(const [a,b] of [[.25,.1],[-.1,.3],[.2,-.25]])ci(g,x+a,y+b,.1,c(5))}});

/* ---------- đèn tín hiệu ---------- */
const DO='#ff3b34',VANG='#ffc81f',XANH='#23d36b',VO='#27364a';
const vo=(g,x,y,w,h,r=.42)=>{bx(g,x,y,w,h,r,INK5);bx(g,x+.09,y+.09,w-.18,h-.18,r*.8,VO)};
const bong=(g,x,y,col,on,r=.53)=>{ci(g,x,y,r+.09,'#131d2a');ci(g,x,y,r,on?col:mix(col,VO,.8));if(on){g.save();g.clip(ell(x,y,r,r));ci(g,x-r*.2,y-r*.2,r*.82,sh(col,.16));g.restore();fill(g,ell(x-r*.34,y-r*.42,r*.26,r*.17),'#ffffffdd')}};
const sang=(g,x,y,col,r=.53)=>{for(const [k,a] of [[1.75,.2],[1.4,.28]]){g.globalAlpha=a;ci(g,x,y,r*k,col)}g.globalAlpha=1;bong(g,x,y,col,1,r)};
const so=(g,x,y,w,h,t,col)=>{bx(g,x-w/2,y-h/2,w,h,.4,col);bx(g,x-w/2+.12,y-h/2+.12,w-.24,h-.24,.3,INK5);T5(g,t,x,y,h*.82,col)};
const tru=(g,y0,y1)=>bx(g,-.16,y0,.32,y1-y0,.06,'#5d7187');
const doc=q=>{tru(q,-2.8,-2);vo(q,-.8,-2.27,1.6,4.54);so(q,0,-3.7,2.7,2.1,'15',DO);bong(q,0,-1.42,DO,1);bong(q,0,0,VANG,0);bong(q,0,1.42,XANH,0)};
VE.den_3_mau_doc=g=>{halo(g,.11,6,doc);sang(g,0,-1.42,DO)};
VE.den_3_mau_ngang=g=>{halo(g,.11,5,q=>{tru(q,-1.1,-.6);vo(q,-2.27,-.8,4.54,1.6);so(q,0,-2.1,2.7,2.2,'10',XANH);bong(q,-1.42,0,DO,0);bong(q,0,0,VANG,0);bong(q,1.42,0,XANH,1)});sang(g,1.42,0,XANH)};
VE.den_co_mui_ten=g=>{halo(g,.11,6.5,q=>{doc(q);bx(q,.7,1.3,.4,.3,.05,'#5d7187');bx(q,1.6,.4,.3,.4,.05,'#5d7187');vo(q,.95,.66,1.6,1.6);so(q,1.78,-.4,1.95,1.62,'10',XANH);pl(q,[[1.5,1.95],[1.5,1.35],[1.78,1.35]],.27,XANH,'butt');fill(q,shape([[2.24,1.35],[1.72,.95],[1.72,1.75]],.03),XANH)});sang(g,0,-1.42,DO)};
VE.den_2_mau=g=>{halo(g,.11,5.5,q=>{tru(q,-2,-1.4);vo(q,-.8,-1.56,1.6,3.12);so(q,0,-2.95,2.7,2.1,'10',XANH);bong(q,0,-.72,DO,0);bong(q,0,.72,XANH,1)});sang(g,0,.72,XANH)};
VE.den_vang_nhay=g=>{for(const [r,a] of [[1.4,.2],[1.22,.28]]){g.globalAlpha=a;ci(g,0,0,r,VANG)}g.globalAlpha=1;halo(g,.08,2.2,q=>{vo(q,-.88,-.88,1.76,1.76,.46);bong(q,0,0,VANG,1,.62)});};
const nguoi=(g,y,col,di)=>{g.save();g.translate(0,y);ci(g,0,-.5,.14,col);if(di){pl(g,[[0,-.26],[0,.1]],.24,col);pl(g,[[-.3,.02],[-.04,-.24],[.3,-.04]],.12,col);pl(g,[[-.28,.58],[0,.14],[.28,.56]],.14,col)}else{bx(g,-.17,-.34,.34,.54,.1,col);for(const k of [-1,1]){bx(g,k*.25-.05,-.32,.1,.5,.05,col);bx(g,k*.09-.07,.1,.14,.5,.05,col)}}g.restore()};
VE.den_nguoi_di_bo=g=>{halo(g,.11,5.4,q=>{tru(q,-2.1,-1.4);vo(q,-.85,-1.68,1.7,3.36);so(q,0,-3.02,2.7,2.1,'10',XANH);bx(q,-.65,-1.5,1.3,1.42,.24,'#131d2a');bx(q,-.65,.08,1.3,1.42,.24,'#0f3a2b');nguoi(q,-.79,mix(DO,VO,.72),0);nguoi(q,.8,XANH,1)})};
/* giá long môn */
const mui=(g,x,y,h,col,re)=>{pl(g,[[x,y+h],[x,y+.35]],.22,col,'butt');fill(g,shape([[x,y],[x+.36,y+.5],[x-.36,y+.5]],.02),col);if(re){pl(g,[[x,y+h*.72],[x+.5,y+h*.72]],.2,col,'butt');fill(g,shape([[x+.92,y+h*.72],[x+.45,y+h*.72-.32],[x+.45,y+h*.72+.32]],.02),col)}};
const haiBanh=(g,x,y,s,may)=>{g.save();g.translate(x,y);g.scale(s,s);for(const k of [-1,1]){g.strokeStyle=WHITE;g.lineWidth=may?.16:.09;g.beginPath();g.arc(k*.52,.2,.27,0,TAU);g.stroke()}if(may){pl(g,[[-.5,0],[-.1,-.05],[.1,.15],[.3,.12],[.42,-.32]],.17,WHITE);pl(g,[[-.55,-.12],[-.1,-.12]],.16,WHITE);pl(g,[[.22,-.42],[.42,-.36]],.1,WHITE)}else{pl(g,[[-.52,.2],[-.2,-.2],[.3,-.2],[-.02,.2],[-.52,.2]],.085,WHITE);pl(g,[[-.02,.2],[-.26,-.36]],.085,WHITE);pl(g,[[-.4,-.38],[-.14,-.38]],.1,WHITE);pl(g,[[.52,.2],[.26,-.4],[.46,-.44]],.085,WHITE)}g.restore()};
VE.gia_long_mon=K(.12,9.4,g=>{for(const k of [-1,1]){pl(g,[[k*7,.1],[k*7,1.35]],.26,'#5d7187');ci(g,k*7,0,.66,INK5);ci(g,k*7,0,.42,'#9fb3c6')}
 bx(g,-7,-.3,14,.16,.05,'#5d7187');bx(g,-7,.22,14,.16,.05,'#5d7187');const Z=[];for(let i=0;i<=26;i++)Z.push([-6.6+i*13.2/26,i%2?.28:-.2]);pl(g,Z,.1,'#8da2b6');
 for(const x of [-4.5,-1.35,3.45])bx(g,x-.12,-.8,.24,.8,.05,INK5);
 const B=(x,w,col,ed)=>{bx(g,x,-3.95,w,3.4,.24,ed);bx(g,x+.12,-3.83,w-.24,3.16,.16,col)},BL='#1f63c9';
 B(-5.9,2.8,BL,WHITE);B(-2.75,2.8,BL,WHITE);B(.5,5.9,'#ffc21a',INK5);
 mui(g,-4.5,-3.6,1.25,WHITE);{const x=-4.5,y=-1.45;fill(g,shape([[x-.52,y-.62],[x+.52,y-.62],[x+.72,y-.1],[x-.72,y-.1]],.1),WHITE);bx(g,x-.88,y-.16,1.76,.52,.14,WHITE);fill(g,shape([[x-.4,y-.48],[x+.4,y-.48],[x+.52,y-.14],[x-.52,y-.14]],.04),BL);for(const k of [-1,1]){bx(g,x+k*.6-.14,y+.28,.28,.24,.05,WHITE);ci(g,x+k*.58,y+.08,.1,BL)}}
 mui(g,-1.65,-3.6,1.3,WHITE,1);haiBanh(g,-1.35,-1.78,.8,1);haiBanh(g,-1.35,-1.02,.72,0);
 T5(g,'GIỮ KHOẢNG CÁCH',3.45,-2.8,.74,INK5,{sx:.68});T5(g,'AN TOÀN',3.45,-1.65,1,INK5)});
})();
