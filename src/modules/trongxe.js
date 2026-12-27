/* ---------- khung nhìn trong xe: khoang xe, bàn đạp (28/12/2026) ----------
 Khung phóng to có z.nhin='khoang': khoang ô tô nhìn từ trên xuống (đã bỏ mui), đầu xe hướng lên. z.target: xe đang nói tới.
   z.be: 'me' mẹ bế bé ở ghế trước | 'dung' bé đứng sau khe hai ghế, không cài gì | 'ghe' bé ngồi ghế trẻ em ở hàng sau, có dây.
   z.ph: giây (giờ cảnh) xe bắt đầu phanh gấp. Người không cài dây trôi về phía trước, người cài dây chỉ chúi nhẹ. Bé dừng trước khi chạm vào đâu, không vẽ cảnh bị thương.
 z.nhin='bandap': chân phải và hai bàn đạp của xe số tự động, nhìn từ trên xuống.
   z.chai: [[giây, x, y], ...] chai nước lăn trên sàn (toạ độ khung 900 × 900; dưới bàn phanh là 372, 400), z.ket: giây bàn phanh bị kẹt.
   z.moc: [[giây, dáng, mức đạp 0–1], ...]; dáng: 'phanh' (gót giữ, mũi trên phanh) | 'ga' (gót giữ nguyên chỗ, xoay mũi sang ga) | 'nhac' (nhấc cả bàn chân) | 'lech' (cả bàn chân lệch hẳn sang ga) | 'hai' (hai chân hai bàn đạp).
 z.chu2: chữ dưới khung đổi từ giây z.t2 (khoang: mặc định lúc phanh). Kiểu Đông Hồ có nét mực, kiểu ngọc trai không nét. Hình chỉ theo T.
 Bọc drawZooms và nhinUI, nạp sau ghelai.js, trước ui.js. */
NHINK.khoang='Khoang xe nhìn từ trên xuống';NHINK.bandap='Bàn chân và bàn đạp';
const BENHIN={me:'Mẹ bế bé ở ghế trước',dung:'Bé đứng ở hàng sau, không cài dây',ghe:'Bé ngồi ghế trẻ em ở hàng sau'};
const TRONGXE=(()=>{const {shape,box,ell,fill,edge,ln,put,mix,sh}=STK,RW=900,RH=900;
let I='#2b211a',KEM='#fbeecb',muc=true;
const nap=()=>{const q=styleOf().gk||DH;I=q.I;KEM=q.KEM;muc=styleOf().id!='ngoctrai'};
// tô một mảng: Đông Hồ viền mực, ngọc trai chuyển sắc nhẹ
const to=(g,p,c,w=6)=>{if(muc){fill(g,p,c);edge(g,p,I,w);return}const [x,y,X,Y]=p.b,q=g.createLinearGradient(x,y,X,Y);q.addColorStop(0,sh(c,.22));q.addColorStop(.5,c);q.addColorStop(1,sh(c,-.2));fill(g,p,q)};
const em=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
const bongMem=(g,f,b=18,y=8)=>{g.save();g.shadowColor='rgba(0,0,0,.38)';g.shadowBlur=b;g.shadowOffsetY=y;f();g.restore()};
/* ---- người nhìn từ trên: vai, tay, đầu; quay mặt lên trên (đầu xe) ---- */
function nguoi(g,x,y,k,ao,toc,tay){put(g,x,y,0,g=>{
 const vai=shape([[-78,18],[-70,-22],[-34,-36],[34,-36],[70,-22],[78,18],[52,44],[-52,44]]);
 if(tay)for(const [a,b,c,d] of tay){const p=[[a,b],[c,d]];g.lineCap='round';if(muc)ln(g,...p[0],...p[1],40,I);ln(g,...p[0],...p[1],30,sh(ao,-.12));if(muc)fill(g,ell(c,d,19),I);fill(g,ell(c,d,15),'#eab58e')}
 bongMem(g,()=>fill(g,vai,ao),12,6);to(g,vai,ao,6);
 fill(g,ell(0,-14,15,30),'#eab58e');const d=ell(0,2,40,43);to(g,d,toc,6);fill(g,ell(0,-34,24,13),'#eab58e');if(!muc){g.save();g.globalAlpha=.35;fill(g,ell(-12,-8,14,18),'#ffffff');g.restore()}},k)}
const dayAn=(g,x,y,k,s=1)=>put(g,x,y,0,g=>{for(const [w,c] of muc?[[17,I],[10,'#3c434c']]:[[12,'#2a2f37']])ln(g,-50*s,-34,42*s,44,w,c)},k);
function ghe(g,x,y,w,h,c){const lung=box(x-w/2,y+h*.32,w,h*.36,26),nem=box(x-w/2+6,y-h/2,w-12,h*.88,30);bongMem(g,()=>fill(g,nem,c));to(g,nem,c);fill(g,box(x-w*.3,y-h*.38,w*.6,h*.6,18),sh(c,.12));to(g,lung,sh(c,-.1));to(g,box(x-w*.24,y+h*.5,w*.48,h*.2,14),sh(c,-.04))}
/* ---- khoang xe ---- */
function khoang(g,z,o){const ph=+z.ph||1e9,a=T-ph,VAI='#c9b48f',v0=1;
 // độ trôi của người không cài dây: 1/2·a·t² rồi đứng lại, sau đó bật nhẹ về
 const tro=(D,g2=1)=>{if(a<=0)return 0;const u=em(a/.42),ve=em((a-1.25)/.8);return D*g2*(u-.28*ve)},chui=tro(1);
 fill(g,box(0,0,RW,RH,0),muc?'#5b564d':'#3a4048');
 for(let i=0;i<9;i++){const y=((i*130+T*(a>0?260*Math.max(0,1-a/1.1):260))%1170)-130;fill(g,box(26,y,14,72,5),'#f3ead2');fill(g,box(RW-40,y,14,72,5),'#f3ead2')} // vạch đường chạy ngoài cửa
 const than=shape([[126,980],[112,560],[118,200],[168,64],[300,18],[600,18],[732,64],[782,200],[788,560],[774,980]]);bongMem(g,()=>fill(g,than,'#f4f1e8'),30,10);to(g,than,'#f4f1e8',9);
 to(g,shape([[196,150],[300,92],[600,92],[704,150],[676,212],[600,186],[300,186],[224,212]]),'#a9c9d8',6); // kính lái
 const san=box(164,200,572,760,52);to(g,san,'#4a4640',6);
 to(g,box(172,204,556,92,34),'#2f3238',6);fill(g,box(560,226,130,40,12),'#454a52');fill(g,box(420,218,86,58,10),'#1b2430');fill(g,box(428,225,70,44,6),'#5aa6c4'); // táp-lô, màn hình
 ghe(g,300,452,190,210,VAI);ghe(g,600,452,190,210,VAI);to(g,box(420,360,60,210,20),'#3a3d43',5);fill(g,box(434,404,32,50,10),'#8d949c');
 // hàng ghế sau: một băng dài
 const bang=box(196,664,508,190,34);bongMem(g,()=>fill(g,bang,VAI));to(g,bang,VAI);to(g,box(196,806,508,74,26),sh(VAI,-.1));for(const x of [365,535])ln(g,x,672,x,870,muc?5:4,muc?I+'88':'#8e7b5a');
 // vô lăng, người lái
 const v=shape([...Array(20)].map((_,i)=>[300+Math.cos(i*Math.PI/10)*66,318+Math.sin(i*Math.PI/10)*34]));edge(g,v,I,muc?20:16);edge(g,v,'#22262c',12);
 nguoi(g,300,470-26*chui,1,'#3a719f','#2a2320',[[-62,-14,-52,-128+26*chui],[62,-14,52,-128+26*chui]]);dayAn(g,300,472-26*chui,1);
 const be=(x,y,k,tay)=>nguoi(g,x,y,k,'#e8a13a','#3a2a20',tay),canh=(x,y,r)=>{if(a<0||a>2.6)return;const e=Math.min(1,a/.15)*clamp((2.6-a)/.4,0,1);g.save();g.globalAlpha*=e*(.75+.25*Math.sin(T*11));g.setLineDash([22,14]);edge(g,ell(x,y,r),'#e0322c',10);g.restore()};
 const mt=(x,y0,y1)=>{if(a<=.05)return;const e=clamp(a/.3,0,1),yy=y0+(y1-y0)*e;g.save();g.globalAlpha*=.9;for(const [w,c] of [[26,'#fff6dc'],[15,'#e0322c']]){ln(g,x,y0,x,yy,w,c);g.lineCap=g.lineJoin='round';g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x-28,yy+30);g.lineTo(x,yy);g.lineTo(x+28,yy+30);g.stroke()}g.restore()};
 if(z.be=='ghe'){ // ghế trẻ em ở hàng sau bên phải
  const vo=shape([[532,672],[560,646],[660,646],[688,672],[694,792],[666,842],[554,842],[526,792]]);bongMem(g,()=>fill(g,vo,'#c0392f'));to(g,vo,'#c0392f');to(g,shape([[556,690],[576,668],[644,668],[664,690],[668,790],[648,818],[572,818],[552,790]]),'#f0e4cd',5);
  nguoi(g,600,470-22*chui,.96,'#a8506a','#2a2320',[[-60,-4,-34,-62],[60,-4,34,-62]]);dayAn(g,600,472-22*chui,.96,-1);
  const y=752-9*chui;be(610,y,.72,[[-60,0,-46,-46],[60,0,46,-46]]);for(const s of [-1,1])for(const [w,c] of muc?[[16,I],[10,'#2f7d4f']]:[[12,'#2f7d4f']]){ln(g,610+s*26,y+24,610+s*20,y-22,w,c);ln(g,610+s*20,y-22,610,y-44,w,c)}fill(g,box(598,y-54,24,20,5),'#ffd35a');
  if(a>.5){g.save();g.globalAlpha*=em((a-.5)/.3);edge(g,ell(610,746,112),'#2fae62',10);g.restore()}}
 else if(z.be=='dung'){nguoi(g,600,470-22*chui,.96,'#a8506a','#2a2320',[[-60,-4,-34,-62],[60,-4,34,-62]]);dayAn(g,600,472-22*chui,.96,-1);
  const y=628-196*tro(1);mt(450,830,830-130*chui);be(450,y,.74,[[-58,-2,-66-10*chui,-54-26*chui],[58,-2,66+10*chui,-54-26*chui]]);canh(450,y-6,84)}
 else{ // mẹ bế bé trong lòng, ghế trước bên phải
  const d=tro(1),y=404-104*d;be(600,y,.62,[[-56,-4,-60-8*d,-50-22*d],[56,-4,60+8*d,-50-22*d]]);nguoi(g,600,482-34*chui,1,'#a8506a','#2a2320',[[-64,-8,-52,-70-34*d],[64,-8,52,-70-34*d]]);dayAn(g,600,484-34*chui,1,-1);mt(712,470,470-110*chui);canh(600,y-6,76)}
 if(envDark()>0){g.fillStyle=`rgba(6,8,18,${(envDark()*.3).toFixed(3)})`;g.fillRect(0,0,RW,RH)}}
/* ---- bàn đạp ---- */
const PX=372,GX=640,PY=318,GY=342,GOT=[392,700]; // tâm bàn phanh, bàn ga, chỗ đặt gót
// dáng chân phải: gót x, y, góc xoay (độ, dương = mũi sang phải), nhấc 0–1
const DANG={phanh:[GOT[0],GOT[1],-3,0],ga:[GOT[0]+8,GOT[1],35,0],nhac:[498,668,14,1],lech:[652,716,-2,.15],hai:[652,716,-2,0]};
function luc(z){const M=(z.moc&&z.moc.length?z.moc:[[0,'phanh',1]]).map(m=>[+m[0],DANG[m[1]]?m[1]:'phanh',clamp(+m[2]||0,0,1)]);let i=0;while(i<M.length-1&&T>=M[i+1][0])i++;const A=M[Math.max(0,i-1)],B=M[i],u=i?em((T-B[0])/.32):1,a=DANG[A[1]],b=DANG[B[1]],tr=(p,q)=>p+(q-p)*u;
 const ap=(m,k)=>k=='P'?(m[1]=='phanh'||m[1]=='hai'?m[2]:0):(m[1]=='ga'||m[1]=='lech'||m[1]=='hai'?m[2]:0);return{d:a.map((v,j)=>tr(v,b[j])),P:tr(ap(A,'P'),ap(B,'P')),G:tr(ap(A,'G'),ap(B,'G')),ten:B[1],hai:tr(+(A[1]=='hai'),+(B[1]=='hai')),u}}
// chiếc giày nhìn từ trên: gót ở gốc, mũi hướng lên
function giay(g,x,y,goc,nhac,lat,c='#7a4a2c'){const k=1+.1*nhac;g.save();g.translate(x,y);g.rotate(goc*Math.PI/180);if(lat)g.scale(-1,1);
 const P=[[-46,28],[-56,-40],[-50,-130],[-62,-230],[-54,-330],[-14,-392],[34,-380],[64,-318],[66,-226],[48,-130],[52,-40],[42,28],[0,44]],p=shape(P);
 g.save();g.translate(8+46*nhac,12+58*nhac);g.globalAlpha*=.36-.12*nhac;fill(g,p,'#0a0d12');g.restore();g.scale(k,k);
 // ống quần, cổ chân
 const q=shape([[-60,24],[60,24],[92,220],[-92,220]],20);to(g,q,'#2f4a6b',7);
 to(g,p,c,8);g.save();g.clip(p);fill(g,ell(0,-20,40,62),sh(c,-.42));fill(g,ell(0,-6,30,44),'#e9e2d2');fill(g,ell(-26,-300,20,60),sh(c,.28));g.restore();
 for(let i=0;i<4;i++){const Y=-118-i*36;ln(g,-24,Y,26,Y-10,muc?13:9,muc?I:'#3a2416');ln(g,-22,Y,24,Y-10,7,'#f3ead2')}g.restore()}
// chai nước nằm ngang, lăn thì vân nước chạy theo quãng đường
function chai(g,C){let i=0;while(i<C.length-1&&T>=+C[i+1][0])i++;const a=C[i],b=C[Math.min(i+1,C.length-1)],u=b===a?0:em((T-a[0])/(b[0]-a[0])),x=a[1]+(b[1]-a[1])*u,y=a[2]+(b[2]-a[2])*u,ph=(x+y)/34;put(g,x,y,.12,g=>{g.save();g.globalAlpha*=.35;fill(g,box(-96,-20,210,62,26),'#0a0d12');g.restore();const p=shape([[-104,-30],[60,-32],[86,-14],[112,-13],[112,13],[86,14],[60,32],[-104,30]],14);to(g,p,'#8fd0ea',7);g.save();g.clip(p);fill(g,box(-60,-40,74,80),'#2f7fc4');for(let k=0;k<3;k++)ln(g,-100,Math.sin(ph+k*2.1)*24,58,Math.sin(ph+k*2.1)*24,5,'#ffffff8c');g.restore();to(g,box(108,-17,24,34,6),'#1f62c4',6)})}
function banDap(g,x,y,w,h,ap,ten,mau){const k=1-.07*ap,dy=-16*ap;g.save();for(const [W,c] of muc?[[46,I],[32,'#8d949c']]:[[34,'#8d949c']])ln(g,x,60,x,y+dy,W,c);g.translate(x,y+dy);g.scale(k,k);const p=box(-w/2,-h/2,w,h,22);bongMem(g,()=>fill(g,p,'#30353c'),22-14*ap,14-10*ap);to(g,p,ap>.02?mix('#30353c',mau,.55*ap):'#30353c',8);
 if(h>w)for(let i=0;i<7;i++)ln(g,-w*.3,-h/2+34+i*(h-68)/6,w*.3,-h/2+34+i*(h-68)/6,9,'#6d757f');else for(let i=0;i<5;i++)ln(g,-w/2+34+i*(w-68)/4,-h*.28,-w/2+34+i*(w-68)/4,h*.28,11,'#6d757f');
 if(ap>.05){g.globalAlpha*=ap;edge(g,box(-w/2-14,-h/2-14,w+28,h+28,30),mau,11)}g.restore();
 g.font='800 42px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';const tw=g.measureText(ten).width+44,b=box(x-tw/2,98-30,tw,60,14);fill(g,b,ap>.4?mau:KEM);edge(g,b,I,muc?5:3);g.fillStyle=ap>.4?'#ffffff':I;g.fillText(ten,x,101)}
function bandap(g,z,o){const q=luc(z),[hx,hy,ang,nh]=q.d;fill(g,box(0,0,RW,RH),muc?'#3f3a34':'#2c3138');fill(g,box(0,0,RW,210),muc?'#2e2a26':'#20242a');
 const tham=box(70,430,RW-140,430,40);to(g,tham,muc?'#57504a':'#3b424b',6);for(let i=0;i<9;i++)ln(g,110+i*85,470,110+i*85,826,5,muc?'#4a443f':'#343a43');
 to(g,box(92,330,92,300,24),muc?'#6b645b':'#4a525c',6);for(let i=0;i<5;i++)ln(g,112,372+i*52,164,372+i*52,9,'#8d949c'); // chỗ để chân trái
 if(z.chai&&z.chai.length)chai(g,z.chai);const kt=z.ket!=null&&T>=+z.ket;banDap(g,PX,PY,232,148,kt?Math.min(.12,q.P):q.P,kt?'KẸT':'PHANH',kt?'#d8342a':'#2f8f5b');if(kt)edge(g,box(PX-130,PY-88,260,176,30),'#d8342a',11);banDap(g,GX,GY,104,262,q.G,'GA','#d8342a');
 // dấu chỗ gót phải đặt
 const dung=q.ten=='phanh'||q.ten=='ga',on=dung&&nh<.2;
 // chân trái: nghỉ ở chỗ để chân, hoặc đặt lên phanh ở dáng 'hai'
 const L=q.hai;giay(g,138+(PX-20-138)*L,770-54*L,2,0,true,'#7a4a2c');
 giay(g,hx,hy,ang,nh,false);
 g.save();const c=on?'#2fae62':'#e0322c',R=62+4*Math.sin(T*6);g.globalAlpha*=q.hai>.5?0:1;g.setLineDash(on?[]:[18,12]);edge(g,ell(GOT[0]+4,GOT[1]+4,R),'#fff6dc',17);edge(g,ell(GOT[0]+4,GOT[1]+4,R),c,10);g.setLineDash([]);g.font='800 34px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';const t=on?'GÓT GIỮ Ở ĐÂY':'GÓT RỜI CHỖ',tw=g.measureText(t).width+32,b=box(GOT[0]+4-tw/2,GOT[1]+84,tw,52,12);fill(g,b,c);edge(g,b,'#fff6dc',4);g.fillStyle='#fff';g.fillText(t,GOT[0]+4,GOT[1]+111);g.restore();
 if(envDark()>0){g.fillStyle=`rgba(6,8,18,${(envDark()*.3).toFixed(3)})`;g.fillRect(0,0,RW,RH)}}
/* ---- khung trên video ---- */
function khung(g,W,H,c,k,z,o,e){nap();const n=k*.64*clamp((+z.size||34)/34,.5,1.5),w=RW*n,h=RH*n,cx=clamp((+z.px||50)/100*W,w/2+10*k,W-w/2-10*k),cy=clamp((+z.py||30)/100*H,h/2+44*k,H-h/2-56*k),mau=z.color||'#ffd21f';g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=e;
 if(z.line!==false&&o){const x=W/2+(o.x-c.x)*c.z,y=H/2+(o.y-c.y)*c.z,yk=y>cy?cy+h/2:cy-h/2,xk=clamp(x,cx-w/2+50*k,cx+w/2-50*k),r=30*k;if(Math.abs(y-cy)>h/2+r)for(const [a,b] of [[10,I],[5,mau]]){g.setLineDash(a>6?[]:[16*k,9*k]);ln(g,x,y+(y>cy?-r:r),xk,yk,a*k,b);g.setLineDash([]);edge(g,ell(x,y,r),b,a*k)}}
 const v=box(cx-w/2,cy-h/2,w,h,36*n);g.save();g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=30*k;g.shadowOffsetY=12*k;fill(g,v,'#111');g.restore();
 g.save();g.clip(v);g.transform(n,0,0,n,cx-w/2,cy-h/2);(z.nhin=='khoang'?khoang:bandap)(g,z,o);g.restore();g.globalAlpha=e;edge(g,v,I,13*k);edge(g,v,mau,6*k);
 const nhan=(t,y,sz,nen,mc,vien)=>{if(!t)return;g.font=`800 ${sz*k}px system-ui,sans-serif`;const tw=Math.min(W-24*k,g.measureText(t).width+46*k),x=clamp(cx,tw/2+12*k,W-tw/2-12*k),b=box(x-tw/2,y-sz*.86*k,tw,sz*1.72*k,12*k);fill(g,b,nen);edge(g,b,vien,4.5*k);g.fillStyle=mc;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y+2*k,tw-30*k)};
 nhan(z.nhin=='khoang'?'TRONG XE, NHÌN TỪ TRÊN XUỐNG':'BÀN CHÂN CỦA NGƯỜI LÁI',cy-h/2,24,mau,lumChu(mau),I);const t2=z.t2!=null?+z.t2:z.nhin=='khoang'?+z.ph+.5:1e9,doi=z.chu2&&T>=t2,tot=z.be=='ghe'||z.tot;nhan(doi?z.chu2:z.caption,cy+h/2,34,doi?(tot?'#1f8a4d':'#c62832'):KEM,doi?'#ffffff':I,I);
 g.restore();popRects.push({id:z.id,zoom:true,box:[cx-w/2,cy-h/2,w,h],fw:W,fh:H})}
const lumChu=c=>/^#[0-9a-f]{6}$/i.test(c)&&STK.lum(c)<.55?'#ffffff':'#1b1712';
return{khung}})();
const trongCo=z=>z.nhin=='khoang'||z.nhin=='bandap';
{const f0=drawZooms;drawZooms=function(g,W,H,c,k,preview){const Z=S.zooms||[];if(!Z.some(trongCo))return f0(g,W,H,c,k,preview);S.zooms=Z.filter(z=>!trongCo(z));try{f0(g,W,H,c,k,preview)}finally{S.zooms=Z}
 for(const z of Z){if(!trongCo(z)||!z.on)continue;let age=T-z.t,dur=+z.dur||4;const chon=preview&&sel.zoom==z.id,trong=age>=0&&age<=dur;if(!trong&&!chon)continue;if(!trong){age=9;dur=99}const a=clamp(Math.min(age/.3,(dur-age)/.3),0,1);TRONGXE.khung(g,W,H,c,k,z,sim.find(o=>o.v.id==z.target&&o.visible),1-Math.pow(1-a,3))}}}
{const f0=nhinUI;nhinUI=function(z){if(!trongCo(z))return f0(z);const kieu=select('Kiểu khung',z,'nhin',NHINK,()=>{save();ui()}),chu=field('Chữ dưới khung lúc sau',z,'chu2','text','',soft);if(z.nhin=='khoang'){if(!z.be)z.be='me';if(z.ph==null)z.ph=+z.t+2;return kieu+select('Bé ngồi thế nào',z,'be',BENHIN,soft)+field('Xe phanh gấp ở giây',z,'ph','number','min="0" step="0.1"',soft)+chu}
 return kieu+chu+'<small>Dáng bàn chân theo giây nằm ở trường moc của khung trong file cảnh.</small>'}}
