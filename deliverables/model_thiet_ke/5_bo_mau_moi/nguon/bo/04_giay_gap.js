/* BỘ 4: Giấy gấp. Nạp sau dan_du.js, chỉ ghi đè trong trang đang xuất bộ này. Đơn vị mét. */
(()=>{
const s='fold',P=j=>SET.pal[j][1],Q=Math.PI/4,WHITE='#f3efe6',YEL='#ffd23f',ROAD=SET.road,SIDE=SET.side;
const COL={red:P(1),ochre:P(2),blue:P(3),green:P(4),plum:P(5)},FIRE='#c9302b';
/* ---- công cụ gấp giấy ---- */
const poly=(g,pts,c)=>{g.fillStyle=g.strokeStyle=c;g.lineWidth=.012;g.lineJoin='round';g.beginPath();pts.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fill();g.stroke()};
const path=pts=>shape(pts,0);
const rect=(x,y,w,h)=>path([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);
const fold=(g,p,c,ridge=.62)=>RENDER.fold(g,p,c,{ridge});
const ngon=(x,y,r,n=8,t=Math.PI/n,ry=r)=>[...Array(n)].map((_,i)=>[x+Math.cos(i*2*Math.PI/n+t)*r,y+Math.sin(i*2*Math.PI/n+t)*ry]);
/* nắng từ góc trên trái: mặt quay về hướng đó sáng, hướng ngược lại tối */
const sun=a=>.5+.5*Math.cos(a+3*Math.PI/4);
const cone=(g,pts,cx,cy,c,lo=-.28,hi=.32)=>pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length],a=Math.atan2((p[1]+q[1])/2-cy,(p[0]+q[0])/2-cx);poly(g,[[cx,cy],p,q],sh(c,lo+(hi-lo)*sun(a)))});
/* khung viền gấp mép: 4 hình thang vát góc */
const frame=(g,x,y,w,h,t,c)=>{const X=x+w,Y=y+h;poly(g,[[x,y],[X,y],[X-t,y+t],[x+t,y+t]],sh(c,.3));poly(g,[[x,y],[x+t,y+t],[x+t,Y-t],[x,Y]],sh(c,.14));poly(g,[[X,y],[X,Y],[X-t,Y-t],[X-t,y+t]],sh(c,-.14));poly(g,[[x,Y],[x+t,Y-t],[X-t,Y-t],[X,Y]],sh(c,-.28))};
/* giấy xếp nếp (đàn xếp): nếp nằm ngang, nửa trái sáng, nửa phải tối */
const pleat=(g,x,y,w,h,n,c,vert)=>{for(let i=0;i<n*2;i++){const k=i%2?-.16:.13;if(vert){const d=w/n/2;poly(g,[[x+i*d,y],[x+i*d+d,y],[x+i*d+d,y+h],[x+i*d,y+h]],sh(c,k))}else{const d=h/n/2,Y=y+i*d;poly(g,[[x,Y],[x+w/2,Y],[x+w/2,Y+d],[x,Y+d]],sh(c,k+.05));poly(g,[[x+w/2,Y],[x+w,Y],[x+w,Y+d],[x+w/2,Y+d]],sh(c,k-.07))}}};
const text=(g,t,x,y,size,c,{w=800,max=0,rot=0,sx=1}={})=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(size/100*sx,size/100);g.font=`${w} 100px "Segoe UI",Arial,sans-serif`;g.textAlign='center';g.textBaseline='alphabetic';if(max){const q=g.measureText(t).width*size/100*sx;if(q>max)g.scale(max/q,1)}const m=g.measureText('H');g.fillStyle=c;g.fillText(t,0,m.actualBoundingBoxAscent/2);g.restore()};
const drop=(g,p,d=.3,c='#0810183d')=>{g.save();const n=8;for(let i=1;i<=n;i++){g.translate(d/n,d*1.1/n);fill(g,p,'#0810180c')}g.restore()};
const seg=(g,x,y,X,Y,w,c,d)=>{g.save();g.setLineDash(d||[]);g.lineCap='butt';g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();g.restore()};
const line=(g,pts,w,c)=>{g.save();g.lineCap='butt';g.lineJoin='miter';g.strokeStyle=c;g.lineWidth=w;g.beginPath();pts.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke();g.restore()};

/* ---- ghi đè vài hàm nền cho riêng bộ giấy: bóng ngắn gọn, đèn ưu tiên có tắt/bật, quầng sáng bát giác ---- */
let LIT=false;
let MOTO=false;
shadow=(g,_,p)=>{if(MOTO)p=path([[-.1,-.96],[.1,-.96],[.2,-.5],[.42,-.36],[.4,.1],[.28,.45],[.12,.98],[-.12,.98],[-.28,.45],[-.4,.1],[-.42,-.36],[-.2,-.5]]);g.save();for(let i=1;i<=10;i++){g.translate(.017,.019);fill(g,p,'#0810181a')}g.restore()};
const halo=(g,x,y,r,c,a=.2)=>{for(const k of [1,.68]){g.globalAlpha=a*(k==1?1:1.5);fill(g,path(ngon(x,y,r*k)),c)}g.globalAlpha=1};
lightbar=(g,_,y,w,c2='#2f63f0')=>{const X=w/2,c1='#f0312f';fill(g,rect(-X,y-.15,w,.3),'#1a2028');if(LIT){halo(g,-w*.25,y,.62,c1,.28);halo(g,w*.25,y,.62,c2,.28)}
 for(const k of [-1,1]){const c=k<0?c1:c2,b=LIT?c:mix(c,'#1a2028',.62),x0=k<0?-X+.05:.03,q=X-.08;poly(g,[[x0,y-.1],[x0+q,y-.1],[x0+q-.08,y],[x0+.08,y]],sh(b,LIT?.45:.1));poly(g,[[x0,y+.1],[x0+q,y+.1],[x0+q-.08,y],[x0+.08,y]],b);poly(g,[[x0,y-.1],[x0+.08,y],[x0,y+.1]],sh(b,.08));poly(g,[[x0+q,y-.1],[x0+q-.08,y],[x0+q,y+.1]],sh(b,-.15));if(LIT)poly(g,ngon(x0+q/2,y,.07,4,0),'#ffffff')}};
blink=(g,w,l,sides)=>{for(const k of sides)for(const y of [-l*.46,l*.46]){const x=k*w*.45;halo(g,x,y,.44,'#ffb000',.26);cone(g,ngon(x,y,.19),x,y,'#ffc021',-.06,.6)}};
const oldHead=head;
head=(g,_,y,kind,R=.21)=>{if(kind=='nonla'){const p=ngon(0,y,.4);cone(g,p,0,y,'#e6c67c',-.24,.4);p.forEach(q=>seg(g,0,y,q[0],q[1],.014,'#a8823d'));poly(g,ngon(0,y,.05),'#a8823d');return}
 if(kind=='hair'){poly(g,ngon(0,y-.075,R*.92),SKIN);cone(g,ngon(0,y+.02,R*1.02),-.02,y,'#34303b',-.2,.3);return}
 const p=ngon(0,y,R*1.07);cone(g,p,0,y+.02,kind,-.22,.3);poly(g,[[-R*.78,y-R*.62],[-R*.4,y-R*.98],[R*.4,y-R*.98],[R*.78,y-R*.62],[R*.55,y-R*.3],[-R*.55,y-R*.3]],STY[s].glass);poly(g,[[-R*.78,y-R*.62],[-R*.4,y-R*.98],[0,y-R*.98],[-R*.25,y-R*.3],[-R*.55,y-R*.3]],sh(STY[s].glass,.2))};

/* ---- cây, nhà ---- */
const TG=['#4f8a6a','#67a37e','#7d9a58'];
function cayGap(g,R,c=TG[0],sd=1){const star=(r,n,t)=>[...Array(n)].map((_,i)=>{const a=i*2*Math.PI/n+t;return [Math.cos(a)*r*(i%2?.86:1.04),Math.sin(a)*r*(i%2?.86:1.04)]});
 if(sd)drop(g,path(star(R,14,.2)),R*.2);cone(g,star(R,14,.2),-R*.06,-R*.06,c,-.3,.16);cone(g,star(R*.66,12,.5).map(([x,y])=>[x-R*.07,y-R*.07]),-R*.12,-R*.12,sh(c,.1),-.16,.26);cone(g,star(R*.33,8,.1).map(([x,y])=>[x-R*.14,y-R*.14]),-R*.18,-R*.18,sh(c,.24),-.1,.34)}
const cayTai=(g,x,y,R,c)=>{g.save();g.translate(x,y);cayGap(g,R,c);g.restore()};
VE.cay=g=>cayGap(g,1.85);
function nha(g,c,extra){const X=2.3,Y=3,k=2.3,T=[0,-Y+k],B=[0,Y-k],p=rect(-X,-Y,2*X,2*Y);drop(g,p,.24);
 const N=[[-X,-Y],[X,-Y],T],S=[[-X,Y],[X,Y],B],W=[[-X,-Y],T,B,[-X,Y]],E=[[X,-Y],T,B,[X,Y]];
 poly(g,N,sh(c,.34));poly(g,W,sh(c,.14));poly(g,E,sh(c,-.15));poly(g,S,sh(c,-.3));
 const rows=(pts,vert,col)=>{g.save();g.clip(path(pts));for(let i=-9;i<=9;i++)vert?seg(g,i*.3,-Y,i*.3,Y,.03,col):seg(g,-X,i*.36,X,i*.36,.03,col);g.restore()};
 rows(N,0,'#0000001c');rows(S,0,'#0000002a');rows(W,1,'#0000001a');rows(E,1,'#00000026');
 for(const q of [[-X,-Y],[X,-Y]])seg(g,...q,...T,.07,sh(c,.5));for(const q of [[-X,Y],[X,Y]])seg(g,...q,...B,.07,sh(c,-.05));seg(g,...T,...B,.11,sh(c,.5));extra&&extra(g)}
const ongKhoi=(g,x,y)=>{drop(g,rect(x-.28,y-.28,.56,.56),.2);frame(g,x-.28,y-.28,.56,.56,.14,'#cfc6b6');fill(g,rect(x-.14,y-.14,.28,.28),'#2c3338')};
const cuaTroi=(g,x,y)=>{frame(g,x-.36,y-.5,.72,1,.09,'#e9e2d4');fold(g,rect(x-.27,y-.41,.54,.82),STY[s].glass,.9)};
VE.nha_nho_1=g=>nha(g,'#bd5f43',g=>ongKhoi(g,1.15,-1.1));
VE.nha_nho_2=g=>nha(g,'#6f93a5',g=>cuaTroi(g,-1.2,.4));
VE.nha_nho_3=g=>nha(g,'#94413a',g=>{cuaTroi(g,1.2,.9);ongKhoi(g,-1.15,-.9)});
VE.nha_nho_4=g=>nha(g,'#a39b8d');

/* tòa nhà 8 x 9 m */
function toa(g,c,extra){const X=4,Y=4.5,t=.42;g.save();for(let i=1;i<=18;i++){g.translate(.048,.05);fill(g,rect(-X,-Y,2*X,2*Y),'#0810180d')}g.restore();
 frame(g,-X,-Y,2*X,2*Y,t,c);const x=X-t,y=Y-t,f=sh(c,.08);poly(g,[[-x,-y],[x,-y],[-x,y]],sh(f,.1));poly(g,[[x,-y],[x,y],[-x,y]],sh(f,-.04));
 poly(g,[[-x,-y],[x,-y],[x-.3,-y+.3],[-x+.3,-y+.3]],sh(c,-.3));poly(g,[[-x,-y],[-x+.3,-y+.3],[-x+.3,y],[-x,y]],sh(c,-.2));
 extra&&extra(g)}
const pin=(g,x,y,w=2.4,h=1.6)=>{drop(g,rect(x,y,w,h),.25);const n=4,d=w/n;for(let i=0;i<n;i++){const a=x+i*d;poly(g,[[a+.03,y],[a+d-.03,y],[a+.03,y+h]],'#3f6f9d');poly(g,[[a+d-.03,y],[a+d-.03,y+h],[a+.03,y+h]],'#27486c');for(let j=1;j<3;j++)seg(g,a+.03,y+h*j/3,a+d-.03,y+h*j/3,.035,'#9fc0d8')}};
const dieuHoa=(g,x,y)=>{drop(g,rect(x-.7,y-.5,1.4,1),.25);frame(g,x-.7,y-.5,1.4,1,.12,'#ddd8cd');fill(g,rect(x-.58,y-.38,1.16,.76),'#cfc9bd');fill(g,path(ngon(x-.16,y,.34)),'#39454d');for(let i=0;i<4;i++){const a=i*Math.PI/2+.3;poly(g,[[x-.16,y],[x-.16+Math.cos(a)*.3,y+Math.sin(a)*.3],[x-.16+Math.cos(a+.7)*.3,y+Math.sin(a+.7)*.3]],i%2?'#8f9aa0':'#b7c0c4')}for(let i=0;i<3;i++)seg(g,x+.3,y-.22+i*.22,x+.5,y-.22+i*.22,.05,'#7d7a72')};
const bonNuoc=(g,x,y,r=.95)=>{drop(g,path(ngon(x,y,r,12)),.4);cone(g,ngon(x,y,r,12),x,y,'#c6ced1',-.3,.5);cone(g,ngon(x,y,r*.34,8),x,y,'#dfe4e5',-.2,.5)};
const thang=(g,x,y)=>{drop(g,rect(x-.95,y-.75,1.9,1.5),.4);fold(g,rect(x-.95,y-.75,1.9,1.5),'#c9b99f',.8)};
VE.toa_nha_1=g=>toa(g,'#748a78',g=>{pin(g,-2.9,-2.9);pin(g,-.2,-2.9);pin(g,-2.9,-.95);pin(g,-.2,-.95);dieuHoa(g,-2.2,2.5);dieuHoa(g,-.3,2.5);bonNuoc(g,2.3,2.3)});
VE.toa_nha_2=g=>toa(g,'#7b8f9b',g=>{bonNuoc(g,-1.9,-2.3);pin(g,.5,-3.1);dieuHoa(g,-1.9,2.6);thang(g,1.8,2.5);
 const p=path([[-2.9,-.75],[2.9,-.75],[2.9,.85],[-2.9,.85]]);drop(g,p,.3);frame(g,-2.9,-.75,5.8,1.6,.14,'#b8412f');poly(g,[[-2.76,-.61],[2.76,-.61],[2.76,.71],[-2.76,.71]],'#fbf6ea');text(g,'PHỞ BÒ',0,.18,.98,'#a53324')});
VE.toa_nha_3=g=>toa(g,'#a26a55',g=>{pin(g,-2.7,1.3);dieuHoa(g,1.2,2.3);bonNuoc(g,2,-2.2,.85);thang(g,-1.8,-2.2)});
VE.toa_nha_mai_tron=g=>{toa(g,'#a5705c');const c='#a5705c',T=[0,-.45],B=[0,.45],x=3.2,y=3.7;poly(g,[[-x,-y],[x,-y],T],sh(c,.26));poly(g,[[-x,-y],T,B,[-x,y]],sh(c,.12));poly(g,[[x,-y],[x,y],B,T],sh(c,-.04));poly(g,[[-x,y],[x,y],B],sh(c,-.14))};

/* ---- đèn đường ---- */
function canDen(g){drop(g,rect(0,-.1,2.3,.2),.12);poly(g,[[0,-.11],[2.2,-.07],[2.2,0],[0,0]],'#9aa4a6');poly(g,[[0,0],[2.2,0],[2.2,.07],[0,.11]],'#5d686c');
 const x=1.95,X=2.95,p=[[x,-.17],[X-.2,-.26],[X,-.12],[X,.12],[X-.2,.26],[x,.17]];drop(g,path(p),.12);cone(g,p,2.5,0,'#6b777b',-.3,.3);cone(g,[[x+.22,-.1],[X-.22,-.17],[X-.1,0],[X-.22,.17],[x+.22,.1]],2.52,0,'#ffe9ad',-.05,.55)}
const cotDen=g=>{drop(g,path(ngon(0,0,.36)),.1);cone(g,ngon(0,0,.36),0,0,'#56636a',-.3,.35);cone(g,ngon(0,0,.16),0,0,'#aeb7b8',-.2,.4)};
VE.cot_den_duong=g=>{canDen(g);cotDen(g)};
VE.cot_den_hai_can=g=>{canDen(g);g.save();g.rotate(Math.PI);canDen(g);g.restore();cotDen(g)};

/* ---- hạ tầng ---- */
VE.tram_xe_buyt=g=>{fill(g,rect(-1.75,-8.1,3.5,16.2),ROAD);frame(g,1.75,-8.1,2.2,16.2,.12,SIDE);fill(g,rect(1.87,-7.98,1.96,15.96),SIDE);for(let y=-7;y<8;y+=1)seg(g,1.87,y,3.83,y,.03,'#00000022');
 line(g,[[1.45,-7.9],[-1.5,-7.9]],.14,YEL);line(g,[[1.45,7.9],[-1.5,7.9]],.14,YEL);seg(g,-1.5,-7.9,-1.5,7.9,.14,YEL,[1.3,.79]);const z=[];for(let i=0;i<=16;i++)z.push([i%2?.75:1.45,-7.9+i*15.8/16]);line(g,z,.14,YEL);text(g,'BUS',-.34,0,1.5,YEL,{max:1.6});
 const p=rect(2.05,-3.5,1.65,7);drop(g,p,.28);pleat(g,2.05,-3.5,1.65,7,7,'#6ba0bd');frame(g,2.05,-3.5,1.65,7,.13,'#3c7390');text(g,'TRẠM XE BUÝT',2.9,0,.78,'#12303f',{rot:Math.PI/2,max:6.3});
 drop(g,rect(1.85,3.95,2,2),.2);poly(g,[[1.85,3.95],[3.85,3.95],[3.85,5.95],[1.85,5.95]],'#ffffff');poly(g,[[1.93,4.03],[3.77,4.03],[3.77,5.87],[1.93,5.87]],'#1257a6');poly(g,[[2.2,4.3],[3.5,4.3],[3.5,5.6],[2.2,5.6]],'#ffffff');
 const k='#14181c';poly(g,[[2.32,4.62],[3.3,4.62],[3.39,4.75],[3.39,5.2],[2.32,5.2]],k);for(let i=0;i<4;i++)poly(g,[[2.38+i*.25,4.7],[2.57+i*.25,4.7],[2.57+i*.25,4.9],[2.38+i*.25,4.9]],'#fff');for(const x of [2.58,3.12]){poly(g,ngon(x,5.22,.12),k);poly(g,ngon(x,5.22,.05),'#fff')}};
VE.bai_giu_xe=g=>{poly(g,[[-10,-12],[10,-12],[10,12],[-10,12]],ROAD);poly(g,[[-10,-12],[10,-12],[-10,12]],sh(ROAD,.05));
 const t=.42,c='#d8cdb8';poly(g,[[-10.2,-12.2],[10.2,-12.2],[10.2-t,-12.2+t],[-10.2+t,-12.2+t]],sh(c,.3));poly(g,[[10.2,-12.2],[10.2,12.2],[10.2-t,12.2-t],[10.2-t,-12.2+t]],sh(c,-.14));poly(g,[[-10.2,12.2],[10.2,12.2],[10.2-t,12.2-t],[-10.2+t,12.2-t]],sh(c,-.26));
 poly(g,[[-10.2,-12.2],[-10.2+t,-12.2+t],[-10.2+t,-3.4],[-10.2,-3.4]],sh(c,.1));poly(g,[[-10.2,3.4],[-10.2+t,3.4],[-10.2+t,12.2-t],[-10.2,12.2]],sh(c,.1));
 for(let i=0;i<9;i++){const y=-11.2+i*2.6;if(i<4||i>5)seg(g,-9.6,y,-4.6,y,.12,'#fff');seg(g,4.6,y,9.6,y,.12,'#fff')}seg(g,-4.6,-.02,-4.6,-.01,.01,'#fff');
 text(g,'BÃI GIỮ XE',0,-9.9,1.35,'#ffffff');
 const o=(x,y,r,c)=>{g.save();g.translate(x,y);g.rotate(r*Math.PI/180);car(g,s,1.9,4.4,c);g.restore()};o(-7.1,-7.3,90,P(5));o(-7.1,-4.7,90,COL.green);o(-7.1,8.3,-90,P(0));o(7.1,-4.7,90,COL.ochre);o(7.1,-2.1,-90,COL.blue);o(7.1,3.1,-90,COL.red);o(7.1,5.7,-90,P(0));
 // mũi tên lối đi
 line(g,[[-8.4,0],[-3.4,0]],.22,'#ffffff');poly(g,[[-3.5,-.5],[-2.5,0],[-3.5,.5]],'#ffffff');
 // thanh chắn, chốt bảo vệ, biển P
 drop(g,rect(-10.15,-2.9,.3,5),.2);for(let i=0;i<7;i++)poly(g,[[-10.15,-2.9+i*.72],[-9.85,-2.9+i*.72],[-9.85,-2.9+(i+1)*.72],[-10.15,-2.9+(i+1)*.72]],i%2?'#ffffff':'#d42a26');
 drop(g,rect(-10.6,2.2,1.9,1.9),.3);fold(g,rect(-10.6,2.2,1.9,1.9),COL.red,1);cone(g,ngon(-10,2.3,.36),-10,2.3,'#39454d',-.2,.3);
 drop(g,rect(-11,-5.4,2,2),.25);poly(g,[[-11,-5.4],[-9,-5.4],[-9,-3.4],[-11,-3.4]],'#ffffff');poly(g,[[-10.9,-5.3],[-9.1,-5.3],[-9.1,-3.5],[-10.9,-3.5]],'#1257a6');text(g,'P',-10,-4.4,1.6,'#ffffff')};
VE.loi_re_vao_bai=g=>{const c='#d1bd96';for(const k of [-1,1]){poly(g,[[-2.9,k*3.8],[3,k*3.8],[3,k*2.8],[-.9,k*2.8],[-1.9,k*3.2]],sh(c,k<0?.12:-.1));seg(g,-1,k*2.86,3,k*2.86,.12,sh(c,.5));}
 poly(g,[[-3,-4.2],[-1.9,-3.3],[-.9,-2.8],[3,-2.8],[3,2.8],[-.9,2.8],[-1.9,3.3],[-3,4.2]],ROAD);poly(g,[[-3,-4.2],[-1.9,-3.3],[-.9,-2.8],[-3,4.2]],sh(ROAD,.07));seg(g,-2.95,-3.2,-2.95,3.2,.16,'#ffffff',[1,.83]);text(g,'LỐI VÀO',.15,-1.1,1.05,YEL);line(g,[[-1.4,.95],[.7,.95]],.3,'#ffffff');poly(g,[[.6,.3],[1.8,.95],[.6,1.6]],'#ffffff')};
VE.tieu_dao=g=>{const H=n=>[...Array(n+1)].map((_,i)=>{const t=i/n,u=1-t;return [u*u*1.5+2*u*t*-.75+t*t*-1.5,u*u*-2.5+2*u*t*-1+t*t*2.5]}),pts=[[-1.5,-2.5],...H(5)],C=[-.95,-1.55],sc=k=>pts.map(([x,y])=>[C[0]+(x-C[0])*k,C[1]+(y-C[1])*k]);
 drop(g,path(pts),.18);cone(g,pts,...C,'#efe9dc',-.18,.2);cone(g,sc(.8),...C,SIDE,-.12,.12);cone(g,sc(.6),...C,'#7fa35f',-.25,.25)};
VE.vong_xuyen=g=>{const R=17,arc=(r,a,b,n=14)=>[...Array(n+1)].map((_,i)=>{const t=a+(b-a)*i/n;return [Math.cos(t)*r,Math.sin(t)*r]});
 for(let q=0;q<4;q++){const m=Q+q*Math.PI/2,d=.335,n=6;for(let i=0;i<n;i++){const a=m-d+2*d*i/n,b=m-d+2*d*(i+1)/n,k=-.16+.3*sun(m)+(i%2?-.05:.04);poly(g,[...arc(R,a,b,2),...arc(19.4,a,b,2).reverse()],sh(SIDE,k))}line(g,arc(R+.12,m-d,m+d),.28,'#f6f1e6')}
 fill(g,path(ngon(0,0,R,64)),ROAD);for(let i=0;i<32;i+=2)poly(g,[[0,0],...arc(R,i*Math.PI/16,(i+1)*Math.PI/16,3)],sh(ROAD,.035));
 for(let q=0;q<4;q++){const m=Q+q*Math.PI/2;line(g,arc(16.5,m-.33,m+.33),.17,'#ffffff')}
 g.save();g.setLineDash([1.5,1.64]);g.strokeStyle='#ffffff';g.lineWidth=.17;g.beginPath();g.arc(0,0,12,0,7);g.stroke();g.restore();
 for(let q=0;q<4;q++){const m=Q+q*Math.PI/2,a=m+.2,b=m-.2;line(g,arc(14.3,a,b,10),.34,'#ffffff');const e=[Math.cos(b)*14.3,Math.sin(b)*14.3],t=b-Math.PI/2,u=[Math.cos(t),Math.sin(t)],n=[-u[1],u[0]];poly(g,[[e[0]+u[0]*1.2,e[1]+u[1]*1.2],[e[0]+n[0]*.65,e[1]+n[1]*.65],[e[0]-n[0]*.65,e[1]-n[1]*.65]],'#ffffff');
  g.save();g.rotate(q*Math.PI/2);for(let i=0;i<7;i++){const x=-7+i*1.08;poly(g,[[x-.38,-17.6],[x+.38,-17.6],[x,-18.45]],'#ffffff')}g.restore()}
 drop(g,path(ngon(0,0,7,20)),.4);cone(g,ngon(0,0,7,20),0,0,'#ece5d6',-.22,.2);cone(g,ngon(0,0,6.55,20),-.4,-.4,'#7fa35f',-.22,.16);cone(g,ngon(0,0,4.2,14),-.4,-.4,'#95b673',-.14,.2);
 for(const [x,y,r,c] of [[-2.6,-3.7,1.35,0],[2.6,-3.1,1.2,1],[-4.3,.1,1.15,2],[0,-.2,1.6,0],[3.8,1.2,1.25,2],[-2.3,3.5,1.3,1],[1.5,3.9,1.1,0]])cayTai(g,x,y,r,TG[c])};
VE.ho_lan=g=>{const L=6;drop(g,rect(-.17,-L,.3,2*L),.25);for(let y=-5.6;y<=5.7;y+=1.6)fold(g,rect(-.28,y-.13,.5,.26),'#6b757a',.6);[['#f2f4f3'],['#b7c0c3'],['#e3e7e7'],['#8b969b']].forEach(([c],i)=>poly(g,[[-.17+i*.08,-L],[-.09+i*.08,-L],[-.09+i*.08,L],[-.17+i*.08,L]],c));for(const y of [-L,L-.35])poly(g,[[-.17,y],[.15,y],[.15,y+.35],[-.17,y+.35]],'#d8892f')};
VE.ruong_lua=g=>{frame(g,-6,-5.5,12,11,.45,'#b0956a');pleat(g,-5.55,-5.05,11.1,10.1,10,'#8ea45c');const c='#c5d183';for(let r=0;r<10;r++)for(let i=0;i<13;i++){const x=-5.1+i*.85+(r%2?.2:-.1),y=-4.72+r*1.01;poly(g,[[x-.14,y+.14],[x-.17,y-.2],[x,y+.05]],c);poly(g,[[x+.14,y+.14],[x+.17,y-.2],[x,y+.05]],sh(c,-.25))}};
const mui=(g,y,r=.26)=>cone(g,ngon(0,y,r),0,y,'#f0a81f',-.2,.4);
const chan=(g,L=8)=>{for(const y of [-L+.28,L-.28])mui(g,y)};
VE.dai_phan_cach_be_tong=g=>{const p=rect(-.3,-8,.6,16);drop(g,p,.22);for(let i=0;i<8;i++){const y=-8+i*2;poly(g,[[-.3,y],[-.08,y],[-.08,y+1.94],[-.3,y+1.94]],'#e6dfd0');poly(g,[[-.08,y],[.08,y],[.08,y+1.94],[-.08,y+1.94]],'#fbf7ee');poly(g,[[.08,y],[.3,y],[.3,y+1.94],[.08,y+1.94]],'#aaa292')}chan(g)};
VE.dai_phan_cach_rao_sat=g=>{const p=rect(-.28,-8,.56,16);drop(g,p,.22);poly(g,[[-.28,-8],[0,-8],[0,8],[-.28,8]],'#8d9aa3');poly(g,[[0,-8],[.28,-8],[.28,8],[0,8]],'#5c6971');for(let i=0;i<40;i++)seg(g,-.16,-7.8+i*.4,.16,-7.8+i*.4,.06,'#d9e0e3');seg(g,0,-8,0,8,.09,'#f4f7f7');for(let i=1;i<10;i++)cone(g,ngon(0,-8+i*1.6,.17,4,0),0,-8+i*1.6,'#eef2f2',-.35,.4);chan(g)};
const damCo=(g,extra)=>{const p=path([[-.95,-8],[.95,-8],[1.4,-7.5],[1.4,7.5],[.95,8],[-.95,8],[-1.4,7.5],[-1.4,-7.5]]);drop(g,p,.25);fold(g,p,'#e7dfcf',.9);const q=path([[-.78,-7.72],[.78,-7.72],[1.14,-7.35],[1.14,7.35],[.78,7.72],[-.78,7.72],[-1.14,7.35],[-1.14,-7.35]]);g.save();g.clip(q);for(let i=0;i<10;i++){const y=-7.75+i*1.55,c='#8aa866';poly(g,[[-1.2,y],[0,y+.775],[-1.2,y+1.55]],sh(c,.16));poly(g,[[1.2,y],[0,y+.775],[1.2,y+1.55]],sh(c,-.17));poly(g,[[-1.2,y],[1.2,y],[0,y+.775]],sh(c,.05));poly(g,[[-1.2,y+1.55],[1.2,y+1.55],[0,y+.775]],sh(c,-.06))}g.restore();extra&&extra();for(const y of [-7.86,7.86])mui(g,y,.24)};
VE.dai_phan_cach_tham_co=g=>damCo(g);
VE.dai_phan_cach_cay_xanh=g=>damCo(g,()=>[-5.6,-1.87,1.87,5.6].forEach((y,i)=>cayTai(g,0,y,1.28,TG[i%2?2:0])));
VE.dai_phan_cach_cay_bui=g=>damCo(g,()=>{for(let i=0;i<9;i++)cayTai(g,i%2?.4:-.4,-6.6+i*1.65,.62,TG[i%3])});

/* ---- xe ưu tiên tắt / bật đèn ---- */
const xm=f=>g=>{MOTO=true;g.save();f(g);g.restore();MOTO=false};VE.xe_may=xm(g=>moto(g,s,.8,2,COL.red));VE.xe_may_lai_phai=xm(g=>moto(g,s,.8,2,COL.green,.4));
const bat=f=>g=>{LIT=true;f(g);LIT=false};
const cuuHoa=g=>{truck(g,s,2.5,8.4,FIRE,0,{fire:1,cargo:FIRE})},congAn=g=>police(g,s,1.9,4.7),cuuThuong=g=>ambulance(g,s,2.05,5.4);
Object.assign(VE,{xe_cong_an:congAn,xe_cuu_thuong:cuuThuong,xe_cuu_hoa:cuuHoa,xe_cong_an_bat_den:bat(congAn),xe_cuu_thuong_bat_den:bat(cuuThuong),xe_cuu_hoa_bat_den:bat(cuuHoa)});
VE.xe_quan_su=g=>{const w=2.26,y=-3.4,c='#5f6f45';shadow(g,s,rect(-w/2,y,w,6.8));wheels4(g,s,w,6.8,0,[-.66,.42,.72],.36,.86);mirrors(g,s,w,y+.62,STY[s].ink,.3);fill(g,rect(-.7,-1.7,1.4,.6),'#20262d');cab(g,s,w,y,1.8,c);
 cone(g,ngon(0,y+1.32,.43,10),0,y+1.32,'#2b3136',-.3,.2);cone(g,ngon(0,y+1.32,.18),0,y+1.32,'#8b9270',-.2,.2);
 const b=y+2.1,h=6.8-2.1;fold(g,rect(-w/2,b,w,h),c,.6);const n=5,d=h/n;for(let i=0;i<n;i++){const q=b+i*d;g.globalAlpha=.75;poly(g,[[-w/2,q],[0,q],[0,q+d*.5],[-w/2,q+d*.5]],sh(c,.22));poly(g,[[0,q],[w/2,q],[w/2,q+d*.5],[0,q+d*.5]],sh(c,-.04));poly(g,[[-w/2,q+d*.5],[0,q+d*.5],[0,q+d],[-w/2,q+d]],sh(c,.02));poly(g,[[0,q+d*.5],[w/2,q+d*.5],[w/2,q+d],[0,q+d]],sh(c,-.26));g.globalAlpha=1;for(const k of [-1,1])poly(g,ngon(k*w*.46,q+d*.5,.05,4),'#d8d3b0')}rearL(g,s,w,6.8)};

/* ---- container: đầu kéo + rơ-moóc xếp nếp, chốt kéo tại y=KP ---- */
const KP=1.85,Y0=.56;
const khung=(g,wheelTop)=>{fill(g,rect(-.48,-1,.96,4.05),'#20272d');seg(g,-.4,-1,-.4,3,.07,'#4b575f');seg(g,.4,-1,.4,3,.07,'#323c43');for(const y of [1.45,2.5])for(const k of [-1,1]){fill(g,rect(k*.82-.34,y-.44,.68,.88),'#14181d');poly(g,[[k*.82-.34,y-.44],[k*.82+.34,y-.44],[k*.82+.28,y-.3],[k*.82-.28,y-.3]],'#39424a')}
 cone(g,ngon(0,KP,.5),0,KP,'#7c8890',-.3,.3);poly(g,ngon(0,KP,.14),'#1b2126')};
const ongHoi=g=>{for(const [x,c] of [[-.26,'#d9433a'],[0,'#e8c03c'],[.26,'#4f8fc4']])line(g,[[x,-.75],[x+.13,-.4],[x-.1,-.02],[x+.06,.34],[x,.7]],.065,c)};
function mooc(g,L,c,doors=1){const w=2.44,y=-(KP-Y0),Y=y+L;shadow(g,s,rect(-w/2,y,w,L));for(const q of (L>9?[Y-3.3,Y-2.1,Y-.9]:[Y-2.1,Y-.9]))for(const k of [-1,1])fill(g,rect(k*(w/2-.1)-.2,q-.46,.4,.92),'#14181d');fill(g,rect(-.8,y-.12,1.6,.2),'#20272d');
 frame(g,-w/2,y,w,L,.15,c);pleat(g,-w/2+.15,y+.15,w-.3,L-.3,L>9?18:10,c);for(const k of [-1,1])for(const q of [y,Y-.26])poly(g,[[k*w/2-(k>0?.26:0),q],[k*w/2+(k<0?.26:0),q],[k*w/2+(k<0?.26:0),q+.26],[k*w/2-(k>0?.26:0),q+.26]],sh(c,k<0?.42:-.36));
 seg(g,0,Y-.75,0,Y,.05,'#00000066');fill(g,rect(-w/2+.45,Y-.02,w-.9,.1),'#20272d');for(const k of [-1,1])fill(g,rect(k*.95-.22,Y-.06,.44,.13),'#d22f27')}
const keoBang=(g,c)=>{const w=2.36,y=-3.1;shadow(g,s,rect(-w/2,y,w,2.45));wheels4(g,s,w,6.2,0,[-.6],.36,.95);khung(g);mirrors(g,s,w,y+.42,STY[s].ink,.32);cab(g,s,w,y,2.45,c);poly(g,[[-.5,y+1.15],[.5,y+1.15],[.42,y+1.45],[-.42,y+1.45]],sh(c,-.34));ongHoi(g)};
const keoMy=(g,c,a=0)=>{const y=-3.1;const sil=path([[-.75,y],[.75,y],[1.12,y+.35],[1.16,y+1.3],[.9,y+1.5],[.9,y+2.3],[1.06,y+2.5],[1.06,y+3.55],[-1.06,y+3.55],[-1.06,y+2.5],[-.9,y+2.3],[-.9,y+1.5],[-1.16,y+1.3],[-1.12,y+.35]]);shadow(g,s,sil);wheels4(g,s,2.34,6.2,a,[-.74],.34,.95);khung(g);
 for(const k of [-1,1]){seg(g,k*.85,y+1.78,k*1.2,y+1.78,.05,'#20272d');fold(g,rect(k*1.22-.06,y+1.5,.12,.56),'#39454d',.8)}
 // chắn bùn, ca-pô dài gấp sống giữa
 for(const k of [-1,1]){poly(g,[[k*.6,y+.06],[k*.82,y+.04],[k*1.14,y+.36],[k*.72,y+.5]],sh(c,k<0?.2:-.02));poly(g,[[k*1.14,y+.36],[k*1.17,y+1.28],[k*.85,y+1.5],[k*.72,y+.5]],sh(c,k<0?-.04:-.3))}
 poly(g,[[-.62,y],[0,y],[0,y+1.55],[-.86,y+1.55]],sh(c,.2));poly(g,[[.62,y],[0,y],[0,y+1.55],[.86,y+1.55]],sh(c,-.12));poly(g,[[-.62,y],[.62,y],[0,y+.42]],sh(c,.4));fill(g,rect(-.5,y-.03,1,.11),'#d5dadb');for(const k of [-1,1])poly(g,[[k*.72,y+.09],[k*.86,y+.1],[k*1.08,y+.33],[k*.9,y+.3]],STY[s].lampF);
 // cabin và khoang ngủ
 fold(g,path([[-.88,y+1.45],[.88,y+1.45],[.92,y+2.4],[-.92,y+2.4]]),c,.5);fold(g,path([[-.8,y+1.5],[0,y+1.4],[.8,y+1.5],[.74,y+1.95],[-.74,y+1.95]]),STY[s].glass,.9);for(let i=-2;i<=2;i++)poly(g,ngon(i*.28,y+2.12,.05,4,0),'#ffc86a');
 fold(g,path([[-.95,y+2.32],[.95,y+2.32],[1.06,y+2.5],[1.06,y+3.55],[-1.06,y+3.55],[-1.06,y+2.5]]),sh(c,.05),.75);
 for(const k of [-1,1]){cone(g,ngon(k*1.14,y+2.28,.15),k*1.14,y+2.28,'#d3dadd',-.3,.5);poly(g,ngon(k*1.14,y+2.28,.075),'#1b2126')}};
const ghep=(g,keo,L,c,r=0,kp=KP)=>{keo();g.save();g.translate(0,kp);g.rotate(r);mooc(g,L,c);g.restore()};
VE.container_dau_bang_40=g=>ghep(g,()=>keoBang(g,COL.red),12.3,'#b4573a');
VE.container_dau_bang_20=g=>ghep(g,()=>keoBang(g,COL.red),6.85,'#b4573a');
VE.container_dau_my_40=g=>ghep(g,()=>keoMy(g,'#a8322c'),12.3,'#dfdacd');
VE.container_dau_my_re=g=>ghep(g,()=>keoMy(g,'#a8322c',.5),6.5,'#dfdacd',-.54,2.16);

/* ---- người, hai bánh, cửa mở ---- */
VE.nguoi_di_bo_tre_em=g=>{g.save();g.scale(.82,.82);ped(g,s,COL.red);fold(g,path([[-.15,.06],[.15,.06],[.19,.16],[.17,.32],[-.17,.32],[-.19,.16]]),COL.ochre,.8);g.restore()};
VE.xe_dap_tre_em=g=>{g.save();g.scale(.86,.86);bike(g,s,.65,1.75,COL.ochre,0,{head:'hair',shirt:COL.red});g.restore()};
VE.o_to_mo_cua=g=>{car(g,s,1.9,4.4,COL.red);const c=COL.red;poly(g,[[-.9,-.55],[-.72,-.5],[-.72,.42],[-.9,.46]],'#1b2328');poly(g,[[-.74,-.2],[-.6,-.2],[-.6,.3],[-.74,.3]],'#6b5a4b');
 const A=[-.88,-.6],B=[-1.95,-.22],n=[.06,.17],p=[A,B,[B[0]+n[0],B[1]+n[1]],[A[0]+n[0],A[1]+n[1]]];drop(g,path(p),.15);const m=(u,v)=>[A[0]+(B[0]-A[0])*u+n[0]*v,A[1]+(B[1]-A[1])*u+n[1]*v];poly(g,[m(0,0),m(1,0),m(1,.5),m(0,.5)],sh(c,.28));poly(g,[m(0,.5),m(1,.5),m(1,1),m(0,1)],sh(c,-.22));poly(g,[m(.18,.34),m(.85,.34),m(.85,.66),m(.18,.66)],STY[s].glass)};
VE.xe_may_nga=g=>{line(g,[[.3,-.2],[1.25,-.72]],.12,'#00000030');const c=COL.red;g.save();g.rotate(.49);
 for(const y of [-.66,.66]){const p=ngon(0,y,.17,10,0,.34);drop(g,path(p),.08);poly(g,p,'#14181d');cone(g,ngon(0,y,.08,8,0,.19),0,y,'#8b969b',-.3,.3)}
 const b=[[-.11,-.48],[.1,-.5],[.27,-.12],[.29,.3],[.16,.66],[-.02,.78],[-.12,.55]];drop(g,path(b),.1);cone(g,b,.06,.1,c,-.3,.32);poly(g,[[.04,.02],[.2,.06],[.2,.42],[.1,.52],[.02,.44]],'#2c333b');poly(g,[[-.02,.72],[.12,.66],[.1,.74]],'#d22f27');line(g,[[-.06,-.62],[.5,-.5]],.07,STY[s].ink);poly(g,ngon(.5,-.5,.06,6),STY[s].ink);poly(g,[[.02,-.5],[.14,-.52],[.1,-.6],[.04,-.6]],STY[s].lampF);g.restore();
 g.save();g.translate(1.5,-.9);g.rotate(.9);const j='#39445a',t=COL.blue;for(const [k,x,y] of [[-1,-.24,.78],[1,.3,.76]]){limb(g,s,[[k*.12,.2],[k*.2,.48],[x,y]],.15,j);poly(g,ngon(x,y+.04,.11,6,0,.13),'#222a33')}
 for(const P of [[[-.2,-.14],[-.42,-.26],[-.5,-.5]],[[.2,-.12],[.44,.05],[.5,.28]]]){limb(g,s,P,.12,t);poly(g,ngon(...P[2],.075),SKIN)}
 const b2=[[-.2,-.3],[.2,-.3],[.3,-.1],[.22,.28],[-.22,.28],[-.3,-.1]];drop(g,path(b2),.08);cone(g,b2,0,-.04,t,-.28,.3);head(g,s,-.44,'#f4f5f6',.18);g.restore()};

/* ---- đèn tín hiệu ---- */
const DEN={r:'#ff3b30',y:'#ffc81e',g:'#2fd866'},VO='#333d45';
const hop=(g,x,y,w,h)=>{const c=.14,X=x+w/2,Y=y+h/2,a=x-w/2,b=y-h/2,p=path([[a+c,b],[X-c,b],[X,b+c],[X,Y-c],[X-c,Y],[a+c,Y],[a,Y-c],[a,b+c]]);drop(g,p,.16);fold(g,p,VO,1);fill(g,path([[a+c+.04,b+.07],[X-c-.04,b+.07],[X-.07,b+c+.04],[X-.07,Y-c-.04],[X-c-.04,Y-.07],[a+c+.04,Y-.07],[a+.07,Y-c-.04],[a+.07,b+c+.04]]),'#262e35')};
const bong=(g,x,y,c,on)=>{const r=.38;if(on)halo(g,x,y,.82,DEN[c],.22);poly(g,ngon(x,y,r+.05),'#12171b');if(on){cone(g,ngon(x,y,r),x-.05,y-.05,DEN[c],-.16,.38);poly(g,ngon(x-.05,y-.05,.13),mix(DEN[c],'#ffffff',.65))}else cone(g,ngon(x,y,r),x-.04,y-.04,'#3b454d',-.45,.16);poly(g,[[x-.36,y-.2],[x-.17,y-.4],[x+.17,y-.4],[x+.36,y-.2],[x+.2,y-.31],[x-.2,y-.31]],'#0d1114')};
const so=(g,x,y,t,c,w=2,h=1.64)=>{const a=x-w/2,b=y-h/2,X=x+w/2,Y=y+h/2,k=.2,p=(m)=>[[a+k,b+m],[X-k,b+m],[X-m,b+k],[X-m,Y-k],[X-k,Y-m],[a+k,Y-m],[a+m,Y-k],[a+m,b+k]];drop(g,path(p(0)),.14);fill(g,path(p(0)),DEN[c]);fill(g,path(p(.06)),'#11161a');poly(g,[[a+k,b+.06],[X-k,b+.06],[a+.06,Y-k],[a+.06,b+k]],'#1e262c');text(g,t,x,y,h*.83,DEN[c])};
const tru=(g,y,h)=>{poly(g,[[-.09,y],[0,y],[0,y+h],[-.09,y+h]],'#8d989d');poly(g,[[0,y],[.09,y],[.09,y+h],[0,y+h]],'#59646a')};
const den3=g=>{tru(g,-1.9,.5);so(g,0,-2.62,'15','r');hop(g,0,0,1.12,3.24);['r','y','g'].forEach((c,i)=>bong(g,0,i-1,c,i==0))};
VE.den_3_mau_doc=den3;
VE.den_3_mau_ngang=g=>{tru(g,-.9,.5);so(g,0,-1.52,'10','g');hop(g,0,0,3.24,1.12);['r','y','g'].forEach((c,i)=>bong(g,i-1,0,c,i==2))};
VE.den_co_mui_ten=g=>{den3(g);hop(g,1.27,1.06,1.1,1.12);line(g,[[1.04,1.46],[1.04,.96],[1.35,.96]],.17,DEN.g);poly(g,[[1.33,.7],[1.65,.96],[1.33,1.22]],DEN.g);so(g,1.42,-.25,'10','g',1.5,1.25)};
VE.den_2_mau=g=>{tru(g,-1.4,.5);so(g,0,-2.08,'10','g');hop(g,0,0,1.12,2.24);bong(g,0,-.5,'r',0);bong(g,0,.5,'g',1)};
VE.den_vang_nhay=g=>{hop(g,0,0,1.16,1.16);bong(g,0,0,'y',1)};
const nguoi=(g,y,c,di)=>{const w=.115;poly(g,ngon(0,y-.36,.1),c);const L=q=>line(g,q,w,c);if(di){poly(g,[[-.07,y-.24],[.09,y-.24],[.08,y+.06],[-.08,y+.06]],c);L([[-.02,y-.2],[-.2,y-.06],[-.24,y+.06]]);L([[.04,y-.2],[.2,y-.08],[.27,y-.1]]);L([[0,y],[-.08,y+.2],[-.24,y+.4]]);L([[.02,y],[.15,y+.18],[.2,y+.4]])}else{poly(g,[[-.13,y-.24],[.13,y-.24],[.1,y+.08],[-.1,y+.08]],c);for(const k of [-1,1]){L([[k*.17,y-.22],[k*.2,y+.06]]);L([[k*.06,y+.04],[k*.07,y+.42]])}}};
VE.den_nguoi_di_bo=g=>{tru(g,-1.4,.5);so(g,0,-2.08,'10','g');hop(g,0,0,1.2,2.36);for(const y of [-.55,.55])poly(g,[[-.45,y-.49],[.45,y-.49],[.45,y+.49],[-.45,y+.49]],'#12171b');nguoi(g,-.54,'#4a3436',0);halo(g,0,.55,.62,DEN.g,.14);nguoi(g,.56,DEN.g,1)};

/* ---- giá long môn ---- */
const ICO={
 len:(g,x,y)=>{poly(g,[[x-.11,y+.55],[x-.11,y-.1],[x-.32,y-.1],[x,y-.58],[x+.32,y-.1],[x+.11,y-.1],[x+.11,y+.55]],'#fff')},
 lenPhai:(g,x,y)=>{ICO.len(g,x,y);poly(g,[[x,y+.02],[x+.42,y+.02],[x+.42,y-.2],[x+.86,y+.13],[x+.42,y+.46],[x+.42,y+.24],[x,y+.24]],'#fff')},
 oto:(g,x,y,b)=>{poly(g,[[x-.46,y-.5],[x+.46,y-.5],[x+.6,y-.08],[x+.7,y+.02],[x+.7,y+.38],[x+.58,y+.38],[x+.58,y+.56],[x+.32,y+.56],[x+.32,y+.38],[x-.32,y+.38],[x-.32,y+.56],[x-.58,y+.56],[x-.58,y+.38],[x-.7,y+.38],[x-.7,y+.02],[x-.6,y-.08]],'#fff');poly(g,[[x-.37,y-.4],[x+.37,y-.4],[x+.46,y-.1],[x-.46,y-.1]],b);for(const k of [-1,1])poly(g,ngon(x+k*.47,y+.15,.1),b)},
 banh:(g,x,y,r,w)=>{g.strokeStyle='#fff';g.lineWidth=w;g.beginPath();g.arc(x,y,r,0,7);g.stroke()},
 may:(g,x,y)=>{ICO.banh(g,x-.33,y+.14,.16,.1);ICO.banh(g,x+.36,y+.14,.16,.1);poly(g,[[x-.46,y-.14],[x-.05,y-.16],[x+.08,y-.06],[x+.2,y-.2],[x+.27,y-.12],[x+.12,y+.16],[x-.14,y+.16],[x-.24,y-.02]],'#fff');line(g,[[x+.36,y+.14],[x+.2,y-.3],[x+.06,y-.32]],.07,'#fff')},
 dap:(g,x,y)=>{ICO.banh(g,x-.32,y+.1,.2,.055);ICO.banh(g,x+.32,y+.1,.2,.055);line(g,[[x-.32,y+.1],[x-.14,y-.18],[x+.2,y-.18],[x-.02,y+.1],[x-.32,y+.1]],.055,'#fff');line(g,[[x-.02,y+.1],[x-.18,y-.28]],.055,'#fff');line(g,[[x-.28,y-.29],[x-.08,y-.29]],.06,'#fff');line(g,[[x+.32,y+.1],[x+.17,y-.3],[x+.32,y-.32]],.055,'#fff')}};
VE.gia_long_mon=g=>{g.save();g.translate(.35,.55);g.globalAlpha=.18;fill(g,rect(-7,-.1,14,.4),'#081018');for(const k of [-1,1])fill(g,path(ngon(k*7,0,.7)),'#081018');g.restore();
 const A='#a3afb7',B='#6d7a83';for(const k of [-1,1])line(g,[[k*5.8,.28],[k*6.6,.55],[k*7,1.1],[k*7,1.5]],.17,B);
 for(let i=0;i<14;i++){const x=-7+i;poly(g,[[x,-.28],[x+1,-.28],[x+.5,.28]],i%2?'#8a97a0':'#97a4ac');line(g,[[x,-.28],[x+.5,.28],[x+1,-.28]],.07,'#c9d2d7')}seg(g,-7,-.3,7,-.3,.15,A);seg(g,-7,.3,7,.3,.15,B);
 const bang=(x,w,c,in_,f)=>{seg(g,x,-.75,x,.1,.16,'#55616a');const a=x-w/2,y=-4,h=3.4;drop(g,rect(a,y,w,h),.28);poly(g,[[a,y],[a+w,y],[a+w,y+h],[a,y+h]],c);poly(g,[[a,y],[a+w,y],[a,y+h]],sh(c,.08));g.strokeStyle=in_;g.lineWidth=.09;g.lineJoin='miter';g.strokeRect(a+.14,y+.14,w-.28,h-.28);f(a,y)};
 const X='#2f64c4';bang(-4.4,2.8,X,'#fff',()=>{ICO.len(g,-4.4,-3.1);ICO.oto(g,-4.4,-1.55,X)});bang(-1.2,2.8,X,'#fff',()=>{ICO.lenPhai(g,-1.35,-3.1);ICO.may(g,-1.2,-1.95);ICO.dap(g,-1.2,-1.12)});
 bang(3.4,5.2,'#f5a623','#15181b',()=>{text(g,'GIỮ KHOẢNG CÁCH',3.4,-2.8,.76,'#15181b',{max:4.6});text(g,'AN TOÀN',3.4,-1.78,.76,'#15181b')});
 for(const k of [-1,1]){cone(g,ngon(k*7,0,.7),k*7,0,'#5d6973',-.3,.25);cone(g,ngon(k*7,0,.36),k*7,0,'#c3cbd1',-.2,.4)}};
})();
