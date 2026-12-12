/* Bộ 7 · Điểm ảnh: mọi model quy về lưới ô vuông, ít màu, viền 1 ô. Nạp sau dan_du.js (chạy bằng xuat_du_2.js 7). */
(()=>{
const s='pixel',I='#1a1730',GL='#2c4a86',RED='#e8403a',WHITE='#f0f0f8',YEL='#f8c030',BLUE='#3888e8',GRN='#38a860',PUR='#e868a8',CURB='#f0e4d0';
const K=(g,p,c,k=1,ink=1)=>RENDER.pixel(g,p,c,{k,ink});
const hard=(g,p,x=.2,y=.2)=>{g.save();g.translate(x,y);fill(g,p,'#0b0e2066');g.restore()};

/* ---- lưới điểm ảnh sạch: vẽ ở cỡ lớn rồi mỗi ô chọn MÀU CHIẾM ĐA SỐ (không pha trộn ở rìa như thu nhỏ thường).
   Chữ xếp hàng riêng, vẽ sau bằng ô nhỏ hơn để còn đọc được dấu tiếng Việt. ---- */
const SS=8;let CHU=null,GOC=null,O1=.1;
function pix(g,box,ppm,fn){const [x0,y0,x1,y1]=box,X=Math.ceil(Math.max(-x0,x1)*ppm),Y=Math.ceil(Math.max(-y0,y1)*ppm),W=2*X,H=2*Y,c=document.createElement('canvas');c.width=W*SS;c.height=H*SS;
 const q=c.getContext('2d',{willReadFrequently:true}),pr=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'lineWidth');
 Object.defineProperty(q,'lineWidth',{get(){return pr.get.call(q)},set(v){const m=q.getTransform(),k=Math.hypot(m.a,m.b);pr.set.call(q,Math.max(v,.98*SS/k))}}); // nét mảnh nhất = 1 ô
 q.scale(SS*ppm,SS*ppm);q.translate(X/ppm,Y/ppm);GOC=q.getTransform().inverse();CHU=[];O1=1/ppm;PIXD++;try{fn(q)}finally{PIXD--}const chu=CHU;CHU=null;
 const D=q.getImageData(0,0,c.width,c.height).data,o=document.createElement('canvas');o.width=W;o.height=H;const og=o.getContext('2d'),im=og.createImageData(W,H),O=im.data,inkKey=0x1a1730;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const M=new Map();for(let v=0;v<SS;v++)for(let u=0;u<SS;u++){const n=((y*SS+v)*c.width+x*SS+u)*4,A=D[n+3],k=A<50?-1:A<215?-2:(D[n]<<16|D[n+1]<<8|D[n+2]);M.set(k,(M.get(k)||0)+(k==inkKey?1.25:1))}
  let b=-1,m=0;for(const [k,v] of M)if(v>m){m=v;b=k}const n=(y*W+x)*4;if(b==-1)continue;if(b==-2){O[n]=16;O[n+1]=14;O[n+2]=40;O[n+3]=105;continue}O[n]=b>>16;O[n+1]=b>>8&255;O[n+2]=b&255;O[n+3]=255}
 og.putImageData(im,0,0);g.save();g.imageSmoothingEnabled=false;g.drawImage(o,-X/ppm,-Y/ppm,W/ppm,H/ppm);for(const f of chu)f(g);g.restore()}
const chuPix=(g,t,sz,c,ink,sx)=>{const n=22,m=document.createElement('canvas'),q=m.getContext('2d'),ft=`800 ${n}px "Segoe UI",Arial,sans-serif`;q.font=ft;const w=Math.ceil(q.measureText(t).width)+6,h=n+12;m.width=w;m.height=h;q.font=ft;q.textAlign='center';q.textBaseline='middle';
 q.fillStyle='#fff';q.fillText(t,w/2,h/2+1);const d=q.getImageData(0,0,w,h),D=d.data,on=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&S[y*w+x],S=new Uint8Array(w*h);for(let i=0;i<w*h;i++)S[i]=D[i*4+3]>118?1:0;q.clearRect(0,0,w,h);
 if(ink){q.fillStyle=I;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(on(x,y))q.fillRect(x-1,y-1,3,3)}q.fillStyle=c;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(on(x,y))q.fillRect(x,y,1,1);
 const k=sz/n;g.save();g.scale(sx,1);g.drawImage(m,-w/2*k,-h/2*k,w*k,h*k);g.restore()};
const txt=(g,t,x,y,sz,c,o={})=>{const m=GOC.multiply(g.getTransform());CHU.push(G=>{G.save();G.transform(m.a,m.b,m.c,m.d,m.e,m.f);G.translate(x,y);G.rotate(o.r||0);chuPix(G,t,sz,c,o.ink,o.sx||1);G.restore()})};
const SO3={0:'111101101101111',1:'010110010010111',5:'111100111001111'};
const soPix=(g,t,x,y,e,c)=>{const w=(t.length*4-1)*e,R=v=>Math.round(v*10)/10;x=R(x-w/2)+w/2;y=R(y-2.5*e)+2.5*e;[...t].forEach((d,i)=>[...SO3[d]].forEach((b,n)=>{if(b=='1'){g.fillStyle=c;g.fillRect(x-w/2+(i*4+n%3)*e,y-2.5*e+(n/3|0)*e,e,e)}}))};
const o_=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};

// cabin hẹp lại một ô mỗi bên để hông xe còn thấy màu sơn
Object.assign(CAR.pixel,{can:[[0,-.44],[.54,-.44],[.68,-.3],[.68,.5],[.56,.68],[0,.68]],roof:[[0,-.14],[.5,-.14],[.5,.4],[0,.4]],A:[[.6,-.34],[.46,-.14]],C:[[.56,.58],[.44,.4]],pw:.11});
/* ---- viền mực đúng 1 ô, nằm TRONG khối nên màu thân không bị viền nuốt ---- */
const vien=(g,p,c=I,n=1)=>{const m=g.getTransform(),k=Math.hypot(m.a,m.b)*O1/(SS);g.save();g.clip(p);edge(g,p,c,2.05*n*O1/k);g.restore()};
RENDER.pixel=(g,p,c,o={})=>{const k=o.k||1;fill(g,p,c);crescent(g,p,-.2*k,-.12*k,mix(c,'#2a1f55',.34));crescent(g,p,.12*k,.12*k,sh(c,.42));if((o.ink??1)>.05)vien(g,p)};
tyre=(g,_,x,y,w,h,a=0)=>{if(w>.25){w+=.1;x+=Math.sign(x)*.06}g.save();g.translate(x,y);g.rotate(a);fill(g,box(-w/2,-h/2,w,h,.04),I);if(w>.15){o_(g,-w/2+.05,-h/2+.1,w-.1,h-.2,'#3d4468');for(let i=-h/2+.2;i<h/2-.1;i+=.2)o_(g,-w/2+.05,i,w-.1,.07,I)}g.restore()};
mirrors=(g,_,w,y,col)=>{y=Math.round(y*10)/10;for(const k of [-1,1]){const r=(x,W,yy,H,c)=>o_(g,k>0?x:-x-W,yy,W,H,c),X=Math.round(w*5)/10;r(X-.1,.4,y-.1,.3,I);r(X,.2,y,.1,col==I?'#5a6088':col)}};
const head0=head;head=(g,s_,y,kind,R=.21)=>{if(kind!='nonla')return head0(g,s_,y,kind,R);const D=r=>ell(0,y,r,r);fill(g,D(.4),I);fill(g,D(.36),'#b88a40');fill(g,D(.31),'#f0d490');for(let i=0;i<4;i++){g.save();g.translate(0,y);g.rotate(i*Math.PI/4);o_(g,-.022,-.3,.044,.6,'#d8b468');g.restore()}fill(g,D(.17),'#f8e8b8');fill(g,D(.07),'#a87830')};

/* ---- đèn xe, xi nhan bằng ô vuông đặc, không loang ---- */
lampsOf=(g,_,w,l,o={})=>{const X=w/2,Y=l/2;for(const k of [-1,1]){const r=(x,y,W,H,c)=>o_(g,k>0?x:-x-W,y,W,H,c);r(X-.75,-Y+.1,.5,.1,'#fff8c8');r(X-.65,-Y+.2,.5,.1,'#ffe070');r(X-.45,-Y+.3,.3,.1,'#f0b840');
  if(o.brake){r(X-.85,Y-.4,.85,.5,'#ff8a5a');r(X-.75,Y+.1,.6,.1,'#ff8a5a');r(X-.75,Y-.3,.65,.3,'#ff2a2a');r(X-.6,Y-.2,.4,.1,'#ffffff')}else{r(X-.65,Y-.3,.5,.2,'#d02838');r(X-.65,Y-.3,.5,.1,'#ff6058')}}};
const car1=car;car=(g,s_,w,l,col,a=0,o={})=>{car1(g,s_,w,l,col,a,{...o,blink:0});const y=-l/2;o_(g,-.4,y+.1,.8,.1,sh(col,.3));o_(g,-.4,y+.2,.8,.1,I);o_(g,-.4,y+.3,.8,.1,col);if(o.blink)blink(g,w,l,o.blink)};
blink=(g,w,l,S)=>{for(const k of S)for(const q of [-1,1]){const x=k*.95,y=q*2;for(const [a,b,c] of [[.4,.1,'#ff9800'],[.1,.4,'#ff9800'],[.3,.2,'#ff9800'],[.2,.3,'#ff9800'],[.2,.2,'#ffc820'],[.1,.1,'#fff6c0']])o_(g,x-a+(k>0?.05:-.05),y-b,a*2,b*2,c)}};
const ln2=(g,x,y,X,Y,w,c,d=.1)=>{ln(g,x,y,X,Y,w+d,I);ln(g,x,y,X,Y,w,c)};
const flat=(g,x,y,X,Y,w,c,dash)=>{g.save();g.setLineDash(dash||[]);g.lineCap='butt';g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();g.restore()};
const put=(g,x,y,r,f,k=1)=>{g.save();g.translate(x,y);g.rotate(r*Math.PI/180);g.scale(k,k);f(g);g.restore()};

/* ---- thanh đèn ưu tiên: tắt thì kính sẫm, bật thì sáng rực có tia kiểu truyện tranh ---- */
let sang=false;
lightbar=function(g,_,y,w,c2='#2f63f0'){y=Math.round(y*10)/10;const X=.6;o_(g,-X-.1,y-.2,1.4,.4,I);const nen=c2=='#f0312f';
 for(const k of [-1,1]){const c=k<0?'#ff3030':nen?'#ff3030':'#3070ff',r=(x,yy,W,H,q)=>o_(g,k>0?x:-x-W,yy,W,H,q);
  if(sang){const v=nen?'#ffb478':k<0?'#ff9a8a':'#90c0ff';r(.2,y-.4,.4,.2,v);r(.2,y+.2,.4,.2,v);r(.7,y-.1,.2,.2,v);r(.8,y-.4,.1,.1,v);r(.8,y+.3,.1,.1,v);r(0,y-.1,X,.2,c);r(.2,y-.1,.2,.1,'#ffffff')}else{r(0,y-.1,X,.2,mix(c,I,.6));r(.1,y-.1,.2,.1,mix(c,I,.35))}}};
const bat=f=>g=>{sang=true;try{f(g)}finally{sang=false}};

/* ---- xe công an: sọc xanh ôm theo hông xe ---- */
function congAn(g){const w=1.9,l=4.6,c='#1f53b5',B=sym(CAR.pixel.body,w,l);car(g,s,w,l,WHITE);
 g.save();g.clip(B);g.beginPath();g.rect(-2,-l*.02,4,l*.31);g.clip();edge(g,B,c,.3);g.restore();edge(g,B,I,.085);
 o_(g,-.6,-1.85,1.2,.4,c);txt(g,'CSGT',0,-1.65,.34,'#ffffff');
 const r=box(-.44,l*.385,.88,.17,.06);fill(g,r,c);lightbar(g,s,l*.04,w*.6)}
VE.xe_cong_an=congAn;VE.xe_cong_an_bat_den=bat(congAn);
VE.xe_cuu_thuong_bat_den=bat(VE.xe_cuu_thuong);VE.xe_cuu_hoa_bat_den=bat(VE.xe_cuu_hoa);

/* ---- container ---- */
const banh=(g,ys,x=1.06,a=0)=>{for(const y of ys)for(const k of [-1,1])tyre(g,s,k*x,y,.38,.95,a)};
function thung(g,L,c,axles){ // gốc = chốt kéo, thùng từ -1 tới L-1
 const y0=-1,y1=L-1,B=box(-1.22,y0,2.44,L,.07);hard(g,B);banh(g,axles,1.1);
 K(g,B,c);for(let y=y0+.42;y<y1-.3;y+=.42){flat(g,-1.02,y,1.02,y,.11,mix(c,'#2b2a6b',.34));flat(g,-1.02,y+.09,.9,y+.09,.05,sh(c,.45))}
 for(const k of [-1,1])flat(g,k*1.07,y0+.1,k*1.07,y1-.1,.06,I);
 for(const k of [-1,1])for(const y of [y0+.03,y1-.27]){const q=box(k*1.07-.15,y,.3,.24,.03);fill(g,q,sh(c,-.35));edge(g,q,I,.05)}
 for(const k of [-1,1]){const q=box(k*.78-.26,y1-.12,.52,.17,.04);fill(g,q,'#ff3b3b');edge(g,q,I,.05)}}
function khung(g,a=0){banh(g,[-2.05],1.02,a);const p=box(-.52,-1,1.04,4.05,.08);K(g,p,'#23294a',.5,.9);banh(g,[1.35,2.45],1.06);const m=ell(0,1.5,.5,.5);K(g,m,'#8b93b5',.5,.7);flat(g,0,1.5,0,2,.14,I)}
const ong=(g,y0)=>{for(const k of [-1,1])g.beginPath(),g.lineCap='round',ln2(g,k*.22,y0,k*.3,.55,.05,k<0?'#ff3b3b':'#2f86f0',.06)}; // dây hơi nối hai khoang
function dauBang(g,c,a=0){const w=2.34,y=-3.08,p=box(-w/2,y,w,2.3,.3);mirrors(g,s,w,y+.55,I,.3);K(g,p,c);windscreen(g,s,w,y+.18);K(g,box(-w*.39,y+.86,w*.78,1.26,.2),sh(c,.12),.7,.75);
 const n=shape([[-.62,y+1.72],[.62,y+1.72],[.78,y+2.02],[-.78,y+2.02]],.05);K(g,n,c,.4,.7);for(const k of [-1,1]){const f=box(k*w*.33-.2,y+.03,.4,.14,.06);fill(g,f,'#fff6b8');edge(g,f,I,.05)}fill(g,shape([[-.7,y+1.02],[-.56,y+1.02],[-.56,y+1.5],[-.7,y+1.58]],.03),sh(c,.6))}
function dauMy(g,c,a=0){const y=-3.08;
 for(const k of [-1,1]){const f=box(k*.98-.2,-2.72,.4,1.3,.18);K(g,f,c,.5,.8)} // chắn bùn
 const ca=box(-1.14,-1.25,2.28,1.3,.14),nap=shape([[-.62,y],[.62,y],[.84,y+.3],[.95,-1.2],[-.95,-1.2],[-.84,y+.3]],.14);mirrors(g,s,2.2,-1.02,I,.3);
 K(g,nap,c,.9);for(const k of [-1,1])ln(g,k*.46,y+.35,k*.6,-1.5,.055,I);fill(g,shape([[-.36,y+.45],[-.22,y+.45],[-.3,-1.65],[-.46,-1.65]],.03),sh(c,.55));
 const gr=box(-.5,y+.02,1,.19,.05);fill(g,gr,'#dfe4f2');edge(g,gr,I,.06);for(let i=-3;i<=3;i++)flat(g,i*.13,y+.04,i*.13,y+.19,.035,I);
 for(const k of [-1,1]){const f=ell(k*.88,-2.72,.15,.11);fill(g,f,'#fff6b8');edge(g,f,I,.05)}
 K(g,ca,c,.9);glass(g,s,shape([[-1,-1.18],[0,-1.36],[1,-1.18],[.9,-.82],[0,-.95],[-.9,-.82]],.06));K(g,box(-.88,-.72,1.76,.66,.1),sh(c,.12),.6,.7);
 for(let i=-2;i<=2;i++){const q=ell(i*.3,-.6,.05,.05);fill(g,q,'#ffd04a')}
 for(const k of [-1,1]){const q=ell(k*1.14,-.12,.17,.17);K(g,q,'#e8ecf7',.4,.75);fill(g,ell(k*1.14,-.12,.07,.07),I)}} // ống xả
const cont=(L,c,ax,dau,cd)=>g=>{hard(g,box(-1.15,-3.05,2.3,4,.3));khung(g);dau(g,cd);ong(g,dau==dauMy?.05:-.75);g.save();g.translate(0,1.5);thung(g,L,c,ax);g.restore()};
VE.container_dau_bang_40=cont(12.3,'#ff7a35',[7.6,8.8,10],dauBang,BLUE);
VE.container_dau_bang_20=cont(6.85,GRN,[3.9,5],dauBang,RED);
VE.container_dau_my_40=cont(12.3,'#e9edf7',[7.9,9.1,10.3],dauMy,RED);
VE.container_dau_my_re=g=>{hard(g,box(-1.15,-3.05,2.3,4,.3));khung(g,.5);ong(g,.05);g.save();g.translate(0,1.5);g.rotate(-.607);thung(g,6.9,'#e9edf7',[3.8,4.9]);g.restore();dauMy(g,RED)};

/* ---- xe quân sự ---- */
VE.xe_quan_su=g=>{const c='#6f8a3c',l=6.8,bw=2.4*.94,yb=-l/2+1.93,hb=l-1.93;truck(g,s,2.4,l,c,0,{cargo:c});const B=box(-bw/2,yb,bw,hb,.07);
 g.save();g.clip(B);for(const [x,y,r,q] of [[-.75,.1,.55,0],[.6,.75,.6,1],[-.3,1.7,.6,0],[.85,2.3,.45,0],[-.95,2.85,.5,1],[.2,-.75,.55,1],[1,-.5,.4,0],[-.8,-1.2,.4,1]])fill(g,shape([[x-r,y],[x-r*.4,y-r*.55],[x+r*.5,y-r*.4],[x+r,y+r*.1],[x+r*.3,y+r*.55],[x-r*.5,y+r*.45]]),q?'#4c6330':'#a8b45c');g.restore();
 for(let i=1;i<5;i++){const y=yb+hb*i/5;flat(g,-bw/2+.06,y,bw/2-.06,y,.08,'#33432a')}edge(g,B,I,.085);
 for(const k of [-1,1])fill(g,box(k*bw*.36-.2,l/2-.17,.4,.12,.05),'#ff3b3b');
 const t=ell(0,-2.2,.36,.36);fill(g,t,'#2a2f45');edge(g,t,I,.07);K(g,ell(0,-2.2,.17,.17),'#a8b45c',.4,.6);
 g.save();g.translate(0,1);const st=shape([...Array(10)].map((_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?.2:.48;return [Math.cos(a)*r,Math.sin(a)*r]}),0);edge(g,st,I,.14);fill(g,st,'#ffd23f');g.restore()};

/* ---- mở cửa ---- */
VE.o_to_mo_cua=g=>{car(g,s,1.9,4.4,RED);const o=box(-.86,-.42,.2,1.02,.07);fill(g,o,'#2a2f45');edge(g,o,I,.06);const gh=box(-.8,.02,.24,.46,.08);K(g,gh,'#8b93b5',.3,.6);
 g.save();g.translate(-.9,-.42);g.rotate(2.78);const d=box(-.03,-.2,1.2,.4,.06);hard(g,d,-.16,-.1);K(g,d,RED,.35,.9);o_(g,.3,-.07,.7,.16,'#8fb7f2');g.restore()};

/* ---- hai bánh, người ---- */
VE.xe_may_nga=g=>{g.save();g.rotate(.5);g.scale(.9,.9);hard(g,box(-.28,-.95,.56,1.9,.25));
 for(const y of [.72,-.72]){const e=ell(y>0?-.06:.02,y,.2,.31);fill(g,e,'#14181d');edge(g,e,I,.07);const h=ell(y>0?-.06:.02,y,.1,.18);fill(g,h,'#8b93b5');edge(g,h,I,.04)}
 limb(g,s,[[-.02,-.5],[.36,-.36],[.5,-.16]],.07,'#2a2f45');limb(g,s,[[.06,.2],[.3,.34]],.06,'#8b93b5');
 const B=shape([[.02,-.72],[.17,-.5],[.16,-.2],[.27,.16],[.2,.6],[.02,.86],[-.16,.66],[-.2,.2],[-.16,-.2],[-.15,-.55]]);K(g,B,GRN,.6,.75);const y=shape([[-.1,.1],[.07,.12],[.08,.55],[-.04,.64],[-.12,.5]]);fill(g,y,'#2c333b');edge(g,y,I,.045);const f=ell(.03,-.6,.08,.06);fill(g,f,'#fff6b8');edge(g,f,I,.035);g.restore();
 for(const [x,y,X,Y] of [[.62,.12,.82,.3],[.5,.3,.62,.54],[.78,-.02,1.02,.08]])ln(g,x,y,X,Y,.045,'#ffffff'); // vệt va đập
 g.save();g.translate(1.22,-.72);g.rotate(.95);hard(g,ell(0,0,.28,.4),.1,.06);const P='#39445a',S='#3f8fd0';
 limb(g,s,[[-.1,.3],[-.22,.62],[-.1,.88]],.15,P);limb(g,s,[[.1,.3],[.2,.68],[.34,.9]],.15,P);for(const [x,y] of [[-.06,.94],[.39,.95]]){const b=ell(x,y,.09,.1);fill(g,b,'#222a33');edge(g,b,I,.035)}
 limb(g,s,[[-.2,-.14],[-.46,-.2],[-.6,-.42]],.12,S);limb(g,s,[[.2,-.14],[.46,.02],[.62,.22]],.12,S);for(const [x,y] of [[-.62,-.46],[.65,.26]]){const b=ell(x,y,.07,.07);fill(g,b,SKIN);edge(g,b,I,.035)}
 K(g,ell(0,.06,.27,.36),S,.6,.75);head(g,s,-.46,'#f4f5f6',.2);g.restore()};
// xe đạp bánh mảnh, thấy rõ khung và bàn đạp
function xeDap(g,col,sc,kieu){for(const y of [.53,-.57]){const b=box(-.05,y-.31,.1,.62,.05);edge(g,b,I,.07);fill(g,b,'#2a2f45')}
 limb(g,s,[[0,-.36],[0,.5]],.07,col);limb(g,s,[[-.17,.16],[.17,.04]],.04,'#8b93b5');limb(g,s,[[-.32,-.28],[0,-.37],[.32,-.28]],.05,'#cdd5ee');
 for(const k of [-1,1]){limb(g,s,[[k*.1,.36],[k*.17,.1+k*-.06]],.13,'#39445a');limb(g,s,[[k*.2,.2],[k*.32,0],[k*.3,-.26]],.1,sc);const h=ell(k*.3,-.28,.06,.06);fill(g,h,SKIN);edge(g,h,I,.03)}
 torso(g,s,.24,.52,.32,sc);head(g,s,.1,kieu,.18)}
VE.xe_dap_mu_bao_hiem=g=>xeDap(g,BLUE,GRN,'#f4f5f6');VE.xe_dap_non_la=g=>xeDap(g,RED,BLUE,'nonla');
VE.xe_dap_tre_em=g=>{g.save();g.scale(.86,.86);xeDap(g,YEL,RED,'hair');K(g,box(-.15,.28,.3,.26,.08),BLUE,.4,.6);g.restore()};
VE.nguoi_di_bo_tre_em=g=>{g.save();g.scale(.82,.82);ped(g,s,RED);K(g,box(-.17,.06,.34,.26,.09),YEL,.4,.65);head(g,s,-.05,'hair',.18);g.restore()};

/* ---- cây, nhà ---- */
const cay=(g,x,y,R)=>{const T=[[0,-.5],[.5,-.2],[.42,.42],[-.1,.55],[-.52,.18],[-.42,-.36]],B=(r,d,c,e=0)=>{for(const [a,b] of T)fill(g,ell(x+a*R+d,y+b*R+d,r*R+e,r*R+e),c);fill(g,ell(x+d,y+d,.5*R+e,.5*R+e),c)};
 B(.48,.18,'#0b0e2066');B(.48,0,I,0);B(.48,0,'#1f7048',-1.1*O1);for(const [a,b] of T)fill(g,ell(x+a*R-.1*R,y+b*R-.1*R,.3*R,.3*R),'#38a05a');fill(g,ell(x-.08*R,y-.08*R,.38*R,.38*R),'#38a05a');for(const [a,b,r] of [[-.45,-.45,.17],[-.1,-.62,.13],[.3,-.3,.15],[-.55,.06,.12],[-.12,-.1,.18],[.22,.3,.11]])fill(g,ell(x+a*R,y+b*R,r*R,r*R),'#8cd468')};
VE.cay=g=>cay(g,0,0,1.75);
function bui(g,x,y,r){const p=shape([...Array(12)].map((_,i)=>{const a=i*Math.PI/6,q=r*(i%2?.88:1.08);return [x+Math.cos(a)*q,y+Math.sin(a)*q]}));hard(g,p,.1,.12);K(g,p,'#35b56c',r*.9,.8);fill(g,ell(x-r*.3,y-r*.3,r*.24,r*.24),'#8fe08a')}
function maiNgoi(g,c,hip){const w=4.5,h=5.9,p=box(-w/2,-h/2,w,h,.12);hard(g,p,.18,.2);fill(g,p,c);g.save();g.clip(p);const t=hip?1.5:0;
 g.fillStyle=mix(c,'#2b2a6b',.3);g.beginPath();g.moveTo(0,-h/2+t);g.lineTo(w/2,-h/2);g.lineTo(w/2,h/2);g.lineTo(0,h/2-t);g.fill();
 if(hip){g.fillStyle=sh(c,.3);g.beginPath();g.moveTo(-w/2,-h/2);g.lineTo(w/2,-h/2);g.lineTo(0,-h/2+t);g.fill();g.fillStyle=mix(c,'#2b2a6b',.45);g.beginPath();g.moveTo(-w/2,h/2);g.lineTo(w/2,h/2);g.lineTo(0,h/2-t);g.fill()}
 for(let i=1;i<4;i++)for(const k of [-1,1]){const x=k*i*w/8,q=hip?t*(i/4):0;flat(g,x,-h/2+t-q+.1,x,h/2-t+q-.1,.05,'#1a173066')}
 for(let y=-h/2+.7,n=0;y<h/2-.3;y+=.6,n++)for(const k of [-1,1])for(let i=0;i<4;i++)if((n*3+i*5+(k>0?2:0))%4==0&&(!hip||Math.abs(y)<h/2-t*1.1))fill(g,box(k*(i+.5)*w/8-.17,y,.34,.1,.05),k<0?sh(c,.45):sh(c,.08));
 g.restore();if(hip)for(const k of [-1,1])for(const q of [-1,1])ln(g,0,q*(h/2-t),k*w/2,q*h/2,.1,I);ln2(g,0,-h/2+t+(hip?0:.1),0,h/2-t-(hip?0:.1),.16,sh(c,.4),.13);vien(g,p)}
const dieuHoa=(g,x,y,k=1)=>{const e=O1,X=Math.round(x/e)*e,Y=Math.round(y/e)*e,r=(a,b,w,h,c)=>o_(g,X+a*e,Y+b*e,w*e,h*e,c);r(-4,-3,10,8,'#0b0e2066');r(-5,-4,10,8,I);r(-4,-3,8,6,'#f0f0f8');r(-4,2,8,1,'#b8b8d0');r(-1,-2,4,4,'#4a5078');r(0,-2,2,4,'#a8b0d0');r(-1,-1,4,2,'#a8b0d0');r(0,-1,2,2,'#4a5078');r(-3,-2,1,4,'#8890b0')};
const bonNuoc=(g,x,y,r)=>{const p=ell(x,y,r,r);hard(g,p,.22,.26);K(g,p,'#cfdcf2',r*1.1,.9);const q=ell(x-r*.1,y-r*.1,r*.45,r*.45);K(g,q,'#f2f6ff',r*.5,.6)};
const pin=(g,x,y,w,h)=>{const p=box(x,y,w,h,.06);hard(g,p,.12,.16);fill(g,p,'#2456b8');g.save();g.clip(p);ln(g,x+w*.1,y+h,x+w*.45,y,.3,'#5f9bf0');g.restore();for(let i=1;i<4;i++)flat(g,x+w*i/4,y,x+w*i/4,y+h,.05,'#d6e6ff');flat(g,x,y+h/2,x+w,y+h/2,.05,'#d6e6ff');edge(g,p,I,.085)};
VE.nha_nho_1=g=>{maiNgoi(g,'#f0593a',false);o_(g,.875,-1.75,.875,.875,'#0b0e2066');o_(g,.75,-1.875,.875,.875,I);o_(g,.875,-1.75,.625,.625,'#ffd9a8');o_(g,1,-1.625,.375,.375,I)};
VE.nha_nho_2=g=>{const p=box(-2.25,-2.95,4.5,5.9,.14);hard(g,p,.18,.2);K(g,p,'#4fa3e8',1,1.2);const f=box(-1.9,-2.6,3.8,5.2,.08);fill(g,f,'#a9d6fb');crescent(g,f,.2,.22,'#6f9fd6');edge(g,f,I,.07);bonNuoc(g,-.75,-1.35,.68);dieuHoa(g,.95,-1.75,.85);for(let i=0;i<3;i++)bui(g,-1.15+i*1.05,1.85,.4);const c=box(.3,-.45,1.2,1.15,.06);K(g,c,'#ffd23f',.6,.8)};
VE.nha_nho_3=g=>maiNgoi(g,'#d63a6a',true);
VE.nha_nho_4=g=>{const w=4.5,h=5.9,p=box(-w/2,-h/2,w,h,.1),c='#b9c2dc';hard(g,p,.18,.2);fill(g,p,c);g.save();g.clip(p);for(let x=-w/2+.2;x<w/2;x+=.45){g.fillStyle=mix(c,'#2b2a6b',.22);g.fillRect(x,-h/2,.2,h);g.fillStyle='#ffffffaa';g.fillRect(x-.09,-h/2,.05,h)}g.restore();ln2(g,-w/2,0,w/2,0,.14,'#e4e9f7',.12);vien(g,p);const t=box(-1.4,-2.1,1,.9,.06);K(g,t,'#8fd0ff',.5,.8);dieuHoa(g,1.05,1.7,.85)};

/* ---- tòa nhà 8 x 9 ---- */
function toa(g,c,f){const p=box(-4,-4.5,8,9,.16);hard(g,p,.75,.85);K(g,p,c,1.3,1.6);const q=box(-3.45,-3.95,6.9,7.9,.08);fill(g,q,sh(c,.42));crescent(g,q,.3,.34,mix(c,'#2b2a6b',.32));edge(g,q,I,.1);
 for(let x=-3;x<3.1;x+=1.2)for(const y of [-4.22,4.22])fill(g,box(x-.3,y-.07,.6,.14,.05),sh(c,.55));for(let y=-3.4;y<3.5;y+=1.35)for(const x of [-3.72,3.72])fill(g,box(x-.07,y-.3,.14,.6,.05),sh(c,.55));f&&f(g)}
const cau=(g,x,y,c)=>{const p=box(x,y,1.9,1.6,.08);hard(g,p,.22,.26);K(g,p,c,1,1);const d=box(x+.55,y+1.1,.8,.5,.04);fill(g,d,'#3a4166');edge(g,d,I,.06)};
VE.toa_nha_1=g=>toa(g,GRN,g=>{pin(g,-2.8,-3.1,2.5,1.5);pin(g,-2.8,-1.25,2.5,1.5);bonNuoc(g,1.75,-2.2,.95);cau(g,.75,1.6,'#ffd23f');dieuHoa(g,-2,2.5);dieuHoa(g,-.6,2.5)});
VE.toa_nha_2=g=>toa(g,BLUE,g=>{bonNuoc(g,-1.8,-2.35,.95);pin(g,.35,-3.1,2.5,1.5);const p=box(-2.95,-.95,5.9,1.75,.3);hard(g,p,.18,.22);K(g,p,'#fff6dc',.8,1.2);txt(g,'PHỞ BÒ',0,-.02,1.25,'#e0322c');dieuHoa(g,-1.9,2.4);dieuHoa(g,-.4,2.4);cau(g,1,1.55,'#ffd23f')});
VE.toa_nha_3=g=>toa(g,'#ff8a4c',g=>{cau(g,-2.7,-3.1,'#8a55e0');dieuHoa(g,1.1,-2.5);dieuHoa(g,2.4,-2.5);pin(g,-2.8,1.3,2.5,1.5);bonNuoc(g,1.9,1.9,.9);for(const y of [-.95,.05])for(const x of [-2.6,-1.75])bui(g,x,y,.4);const b=box(.1,-.85,2.7,1.3,.1);K(g,b,'#ffd9a8',.8,.8)});
VE.toa_nha_mai_tron=g=>toa(g,'#e0526a',g=>{fill(g,shape([[-2.7,-1.2],[-2.2,-1.75],[-2.2,1.9],[-2.7,2.4]],.1),sh('#e0526a',.68));fill(g,shape([[-1.9,-2.05],[-1.7,-2.27],[-1.7,1.35],[-1.9,1.57]],.05),sh('#e0526a',.68))});

/* ---- cột đèn ---- */
const tay=(g,k)=>{const r=(x,y,W,H,c)=>o_(g,k>0?x:-x-W,y,W,H,c);r(0,-.125,2,.25,'#b9c2dc');r(0,.125,2,.125,I);r(0,-.25,2,.125,I);r(1.75,-.375,1.125,.75,I);r(1.875,-.25,.875,.5,'#6a7196');r(2,-.125,.625,.25,'#fff0a0');r(2,-.125,.25,.125,'#ffffff')};
const goc=g=>{K(g,ell(0,0,.36,.36),'#5a6080',.5,.9);fill(g,ell(-.04,-.04,.14,.14),'#cdd5ee')};
VE.cot_den_duong=g=>{hard(g,box(0,-.1,2.7,.2,.1),.08,.14);tay(g,1);goc(g)};
VE.cot_den_hai_can=g=>{hard(g,box(-2.7,-.1,5.4,.2,.1),.08,.14);tay(g,1);tay(g,-1);goc(g)};

/* ---- trạm xe buýt ---- */
const busIcon=(g,x,y,k)=>{g.save();g.translate(x,y);g.scale(k,k);fill(g,box(-.62,-.38,1.24,.68,.1),I);for(let i=0;i<4;i++)fill(g,box(-.54+i*.28,-.28,.22,.24,.03),'#fff');for(const q of [-.34,.34]){fill(g,ell(q,.32,.15,.15),I);fill(g,ell(q,.32,.06,.06),'#fff')}g.restore()};
VE.tram_xe_buyt=g=>{const y='#ffd23f',R=box(-1.75,-8.1,3.5,16.2,0);fill(g,R,SET.road);
 const v=box(1.75,-8.1,2.3,16.2,0);fill(g,v,SET.side);for(let i=-7;i<8;i+=1.35)flat(g,1.95,i,4.05,i,.05,'#a9a0c8');fill(g,box(1.75,-8.1,.24,16.2,0),CURB);flat(g,1.75,-8.1,1.75,8.1,.07,I);edge(g,box(-1.75,-8.1,5.8,16.2,.05),I,.09);
 flat(g,-1.45,-7.8,-1.45,7.8,.18,y,[1.4,.8]);for(const q of [-7.8,7.8])flat(g,-1.54,q,1.45,q,.18,y);g.strokeStyle=y;g.lineWidth=.18;g.lineJoin='miter';g.beginPath();for(let i=0;i<=16;i++)g[i?'lineTo':'moveTo'](i%2?.75:1.4,-7.8+i*15.6/16);g.stroke();
 txt(g,'BUS',-.38,0,1.75,y,{r:-Math.PI/2});
 const p=box(2.15,-3.7,1.65,7.4,.25);hard(g,p,.22,.28);K(g,p,BLUE,.8,1.2);const q=box(2.4,-3.45,1.15,6.9,.14);fill(g,q,'#bfe0ff');for(let i=1;i<6;i++)flat(g,2.4,-3.45+i*1.15,3.55,-3.45+i*1.15,.05,'#5a8fd0');edge(g,q,I,.06);const b=box(2.62,-2.95,.72,5.9,.12);fill(g,b,'#ffffff');edge(g,b,I,.05);txt(g,'TRẠM XE BUÝT',2.98,0,.68,'#123a86',{r:Math.PI/2});
 const n=box(2,4.35,2,2,.18);hard(g,n,.14,.18);K(g,n,'#1f63d0',.5,1);fill(g,box(2.3,4.65,1.4,1.4,.08),'#fff');busIcon(g,3,5.35,.95)};

/* ---- bãi giữ xe, lối rẽ ---- */
VE.bai_giu_xe=g=>{const N=box(-10.15,-12.1,20.2,24.2,.25);K(g,N,CURB,1.2,2);const R=box(-9.7,-11.65,19.3,23.3,.12);fill(g,R,SET.road);crescent(g,R,.3,.34,'#474c69');edge(g,R,I,.1);
 const L=[-11.2,-8.6,-6,-3.4,-.8,1.8,4.4,7,9.6];for(const y of L){if(y<-3||y>4)flat(g,-9.4,y,-4.4,y,.16,'#fff');flat(g,4.4,y,9.3,y,.16,'#fff')}
 txt(g,'BÃI GIỮ XE',0,-9.9,1.35,'#ffffff',{ink:.28});
 for(const [x,y,r,c] of [[-6.9,-7.3,90,PUR],[-6.9,-4.7,90,GRN],[6.85,-4.7,-90,YEL],[6.85,-2.1,-90,BLUE],[6.85,3.1,-90,WHITE],[6.85,5.7,-90,RED]])put(g,x,y,r,g=>car(g,s,1.9,4.4,c));
 for(const [x,y] of [[-.5,8.2],[-.5,-5]]){const a=shape([[x-.2,y+1.5],[x-.2,y-.3],[x-.65,y-.3],[x,y-1.5],[x+.65,y-.3],[x+.2,y-.3],[x+.2,y+1.5]],.01);g.save();if(y>0){g.translate(2*x,2*y);g.rotate(Math.PI)}fill(g,a,'#fff');g.restore()}
 fill(g,box(-10.4,-2.95,.8,5.2,0),SET.road);const bar=box(-10.17,-2.75,.36,5.3,.1);hard(g,bar,.25,.2);fill(g,bar,'#fff');g.save();g.clip(bar);for(let i=0;i<4;i++){g.fillStyle='#f0322f';g.fillRect(-10.3,-2.75+i*1.4,.7,.7)}g.restore();edge(g,bar,I,.1);
 const b=box(-10.75,2.25,2.1,2.1,.25);hard(g,b,.25,.3);K(g,b,'#f7f8fc',.9,1.5);K(g,box(-10.35,2.65,1.3,1.3,.12),RED,.8,1);const t=ell(-9.99,2.5,.36,.36);fill(g,t,'#3a4166');edge(g,t,I,.1);
 const p=box(-10.98,-5.1,1.85,1.85,.28);hard(g,p,.18,.2);K(g,p,'#1f63d0',.5,1.4);txt(g,'P',-10.05,-4.13,1.6,'#fff')};
VE.loi_re_vao_bai=g=>{const V=box(-1.6,-3.85,4.6,7.7,.12);K(g,V,CURB,.7,1);fill(g,box(-1.6,-3.55,4.45,7.1,.1),SET.side);
 const P=new Path2D('M-3.1 -4.2 Q-1.9 -2.95 -1 -2.9 L3 -2.9 L3 2.9 L-1 2.9 Q-1.9 2.95 -3.1 4.2 Z');fill(g,P,SET.road);for(const k of [-1,1]){g.strokeStyle=I;g.lineWidth=.1;g.lineCap='round';g.beginPath();g.moveTo(-3.1,k*4.2);g.quadraticCurveTo(-1.9,k*2.95,-1,k*2.9);g.lineTo(3,k*2.9);g.stroke()}
 flat(g,-3.02,-3.7,-3.02,3.9,.17,'#fff',[1,.75]);txt(g,'LỐI VÀO',.45,-1.2,1.05,'#ffd23f',{ink:.2});const a=shape([[-1.2,.75],[.8,.75],[.8,.2],[2.05,1.1],[.8,2],[.8,1.45],[-1.2,1.45]],.02);edge(g,a,I,.16);fill(g,a,'#fff')};

/* ---- đảo, vòng xuyến ---- */
VE.tieu_dao=g=>{const T=(d,e)=>{const p=new Path2D();p.moveTo(-1.55+d,-2.5+d);p.lineTo(1.5-e*2.1,-2.5+d);p.quadraticCurveTo(-.5-e*.25,-.6-e*.2,-1.55+d,2.5-e*3.4);p.closePath();p.b=[-1.55,-2.5,1.5,2.5];return p};
 const A=T(0,0);hard(g,A,.14,.16);K(g,A,CURB,.6,1.1);const D=T(.45,.45);fill(g,D,'#2f8a4a');fill(g,T(.6,.6),'#5cc96f');for(const [x,y] of [[-.7,-1.6],[-.1,-1.6],[-.7,-.9],[-.75,-.2]]){o_(g,x-.125,y-.125,.25,.25,'#8cd468');o_(g,x,y,.25,.25,'#2f8a4a')}};
VE.vong_xuyen=g=>{const arc=(r,a,b,w,c,d)=>{g.save();g.setLineDash(d||[]);g.lineCap='butt';g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(0,0,r,a,b);g.stroke();g.restore()},D=Math.PI/180;
 fill(g,ell(0,0,17,17),SET.road);for(let i=0;i<4;i++){g.save();g.rotate(i*Math.PI/2);fill(g,box(-7.45,-18.6,14.9,6,0),SET.road);flat(g,-.25,-18.6,-.25,-17.1,.16,'#ffd23f');flat(g,.25,-18.6,.25,-17.1,.16,'#ffd23f');g.restore()}for(let i=0;i<4;i++){const a=(i*90+26)*D,b=(i*90+64)*D,p=new Path2D();p.arc(0,0,17.1,a,b);p.arc(0,0,19.25,b,a,true);p.closePath();p.b=[-19,-19,19,19];K(g,p,SET.side,1.4,3);arc(17.35,a,b,.5,CURB);edge(g,p,I,.24);arc(16.45,a,b,.2,'#fff')}
 arc(12,0,7,.2,'#fff',[1.5,1.515]);
 for(let i=0;i<4;i++){g.save();g.rotate(i*Math.PI/2);arc(14.2,-54*D,-34*D,.4,'#fff');g.rotate(-55*D);fill(g,shape([[14.2-.85,.15],[14.2+.85,.15],[14.2,-1.55]],.02),'#fff');g.restore();
  g.save();g.rotate(i*Math.PI/2);for(let j=0;j<7;j++){const x=-6.95+j*1.02;fill(g,shape([[x-.42,-17.55],[x+.42,-17.55],[x,-18.45]],0),'#fff')}g.restore()}
 const O=ell(0,0,7,7);hard(g,O,.4,.5);K(g,O,CURB,1.5,3);const C=ell(0,0,6.3,6.3);K(g,C,'#5cc96f',3.5,1.8);const M=ell(0,0,3.1,3.1);K(g,M,'#ffd23f',2,1.8);K(g,ell(0,0,2.2,2.2),'#ff6f91',2,1.4);
 for(let i=0;i<8;i++){const a=i*Math.PI/4+.3;cay(g,Math.cos(a)*4.6,Math.sin(a)*4.6,i%2?1.05:1.3)}cay(g,0,0,1.5)};

/* ---- hộ lan, ruộng, dải phân cách ---- */
VE.ho_lan=g=>{o_(g,.25,-5.9,.125,12,'#0b0e2066');for(let y=-5.5;y<6;y+=1.5)o_(g,-.25,y,.25,.25,I);o_(g,-.125,-6,.375,12,I);o_(g,0,-5.875,.125,11.75,'#dfe4f2');for(let y=-5.5;y<6;y+=1.5)o_(g,0,y,.125,.375,y%3?'#ffd23f':'#f0322f')};
VE.ruong_lua=g=>{const p=box(-6,-5.5,12,11,.2);K(g,p,'#c98f55',1.2,1.5);const q=box(-5.5,-5,11,10,.12);fill(g,q,'#7ccf5a');g.save();g.clip(q);for(let y=-4.6,n=0;y<5.2;y+=.95,n++){flat(g,-5.5,y+.38,5.5,y+.38,.13,'#3f9a4c');for(let x=-5.2+(n%2)*.45;x<5.5;x+=.9){ln(g,x,y+.28,x-.2,y-.14,.1,'#2f8a45');ln(g,x,y+.28,x+.2,y-.14,.1,'#2f8a45');ln(g,x,y+.28,x,y-.26,.1,'#c9f08a')}}g.restore();crescent(g,q,.28,.32,'#2f8a4599');edge(g,q,I,.12)};
const dau=(g,x=0)=>{for(const y of [-7.65,7.75]){const p=ell(x,y,.22,.22);fill(g,p,'#ffc928');edge(g,p,I,.07)}};
VE.dai_phan_cach_be_tong=g=>{const p=box(-.32,-7.95,.64,16,.18);hard(g,p);K(g,p,'#e6e9f5',.6,.9);flat(g,0,-7.3,0,7.4,.16,'#a9b0cc');for(let y=-6;y<7;y+=2)flat(g,-.3,y,.3,y,.06,I);dau(g)};
VE.dai_phan_cach_rao_sat=g=>{const p=box(-.32,-7.95,.64,16,.18);hard(g,p);K(g,p,'#8b93b5',.6,.9);ln2(g,0,-7.3,0,7.4,.14,'#ffffff',.1);for(let y=-6.4;y<7;y+=1.6){const q=ell(0,y,.17,.17);fill(g,q,'#fff');edge(g,q,I,.07)}dau(g)};
const boCo=g=>{const p=box(-1.5,-7.95,3,16,.55);hard(g,p,.2,.24);K(g,p,CURB,.9,1.1);const q=box(-1.2,-7.4,2.4,14.9,.4);K(g,q,'#5cc96f',1,.8)};
VE.dai_phan_cach_tham_co=g=>{boCo(g);for(let i=0;i<13;i++){const x=(i*7%5-2)*.36,y=-6.3+i*1.06;for(const d of [-.14,0,.14])ln(g,x,y+.12,x+d,y-.14,.06,'#2a9a50')}dau(g)};
VE.dai_phan_cach_cay_xanh=g=>{boCo(g);for(const y of [-5.2,-1.7,1.8,5.3])cay(g,-.02,y,1.2);dau(g)};
VE.dai_phan_cach_cay_bui=g=>{boCo(g);for(let i=0;i<9;i++)bui(g,i%2?.38:-.38,-6.4+i*1.62,.55);dau(g)};

/* ---- đèn tín hiệu ---- */
const TL={d:'#ff3333',v:'#ffd21f',x:'#27e36b'};
const vo=(g,x,y,w,h,r=.35)=>{const p=box(x,y,w,h,r);hard(g,p,.1,.12);fill(g,p,'#2a2f4a');crescent(g,p,.1,.1,'#565e88');crescent(g,p,-.12,-.1,'#1c2036');edge(g,p,I,.12)};
const bong=(g,x,y,c,on,r=.52)=>{if(on==1)for(const [a,b] of [[.8,.2],[.2,.8],[.7,.5],[.5,.7]])o_(g,x-a,y-b,2*a,2*b,mix(c,'#2a2f4a',.55));
 const p=ell(x,y,r,r);fill(g,p,on?c:mix(c,'#1b1f34',.75));crescent(g,p,-.12,-.1,on?mix(c,'#2b2a6b',.3):'#141728');edge(g,p,I,.1);o_(g,x-r*.5,y-r*.5,.2,.1,on?'#ffffff':'#5a6088');o_(g,x-r*.5,y-r*.5,.1,.2,on?'#ffffff':'#5a6088')};
const so=(g,n,x,y,w,h,c)=>{vo(g,x-w/2,y-h/2,w,h,.3);const p=box(x-w/2+.15,y-h/2+.15,w-.3,h-.3,.2);fill(g,p,'#0e1122');edge(g,p,c,.1);soPix(g,n,x,y,w>2.5?.3:.2,c)};
const doc3=g=>{vo(g,-.82,-2.28,1.64,4.56);bong(g,0,-1.42,TL.d,1);bong(g,0,0,TL.v);bong(g,0,1.42,TL.x)};
VE.den_3_mau_doc=g=>{doc3(g);so(g,'15',0,-3.62,2.8,2.35,TL.d)};
VE.den_3_mau_ngang=g=>{vo(g,-2.28,-.82,4.56,1.64);bong(g,-1.42,0,TL.d);bong(g,0,0,TL.v);bong(g,1.42,0,TL.x,1);so(g,'10',0,-2.15,2.8,2.35,TL.x)};
VE.den_co_mui_ten=g=>{doc3(g);so(g,'15',0,-3.62,2.8,2.35,TL.d);vo(g,1.02,.62,1.66,1.66);const P=(w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='butt';g.lineJoin='round';g.beginPath();g.moveTo(1.52,2.02);g.lineTo(1.52,1.3);g.lineTo(1.95,1.3);g.stroke()};P(.24,TL.x);fill(g,shape([[1.92,.88],[2.46,1.3],[1.92,1.72]],.02),TL.x);so(g,'10',1.92,-.38,2.1,1.7,TL.x)};
VE.den_2_mau=g=>{vo(g,-.82,-1.55,1.64,3.1);bong(g,0,-.73,TL.d);bong(g,0,.73,TL.x,1);so(g,'10',0,-2.9,2.8,2.35,TL.x)};
VE.den_vang_nhay=g=>{fill(g,ell(0,0,1.38,1.38),'#ffe9a0');fill(g,ell(0,0,1.2,1.2),'#ffd860');vo(g,-.92,-.92,1.84,1.84,.45);bong(g,0,0,TL.v,2,.66);for(let i=0;i<8;i++){const a=i*Math.PI/4+.39,x=Math.cos(a),y=Math.sin(a);ln(g,x*1.1,y*1.1,x*1.36,y*1.36,.2,'#ff9800')}};
const HINH={dung:['...##...','...##...','........','.######.','.######.','.#.##.#.','.#.##.#.','...##...','..####..','..#..#..','..#..#..','..#..#..'],di:['...##...','...##...','........','..###...','.#####..','#.###.#.','#.###..#','..###...','..####..','.##..#..','.#...##.','#.....#.']};
const nguoi=(g,x,y,c,di)=>HINH[di?'di':'dung'].forEach((h,j)=>[...h].forEach((b,i)=>b=='#'&&o_(g,Math.round((x-.4+i*.1)*10)/10,Math.round((y-.6+j*.1)*10)/10,.1,.1,c)));
VE.den_nguoi_di_bo=g=>{vo(g,-.85,-1.62,1.7,3.24);for(const y of [-.78,.78]){const p=box(-.66,y-.69,1.32,1.38,.16);fill(g,p,'#0e1122');edge(g,p,I,.06)}nguoi(g,0,-.78,mix(TL.d,'#1b1f34',.72));nguoi(g,0,.76,TL.x,1);so(g,'10',0,-2.95,2.8,2.35,TL.x)};

/* ---- giá long môn ---- */
const bien=(g,x,y,w,h,c,v)=>{const p=box(x,y,w,h,.2);hard(g,p,.2,.24);K(g,p,c,.5,1.2);const q=box(x+.16,y+.16,w-.32,h-.32,.1);edge(g,q,v,.09)};
const xeTruoc=(g,x,y,k)=>{g.save();g.translate(x,y);g.scale(k,k);fill(g,shape([[-.42,-.42],[.42,-.42],[.6,.02],[-.6,.02]],.08),'#fff');fill(g,box(-.72,-.05,1.44,.44,.14),'#fff');for(const q of [-1,1])fill(g,box(q*.5-.14,.3,.28,.26,.05),'#fff');fill(g,shape([[-.32,-.32],[.32,-.32],[.42,-.04],[-.42,-.04]],.04),'#1f63d0');for(const q of [-1,1])fill(g,ell(q*.5,.16,.1,.1),'#1f63d0');g.restore()};
const haiBanh=(g,x,y,may)=>{g.strokeStyle='#fff';g.lineCap='round';g.lineJoin='round';const L=(P,w)=>{g.lineWidth=w;g.beginPath();P.forEach((q,i)=>g[i?'lineTo':'moveTo'](x+q[0],y+q[1]));g.stroke()};for(const q of [-.38,.38]){g.lineWidth=may?.11:.065;g.beginPath();g.arc(x+q,y+.1,may?.15:.19,0,7);g.stroke()}
 if(may){L([[-.4,-.1],[-.1,-.1],[.05,.08],[.2,.06],[.3,-.28]],.14);L([[.2,-.3],[.34,-.3]],.07)}else{L([[-.38,.1],[-.14,-.2],[.22,-.2],[0,.1],[-.38,.1]],.06);L([[.38,.1],[.2,-.32],[.34,-.34]],.06);L([[0,.1],[-.17,-.28]],.06);L([[-.25,-.28],[-.1,-.28]],.06)}};
VE.gia_long_mon=g=>{for(const k of [-1,1]){const p=ell(k*7.15,.35,.62,.62);hard(g,p,.3,.35)}hard(g,box(-7,-.1,14,.65,.1),.3,.5);
 for(const x of [-4.5,-1.25,3.45])for(const d of [-.6,.6])ln2(g,x+d,-.8,x+d,.1,.12,'#8b93b5',.1);
 for(const k of [-1,1]){const D=(w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(k*6,.55);g.quadraticCurveTo(k*7,.6,k*7.1,1.4);g.stroke()};D(.32,I);D(.18,'#b9c2dc')}
 const T=box(-7,-.1,14,.65,.1);fill(g,T,'#6a7196');g.save();g.clip(T);for(let x=-7;x<7;x+=1)for(const [a,b] of [[.5,0],[0,.5]])ln(g,x+(a?0:.5),a,x+(a?.5:1),b,.1,'#dfe4f2');g.restore();flat(g,-7,0,7,0,.12,'#dfe4f2');flat(g,-7,.46,7,.46,.12,'#b9c2dc');edge(g,T,I,.1);
 for(const k of [-1,1]){K(g,ell(k*7.15,.22,.62,.62),'#5a6080',.8,1.1);fill(g,ell(k*7.15-.04,.18,.28,.28),'#dfe4f2')}
 const B='#1f63d0';bien(g,-5.95,-4,2.9,3.35,B,'#fff');bien(g,-2.7,-4,2.9,3.35,B,'#fff');bien(g,.6,-4,5.75,3.35,'#ffb71c',I);
 fill(g,shape([[-4.63,-2.3],[-4.63,-3.05],[-4.95,-3.05],[-4.5,-3.65],[-4.05,-3.05],[-4.37,-3.05],[-4.37,-2.3]],.01),'#fff');xeTruoc(g,-4.5,-1.5,1.05);
 fill(g,shape([[-1.6,-2.3],[-1.6,-3.1],[-1.88,-3.1],[-1.48,-3.65],[-1.08,-3.1],[-1.36,-3.1],[-1.36,-2.3]],.01),'#fff');fill(g,shape([[-1.4,-2.62],[-.82,-2.62],[-.82,-2.34],[-.32,-2.75],[-.82,-3.16],[-.82,-2.86],[-1.4,-2.86]],.01),'#fff');['.......##...','........##..','###.....#...','#########...','.########...','#####.####..','##.#....#.##','####....####','.##......##.'].forEach((h,j)=>[...h].forEach((b,i)=>b=='#'&&o_(g,(-24+i)/14,(-31+j)/14,1/14,1/14,'#fff')));put(g,-1.25,-1.23,0,g=>haiBanh(g,0,0,0),.85);
 txt(g,'GIỮ KHOẢNG CÁCH',3.475,-2.8,.78,I,{sx:.66});txt(g,'AN TOÀN',3.475,-1.75,.95,I)};

/* ---- đưa mọi model về lưới: [nửa khung bao, số ô mỗi mét] ---- */
const O={};for(const m of 'o_to xe_ban_tai xe_tai xe_buyt container_dau_bang_40 container_dau_bang_20 container_dau_my_40 xe_cong_an xe_cuu_thuong xe_cuu_hoa xe_quan_su o_to_lai_trai o_to_phanh o_to_xi_nhan_trai o_to_den_khan_cap o_to_mo_cua container_dau_my_re xe_cong_an_bat_den xe_cuu_thuong_bat_den xe_cuu_hoa_bat_den'.split(' '))O[m]=[m.startsWith('container')?[-4.8,-13.2,4.8,13.2]:[-2.4,-5,2.4,5],10];
for(const m of 'xe_may xe_may_nga xe_dap_mu_bao_hiem xe_dap_non_la xe_dap_tre_em nguoi_di_bo_nguoi_lon nguoi_di_bo_non_la nguoi_di_bo_tre_em nguoi_di_bo_mu_bao_hiem xe_may_lai_phai'.split(' '))O[m]=[[-2.2,-1.7,2.2,1.7],m.startsWith('nguoi')?24:20];
for(const m of 'cay nha_nho_1 nha_nho_2 nha_nho_3 nha_nho_4 toa_nha_1 toa_nha_2 toa_nha_3 toa_nha_mai_tron cot_den_duong cot_den_hai_can loi_re_vao_bai tieu_dao ruong_lua'.split(' '))O[m]=[[-6.3,-5.9,6.3,5.9],8];
for(const m of 'ho_lan dai_phan_cach_be_tong dai_phan_cach_rao_sat dai_phan_cach_tham_co dai_phan_cach_cay_xanh dai_phan_cach_cay_bui tram_xe_buyt'.split(' '))O[m]=[[-4.4,-8.5,4.4,8.5],8];
O.tram_xe_buyt[1]=12;O.bai_giu_xe=[[-11.5,-12.6,11.5,12.6],6];O.vong_xuyen=[[-19.5,-19.5,19.5,19.5],4];
for(const m of 'den_3_mau_doc den_3_mau_ngang den_co_mui_ten den_2_mau den_vang_nhay den_nguoi_di_bo'.split(' '))O[m]=[[-3.1,-5.2,3.1,5.2],10];O.gia_long_mon=[[-8.5,-4.3,8.5,4.3],14];
for(const [m,[b,ppm]] of Object.entries(O)){const f=VE[m];if(f)VE[m]=g=>pix(g,b,ppm,f)}
})();
