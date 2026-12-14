/* Kiểu "Tranh Đông Hồ": chữ và vật trên mặt đường, bãi xe, trạm buýt, hiệu ứng trên map. Nạp sau style_dongho.js, gắn hàm vào DH.ve.
 Giữ nguyên vị trí, thời gian, tuỳ chọn của bản gốc; vạch sơn, biển báo, màu bảng giữ chuẩn, chỉ thêm viền mực. */
(()=>{
const {ban,shape,box,ell,moved,fill,edge,ln,flat,put,chu}=STK,{I,GIAY,SON,HOE,CHAM,GACH,TR,DO,VG,KEM,K,KL,bongDo,sp,ve}=DH,G=STYLE_GOC;
const NAU='#2b211a',XANH='#2aa357';

/* ---- bóng đổ: mảng phẳng ngả nâu, cùng hướng nắng với bản gốc, theo tuỳ chọn "Bóng đổ" ---- */
// một xe nhiều khối (container) gộp thành một đường để chỗ khớp không bị đậm gấp đôi
ve.drawShadow=function(g,o){const a=shadowAlpha();if(!a)return;const t=o.v.type,h=SHADOW_H[t]||1,dx=.24*h,dy=.3*h,ped=t=='ped',slim=t=='moto'||t=='bike',k=ped||t=='bike'?clamp(+VIEW().actorScale||1.3,.8,2.2):1,P=new Path2D();
 for(const b of boxesOf(o)){const A=b.dim||TYPES[t],w=(slim?.5:ped?.6:A.w*.95)*k,l=(slim?A.l*.92:ped?.46:A.l*.98)*k,q=slim||ped?ell(0,0,w/2,l/2):box(-w/2,-l/2,w,l,Math.min(.5,w/3.2));P.addPath(q,new DOMMatrix().translate(b.x+dx,b.y+dy).rotate((b.h+Math.PI/2)*180/Math.PI))}
 const ga=g.globalAlpha;g.globalAlpha=ga*Math.min(.5,a*1.15);fill(g,P,NAU);g.globalAlpha=ga};
const TAN=shape([...Array(16)].map((_,i)=>{const a=i*Math.PI/8,q=2.02*(i%2?.93:1.07);return[Math.cos(a)*q,Math.sin(a)*q]}));
ve.drawTreeShade=function(g,o){const a=shadowAlpha();if(!a)return;const k=treeK(o)||1;g.save();g.translate(o.x+.8*k,o.y+1*k);g.scale(k,k);g.rotate((o.r||0)*Math.PI/180);g.globalAlpha*=Math.min(.5,a*1.15);fill(g,TAN,NAU);g.restore()};

/* ---- quầng đèn ưu tiên: rực trên mặt đường, rất nhẹ trên thân xe để xe trắng không bị nhuộm màu ---- */
ve.drawBeaconGlow=function(g,o,w,l){if(!beaconOn(o))return;const than=box(-w/2,-l/2,w,l,.45),ngoai=new Path2D();ngoai.rect(-9,-12,18,24);ngoai.addPath(than);
 g.save();g.clip(ngoai,'evenodd');G.drawBeaconGlow(g,o,w,l);g.restore();g.save();g.clip(than);g.globalAlpha*=.2;G.drawBeaconGlow(g,o,w,l);g.restore()};

/* ---- hộ lan dọc nhánh, nút nhập cao tốc (styles.js cần có 'mRail' trong STYLE_HOOKS) ---- */
ve.mRail=function(g,P){mLine(g,mergeOff(P,.14),.34,null,'#2b211a38');let acc=0;g.fillStyle=GACH;g.strokeStyle=I;
 for(let i=1;i<P.length;i++){const dx=P[i][0]-P[i-1][0],dy=P[i][1]-P[i-1][1],l=Math.hypot(dx,dy);for(let t=(2-acc%2)%2;t<=l;t+=2){const x=P[i-1][0]+dx*t/l,y=P[i-1][1]+dy*t/l;g.lineWidth=.05;g.fillRect(x-.2,y-.12,.4,.24);g.strokeRect(x-.2,y-.12,.4,.24)}acc+=l}
 mLine(g,P,.3,null,I);mLine(g,P,.19,null,'#e2d7b8');mLine(g,P,.04,[.8,.12],I)};

/* ---- trạm xe buýt, lối rẽ ---- */
ve.drawArea=function(g,o){if(o.k=='busstop'&&o.shelter)return tram(g,o);G.drawArea(g,o);if(o.k=='driveway')put(g,o.x,o.y,(o.r||0)*Math.PI/180,g=>{const w=+o.w,h=+o.len; // mép vỉa hai bên lối rẽ: nét mực và dải kem
 for(const s of [-1,1])for(const [W,c] of [[.3,I],[.16,TR]]){g.strokeStyle=c;g.lineWidth=W;g.lineCap='round';g.beginPath();g.moveTo(-w/2+.08,s*(h/2+1.1));g.quadraticCurveTo(-w/2+1.4,s*h/2,-w/2+2,s*(h/2-.2));g.lineTo(w/2-.9,s*(h/2-.2));g.stroke()}g.lineCap='butt'})};
function tram(g,o){G.drawArea(g,Object.assign({},o,{shelter:false})); // vạch sơn và chữ BUS giữ chuẩn
 put(g,o.x,o.y,(o.r||0)*Math.PI/180,g=>{const w=+o.w,h=+o.len,L=Math.min(7,h*.55),x=w/2+.55;
  fill(g,box(w/2+.2,-h/2,2.2,h),styleC('side'));for(let y=-h/2+.9,i=0;y<h/2;y+=.9,i++){flat(g,w/2+.3,y,w/2+2.4,y,.045,'#a08a5e',[.8,.1]);flat(g,w/2+(i%2?1:1.65),y-.9,w/2+(i%2?1:1.65),y,.045,'#a08a5e')}edge(g,box(w/2+.2,-h/2,2.2,h),I,.09);
  sp(g,['nhacho',L.toFixed(2),o.name||'',w].join('_'),[x-.3,-L/2-.3,x+2.2,L/2+.4],g=>{const p=box(x,-L/2,1.7,L,.12);bongDo(g,p,.24,.3);KL(g,p,CHAM,.12);const q=box(x+.28,-L/2+.3,1.14,L-.6,.06);fill(g,q,GIAY);edge(g,q,I,.06);chu(g,o.name||'',x+.85,0,.66,I,{r:Math.PI/2,max:L-.9})});
  put(g,x+.85,L/2+1.3,-(o.r||0)*Math.PI/180,g=>{const d=SIGNS.find(s=>s.code=='I.434a');if(d){g.scale(.022,.022);paintSign(g,d,'','')}})})}

/* ---- bãi giữ xe: cùng cách xếp xe (rng theo id), cùng chuyển động thanh chắn như bản gốc ---- */
ve.drawParking=function(g,o){const w=+o.w,len=+o.len,R=rng(o.id),x0=-w/2,y0=-len/2;fill(g,box(x0,y0,w,len),styleC('lot'));
 const oto=o.slot!='moto',sw=oto?2.6:.95,sd=oto?5:2.1,cols=[[x0+.5,1],[w/2-.5-sd,-1]],gp=gateLocal(o);if(w>=2*sd+(oto?17:8))cols.push([-sd,-1],[0,1]);
 for(const [cx,face] of cols)for(let y=y0+.8;y+sw<=len/2-.6;y+=sw){if(Math.hypot(cx+sd/2-gp[0],y+sw/2-gp[1])<sd/2+2.6)continue;line(g,cx,y,cx+sd,y,.12,WH);line(g,cx,y+sw,cx+sd,y+sw,.12,WH);
  if(R()*100<+o.fill){const t=oto?'car':'moto',A=TYPES[t],col=['#e8ebf0','#2f6fd0','#c9352f','#262a31','#9aa3ad','#1f9d62','#e8a317'][R()*7|0];put(g,cx+sd/2,y+sw/2,face*Math.PI/2,g=>{lampBrake=false;MODEL[t](g,A.w,A.l,col,0,{parked:true})},oto?1:.95)}}
 // tường rào chừa cổng: nét mực rồi tới dải giấy
 const side=o.gate||'left',tuong=[];for(const [s,ax,ay,bx,by] of [['top',x0,y0,-x0,y0],['bottom',x0,-y0,-x0,-y0],['left',x0,y0,x0,-y0],['right',-x0,y0,-x0,-y0]]){
  if(s!=side){tuong.push([ax,ay,bx,by]);continue}const hor=s=='top'||s=='bottom',c=hor?gp[0]:gp[1];hor?tuong.push([ax,ay,c-3,ay],[c+3,ay,bx,by]):tuong.push([ax,ay,ax,c-3],[ax,c+3,bx,by])}
 for(const [W,c] of [[.56,I],[.36,GIAY]]){g.strokeStyle=c;g.lineWidth=W;g.lineCap='square';g.beginPath();for(const [a,b,d,e] of tuong){g.moveTo(a,b);g.lineTo(d,e)}g.stroke()}g.lineCap='butt';
 put(g,0,y0+2.2,-(o.r||0)*Math.PI/180,g=>chu(g,o.name||'',0,0,1.25,TR,{ink:.26,max:w-2}));
 const hor=side=='top'||side=='bottom',inx=side=='left'?1:side=='right'?-1:0,iny=side=='top'?1:side=='bottom'?-1:0,tx=hor?1:0,ty=hor?0:1;
 const tx1=gp[0]+tx*3.2+inx*.4,ty1=gp[1]+ty*3.2+iny*.4;put(g,tx1,ty1,0,g=>sp(g,'tramgac',[-1.2,-1.2,1.4,1.4],g=>{const p=box(-1,-1,2,2,.1);bongDo(g,p,.18,.22);KL(g,p,HOE,.13);const q=box(-.6,-.6,1.2,1.2,.05);fill(g,q,SON);edge(g,q,I,.08)}));
 put(g,gp[0]-tx*4.4,gp[1]-ty*4.4,0,g=>{const p=box(-1,-1,2,2,.16);bongDo(g,p,.14,.18);fill(g,p,BLUE);edge(g,p,I,.13);chu(g,'P',0,.05,1.65,'#ffffff')});
 if(o.barrier!='none'){let open=o.barrier=='open'?1:0;if(o.barrier=='auto'){const a=(o.r||0)*Math.PI/180,wx=o.x+gp[0]*Math.cos(a)-gp[1]*Math.sin(a),wy=o.y+gp[0]*Math.sin(a)+gp[1]*Math.cos(a);for(const s of sim)if(s.visible&&s.v.type!='ped')open=Math.max(open,clamp((9-Math.hypot(s.x-wx,s.y-wy))/3,0,1))}
  const bx=gp[0]+tx*2.7,by=gp[1]+ty*2.7,base=Math.atan2(-ty,-tx),turn=(inx*ty-iny*tx>0?-1:1)*open*1.45,L=5.4;
  put(g,bx,by,base+turn,g=>{const p=box(0,-.17,L,.34,.05);fill(g,moved(p,.12,.16),'#2b211a3d');fill(g,p,'#ffffff');for(let s=.5;s<L-.4;s+=1.4)fill(g,box(s,-.17,.7,.34),DO);edge(g,p,I,.08)});const q=ell(bx,by,.42);fill(g,q,CHAM);edge(g,q,I,.1)}};

/* ---- bảng trên giá long môn: nội dung và màu nền giữ chuẩn, thêm viền mực ---- */
ve.drawPanelBoard=function(g,o,p,x,y){G.drawPanelBoard(g,o,p,x,y);if(p.kind=='sign')return;const w=+p.w,h=+p.h,ga=g.globalAlpha;g.globalAlpha=ga*clamp(+o.alpha,.2,1);edge(g,box(x-w/2,y-h/2,w,h,.2),I,.12);g.globalAlpha=ga};

/* ---- vùng phanh khi đèn vàng: thêm nét mực để đọc rõ trên nhựa ---- */
ve.drawYellowZones=function(g){if(!yzoneOn()||mode=='drive')return;for(const o of sim){const t=o.v.type;if(!o.visible||t=='ped'||t=='bike'||!TYPES[t]||o.sp<.5)continue;
 for(const C of CTRL){const d=stopDist(C,o,o.x,o.y,o.h);if(d===null||d<0||d>45)continue;if(effState(C,turnOf(o,C,d),T).c!='Y')continue;
  const A=TYPES[t],sd=stopDistFor(o.sp),ok=sd<=d,w=A.w+.3,c=ok?'#5fb85a':'#e8503a';put(g,o.x+Math.cos(o.h)*A.l/2,o.y+Math.sin(o.h)*A.l/2,o.h,g=>{const p=box(0,-w/2,sd,w,.05);g.save();g.globalAlpha*=.45;fill(g,p,c);g.restore();edge(g,p,I,.34);edge(g,p,c,.2);ln(g,sd,-w/2-.5,sd,w/2+.5,.62,I);ln(g,sd,-w/2-.5,sd,w/2+.5,.4,c)});break}}g.lineCap='butt'};

/* ---- xe cần chú ý, còi, đúng / sai ---- */
const khung2=(g,c,k,w=8)=>{g.lineJoin='round';g.strokeStyle=I;g.lineWidth=(w+7)*k;g.stroke();g.strokeStyle=c;g.lineWidth=w*k;g.stroke()}; // đường đang có: nét mực ngoài, màu trong
const gocNgam=(g,x,y,s,c,k)=>{const L=s*.28;g.lineCap='round';g.beginPath();for(const [i,j] of [[-1,-1],[1,-1],[1,1],[-1,1]]){g.moveTo(x+i*s/2,y+j*(s/2-L));g.lineTo(x+i*s/2,y+j*s/2);g.lineTo(x+i*(s/2-L),y+j*s/2)}for(const [w,q] of [[17,I],[12,KEM],[6,c]]){g.strokeStyle=q;g.lineWidth=w*k;g.stroke()}};
// drawFx của app đã được doorfall.js, flash.js, reverse.js bọc thêm: thay cả hàm thì phải tự gọi lại ba lớp này, kể cả khi không có hiệu ứng nào
ve.drawFx=function(g,W,H,c,k){hieuUng(g,W,H,c,k);drawLook(g,W,H,c,k);drawFlashBeams(g,W,H,c,k);drawRevTags(g,W,H,c,k)};
function hieuUng(g,W,H,c,k){const A=activeFx();if(!A.length)return;const S_=o=>[W/2+(o.x-c.x)*c.z,H/2+(o.y-c.y)*c.z],map=()=>g.setTransform(c.z,0,0,c.z,W/2-c.x*c.z,H/2-c.y*c.z),foc=A.filter(e=>e.f.type=='focus');
 if(foc.length){const dim=Math.max(...foc.map(e=>clamp(Math.min(e.age/.25,e.left/.25),0,1)));g.fillStyle=`rgba(6,8,14,${.55*dim})`;g.fillRect(0,0,W,H);
  for(const {o,age,left} of foc){const al=clamp(Math.min(age/.15,left/.25),0,1),sc=(1+.35*Math.pow(1-clamp(age/.3,0,1),2))*(1+.055*Math.sin(age*10)),[x,y]=S_(o);
   g.save();g.globalAlpha=al;carBox(g,o,c,x,y,1.1,sc);g.fillStyle='#fff3cf38';g.fill();g.restore();map();drawVehicle(g,o,T);g.setTransform(1,0,0,1,0,0);
   g.save();g.globalAlpha=al;carBox(g,o,c,x,y,1.1,sc);khung2(g,'#fff3cf',k,9);g.restore()}}
 for(const {o,f,age,left} of A){if(f.type!='horn')continue;map();g.save();g.translate(o.x,o.y);g.rotate(o.h+Math.PI/2);const y0=-TYPES[o.v.type].l/2+.1;g.lineCap='round';
  for(let i=0;i<3;i++){const ph=((age*2.8-i*.2)%1+1)%1,al=(age*2.8<i*.2?0:1-ph*.5)*clamp(left/.15,0,1),r=.55+i*.62+ph*.3;g.globalAlpha=al*clamp(+VIEW().hornAlpha||.6,.1,1);for(const [w,q] of [[.34,I],[.18,VG]]){g.strokeStyle=q;g.lineWidth=w;g.beginPath();g.arc(0,y0,r,-Math.PI/2-.62,-Math.PI/2+.62);g.stroke()}}
  g.restore();g.setTransform(1,0,0,1,0,0)}
 for(const {o,f,age,left} of A){if(f.type!='x'&&f.type!='v')continue;const [x,y]=S_(o),sai=f.type=='x',col=sai?DO:XANH,fade=clamp(left/.2,0,1);g.save();g.globalAlpha=fade;
  if(sai&&age<.22){g.fillStyle=`rgba(255,246,220,${.5*(1-age/.22)})`;g.fillRect(0,0,W,H)}
  if(age<1.5&&!f.noFrame){const u=clamp(age/.45,0,1);g.globalAlpha=fade*clamp((1.5-age)/.3,0,1);gocNgam(g,x,y,Math.max(TYPES[o.v.type].l*c.z,100*k)*(2.5-1.15*(1-Math.pow(1-u,3))),col,k);g.globalAlpha=fade}
  if(sai&&!f.noFrame){const p=.5+.5*Math.sin(age*9);g.save();carBox(g,o,c,x,y,.75,1+.05*p);g.fillStyle='#d8241c24';g.fill();g.globalAlpha=fade*(.6+.4*p);khung2(g,col,k,7);g.restore()}
  g.restore()}}

/* ---- con mắt quan sát ---- */
ve.drawLook=function(g,W,H,c,k){for(const {o,f,age,left} of activeFx()){if(f.type!='look')continue;const A=TYPES[o.v.type],L=lookArc(f,age),al=clamp(Math.min(age/.25,left/.3),0,1);
 g.save();g.setTransform(c.z,0,0,c.z,W/2-c.x*c.z,H/2-c.y*c.z);g.translate(o.x,o.y);g.rotate(o.h+Math.PI/2);for(const sd of L.sides)lookCone(g,A,L,sd,al,'255,212,53');g.restore();
 const r=Math.max(34*k,.9*c.z),lx=L.sides.length>1?0:L.sides[0]*Math.sin(L.a)*r*.35;g.save();g.globalAlpha=al;g.translate(W/2+(o.x-c.x)*c.z,H/2+(o.y-c.y)*c.z-Math.max(A.l*c.z*.55,70*k));const p=new Path2D();p.moveTo(-r,0);p.quadraticCurveTo(0,-r*.95,r,0);p.quadraticCurveTo(0,r*.95,-r,0);p.closePath();
 fill(g,moved(p,r*.09,r*.12),'#2b211a55');fill(g,p,TR);edge(g,p,I,6.5*k);const m=ell(lx,0,r*.36);fill(g,m,CHAM);edge(g,m,I,3*k);fill(g,ell(lx,0,r*.17),I);fill(g,ell(lx-r*.1,-r*.11,r*.07),TR);for(const i of [-1,0,1])ln(g,i*r*.42,-r*(i?.52:.62),i*r*.56,-r*(i?.72:.86),4.5*k,I);g.restore()}};

/* ---- va chạm: chớp hình sao như tranh khắc, tia lửa và mảnh vỡ có viền mực (cùng hàm băm h1 nên xuất lại vẫn giống) ---- */
const SAO=(n,a,b,s)=>shape([...Array(n*2)].map((_,i)=>{const q=i*Math.PI/n+.2,r=i%2?b:a*(.78+.34*ban(i,s,4));return[Math.cos(q)*r,Math.sin(q)*r]}),0);
ve.drawCrash=function(g,W,H,c,k){const C=crashCfg();if(!C.on||!crashes.length)return;const st=clamp(+C.strength||1,.3,2);g.save();g.setTransform(1,0,0,1,0,0);
 for(const e of crashes){const a=T-e.t;if(a<0||a>1.4)continue;const R=Math.max(c.z,34*k);g.save();g.translate(W/2+(e.x-c.x)*c.z,H/2+(e.y-c.y)*c.z);
  if(a<.3){const u=1-a/.3,r=R*1.9*st*(.8+a*2.4);g.globalAlpha=Math.min(.95,u*1.5);const p=SAO(11,r,r*.52,e.seed);edge(g,p,I,.2*R);fill(g,p,HOE);const q=SAO(9,r*.62,r*.34,e.seed+3);fill(g,q,KEM);edge(g,q,SON,.09*R)}
  if(a<.5){g.globalAlpha=.9*(1-a/.5);for(const [w,q] of [[.34,I],[.18,KEM]]){g.strokeStyle=q;g.lineWidth=Math.max(3,w*R);g.setLineDash([R*1.1,R*.3,R*.5,R*.35]);g.beginPath();g.arc(0,0,R*(1.5+a*13)*st,0,7);g.stroke()}g.setLineDash([])}
  for(let i=0,n=Math.round(20*st);i<n;i++){const an=h1(e.seed*31+i)*6.283,s=(6+h1(e.seed*17+i*3)*11)*st,life=.35+h1(i*7+e.seed)*.4;if(a>life)continue;const al=1-a/life,d0=s*a*R,d1=s*Math.max(0,a-.09)*R,w=Math.max(2.5,.16*R)*(.6+al*.6),x=Math.cos(an),y=Math.sin(an);g.globalAlpha=al;ln(g,x*d1,y*d1,x*d0,y*d0,w*1.9,I);ln(g,x*d1,y*d1,x*d0,y*d0,w,i%3?VG:'#f08a2c')}
  for(let i=0,n=Math.round(8*st);i<n;i++){const an=h1(e.seed*13+i*5)*6.283,d=(1.5+h1(i*11+e.seed)*3)*st*(1-Math.exp(-a*5))*R,z=Math.max(4,.32*R);g.globalAlpha=clamp((1.4-a)/.4,0,1);put(g,Math.cos(an)*d,Math.sin(an)*d,a*8+i,g=>{const p=box(-z/2,-z/3,z,z*.66,0);fill(g,p,i%2?GIAY:CHAM);edge(g,p,I,z*.16)})}
  g.restore()}
 g.restore()};

/* ---- camera phạt nguội: khung ngắm và nhãn giấy viền mực ---- */
ve.drawCamFx=function(g,W,H,c,k){const A=activeFx().filter(e=>e.f.type=='cam');if(!A.length)return;const S_=(x,y)=>[W/2+(x-c.x)*c.z,H/2+(y-c.y)*c.z],goc=(x0,y0,x1,y1,L,W2)=>{g.beginPath();for(const [x,y,i,j] of [[x0,y0,1,1],[x1,y0,-1,1],[x0,y1,1,-1],[x1,y1,-1,-1]]){g.moveTo(x,y+j*L);g.lineTo(x,y);g.lineTo(x+i*L,y)}for(const [w,q] of W2){g.strokeStyle=q;g.lineWidth=w*k;g.stroke()}};
 const nhan=(x,y,w,h,nen)=>{const p=box(x,y,w,h,5*k);fill(g,moved(p,5*k,6*k),'#2b211a66');fill(g,p,nen);edge(g,p,I,5*k)};
 g.save();g.setTransform(1,0,0,1,0,0);g.lineCap='round';g.lineJoin='round';
 for(const {o,f,age,left} of A){camFxDef(f);const fade=clamp(Math.min(age/.2,left/.25),0,1),sa=age- +f.snap,chup=sa>=0,col=chup?'#f0342a':'#4fd06a';g.globalAlpha=fade;g.fillStyle='rgba(43,33,26,.10)';g.fillRect(0,0,W,H);
  const m=28*k;goc(m,m,W-m,H-m,72*k,[[13,I],[6.5,KEM]]);
  g.font=`bold ${33*k}px "Courier New",monospace`;g.textAlign='left';g.textBaseline='middle';const t1=String(f.loc||''),t2=camClock(f.when,age),bw=Math.max(g.measureText(t1).width,g.measureText(t2).width)+44*k,hy=Math.min(H*.16,262*k);
  nhan(m+10*k,hy,bw,98*k,GIAY);g.fillStyle=I;g.fillText(t1,m+32*k,hy+31*k);g.fillStyle='#a3271a';g.fillText(t2,m+32*k,hy+69*k);
  nhan(W-m-142*k,hy,132*k,60*k,GIAY);if((age*2)%1<.6){const q=ell(W-m-116*k,hy+30*k,11*k);fill(g,q,DO);edge(g,q,I,3*k)}g.fillStyle=I;g.fillText('REC',W-m-94*k,hy+32*k);
  if(f.dots){const P=(o.trail||[]).filter(q=>q[2]>=+f.t-.05).map(([x,y])=>S_(x,y));for(const [r,q] of [[8.5,I],[5.5,'#ff3b2e']]){g.fillStyle=q;g.beginPath();for(const [x,y] of P){g.moveTo(x+r*k,y);g.arc(x,y,r*k,0,7)}g.fill()}}
  const P=boxesOf(o).flatMap(corners).map(([x,y])=>S_(x,y)),xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),p=13*k,x0=Math.min(...xs)-p,x1=Math.max(...xs)+p,y0=Math.min(...ys)-p,y1=Math.max(...ys)+p;
  const B=box(x0,y0,x1-x0,y1-y0);edge(g,B,I,9*k);edge(g,B,col,4.5*k);goc(x0,y0,x1,y1,Math.min(26*k,(x1-x0)/3),[[14,I],[8.5,col]]);
  const lab=f.label||`${TYPES[o.v.type].n.toUpperCase()}  ${Math.round(o.sp*3.6)} KM/H`;g.font=`bold ${29*k}px system-ui,sans-serif`;const lw=g.measureText(lab).width+28*k;nhan(x0,y0-52*k,lw,40*k,chup?DO:'#8fdc8f');g.fillStyle=chup?'#fff':I;g.fillText(lab,x0+14*k,y0-31*k);
  if(chup&&f.verdict){g.font=`bold ${31*k}px system-ui,sans-serif`;const vw=g.measureText(f.verdict).width+44*k,vx=clamp((x0+x1)/2-vw/2,10,W-vw-10),z=1+.25*Math.max(0,1-sa/.25);g.save();g.translate(vx+vw/2,y1+46*k);g.scale(z,z);nhan(-vw/2,-28*k,vw,56*k,DO);edge(g,box(-vw/2+7*k,-21*k,vw-14*k,42*k,3*k),'#ffe9c9',2*k);g.fillStyle='#fff';g.textAlign='center';g.fillText(f.verdict,0,1*k);g.restore();g.textAlign='left'}
  if(sa>=0&&sa<.45){g.globalAlpha=Math.pow(1-sa/.45,2)*.92;g.fillStyle='#fffaf0';g.fillRect(0,0,W,H)}g.globalAlpha=1}
 g.restore()};
})();
