/* Bộ 6 · Khối lắp ráp: mọi thứ là khối nhựa có núm tròn, kính nhựa trong. Nạp sau dan_du.js, chỉ ghi vào VE. */
(()=>{
const s='brick',W='#f1f3f2',RED='#d8322a',YEL='#f7c51e',BLUE='#1f6fc4',GRN='#3f9d45',ORG='#f08a24',GRAY='#a3abb2',DK='#3b434b',BLK='#23282f',TAN='#dcc391',BRN='#8a5a35';
/* ---- khối và núm ---- */
const K=(g,p,c,k=1)=>RENDER.brick(g,p,c,{k,flat:1});
const bong_=(g,p,x=.12,y=.15)=>{g.save();g.translate(x,y);g.globalAlpha=.26;fill(g,p,'#0a0f16');g.restore()};
const num=(g,x,y,c,r=.15)=>{fill(g,ell(x+r*.24,y+r*.3,r,r),sh(c,-.36));const q=ell(x,y,r,r);fill(g,q,sh(c,.08));crescent(g,q,r*.2,r*.24,sh(c,.46));crescent(g,q,-r*.12,-r*.14,sh(c,-.14))};
const luoi=(g,x,y,w,h,nx,ny,c,r=.15,bo)=>{for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const X=x+w*(i+.5)/nx,Y=y+h*(j+.5)/ny;if(!bo||!bo(X,Y))num(g,X,Y,c,r)}};
const khoi=(g,x,y,w,h,c,nx=0,ny=0,r=.15,k=1)=>{K(g,box(x,y,w,h,.06*k),c,k);if(nx)luoi(g,x,y,w,h,nx,ny,c,r)};
const txt=(g,t,x,y,sz,c,o={})=>{g.save();g.translate(x,y);g.rotate(o.r||0);g.scale(sz/100*(o.sx||1),sz/100);g.font='800 100px "Segoe UI",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(t,0,0);g.restore()};
const flat=(g,x,y,X,Y,w,c,dash)=>{g.save();g.setLineDash(dash||[]);g.lineCap='butt';g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();g.restore()};
const put=(g,x,y,r,f,k=1)=>{g.save();g.translate(x,y);g.rotate(r*Math.PI/180);g.scale(k,k);f(g);g.restore()};
const bat8=(x,y,R)=>shape([...Array(8)].map((_,i)=>[x+Math.cos(i*Math.PI/4+.3927)*R*1.05,y+Math.sin(i*Math.PI/4+.3927)*R*1.05]),R*.06);
const kinh=(g,p)=>glass(g,s,p);
const lop=(g,x,y,w,h,a=0)=>{g.save();g.translate(x,y);g.rotate(a);K(g,box(-w/2,-h/2,w,h,.06),'#2a2f35',.6);for(const q of [-.3,-.1,.1,.3])flat(g,-w*.4,q*h,w*.4,q*h,.035,'#4d555e');g.restore()};
const banh=(g,x,ys,w=.36,h=.86,a=0)=>ys.forEach((y,i)=>{for(const k of [-1,1])lop(g,k*x,y,w,h,i?0:a)});
const guong=(g,x,y,c)=>{for(const k of [-1,1])K(g,box(k>0?x-.04:-x-.26,y-.1,.3,.2,.04),c,.5)};
const denTruoc=(g,x,y)=>{for(const k of [-1,1]){K(g,box(k*x-.18,y,.36,.17,.04),'#fff1a8',.5)}};
const denSau=(g,x,y,on)=>{for(const k of [-1,1]){const p=box(k*x-.19,y-.16,.38,.16,.04);if(on){for(const [q,a] of [[.55,.14],[.34,.22],[.18,.34]]){g.globalAlpha=a;edge(g,p,'#ff2a1f',q)}g.globalAlpha=1}K(g,p,on?'#ff3a2c':'#a81c18',.5);if(on)fill(g,box(k*x-.11,y-.11,.22,.05,.02),'#ffe6df')}};
/* thanh đèn ưu tiên: hai khối nhựa trong, tắt thì sẫm */
function coi(g,y,w,on,c2='#2f6bff'){const C=[['#ff2f2a',-1],[c2,1]];if(on)for(const [c,k] of C)for(const [r,a] of [[.78,.14],[.55,.2],[.36,.34]]){g.globalAlpha=a;fill(g,ell(k*w*.27,y,r,r),c)}g.globalAlpha=1;
 K(g,box(-w/2,y-.18,w,.36,.05),'#2a2f35',.6);for(const [c,k] of C){const q=on?c:mix(c,'#1b1216',.62);K(g,box(k<0?-w/2+.05:.04,y-.13,w/2-.09,.26,.04),q,.5);num(g,k*w*.25,y,q,.09);if(on)fill(g,ell(k*w*.25,y,.045,.045),'#ffffff')}}

/* ---- ô tô con ---- */
function oto(g,c,o={}){const l=o.l||4.4,f=l/4.4,bw=1.84,h=l/2,B=box(-bw/2,-h,bw,l,.1),Y=y=>y*f;
 shadow(g,s,B);banh(g,.86,[-1.36*f,1.36*f],.3,.74,o.a||0);guong(g,.96,Y(-.66),c);K(g,B,c);
 flat(g,-bw/2+.06,Y(-1.02),bw/2-.06,Y(-1.02),.025,sh(c,-.42));flat(g,-bw/2+.06,Y(1.6),bw/2-.06,Y(1.6),.025,sh(c,-.42));
 for(const x of [-.56,0,.56]){if(!o.tile)for(const y of [-1.73,-1.28])num(g,x,Y(y),c);num(g,x,Y(1.79),c,.12)}
 K(g,box(-.36,-h+.05,.72,.15,.03),'#2a2f35',.5);denTruoc(g,.66,-h+.05);denSau(g,.66,h-.05,o.brake);
 kinh(g,shape([[-.74,Y(-.96)],[.74,Y(-.96)],[.78,Y(-.8)],[.78,Y(1.4)],[.7,Y(1.54)],[-.7,Y(1.54)],[-.78,Y(1.4)],[-.78,Y(-.8)]],.06));
 for(const k of [-1,1]){ln(g,k*.73,Y(-.9),k*.58,Y(-.4),.1,c);ln(g,k*.7,Y(1.46),k*.58,Y(1),.1,c);flat(g,k*.56,Y(.34),k*.8,Y(.34),.1,c)}
 const R=box(-.64,Y(-.42),1.28,1.46*f,.05);bong_(g,R,.05,.07);K(g,R,c);luoi(g,-.64,Y(-.42),1.28,1.46*f,o.nx||2,3,c,.15,o.bo);
 if(o.blink)blink(g,bw,l,o.blink)}
VE.o_to=g=>oto(g,RED);VE.o_to_lai_trai=g=>oto(g,RED,{a:-.45});VE.o_to_phanh=g=>oto(g,RED,{brake:1});VE.o_to_xi_nhan_trai=g=>oto(g,RED,{blink:[-1]});VE.o_to_den_khan_cap=g=>oto(g,RED,{blink:[-1,1]});
VE.o_to_mo_cua=g=>{oto(g,RED);K(g,box(-.95,-.6,.2,1.12,.03),'#2a2f35',.5);K(g,box(-.78,.06,.26,.42,.05),DK,.5);g.save();g.translate(-.92,-.58);g.rotate(2.8);const d=box(-.04,-.11,1.16,.24,.05);bong_(g,d,-.12,-.12);K(g,d,RED,.6);K(g,box(.28,-.04,.7,.1,.03),'#6fb6d8',.4);g.restore()};
const congAn=on=>g=>{oto(g,W,{l:4.7,tile:1,bo:(x,y)=>Math.abs(y-.33)<.3});for(const k of [-1,1])K(g,box(k*.85-.07,-.5,.14,2,.02),'#1f53b5',.4);const h=box(-.62,-1.86,1.24,.34,.03);K(g,h,'#1f53b5',.6);txt(g,'CSGT',0,-1.68,.28,'#fff');for(const x of [-.56,0,.56])num(g,x,-1.28,W,.13);coi(g,.33,1.36,on)};
VE.xe_cong_an=congAn(0);VE.xe_cong_an_bat_den=congAn(1);

/* ---- xe to ---- */
const kinhLai=(g,w,y)=>kinh(g,shape([[-w*.39,y],[w*.39,y],[w*.44,y+.16],[w*.44,y+.5],[-w*.44,y+.5],[-w*.44,y+.16]],.05));
VE.xe_ban_tai=g=>{const c=BLUE,bw=1.87,h=2.65,B=box(-bw/2,-h,bw,5.3,.1);shadow(g,s,B);banh(g,.87,[-1.68,1.66],.34,.82);guong(g,.97,-.78,c);K(g,B,c);for(const x of [-.58,0,.58])for(const y of [-2.16,-1.68])num(g,x,y,c);K(g,box(-.36,-h+.05,.72,.16,.03),'#2a2f35',.5);denTruoc(g,.67,-h+.05);
 kinh(g,box(-.78,-1.36,1.56,1.8,.06));for(const k of [-1,1]){ln(g,k*.73,-1.3,k*.58,-.82,.1,c);ln(g,k*.73,.38,k*.58,.14,.1,c);flat(g,k*.5,-.28,k*.8,-.28,.1,c)}const R=box(-.64,-.86,1.28,1.06,.05);bong_(g,R,.05,.07);K(g,R,c);luoi(g,-.64,-.86,1.28,1.06,2,2,c);
 K(g,box(-.76,.62,1.52,1.72,.04),'#2a2f35',.8);crescent(g,box(-.76,.62,1.52,1.72,.04),.1,.12,'#15191e');luoi(g,-.72,.68,1.44,1.62,3,3,'#3b434b');denSau(g,.67,h-.05)};
function cabin(g,w,y,h,c,o={}){guong(g,w/2+.04,y+.62,BLK);K(g,box(-w/2,y,w,h,.08),c);denTruoc(g,w*.35,y+.04);K(g,box(-w*.2,y+.04,w*.4,.15,.03),'#2a2f35',.5);kinhLai(g,w,y+.3);if(!o.tron)luoi(g,-w/2+.1,y+.9,w-.2,h-1,4,o.ny||1,c)}
function tai(g,l,c,cg,f,o){const bw=2.26,y=-l/2,yb=y+1.95,hb=l-1.95;shadow(g,s,box(-bw/2,y,bw,l,.1));banh(g,1.02,[y+1.1,l*.21,l*.35]);K(g,box(-.75,y+1.5,1.5,.8,.03),'#2a2f35',.6);cabin(g,bw,y,1.72,c,o);K(g,box(-bw/2,yb,bw,hb,.06),cg);if(f)f(g,yb,hb,bw);else luoi(g,-bw/2+.08,yb+.06,bw-.16,hb-.3,4,Math.round((hb-.3)/.5),cg);denSau(g,.86,l/2-.03)}
VE.xe_tai=g=>tai(g,7,BLUE,'#e8ebec');
const cuuHoa=on=>g=>{tai(g,8.4,RED,RED,(g,y,h,w)=>{const n=Math.round((h-.3)/.5);for(const k of [-1,1])luoi(g,k*.82-.25,y+.06,.5,h-.3,1,n,RED);for(const k of [-1,1])fill(g,box(k*1.07-.04,y+.1,.08,h-.5,.02),'#f7d64a');K(g,box(-.5,y+.15,1,h-.6,.03),'#8e1f1a',.6);for(let q=y+.4;q<y+h-.6;q+=.42)K(g,box(-.38,q-.055,.76,.11,.02),'#dfe4e8',.35);for(const k of [-1,1])K(g,box(k*.4-.07,y+.22,.14,h-.74,.02),W,.4)});coi(g,-4.2+1.18,1.7,on,'#ff2f2a');if(on)for(const k of [-1,1])edge(g,ell(k*.46,-3.02,.5,.5),'#ffd9d455',.05)};
VE.xe_cuu_hoa=cuuHoa(0);VE.xe_cuu_hoa_bat_den=cuuHoa(1);
VE.xe_buyt=g=>{const c=YEL,w=2.4,B=box(-1.2,-4.5,w,9,.12);shadow(g,s,B);banh(g,1.08,[-2.85,2.6],.36,.95);guong(g,1.22,-4.05,BLK);K(g,B,c);denTruoc(g,.86,-4.46);K(g,box(-.5,-4.46,1,.15,.03),'#2a2f35',.5);kinhLai(g,w,-4.2);
 for(const k of [-1,1])for(let i=0;i<6;i++)K(g,box(k*1.1-.07,-3.4+i*1.2,.14,1.02,.03),'#4f93b8',.35);
 const R=box(-.95,-3.45,1.9,7.35,.06);bong_(g,R,.05,.07);K(g,R,sh(c,.2));const ac=[-1.75,1.85];luoi(g,-.92,-3.4,1.84,7.25,4,15,sh(c,.2),.145,(x,y)=>ac.some(q=>Math.abs(y-q)<.82&&Math.abs(x)<.9));
 for(const q of ac){const p=box(-.62,q-.66,1.24,1.32,.06);bong_(g,p,.07,.09);K(g,p,'#dfe3e6',.8);for(let i=-2;i<=2;i++)fill(g,box(-.42,q+i*.22-.045,.84,.09,.03),'#8c969f')}
 K(g,box(-.85,4.02,1.7,.2,.03),'#4f93b8',.4);denSau(g,.92,4.47)};
const cuuThuong=on=>g=>{const c=W,w=1.96,B=box(-w/2,-2.7,w,5.4,.1);shadow(g,s,B);banh(g,.9,[-1.68,1.58],.32,.78);guong(g,1.02,-1.5,c);K(g,B,c);for(const x of [-.6,0,.6])num(g,x,-2.28,c,.13);denTruoc(g,.7,-2.66);K(g,box(-.38,-2.66,.76,.15,.03),'#2a2f35',.5);kinhLai(g,w,-2.02);
 for(const k of [-1,1])K(g,box(k*.9-.06,-1.2,.12,3.6,.02),'#e0322c',.35);const R=box(-.78,-1.38,1.56,3.85,.05);bong_(g,R,.05,.07);K(g,R,'#ffffff');luoi(g,-.76,-1.36,1.52,3.8,3,8,'#eef0f1',.14,(x,y)=>y<-.68||Math.hypot(x,y-.95)<.86);
 const x=new Path2D('M-.17 .3 L.17 .3 L.17 .78 L.65 .78 L.65 1.12 L.17 1.12 L.17 1.6 L-.17 1.6 L-.17 1.12 L-.65 1.12 L-.65 .78 L-.17 .78 Z');x.b=[-.65,.3,.65,1.6];bong_(g,x,.04,.05);K(g,x,'#e0322c',.6);coi(g,-1.03,1.36,on);denSau(g,.7,2.67)};
VE.xe_cuu_thuong=cuuThuong(0);VE.xe_cuu_thuong_bat_den=cuuThuong(1);
VE.xe_quan_su=g=>{const C=['#5d7a3a','#3f5a2c','#8c8a4e'];tai(g,6.8,C[0],C[0],(g,y,h,w)=>{const n=9,ph=h/n;for(let i=0;i<4;i++)for(let j=0;j<n;j++){const c=C[(i*2+j*3+(j>>1)+(i*j>>2))%3];K(g,box(-w/2+w*i/4,y+ph*j,w/4,ph,.03),c,.45);num(g,-w/2+w*(i+.5)/4,y+ph*(j+.5),c,.15)}const st=shape([...Array(10)].map((_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?.24:.58;return [Math.cos(a)*r,1+Math.sin(a)*r]}),.01),t=box(-.72,.28,1.44,1.44,.05);bong_(g,t,.05,.07);K(g,t,C[1],.8);K(g,st,'#f7d64a',.4)},{tron:1});for(const k of [-1,1])num(g,k*.8,-2.1,C[0]);K(g,ell(0,-2.1,.34,.34),'#2a2f35',.7);num(g,0,-2.1,C[2],.16)};

/* ---- container ---- */
function ro(g,L,c,ax){const y0=-1,B=box(-1.2,y0,2.4,L,.05);bong_(g,B,.16,.2);banh(g,1.08,ax,.36,.92);K(g,B,c);const n=Math.round((L-.5)/.6),p=(L-.5)/n;for(let j=0;j<n;j++){const y=y0+.25+p*j;if(j)K(g,box(-1.2,y-.05,2.4,.1,.01),sh(c,-.2),.35);for(const x of [-.78,-.26,.26,.78])num(g,x,y+p/2,c,.155)}
 for(const k of [-1,1])for(const y of [y0,y0+L-.26])K(g,box(k*1.08-.14,y,.28,.26,.03),'#59626b',.4);denSau(g,.7,y0+L)}
function khung(g,a=0){banh(g,1.0,[-2.1],.36,.9,a);K(g,box(-.55,-1,1.1,4,.04),'#4a525a',.8);banh(g,1.02,[1.25,2.35],.38,.95);K(g,ell(0,1.5,.52,.52),'#8c969f',.8);num(g,0,1.5,'#b9c1c8',.2)}
const hoi=(g,y)=>{for(const k of [-1,1])ln(g,k*.24,y,k*.32,.6,.075,k<0?'#e0322c':'#2f7fd6')};
function dauBang(g,c){cabin(g,2.3,-3.08,2.35,c,{ny:3})}
function dauMy(g,c){const w=2.2;for(const k of [-1,1])K(g,box(k*.95-.2,-2.82,.4,1.45,.05),c,.8);guong(g,1.12,-1,BLK);K(g,box(-.78,-3.05,1.56,1.95,.06),c);K(g,box(-.55,-3.08,1.1,.2,.03),'#dfe4e8',.5);for(let i=-3;i<=3;i++)flat(g,i*.14,-3.05,i*.14,-2.9,.04,'#59626b');for(const k of [-1,1])num(g,k*.95,-2.62,'#fff1a8',.13);luoi(g,-.7,-2.82,1.4,1.5,3,3,c);
 K(g,box(-w/2,-1.22,w,1.5,.07),c);kinhLai(g,w,-1.14);luoi(g,-w/2+.12,-.56,w-.24,.78,4,1,c);for(let i=-2;i<=2;i++)K(g,box(i*.34-.08,-.62,.16,.1,.02),'#ffc94a',.3);for(const k of [-1,1]){num(g,k*1.16,.1,'#dfe4e8',.17);fill(g,ell(k*1.16,.1,.08,.08),'#2a2f35')}}
const cont=(L,c,ax,dau,cd)=>g=>{bong_(g,box(-1.15,-3.05,2.3,4,.1),.14,.18);khung(g);dau(g,cd);hoi(g,dau==dauMy?.28:-.73);g.save();g.translate(0,1.5);ro(g,L,c,ax);g.restore()};
VE.container_dau_bang_40=cont(12.3,ORG,[7.6,8.8,10],dauBang,BLUE);VE.container_dau_bang_20=cont(6.85,GRN,[3.9,5],dauBang,RED);VE.container_dau_my_40=cont(12.3,'#e8ebec',[7.9,9.1,10.3],dauMy,RED);
VE.container_dau_my_re=g=>{bong_(g,box(-1.15,-3.05,2.3,4,.1),.14,.18);khung(g,.5);hoi(g,.28);g.save();g.translate(0,1.5);g.rotate(-.607);ro(g,6.9,'#e8ebec',[3.8,4.9]);g.restore();dauMy(g,RED)};

/* ---- nhân vật khối ---- */
const tay=(g,x,y,X,Y,w,c)=>{g.lineCap='square';g.strokeStyle=sh(c,-.5);g.lineWidth=w+.035;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();g.strokeStyle=c;g.lineWidth=w;g.stroke();g.lineCap='round'};
const ban=(g,x,y,r=.065)=>K(g,ell(x,y,r,r),SKIN,.25);
function dau_(g,y,kind,R=.18){if(kind=='nonla'){const p=bat8(0,y,.35);bong_(g,p,.04,.05);K(g,p,'#ecd08a',.5);for(let i=0;i<8;i++){const a=i*Math.PI/4+.39;ln(g,Math.cos(a)*.14,y+Math.sin(a)*.14,Math.cos(a)*.31,y+Math.sin(a)*.31,.018,'#b08a45')}K(g,bat8(0,y,.2),'#e2c077',.4);num(g,0,y,'#ecd08a',.085);return}
 if(kind=='hair'){K(g,ell(0,y-.05,R*.94,R*.94),SKIN,.4);K(g,box(-R,y-R*.62,R*2,R*1.62,R*.5),'#3a2b24',.4);num(g,0,y+.02,'#4a382f',.085);return}
 K(g,box(-R*1.08,y-R*1.1,R*2.16,R*2.2,R*.6),kind,.45);K(g,box(-R*.85,y-R*1.12,R*1.7,R*.6,.03),'#4f93b8',.3);num(g,0,y+.05,kind,.09)}
const than=(g,y,w,h,c)=>K(g,box(-w/2,y-h/2,w,h,.05),c,.5);
function nguoi(g,c,kind,o={}){bong_(g,box(-.3,-.2,.6,.5,.08),.05,.07);for(const k of [-1,1])K(g,box(k*.13-.1,k>0?.02:-.42,.2,.4,.04),'#34405a',.4);for(const k of [-1,1]){tay(g,k*.3,0,k*.34,-k*.17,.1,c);ban(g,k*.345,-k*.27,.07)}than(g,0,.56,.34,c);for(const k of [-1,1])num(g,k*.215,0,c,.05);if(o.balo){K(g,box(-.19,.08,.38,.24,.04),YEL,.4);num(g,-.08,.24,YEL,.05);num(g,.08,.24,YEL,.05)}dau_(g,-.02,kind)}
VE.nguoi_di_bo_nguoi_lon=g=>nguoi(g,BLUE,'hair');VE.nguoi_di_bo_non_la=g=>nguoi(g,RED,'nonla');VE.nguoi_di_bo_mu_bao_hiem=g=>nguoi(g,ORG,W);VE.nguoi_di_bo_tre_em=g=>put(g,0,-.02,0,g=>nguoi(g,RED,'hair',{balo:1}),.78);

/* ---- hai bánh ---- */
const lop2=(g,y,a=0,w=.18,h=.56)=>{g.save();g.translate(0,y);g.rotate(a);K(g,box(-w/2,-h/2,w,h,.05),'#2a2f35',.4);for(const q of [-.3,0,.3])flat(g,-w*.35,q*h,w*.35,q*h,.025,'#59626b');g.restore()};
function thanXe(g,c){K(g,shape([[-.17,-.28],[.17,-.28],[.25,.3],[.25,.72],[.13,.9],[-.13,.9],[-.25,.72],[-.25,.3]],.03),c,.7);K(g,box(-.15,.3,.3,.44,.04),'#2a2f35',.5);K(g,box(-.1,.8,.2,.09,.02),'#c9211c',.3)}
function xeMay(g,c,a,shirt,mu){bong_(g,box(-.26,-.9,.52,1.85,.12),.07,.09);lop2(g,.72);g.save();g.translate(0,-.68);g.rotate(a);lop2(g,0);g.restore();thanXe(g,c);g.save();g.translate(0,-.4);g.rotate(a*.85);tay(g,-.36,.03,.36,.03,.07,'#2a2f35');for(const k of [-1,1]){ln(g,k*.3,0,k*.43,-.17,.035,'#2a2f35');K(g,box(k*.46-.09,-.25,.18,.11,.02),DK,.3)}K(g,shape([[-.12,-.42],[.12,-.42],[.2,-.12],[.15,.1],[-.15,.1],[-.2,-.12]],.02),c,.5);num(g,0,-.29,'#fff1a8',.07);num(g,0,-.07,c,.07);g.restore();
 const ca=Math.cos(a*.85),n=Math.sin(a*.85),H=k=>[k*.36*ca-.04*n,-.4+k*.36*n+.04*ca];for(const k of [-1,1])K(g,box(k*.24-.075,.0,.15,.42,.03),'#34405a',.4);for(const k of [-1,1]){tay(g,k*.29,.22,...H(k),.1,shirt);ban(g,...H(k),.07)}than(g,.3,.58,.36,shirt);dau_(g,.14,mu,.2)}
VE.xe_may=g=>xeMay(g,RED,0,BLUE,W);VE.xe_may_lai_phai=g=>xeMay(g,GRN,.42,ORG,YEL);
VE.xe_may_nga=g=>{g.save();g.rotate(.5);bong_(g,box(-.24,-.9,.5,1.8,.1),.08,.1);for(const y of [.7,-.68]){K(g,box(-.17,y-.29,.34,.58,.1),'#2a2f35',.5);num(g,0,y,'#8c969f',.11)}tay(g,0,-.42,.4,-.26,.06,'#2a2f35');thanXe(g,GRN);K(g,shape([[-.12,-.8],[.12,-.8],[.2,-.5],[.15,-.26],[-.15,-.26],[-.2,-.5]],.02),GRN,.5);num(g,0,-.68,'#fff1a8',.07);num(g,0,-.44,GRN,.07);for(const y of [-.12,.1])num(g,0,y,GRN,.08);g.restore();
 for(const [x,y,c] of [[.72,.22,GRN],[.95,.42,'#fff1a8'],[.55,.5,DK]])put(g,x,y,30,g=>{K(g,box(-.08,-.08,.16,.16,.02),c,.4);num(g,0,0,c,.045)}); // mảnh khối văng ra
 g.save();g.translate(1.2,-.72);g.rotate(.95);bong_(g,box(-.3,-.35,.6,.8,.1),.08,.08);tay(g,-.15,.36,-.24,.78,.16,'#34405a');tay(g,.15,.36,.3,.76,.16,'#34405a');tay(g,-.3,-.16,-.54,-.36,.12,BLUE);tay(g,.3,-.16,.56,.1,.12,BLUE);ban(g,-.62,-.43,.08);ban(g,.63,.17,.08);K(g,box(-.28,-.28,.56,.68,.05),BLUE,.6);for(const k of [-1,1])num(g,k*.13,.06,BLUE,.07);dau_(g,-.47,W,.2);g.restore()};
function xeDap(g,c,shirt,kieu){lop2(g,.52,0,.09,.64);lop2(g,-.56,0,.09,.64);tay(g,0,-.38,0,.46,.07,c);tay(g,-.28,-.34,.28,-.34,.055,'#59626b');for(const k of [-1,1]){K(g,box(k*.14-.065,k>0?-.02:.08,.13,.34,.03),'#34405a',.35);tay(g,k*.26,.2,k*.28,-.24,.09,shirt);ban(g,k*.28,-.33,.06)}than(g,.24,.52,.3,shirt);dau_(g,.1,kieu,.17)}
VE.xe_dap_mu_bao_hiem=g=>xeDap(g,BLUE,GRN,W);VE.xe_dap_non_la=g=>xeDap(g,RED,BLUE,'nonla');VE.xe_dap_tre_em=g=>put(g,0,0,0,g=>{xeDap(g,YEL,RED,'hair');K(g,box(-.17,.3,.34,.22,.04),BLUE,.4);num(g,-.07,.45,BLUE,.045);num(g,.07,.45,BLUE,.045)},.86);

/* ---- cây, nhà ---- */
function cay(g,x,y,R){g.save();g.translate(x,y);const V=(r,n,q,c,t)=>{const p=bat8(0,0,r);bong_(g,p,R*.07,R*.09);K(g,p,c,R*.8);for(let i=0;i<n;i++){const a=i*2*Math.PI/n+t;num(g,Math.cos(a)*q,Math.sin(a)*q,c,R*.115)}};V(R,8,R*.83,'#2f8f46',0);V(R*.66,6,R*.46,'#45b35c',.3);const p=bat8(0,0,R*.27);bong_(g,p,R*.05,R*.06);K(g,p,'#6fd07f',R*.5);num(g,0,0,'#6fd07f',R*.13);g.restore()}
VE.cay=g=>cay(g,0,0,1.6);
const bui=(g,x,y,r,c='#45b35c')=>{bong_(g,ell(x,y,r*.95,r*.95),r*.14,r*.18);for(let i=0;i<4;i++){const a=i*Math.PI/2+.785;K(g,ell(x+Math.cos(a)*r*.52,y+Math.sin(a)*r*.52,r*.48,r*.48),c,r*.6)}num(g,x,y,sh(c,.2),r*.3)};
const nha=(g,c,f)=>{const p=box(-2.25,-2.95,4.5,5.9,.06);bong_(g,p,.18,.2);K(g,p,c,1.6);f(g)};
const mai=(g,c,n)=>{const w=4.5/2/n;for(let i=0;i<n;i++)for(const k of [-1,1]){const x=k<0?-2.25+i*w:2.25-(i+1)*w,q=k<0?sh(c,.05+i*.09):sh(c,-.24+i*.07);K(g,box(x,-2.95,w,5.9,.02),q,.9);for(let j=0;j<8;j++)if(i==0)num(g,x+w/2,-2.95+5.9*(j+.5)/8,q,.19);else flat(g,x+.04,-2.95+5.9*(j+(i%2?.5:1))/8,x+w-.04,-2.95+5.9*(j+(i%2?.5:1))/8,.035,sh(q,-.35))}};
const dieuHoa=(g,x,y,k=1)=>{const p=box(x-.6*k,y-.5*k,1.2*k,k,.05);bong_(g,p);K(g,p,'#e3e7ea',.9);K(g,ell(x,y,.36*k,.36*k),'#59626b',.6);for(const a of [.4,1.97])ln(g,x-Math.cos(a)*.28*k,y-Math.sin(a)*.28*k,x+Math.cos(a)*.28*k,y+Math.sin(a)*.28*k,.07,'#c3cad0');fill(g,ell(x,y,.08,.08),'#eef1f3')};
const bon=(g,x,y,r)=>{const p=ell(x,y,r,r);bong_(g,p,.2,.24);K(g,p,'#b9c6d0',1.3);K(g,ell(x,y,r*.68,r*.68),'#cfd9e0',.8);num(g,x,y,'#dfe7ec',r*.32)};
const pin=(g,x,y,w,h)=>{const p=box(x,y,w,h,.04);bong_(g,p,.12,.16);K(g,p,'#c3cad0',.8);for(let i=0;i<3;i++)for(let j=0;j<2;j++){const q=box(x+.1+(w-.2)*i/3+.04,y+.1+(h-.2)*j/2+.04,(w-.2)/3-.08,(h-.2)/2-.08,.02);fill(g,q,'#1b4f9c');crescent(g,q,.08,.1,'#4d8fe0')}};
const chop=(g,x,y,c)=>{const p=box(x,y,1.8,1.8,.05);bong_(g,p,.18,.22);K(g,p,c,1.2);luoi(g,x,y,1.8,1.8,2,2,c,.27)};
VE.nha_nho_1=g=>nha(g,RED,g=>{mai(g,'#d8422f',3);khoi(g,-.26,-2.95,.52,5.9,'#8e241b');for(let j=0;j<8;j++)num(g,0,-2.95+5.9*(j+.5)/8,'#b23026',.17);const o=box(.95,-2,.8,.8,.04);bong_(g,o,.14,.18);K(g,o,'#c9a27a',.8);K(g,box(1.15,-1.8,.4,.4,.03),'#2a2f35',.5)});
VE.nha_nho_2=g=>nha(g,'#4aa3d8',g=>{luoi(g,-2.25,-2.95,4.5,5.9,6,8,'#4aa3d8',.2,(x,y)=>Math.abs(x)<1.55&&Math.abs(y)<2.3);K(g,box(-1.6,-2.3,3.2,4.6,.04),'#cfe6f2',1);bon(g,-.75,-1.4,.68);dieuHoa(g,.8,-1.5,.95);chop(g,-.35,-.55,YEL);for(const x of [-1.05,0,1.05])bui(g,x,1.8,.4)});
VE.nha_nho_3=g=>nha(g,GRN,g=>{const c='#7a4fb0';for(let i=0;i<4;i++){const x=2.25-i*.52,y=2.95-i*.52,q=sh(c,-.16+i*.12);K(g,box(-x,-y,2*x,2*y,.04),q,1.1);const nx=Math.round(2*x/.75),ny=Math.round(2*y/.75);if(i==0)luoi(g,-x,-y,2*x,2*y,8,11,q,.17,(X,Y)=>Math.abs(X)<1.74&&Math.abs(Y)<2.44)}luoi(g,-.69,-1.39,1.38,2.78,2,4,sh(c,.2),.21)});
VE.nha_nho_4=g=>nha(g,GRAY,g=>{for(let i=0;i<8;i++){const x=-2.25+i*.5625;K(g,box(x,-2.95,.5625,5.9,.02),i%2?'#aab3ba':'#c9d0d5',.9)}K(g,box(-2.25,-.2,4.5,.4,.03),'#7f8a93',.8);luoi(g,-2.25,-.2,4.5,.4,8,1,'#7f8a93',.13);const k=box(-1.5,-2.2,1.25,1.15,.04);bong_(g,k);kinh(g,k);dieuHoa(g,1.05,1.6)});
function toa(g,c,f,tr){const p=box(-4,-4.5,8,9,.08);bong_(g,p,.75,.85);K(g,p,c,2);const q=box(-3.2,-3.7,6.4,7.4,.05);luoi(g,-4,-4.5,8,9,10,11.25|0,c,.26,(x,y)=>Math.abs(x)<3.2&&Math.abs(y)<3.7);K(g,q,tr||sh(c,.5),1);crescent(g,q,.22,.26,sh(c,-.2));f(g)}
VE.toa_nha_1=g=>toa(g,'#8c969f',g=>{pin(g,-2.8,-3.1,2.6,1.6);pin(g,-2.8,-1.2,2.6,1.6);bon(g,1.7,-2.1,.95);chop(g,.9,1.4,RED);dieuHoa(g,-2.1,2.4);dieuHoa(g,-.6,2.4)});
VE.toa_nha_2=g=>toa(g,BLUE,g=>{bon(g,-1.8,-2.4,.92);pin(g,.3,-3.2,2.6,1.6);const p=box(-3,-.95,6,1.85,.06);bong_(g,p,.16,.2);K(g,p,YEL,1.2);K(g,box(-2.75,-.72,5.5,1.39,.04),'#fffdf4',.6);txt(g,'PHỞ BÒ',0,-.05,1.22,'#d8322a');dieuHoa(g,-2,2.4);dieuHoa(g,-.5,2.4);chop(g,1,1.5,ORG)});
VE.toa_nha_3=g=>toa(g,ORG,g=>{chop(g,-2.8,-3.2,RED);dieuHoa(g,.9,-2.6);dieuHoa(g,2.3,-2.6);pin(g,-2.8,1.5,2.6,1.6);bon(g,1.8,2,.95);for(const x of [-2.6,-1.6,-.6])bui(g,x,-.2,.42);K(g,box(.3,-1.2,2.5,1.8,.05),TAN,.9);luoi(g,.3,-1.2,2.5,1.8,4,3,TAN,.19)});
VE.toa_nha_mai_tron=g=>toa(g,'#c7412f',g=>{for(let i=1;i<4;i++)flat(g,-3.1,-3.7+i*1.85,3.1,-3.7+i*1.85,.04,'#b4685c');for(let i=1;i<3;i++)flat(g,-3.2+i*2.13,-3.6,-3.2+i*2.13,3.6,.04,'#b4685c')});

/* ---- cột đèn ---- */
const can=(g,k)=>{K(g,box(k>0?0:-2.2,-.12,2.2,.24,.03),'#8c969f',.7);for(const x of [.75,1.3])num(g,k*x,0,'#8c969f',.075);K(g,box(k>0?1.85:-2.85,-.3,1,.6,.05),DK,.8);K(g,box(k*2.35-.34,-.18,.68,.36,.04),'#fff1a8',.5);num(g,k*2.35,0,'#fff1a8',.11)},de=g=>{K(g,box(-.4,-.4,.8,.8,.06),'#59626b',.9);num(g,0,0,'#8c969f',.23)};
VE.cot_den_duong=g=>{bong_(g,box(0,-.12,2.8,.26,.05),.06,.1);can(g,1);de(g)};VE.cot_den_hai_can=g=>{bong_(g,box(-2.8,-.12,5.6,.26,.05),.06,.1);can(g,1);can(g,-1);de(g)};

/* ---- trạm buýt ---- */
const busIcon=(g,x,y,k)=>{g.save();g.translate(x,y);g.scale(k,k);fill(g,box(-.62,-.38,1.24,.68,.1),BLK);for(let i=0;i<4;i++)fill(g,box(-.54+i*.28,-.28,.22,.24,.03),'#fff');for(const q of [-.34,.34]){fill(g,ell(q,.32,.15,.15),BLK);fill(g,ell(q,.32,.06,.06),'#fff')}g.restore()};
VE.tram_xe_buyt=g=>{const y='#ffd23f';K(g,box(-1.75,-8.1,3.5,16.2,.04),SET.road,1);const v=SET.side;K(g,box(1.75,-8.1,2.3,16.2,.04),v,1);luoi(g,1.85,-8.1,2.1,16.2,4,31,v,.16,(X,Y)=>Y>-4&&Y<6.6);
 flat(g,-1.45,-7.8,-1.45,7.8,.18,y,[1.4,.8]);for(const q of [-7.8,7.8])flat(g,-1.54,q,1.45,q,.18,y);g.strokeStyle=y;g.lineWidth=.18;g.lineJoin='miter';g.beginPath();for(let i=0;i<=16;i++)g[i?'lineTo':'moveTo'](i%2?.75:1.4,-7.8+i*15.6/16);g.stroke();txt(g,'BUS',-.38,0,1.75,y,{r:-Math.PI/2});
 const p=box(2.05,-3.8,1.8,7.6,.06);bong_(g,p,.2,.26);K(g,p,BLUE,1.2);for(const q of [-3.45,3.45])luoi(g,2.05,q-.3,1.8,.6,4,1,BLUE,.16);kinh(g,box(2.25,-3.05,1.4,6.1,.04));K(g,box(2.5,-2.85,.9,5.7,.04),'#fffdf4',.5);txt(g,'TRẠM XE BUÝT',2.95,0,.74,'#123a86',{r:Math.PI/2,sx:.88});
 const n=box(1.98,4.35,2,2,.06);bong_(g,n,.14,.18);K(g,n,'#1f63d0',.8);fill(g,box(2.28,4.65,1.4,1.4,.06),'#fff');busIcon(g,2.98,5.35,.95)};
/* ---- bãi xe, lối rẽ ---- */
const muiTen=(g,x,y,h,w,r)=>put(g,x,y,r,g=>fill(g,shape([[-w*.16,h/2],[-w*.16,-h*.1],[-w/2,-h*.1],[0,-h/2],[w/2,-h*.1],[w*.16,-h*.1],[w*.16,h/2]],.01),'#fff'));
VE.bai_giu_xe=g=>{K(g,box(-10.15,-12.1,20.2,24.2,.1),'#d9dde0',2.4);luoi(g,-10.15,-12.1,20.2,24.2,24,29,'#d9dde0',.28,(x,y)=>Math.abs(x+.05)<9.3&&Math.abs(y)<11.4);const R=box(-9.35,-11.3,18.6,22.6,.06);K(g,R,SET.road,1.6);crescent(g,R,.28,.32,sh(SET.road,-.4));
 for(const y of [-11,-8.6,-6,-3.4,-.8,1.8,4.4,7,9.6]){if(y<-3||y>4)flat(g,-9.2,y,-4.4,y,.16,'#fff');if(y>-11)flat(g,4.4,y,9.1,y,.16,'#fff')}
 const b0=box(-4,-10.75,8,1.7,.06);bong_(g,b0,.2,.25);K(g,b0,BLUE,1.1);txt(g,'BÃI GIỮ XE',0,-9.95,1.25,'#fff');
 for(const [x,y,r,c] of [[-6.8,-7.3,90,ORG],[-6.8,-4.7,90,GRN],[6.75,-4.7,-90,YEL],[6.75,-2.1,-90,BLUE],[6.75,3.1,-90,W],[6.75,5.7,-90,RED]])put(g,x,y,r,g=>oto(g,c));
 muiTen(g,0,7.6,3,1.3,180);muiTen(g,0,-4.8,3,1.3,0);
 K(g,box(-10.4,-2.95,1.2,5.2,.02),SET.road,.4);for(let i=0;i<8;i++)K(g,box(-10.15,-2.75+i*.66,.42,.66,.02),i%2?'#fff':'#e0322c',.5);
 const b=box(-10.75,2.35,2,2,.06);bong_(g,b,.22,.28);K(g,b,W,1.3);K(g,box(-10.4,2.7,1.3,1.3,.05),RED,.9);num(g,-9.75,3.35,RED,.34);
 const p=box(-11,-5.1,1.85,1.85,.08);bong_(g,p,.18,.2);K(g,p,'#1f63d0',.9);txt(g,'P',-10.07,-4.13,1.6,'#fff')};
VE.loi_re_vao_bai=g=>{const v=SET.side;for(const k of [-1,1]){const y=k<0?-3.85:2.9;K(g,box(-1.6,y,4.6,.95,.05),v,.9);luoi(g,k<0?-.6:-.6,y+(k<0?0:.1),3.6,.85,7,2,v,.16)}
 const P=new Path2D('M-3.1 -4.2 Q-1.9 -2.95 -1 -2.9 L3 -2.9 L3 2.9 L-1 2.9 Q-1.9 2.95 -3.1 4.2 Z');P.b=[-3.1,-4.2,3,4.2];K(g,P,SET.road,.9);flat(g,-2.98,-3.7,-2.98,3.9,.17,'#fff',[1,.75]);txt(g,'LỐI VÀO',.45,-1.2,1.05,'#ffd23f');fill(g,shape([[-1.2,.75],[.8,.75],[.8,.2],[2.05,1.1],[.8,2],[.8,1.45],[-1.2,1.45]],.02),'#fff')};
/* ---- tiểu đảo, vòng xuyến ---- */
VE.tieu_dao=g=>{const T=d=>{const p=new Path2D();p.moveTo(-1.55+d,-2.5+d);p.lineTo(1.5-d*2.1,-2.5+d);p.quadraticCurveTo(-.5-d*.45,-.6-d*.4,-1.55+d,2.5-d*3.4);p.closePath();p.b=[-1.55,-2.5,1.5,2.5];return p};const A=T(0),q=.36;bong_(g,A);K(g,A,'#d9dde0',1);for(const [x,y] of [[-1.35,-2.28],[-.95,-2.28],[-.55,-2.28],[-.15,-2.28],[.25,-2.28],[.65,-2.28],[-1.35,-1.88],[-1.35,-1.48],[-1.35,-1.08],[-1.35,-.68],[-1.35,-.28],[-1.35,.12],[-1.35,.52],[-1.35,.92]])num(g,x,y,'#d9dde0',.11);const D=T(.42);K(g,D,'#45b35c',.8);for(const [x,y] of [[-.95,-1.85],[-.55,-1.85],[-.15,-1.85],[-.95,-1.45],[-.55,-1.45],[-.95,-1.05],[-.9,-.65]])num(g,x,y,'#45b35c',.12);bui(g,-.72,-1.5,.36,'#2f8f46')};
VE.vong_xuyen=g=>{const D=Math.PI/180,arc=(r,a,b,w,c,d)=>{g.save();g.setLineDash(d||[]);g.lineCap='butt';g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(0,0,r,a,b);g.stroke();g.restore()},vong=f=>{for(let i=0;i<4;i++){g.save();g.rotate(i*Math.PI/2);f(g,i);g.restore()}};
 fill(g,ell(0,0,17.2,17.2),SET.road);vong(g=>{fill(g,box(-7.45,-18.6,14.9,6,0),SET.road);for(const x of [-.25,.25])flat(g,x,-18.6,x,-17,.16,'#ffd23f')});
 vong(g=>{const a=26*D,b=64*D,p=new Path2D();p.arc(0,0,17,a,b);p.arc(0,0,19.25,b,a,true);p.closePath();p.b=[-19,-19,19,19];K(g,p,SET.side,3);for(let j=0;j<9;j++)for(const r of [17.65,18.65]){const t=a+(b-a)*(j+.5)/9;num(g,Math.cos(t)*r,Math.sin(t)*r,SET.side,.38)}arc(16.4,a,b,.2,'#fff')});
 arc(12,0,7,.2,'#fff',[1.5,1.515]);
 vong(g=>{arc(14.2,-54*D,-34*D,.4,'#fff');g.save();g.rotate(-55*D);fill(g,shape([[13.35,.15],[15.05,.15],[14.2,-1.55]],.02),'#fff');g.restore();for(let j=0;j<7;j++){const x=-6.95+j*1.02;fill(g,shape([[x-.42,-17.55],[x+.42,-17.55],[x,-18.45]],0),'#fff')}});
 const O=ell(0,0,7.1,7.1);bong_(g,O,.4,.5);K(g,O,'#d9dde0',3);for(let i=0;i<40;i++){const a=i*Math.PI/20;num(g,Math.cos(a)*6.6,Math.sin(a)*6.6,'#d9dde0',.3)}K(g,ell(0,0,6.05,6.05),'#45b35c',2.5);
 for(let i=0;i<24;i++){const a=i*Math.PI/12;num(g,Math.cos(a)*5.55,Math.sin(a)*5.55,'#45b35c',.3)}for(let i=0;i<7;i++){const a=i*2*Math.PI/7+.3;cay(g,Math.cos(a)*3.9,Math.sin(a)*3.9,1.3)}K(g,ell(0,0,2.1,2.1),YEL,2);for(let i=0;i<8;i++){const a=i*Math.PI/4;num(g,Math.cos(a)*1.5,Math.sin(a)*1.5,i%2?RED:W,.36)}num(g,0,0,ORG,.7)};
/* ---- hộ lan, ruộng, dải phân cách ---- */
VE.ho_lan=g=>{bong_(g,box(-.17,-6.05,.34,12.1,.05),.14,.1);for(let y=-5.6;y<6;y+=1.6)K(g,box(-.27,y-.16,.24,.32,.03),'#59626b',.4);K(g,box(-.15,-6.05,.32,12.1,.03),'#cfd6db',.6);for(let i=0;i<24;i++)num(g,.01,-5.8+i*.504,i%6==0?'#e0322c':i%6==3?YEL:'#cfd6db',.1)};
VE.ruong_lua=g=>{K(g,box(-6,-5.5,12,11,.08),BRN,1.8);luoi(g,-6,-5.5,12,11,20,18,BRN,.2,(x,y)=>Math.abs(x)<5.35&&Math.abs(y)<4.8);const q=box(-5.3,-4.75,10.6,9.5,.05);K(g,q,'#5b8f9c',1.2);for(let j=0;j<8;j++)for(let i=0;i<11;i++){const x=-4.82+i*.964,y=-4.16+j*1.188,c=(i+j)%3?'#7cc24a':'#a5d65a';for(const a of [-2.3,-.84,1.57])K(g,ell(x+Math.cos(a)*.2,y+Math.sin(a)*.2,.21,.21),sh(c,-.12),.5);num(g,x,y,c,.15)}};
const dau2=g=>{for(const y of [-7.62,7.72]){num(g,0,y,YEL,.2)}};
VE.dai_phan_cach_be_tong=g=>{const p=box(-.32,-7.95,.64,16,.05);bong_(g,p);for(let i=0;i<8;i++){K(g,box(-.32,-7.95+i*2,.64,2,.04),'#c9d0d5',.8);for(let j=0;j<4;j++)num(g,0,-7.7+i*2+j*.5,'#c9d0d5',.16)}dau2(g)};
VE.dai_phan_cach_rao_sat=g=>{const p=box(-.32,-7.95,.64,16,.05);bong_(g,p);K(g,p,'#59626b',.8);K(g,box(-.07,-7.3,.14,14.7,.02),W,.35);for(let i=0;i<10;i++)num(g,0,-6.8+i*1.52,W,.18);dau2(g)};
const boCo=(g,co=1)=>{const p=box(-1.5,-7.95,3,16,.08);bong_(g,p,.18,.22);K(g,p,'#d9dde0',1.2);luoi(g,-1.5,-7.95,3,16,7,37,'#d9dde0',.14,(x,y)=>Math.abs(x)<1.1&&Math.abs(y-.05)<7.4||Math.abs(x)<.3);K(g,box(-1.05,-7.3,2.1,14.7,.05),'#45b35c',1);if(co)luoi(g,-1.05,-7.3,2.1,14.7,4,28,'#45b35c',.16);dau2(g)};
VE.dai_phan_cach_tham_co=g=>boCo(g);VE.dai_phan_cach_cay_xanh=g=>{boCo(g);for(const y of [-5.2,-1.7,1.8,5.3])cay(g,0,y,1.15)};VE.dai_phan_cach_cay_bui=g=>{boCo(g);for(let i=0;i<9;i++)bui(g,i%2?.42:-.42,-6.4+i*1.62,.56,i%3?'#2f8f46':'#e06a9a')};

/* ---- đèn tín hiệu ---- */
const TL={d:'#ff3333',v:'#ffd21f',x:'#27e36b'};
const vo=(g,x,y,w,h)=>{const p=box(x,y,w,h,.1);bong_(g,p,.1,.13);K(g,p,'#343b43',1.5)};
const bong=(g,x,y,c,on,r=.5)=>{if(on==1)for(const [q,a] of [[1.55,.16],[1.3,.24]]){g.globalAlpha=a;fill(g,ell(x,y,r*q,r*q),c)}g.globalAlpha=1;K(g,ell(x,y,r*1.14,r*1.14),'#20252b',.6);num(g,x,y,on?c:mix(c,'#20252b',.74),r*.88);if(on)fill(g,ell(x-r*.28,y-r*.32,r*.2,r*.13),'#ffffff')};
const so=(g,n,x,y,w,h,c)=>{vo(g,x-w/2,y-h/2,w,h);const p=box(x-w/2+.18,y-h/2+.18,w-.36,h-.36,.05);fill(g,p,'#0f1317');edge(g,p,c,.07);txt(g,n,x,y-.02,h*.8,c)};
const doc3=g=>{vo(g,-.82,-2.28,1.64,4.56);bong(g,0,-1.45,TL.d,1);bong(g,0,0,TL.v);bong(g,0,1.45,TL.x)};
VE.den_3_mau_doc=g=>{doc3(g);so(g,'15',0,-3.6,2.8,2.35,TL.d)};VE.den_3_mau_ngang=g=>{vo(g,-2.28,-.82,4.56,1.64);bong(g,-1.45,0,TL.d);bong(g,0,0,TL.v);bong(g,1.45,0,TL.x,1);so(g,'10',0,-2.13,2.8,2.35,TL.x)};
VE.den_co_mui_ten=g=>{doc3(g);so(g,'15',0,-3.6,2.8,2.35,TL.d);vo(g,1,.62,1.66,1.66);fill(g,box(1.17,.79,1.32,1.32,.05),'#0f1317');g.strokeStyle=TL.x;g.lineWidth=.24;g.lineCap='butt';g.lineJoin='miter';g.beginPath();g.moveTo(1.5,2);g.lineTo(1.5,1.3);g.lineTo(1.93,1.3);g.stroke();fill(g,shape([[1.9,.88],[2.42,1.3],[1.9,1.72]],.01),TL.x);so(g,'10',1.92,-.38,2,1.7,TL.x)};
VE.den_2_mau=g=>{vo(g,-.82,-1.55,1.64,3.1);bong(g,0,-.73,TL.d);bong(g,0,.73,TL.x,1);so(g,'10',0,-2.88,2.8,2.35,TL.x)};
VE.den_vang_nhay=g=>{for(const [r,a] of [[1.38,.2],[1.2,.3]]){g.globalAlpha=a;fill(g,ell(0,0,r,r),'#ffc400')}g.globalAlpha=1;vo(g,-.92,-.92,1.84,1.84);for(const x of [-.72,.72])for(const y of [-.72,.72])num(g,x,y,'#343b43',.11);bong(g,0,0,TL.v,2,.64)};
const hinh=(g,x,y,c,di)=>{const L=(P,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();P.forEach((q,i)=>g[i?'lineTo':'moveTo'](x+q[0],y+q[1]));g.stroke()};fill(g,ell(x,y-.48,.15,.15),c);L([[0,-.22],[0,.12]],.22);if(di){L([[0,.12],[.26,.54]],.14);L([[0,.12],[-.12,.34],[-.32,.54]],.14);L([[.02,-.24],[.24,-.06],[.38,-.12]],.1);L([[-.02,-.24],[-.24,-.12],[-.34,.1]],.1)}else for(const q of [-1,1]){L([[q*.08,.1],[q*.09,.54]],.14);L([[q*.14,-.24],[q*.24,.14]],.1)}};
VE.den_nguoi_di_bo=g=>{vo(g,-.85,-1.62,1.7,3.24);for(const y of [-.78,.78])fill(g,box(-.66,y-.69,1.32,1.38,.05),'#0f1317');hinh(g,0,-.78,mix(TL.d,'#20252b',.7));hinh(g,0,.78,TL.x,1);so(g,'10',0,-2.93,2.8,2.35,TL.x)};
/* ---- giá long môn ---- */
VE.gia_long_mon=g=>{bong_(g,box(-7,-.1,14,.7,.05),.3,.5);for(const k of [-1,1])bong_(g,ell(k*7.15,.22,.62,.62),.28,.4);for(const x of [-4.5,-1.25,3.45])for(const d of [-.6,.6])K(g,box(x+d-.09,-.9,.18,1,.02),'#8c969f',.5);for(const k of [-1,1])K(g,box(k*6.75-.16,.4,.32,1,.03),'#8c969f',.6);
 for(let i=0;i<7;i++){K(g,box(-7+i*2,-.1,2,.66,.03),'#aab3ba',.8);for(let j=0;j<4;j++)num(g,-6.75+i*2+j*.5,.23,'#aab3ba',.16)}for(const k of [-1,1]){K(g,box(k*7.15-.62,-.4,1.24,1.24,.06),'#59626b',1);num(g,k*7.15,.22,'#8c969f',.36)}
 const bien=(x,w,c,v)=>{const p=box(x,-4,w,3.35,.08);bong_(g,p,.2,.24);K(g,p,c,.9);edge(g,box(x+.18,-3.82,w-.36,2.99,.05),v,.09)},B='#1f63d0',Wt='#ffffff';bien(-5.95,2.9,B,Wt);bien(-2.7,2.9,B,Wt);bien(.6,5.75,'#ffb71c',BLK);
 muiTen(g,-4.5,-2.97,1.3,.95,0);g.save();g.translate(-4.5,-1.5);fill(g,shape([[-.44,-.45],[.44,-.45],[.62,.02],[-.62,.02]],.06),Wt);fill(g,box(-.75,-.05,1.5,.46,.1),Wt);for(const q of [-1,1])fill(g,box(q*.52-.15,.3,.3,.28,.04),Wt);fill(g,shape([[-.34,-.34],[.34,-.34],[.44,-.05],[-.44,-.05]],.03),B);for(const q of [-1,1])fill(g,ell(q*.52,.17,.1,.1),B);g.restore();
 fill(g,shape([[-1.6,-2.3],[-1.6,-3.1],[-1.88,-3.1],[-1.48,-3.65],[-1.08,-3.1],[-1.36,-3.1],[-1.36,-2.3]],.01),Wt);fill(g,shape([[-1.4,-2.62],[-.82,-2.62],[-.82,-2.34],[-.32,-2.75],[-.82,-3.16],[-.82,-2.86],[-1.4,-2.86]],.01),Wt);
 const L=(y,P,w)=>{g.strokeStyle=Wt;g.lineCap='round';g.lineJoin='round';g.lineWidth=w;g.beginPath();P.forEach((q,i)=>g[i?'lineTo':'moveTo'](-1.25+q[0],y+q[1]));g.stroke()},V=(y,r,w,d)=>{for(const q of [-d,d]){g.strokeStyle=Wt;g.lineWidth=w;g.beginPath();g.arc(-1.25+q,y+.1,r,0,7);g.stroke()}};
 V(-1.93,.16,.12,.46);L(-1.93,[[-.46,-.1],[-.1,-.1],[.06,.08],[.24,.06],[.36,-.28]],.15);L(-1.93,[[.24,-.3],[.4,-.3]],.08);V(-1.25,.2,.07,.44);L(-1.25,[[-.44,.1],[-.16,-.2],[.26,-.2],[0,.1],[-.44,.1]],.065);L(-1.25,[[.44,.1],[.23,-.32],[.4,-.34]],.065);L(-1.25,[[0,.1],[-.19,-.28]],.065);L(-1.25,[[-.28,-.28],[-.1,-.28]],.07);
 txt(g,'GIỮ KHOẢNG CÁCH',3.475,-2.8,.78,BLK,{sx:.66});txt(g,'AN TOÀN',3.475,-1.75,.95,BLK)};
})();
