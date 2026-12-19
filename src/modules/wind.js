/* ---------- vệt gió sau xe đang chạy (13/12/2026) ----------
 Vài vệt trắng mảnh trôi về phía sau đuôi xe; xe càng nhanh thì vệt càng dài, dày và rõ hơn. Dưới 20 km/h không có, từ 100 km/h là rõ nhất.
 S.view.wind: 'all' (mặc định: mọi xe) | 'main' (chỉ xe chính, kể cả các bản của xe chính ở từng trường hợp) | 'off'
 S.view.windK: độ rõ (0,2–3; 1 = chuẩn). Hệ số .3 trong windLines: người dùng yêu cầu giảm còn 60%, rồi giảm thêm 50%. v.wind: '' theo cài đặt chung | 'on' | 'off' cho riêng một xe.
 Kênh Thầy Hiếu (người dùng chốt 19/12/2026): windGach, vài gạch thẳng ngắn trôi về sau rồi tan, chỉ đủ biết xe đang chạy.
  Độ đậm, độ dài, quãng trôi cùng tăng dần theo tốc độ (người dùng, 20/12/2026): tới 10 km/h không có, 20 – 30 km/h gần như không thấy, từ 90 km/h rõ nhất.
 Chỉ là hình vẽ, tính thẳng từ T và tốc độ xe (hàm băm h1) nên xem, tua và xuất video giống nhau. Vẽ trên mặt đường, dưới xe.
 Không vẽ cho người đi bộ, xe đạp, xe đang lùi, đã va chạm hoặc ngã. Màu theo kiểu hình: mau.wind (thiếu thì trắng). */
const WINDMODE={all:'Mọi xe',main:'Chỉ xe chính',off:'Tắt'},WIND_V0=20,WIND_V1=100;
function windOn(o){const v=o.v;if(!o.visible||o.gone||o.crashed||o.fallT!=null||v.type=='ped'||v.type=='bike'||revOn(o)||v.wind=='off')return false;
 if(v.wind=='on')return true;const m=VIEW().wind||'all';return m=='all'||(m=='main'&&laXeChinh(v))}
// độ mạnh 0..1 theo tốc độ
const windLevel=o=>{const v=(+o.sp||0)*3.6;if(thOn()){const k=clamp((v-10)/80,0,1);return k*k*(3-2*k)}return clamp((v-WIND_V0)/(WIND_V1-WIND_V0),0,1)};
function drawWind(g,o,k){const A=o.dim||TYPES[o.v.type],moto=o.v.type=='moto',seed=hash(String(o.v.id))%997,n=Math.round(moto?2+2*k:3+4*k),
  L=wheelBase(o),cv=Math.tan(clamp(o.wheel||0,-.6,.6))/L/2,K=clamp(+VIEW().windK||1,.2,3),tail=o.v.type=='container'?null:A.l/2;
 if(tail==null)return; // đuôi rơ-moóc: xem drawWinds
 windLines(g,o.x,o.y,o.h,tail,A.w,n,k,K,seed,cv,moto)}
// kênh Thầy Hiếu, mẫu 1 "Gạch gió rời": mỗi gạch bung ra cách đuôi xe, trôi về sau rồi tan (sống .5 giây, lệch pha nhau). Không để vệt đứng yên hay chạm đuôi: trông như vật gắn vào xe
function windGach(g,x,y,h,tail,w,k,K,seed,moto){const n=moto?2:3,ro=.8*k*Math.min(1.25,K);
 g.save();g.translate(x,y);g.rotate(h+Math.PI/2);g.lineCap='round';g.lineWidth=moto?.06:.095;
 for(let i=0;i<n;i++){const q=T/.5+i/n+h1(seed)*3,c=Math.floor(q),u=q-c,r=j=>h1(seed+i*31.1+c*5.7+j*13.9),a=ro*Math.sin(Math.PI*u);if(a<.012)continue;
  const X=((i+.5)/n-.5)*w*.95+(r(1)-.5)*w*.18,Y=tail+.45+(1-(1-u)*(1-u))*(.8+2.7*k),L=(.4+1.8*k)*(.7+.5*r(2)),gr=g.createLinearGradient(0,Y,0,Y+L);
  for(const [t,m] of [[0,0],[.3,1],[.6,.75],[1,0]])gr.addColorStop(t,`rgba(255,255,255,${(a*m).toFixed(3)})`);g.strokeStyle=gr;g.beginPath();g.moveTo(X,Y);g.lineTo(X,Y+L);g.stroke()}
 g.restore()}
// n vệt ở sau điểm (x,y) theo hướng h; cv: độ cong theo góc lái để vệt uốn theo đường xe vừa đi
function windLines(g,x,y,h,tail,w,n,k,K,seed,cv,moto){if(thOn())return windGach(g,x,y,h,tail,w,k,K,seed,moto);const col=styleC('wind')||'#ffffff',rgb=[1,3,5].map(i=>parseInt(col.substr(i,2),16)).join(',');
 g.save();g.translate(x,y);g.rotate(h+Math.PI/2);g.lineCap='round';
 for(let i=0;i<n;i++){const life=.42+.2*h1(seed+i*7.3),q=T/life+h1(seed*3+i*11.7),c=Math.floor(q),u=q-c,r=j=>h1(seed+i*31.1+c*5.7+j*13.9),
   // vị trí ngang: rải đều bề rộng xe, dồn nhẹ ra hai mép thân
   s=n>1?(i/(n-1))*2-1:0,x0=s*w*(moto?.55:.5)+(r(1)-.5)*w*.16,
   len=(1.1+4.2*k)*(.65+.6*r(2))*(moto?.7:1),y0=tail+.15+u*(1+4.5*k),y1=y0+len*(.35+.65*Math.sin(Math.PI*Math.min(1,u*1.15))),
   a=.3*Math.min(.75,(.24+.42*k)*K)*Math.sin(Math.PI*u)*(.7+.3*r(3));
  if(a<.012)continue;const X=t=>x0*(1+.05*(t-tail))+cv*(t+tail*.3)*(t+tail*.3)+Math.sin(t*1.1+r(4)*6.3)*.05,ym=(y0+y1)/2;
  const gr=g.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,`rgba(${rgb},0)`);gr.addColorStop(.25,`rgba(${rgb},${a.toFixed(3)})`);gr.addColorStop(1,`rgba(${rgb},0)`);
  g.strokeStyle=gr;g.lineWidth=(.06+.07*k)*(.8+.5*r(5));g.beginPath();g.moveTo(X(y0),y0);g.quadraticCurveTo(2*X(ym)-(X(y0)+X(y1))/2,ym,X(y1),y1);g.stroke()}
 g.restore()}
// vẽ cho mọi xe trong khung (drawScene gọi, trước khi vẽ xe)
function drawWinds(g){const M=g.getTransform(),W=g.canvas.width,H=g.canvas.height,pad=22*Math.hypot(M.a,M.b);
 for(const o of sim){if(!windOn(o))continue;const k=windLevel(o);if(k<=0)continue;
  const sx=M.a*o.x+M.c*o.y+M.e,sy=M.b*o.x+M.d*o.y+M.f;if(sx<-pad||sy<-pad||sx>W+pad||sy>H+pad)continue;
  if(o.v.type=='container'){const B=boxesOf(o),b=B[B.length-1];if(b){const d=b.dim||TYPES.container;windLines(g,b.x,b.y,b.h,d.l/2,d.w,Math.round(4+4*k),k,clamp(+VIEW().windK||1,.2,3),hash(String(o.v.id))%997,0,false)}continue}
  drawWind(g,o,k)}}
function windPanel(){const V=VIEW();if(!WINDMODE[V.wind])V.wind='all';if(V.windK===undefined)V.windK=1;
 return select('Vệt gió sau xe đang chạy (theo tốc độ)',V,'wind',WINDMODE,soft)+(V.wind=='off'?'':field('Độ rõ vệt gió (1 = chuẩn)',V,'windK','number','min="0.2" max="3" step="0.1"',soft))}
function windUI(v){if(v.type=='ped'||v.type=='bike')return'';if(v.wind===undefined)v.wind='';return select('Vệt gió của xe này',v,'wind',{'':'Theo cài đặt chung',on:'Luôn có',off:'Không có'},soft)}
