/* 5 mẫu tựa đề mở đầu 1 giây, kiểu Tranh Đông Hồ. Mã thử, nạp thêm vào app đang chạy; chưa nằm trong app.
 Cảnh đứng yên ở giây 0 trong lúc tựa đề chạy (TD.t từ 0 tới TD.dai), rồi vào thẳng thẻ TRƯỜNG HỢP 1. Chữ lấy từ S.title: phần trước dấu ":" là nhãn nhỏ, phần sau là chữ lớn. */
const TD={mau:0,t:9,dai:1,ev:[]};
const TDV=(()=>{const {box,ell,shape,moved,fill,edge,dash,ln,put,ban,sh,lum}=STK,{I,GIAY,HOE,CHAM,KEM,TR,song,may}=DH,SON='#b03420',SON2='#c8452e',DEN='#1a110c',FO='system-ui,"Segoe UI",Arial,sans-serif';
 const c01=x=>clamp(x,0,1),ra=x=>1-Math.pow(1-c01(x),3),vao=x=>Math.pow(c01(x),3),nay=x=>{x=c01(x);const c=1.5;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
 const tach=()=>{const s=String(S.title||'').trim(),i=s.search(/:| ·|, /);return i>0&&i<s.length-1?[s.slice(0,i).trim().toUpperCase(),s.slice(i+1).replace(/^[·,:\s]+/,'').trim().toUpperCase()]:['',s.toUpperCase()]};
 // chia dòng cân nhau, chọn cỡ chữ lớn nhất vừa khung
 const NHO=new Map();function xep(g,t,rong,cao,max=210){const id=[t,rong,cao,max].join('|');if(!NHO.has(id))NHO.set(id,xep0(g,t,rong,cao,max));return NHO.get(id)}
 function xep0(g,t,rong,cao,max){const w=t.split(" "),n=w.length;let tot=null;for(let m=0;m<1<<(n-1)&&n<16;m++){const L=[];let d=w[0],sd=1;for(let i=1;i<n;i++)if(m>>(i-1)&1){L.push(d);d=w[i];if(++sd>4)break}else d+=' '+w[i];if(sd>4)continue;L.push(d);g.font=`900 100px ${FO}`;const W=Math.max(...L.map(q=>g.measureText(q).width)),sz=Math.min(max,rong/W*100,cao/(L.length*1.2));const diem=sz*Math.pow(.8,sd-1)*(L.some(q=>/(BAO|CÓ|KHÔNG|ĐƯỢC|CAO|XE|ĐÈN|LÀN|QUAY|RẼ)$/.test(q)&&q!=L[L.length-1])?.82:1)*(L.some(q=>q.length<4)?.9:1);if(!tot||diem>tot.diem+.01)tot={L,sz,diem}}return tot||{L:[t],sz:60}}
 const chu=(g,t,x,y,sz,c,o={})=>{g.font=`900 ${sz}px ${FO}`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';if(o.bong){g.fillStyle=g.strokeStyle=o.bong;g.lineWidth=o.vien||1;if(o.vien)g.strokeText(t,x+sz*.045,y+sz*.065);g.fillText(t,x+sz*.045,y+sz*.065)}if(o.vien){g.strokeStyle=o.vc||I;g.lineWidth=o.vien;g.strokeText(t,x,y)}g.fillStyle=c;g.fillText(t,x,y)};
 const hat=(g,p,c,n,a=.4)=>{const [x,y,X,Y]=p.b;g.save();g.clip(p);for(let i=0;i<n;i++){const t=ban(i,n,3);g.globalAlpha=a*(.5+.5*t);fill(g,ell(x+(X-x)*ban(i,11,1),y+(Y-y)*ban(i,17,2),2+5*t,1.5+2*t),i%3?'#fffaf0':sh(c,-.35))}g.restore()};
 const vien=(g,p,w,c=I)=>{edge(g,p,c,w*.75);dash(g,moved(p,w*.14,w*.18),c,w,[w*13,w*6,w*5,w*9],w*3)};
 const khuyet=(x,y,w,h,q)=>{const p=new Path2D();p.moveTo(x+q,y);p.lineTo(x+w-q,y);p.arc(x+w,y,q,Math.PI,Math.PI/2,true);p.lineTo(x+w,y+h-q);p.arc(x+w,y+h,q,-Math.PI/2,-Math.PI,true);p.lineTo(x+q,y+h);p.arc(x,y+h,q,0,-Math.PI/2,true);p.lineTo(x,y+q);p.arc(x,y,q,Math.PI/2,0,true);p.closePath();p.b=[x,y,x+w,y+h];return p};
 const vay=(g,p,R,c,w)=>{const [x0,y0,x1,y1]=p.b;g.save();g.clip(p);g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';for(let y=y1+R,j=0;y>y0-R;y-=R*.62,j++)for(let x=x0-R+(j%2)*R;x<x1+2*R;x+=2*R)for(const q of [1,.66,.32]){g.beginPath();g.arc(x,y,R*q,Math.PI*(q==1?1.13:1),Math.PI*(q==1?1.87:2));g.stroke()}g.restore()};
 const nhan=(g,t,x,y,sz,nen,c)=>{if(!t)return;g.font=`900 ${sz}px ${FO}`;sz=Math.min(sz,700/g.measureText(t).width*sz);g.font=`900 ${sz}px ${FO}`;const w=g.measureText(t).width+sz*1.1,h=sz*1.55,p=box(x-w/2,y-h/2,w,h,12);fill(g,moved(p,6,8),'#1b120c73');fill(g,p,nen);hat(g,p,nen,26,.22);vien(g,p,8);chu(g,t,x,y+2,sz,c)};
 const dau=(g,x,y,s)=>{const p=box(x-s/2,y-s/2,s,s,s*.12);fill(g,p,SON);hat(g,p,SON,16,.3);edge(g,box(x-s*.4,y-s*.4,s*.8,s*.8,s*.07),KEM,s*.045);chu(g,'LC',x,y+s*.02,s*.46,KEM)};
 const toi=(g,H,a)=>{if(a>0){g.globalAlpha=a;g.fillStyle=DEN;g.fillRect(0,0,1080,H);g.globalAlpha=1}};
 const xe=(g,x,y,r,k,m,col)=>put(g,x,y,r,g=>{const v=m?S.vehicles.find(q=>q.id==S.mainId):{id:'td',type:'car',color:col};fill(g,moved(box(-.95,-2.2,1.9,4.4,.6),.22,.26),'#1b120c66');MODEL.car(g,TYPES.car.w,TYPES.car.l,m?v.color:col,0,{v,sp:0,sig:''})},k);

 /* 1. Tranh cuộn: trục gỗ mở ra hai phía */
 function cuon(g,H,t,E){const [a,b]=tach(),X=40,W=1000,h=900,cy=H*.46,m=t<.26?ra((t+.06)/.32):1-vao(E)*.97,hh=h*m/2,y0=cy-hh,y1=cy+hh;toi(g,H,.5+.5*vao(E));
  const P=box(X+34,y0,W-68,y1-y0,0);fill(g,moved(P,12,16),'#1b120c80');g.save();g.clip(P);const F=box(X+34,cy-h/2,W-68,h,0);fill(g,F,GIAY);hat(g,F,GIAY,260,.55);
  g.globalAlpha=.5;for(const x of [X+34,X+W-34])vay(g,ell(x,cy+h/2,330,230),46,'#b98a3c',5);g.globalAlpha=1;
  const K=khuyet(X+70,cy-h/2+64,W-140,h-128,44);edge(g,K,SON,7);edge(g,khuyet(X+86,cy-h/2+80,W-172,h-160,40),SON,2.5);
  const q=xep(g,b,W-230,430,190),n=q.L.length,lh=q.sz*1.2,yc=cy+(a?14:-30);nhan(g,a,540,yc-n*lh/2-80,72,SON,TR);q.L.forEach((s,i)=>chu(g,s,540,yc+(i-(n-1)/2)*lh,q.sz,I));
  dau(g,540,cy+h/2-158,112);g.restore();edge(g,P,I,9);
  for(const y of [y0,y1]){const r=box(X,y-30,W,60,14);fill(g,moved(r,8,14),'#1b120c80');fill(g,r,'#a8673f');g.save();g.clip(r);g.globalAlpha=.4;fill(g,box(X,y-22,W,12),'#e0a878');for(let i=0;i<14;i++)ln(g,X+60+i*66,y+8+6*ban(i,1),X+96+i*66+20*ban(i,2),y+8+6*ban(i,1),4,'#6b3d24');g.restore();vien(g,r,10);
   for(const x of [X-8,X+W+8]){const c=box(x-26,y-42,52,84,16);fill(g,c,SON);vien(g,c,9);ln(g,x-8,y-24,x-8,y+20,6,'#e58a6c')}}}

 /* 2. Triện son: con dấu đóng mạnh xuống cảnh */
 function trien(g,H,t,E){const [a,b]=tach(),u=c01((t+.04)/.19),k=t<.15?1.75-.75*vao(u):1+.035*Math.exp(-(t-.15)*16)*Math.cos((t-.15)*70)+.02*(t-.15),sau=t-.15,cy=H*.46,q=xep(g,b,850,560,200),n=q.L.length,lh=q.sz*1.18,w=980,h=n*lh+(a?280:190);
  toi(g,H,.66*ra((t+.03)/.12)+(1-.66)*vao(E));
  if(sau>0){const v=ra(sau/.3);g.save();g.translate(540,cy);g.rotate(-.07);g.globalAlpha=(1-vao(E))*.95;for(let i=0;i<46;i++){const an=ban(i,1)*6.283,cx=Math.cos(an),sy=Math.sin(an),R=1/Math.max(Math.abs(cx)/(w/2),Math.abs(sy)/(h/2)),d=R+(18+130*ban(i,2))*v,r=(4+13*ban(i,3))*(1-.3*v);fill(g,ell(cx*d,sy*d,r*1.2,r),i%4?SON2:HOE)}g.restore();g.globalAlpha=1}
  g.save();g.translate(540,cy);g.rotate(-.07);g.scale(k,k);g.globalAlpha=c01((t+.04)/.06)*(1-vao(E));
  const p=shape([...Array(64)].map((_,i)=>{const s=i/64*4,e=Math.floor(s),f=s-e,j=(ban(i,5)-.5)*9,X=w/2,Y=h/2;return e==0?[-X+2*X*f,-Y+j]:e==1?[X+j,-Y+2*Y*f]:e==2?[X-2*X*f,Y+j]:[-X+j,Y-2*Y*f]}),10);
  fill(g,moved(p,14,18),'#0f090680');fill(g,p,SON);hat(g,p,SON,190,.3);edge(g,p,I,13);edge(g,box(-w/2+30,-h/2+30,w-60,h-60,10),'#f3d9a6',8);edge(g,box(-w/2+46,-h/2+46,w-92,h-92,6),'#f3d9a6',3);
  const y0=a?46:0;if(a)chu(g,a,0,-h/2+104,Math.min(66,xep(g,a.replace(/ /g,'\u00a0'),760,400).sz),'#ffd435');if(a){const y=-h/2+154;ln(g,-230,y,-40,y,5,'#f3d9a6');ln(g,40,y,230,y,5,'#f3d9a6');put(g,0,y,Math.PI/4,g=>fill(g,box(-9,-9,18,18),'#ffd435'))}
  q.L.forEach((s,i)=>chu(g,s,0,y0+10+(i-(n-1)/2)*lh,q.sz,TR,{bong:'#6e1c10'}));g.restore();g.globalAlpha=1}

 /* 3. Mặt trời hoa hòe: tờ tranh đỏ, tia nắng xoay, xe chạy lên */
 function matTroi(g,H,t,E){const [a,b]=tach(),cx=540,cy=720,v=nay(t/.3);fill(g,box(0,0,1080,H),SON);g.save();g.translate(cx,cy);g.rotate(t*.16);for(let i=0;i<16;i++){const A=i*Math.PI/8;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(A)*1700,Math.sin(A)*1700);g.lineTo(Math.cos(A+.2)*1700,Math.sin(A+.2)*1700);g.closePath();g.fillStyle='#cf5336';g.fill()}g.restore();hat(g,box(0,0,1080,H),SON,170,.22);
  // đồng sóng ở chân tranh, đường chạy lên khuất sau mặt trời
  const ry=cy,w=430,yx=H+240-ra((t+.05)/.42)*640-vao(E)*240,dat=H-330,D=shape([[-40,dat+40],[200,dat-30],[420,dat+10],[660,dat+10],[880,dat-30],[1120,dat+40],[1120,H+40],[-40,H+40]],30);fill(g,D,'#f3d9a6');vay(g,D,62,'#b7702f',6);edge(g,D,I,11);
  fill(g,box(cx-w/2-30,ry,w+60,H),'#8fa653');edge(g,box(cx-w/2-30,ry,w+60,H),I,11);fill(g,box(cx-w/2,ry,w,H),'#716d67');edge(g,box(cx-w/2,ry,w,H),I,7);for(const x of [cx-w/2+20,cx+w/2-20])ln(g,x,ry+10,x,H,9,TR);for(let y=ry+(t*1100)%150;y<H;y+=150)ln(g,cx,y,cx,y+76,10,TR);
  const R=455*(.62+.38*v),s=ell(cx,cy,R);fill(g,moved(s,12,16),'#6e1c1080');fill(g,s,HOE);hat(g,s,HOE,130,.4);vien(g,s,14);edge(g,ell(cx,cy,R-34),'#fbeecb',7);
  for(const [x,y,k,d] of [[130,1370,150,-1],[925,1430,165,1],[120,330,95,-1],[965,250,105,1]])may(g,x+d*(1-ra(t/.35))*320,y,k);
  g.save();g.beginPath();g.rect(0,cy+R+10,1080,H);g.clip();for(let i=0;i<5;i++)ln(g,cx-64+i*32,yx+215,cx-64+i*32,yx+300+60*ban(i,Math.floor(t*30)),6,'#fffaf0aa');xe(g,cx,yx,0,86,true);g.restore();
  const q=xep(g,b,980,560,215),n=q.L.length,lh=q.sz*1.16,y0=cy+(a?44:0);q.L.forEach((s,i)=>{const m=nay((t-.04-i*.05)/.22);if(m>0)put(g,cx,y0+(i-(n-1)/2)*lh,0,g=>chu(g,s,0,0,q.sz,TR,{vien:q.sz*.15,bong:I}),.6+.4*m)});nhan(g,a,cx,y0-n*lh/2-66,70,TR,SON);toi(g,H,vao(E))}

 /* 4. Ba làn xe: mỗi dòng chữ là một làn, xe chạy tới đâu chữ hiện tới đó */
 function banLan(g,H,t,E){const [a,b]=tach(),q=xep(g,b,960,620,215),D=(a?[a]:[]).concat(q.L),n=D.length,lh=330,ht=n*lh,y0=H*.47-ht/2;fill(g,box(0,0,1080,H),'#a5ad4d');
  g.strokeStyle='#858f3a';g.lineWidth=5;g.beginPath();for(let y=30;y<H;y+=64){g.moveTo(0,y);g.lineTo(1080,y)}g.stroke();g.strokeStyle='#4a5a22';g.lineWidth=6;g.lineCap='round';g.beginPath();for(let y=60,j=0;y<H;y+=128,j++)for(let x=40+(j%2)*70;x<1080;x+=140)for(const d of [-16,0,16]){g.moveTo(x,y+14);g.lineTo(x+d,y-14+Math.abs(d)*.6)}g.stroke();
  const le=box(-30,y0-58,1140,ht+116);fill(g,moved(le,0,16),'#2b211a55');fill(g,le,GIAY);edge(g,le,I,11);const R=box(-30,y0-20,1140,ht+40);fill(g,R,'#68645e');hat(g,R,'#68645e',150,.14);edge(g,R,I,9);for(const y of [y0+2,y0+ht-2])ln(g,0,y,1080,y,10,TR);
  for(let i=1;i<n;i++)for(let x=-60;x<1080;x+=170)ln(g,x,y0+i*lh,x+92,y0+i*lh,10,TR);
  D.forEach((s,i)=>{const y=y0+(i+.5)*lh,d=.03*((i*2)%3),x=-60+(1500)*Math.pow(c01((t-d+.1)/.46),1.15),nh=a&&i==0;g.save();g.beginPath();g.rect(-20,y-lh/2,x+20,lh);g.clip();chu(g,s,540,y+6,nh?Math.min(170,q.sz,xep(g,s.replace(/ /g,'\u00a0'),960,400).sz):q.sz,nh?'#ffd435':TR);g.restore();
   if(x<1400){for(let j=0;j<4;j++)ln(g,x-230-90*ban(j,i),y-66+j*44,x-190,y-66+j*44,7,'#fffaf088');xe(g,x,y,Math.PI/2,100,i==(a?1:0),['#3d6680','','#dfa32c','#6f8a3c'][i%4]||SON2)}});toi(g,H,vao(E))}

 /* 5. Giá long môn: bảng xanh thả xuống, đung đưa rồi đứng */
 function bang(g,H,t,E){const [a,b]=tach(),u=t<.2?ra((t+.05)/.25):1,dy=-1250*(1-u)-1500*vao(E),r=t>.18?.028*Math.exp(-(t-.18)*7)*Math.sin((t-.18)*24):0,yg=560,q=xep(g,b,880,560,200),n=q.L.length,lh=q.sz*1.18,w=1000,h=n*lh+(a?260:130);toi(g,H,.5*ra(t/.15)+.5*vao(E));g.save();g.translate(0,dy);
  // dầm giá long môn
  for(const s of [-1,1])for(const [W,c] of [[46,I],[26,CHAM]])ln(g,540+s*505,yg,540+s*505,-400,W,c);const d=box(10,yg-46,1060,92,6);fill(g,moved(d,8,14),'#1b120c66');fill(g,d,GIAY);g.save();g.clip(d);for(let x=10;x<1080;x+=106){ln(g,x+53,yg-40,x,yg+40,13,SON2);ln(g,x+53,yg-40,x+106,yg+40,13,SON2)}g.restore();vien(g,d,12);for(const s of [-1,1]){const p=ell(540+s*505,yg,62);fill(g,p,CHAM);vien(g,p,12);const o=ell(540+s*505,yg,24);fill(g,o,GIAY);edge(g,o,I,8)}
  g.translate(540,yg);g.rotate(r);const y0=110;for(const x of [-300,300]){ln(g,x,30,x,y0+10,24,I);ln(g,x,30,x,y0+10,11,GIAY)}
  const p=box(-w/2,y0,w,h,30);fill(g,moved(p,14,20),'#1b120c80');fill(g,p,'#23744a');hat(g,p,'#23744a',170,.17);edge(g,box(-w/2+26,y0+26,w-52,h-52,18),TR,9);vien(g,p,14);if(a)nhan(g,a,0,y0+116,72,'#ffd435',I);
  q.L.forEach((s,i)=>chu(g,s,0,y0+(a?212:65)+(i+.5)*lh,q.sz,TR,{bong:'#123f28'}));g.restore()}
 const M=[null,{n:'Tranh cuộn',v:cuon,s:[[0,'vutto',.85],[.28,'ting:0',.7]]},{n:'Triện son',v:trien,s:[[0,'vut:1',.8],[.14,'dong',1]]},{n:'Mặt trời',v:matTroi,s:[[0,'vutto',.9],[.2,'tingting',.7]]},{n:'Ba làn xe',v:banLan,s:[[0,'vutcut',1],[.42,'ting:1',.6]]},{n:'Giá long môn',v:bang,s:[[0,'vut:0',.9],[.2,'go',.8]]}];
 return{M,ve(g,W,H){const k=W/1080;g.save();g.setTransform(k,0,0,k,0,0);M[TD.mau].v(g,H/k,TD.t,c01((TD.t-(TD.dai-.17))/.17));g.restore()}}})();
// tiếng đóng dấu: gõ gỗ trầm, ngắn
let tdDong=null;const tdBuf=id=>{if(id!='dong')return nhipBuf(id);if(tdDong)return tdDong;const sr=AC.sampleRate,n=Math.round(sr*.32),b=AC.createBuffer(1,n,sr),d=b.getChannelData(0),R=rng('dong');let l=0,ph=0;for(let i=0;i<n;i++){const t=i/sr;ph+=2*Math.PI*(95+170*Math.exp(-t*38))/sr;l+=((R()*2-1)-l)*.22;d[i]=(Math.sin(ph)*.5*Math.exp(-t*15)+l*.75*Math.exp(-t*55)+Math.sin(2*Math.PI*430*t)*.13*Math.exp(-t*30))*Math.min(1,t/.002)*Math.min(1,(n-i)/400)}let p=0;for(const v of d)p=Math.max(p,Math.abs(v));for(let i=0;i<n;i++)d[i]*=.5/p;return tdDong=b};
const tdOn=()=>TD.mau>0&&TD.t<TD.dai-1e-6;
/* móc vào app: đứng hình khi tựa đề chạy */
{const f0=renderVideo;renderVideo=function(){if(!tdOn())return f0.apply(this,arguments);const ti=S.title,cu=S.cuts,cb=S.caseBar,vs=S.view.speed;S.title='';S.cuts=[];S.caseBar={on:false};try{f0.apply(this,arguments)}finally{S.title=ti;S.cuts=cu;S.caseBar=cb}TDV.ve(og,out.width,out.height)}}
{const f0=step;step=function(){if(!tdOn())return f0();const t0=TD.t;TD.t+=DT;for(const [t,id,v] of TDV.M[TD.mau].s)if(t>=t0-1e-9&&t<TD.t-1e-9&&capture&&AC)TD.ev.push({buf:tdBuf(id),at:t,offset:0,vol:v*clamp(+nhipCfg().vol,0,1.5)*2})}}
{const f0=cutFade;cutFade=function(){const r=f0(),c=(S.cuts||[])[0];return TD.mau&&c&&c.t<.7&&T<+c.t?{...r,a:1,la:clamp(T/.08,0,1),lab:c.label}:r}}
{const f0=renderAudio;renderAudio=function(ev,dur){if(TD.mau)ev=ev.map(e=>({...e,at:e.at+TD.dai,auto:e.auto&&e.auto.map(q=>[q[0]+TD.dai,q[1],q[2]])})).concat(TD.ev);return f0(ev,dur)}}
