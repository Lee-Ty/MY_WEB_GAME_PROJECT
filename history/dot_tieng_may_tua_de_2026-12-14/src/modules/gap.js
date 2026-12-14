/* ---------- thước đo khoảng cách (13/12/2026) ----------
 Hiệu ứng 'gap' gắn vào xe PHÍA SAU: thước hai đầu mũi tên đặt cạnh xe (f.ben 'phai' | 'trai'), bảng số mét bên ngoài; số mét tính từ đầu xe này tới đuôi xe kia theo vị trí thật từng khung.
 f.to: id xe cần đo, '' = xe gần nhất phía trước cùng làn. f.len > 0: thước dài cố định len mét tính từ đầu xe (ví dụ "PHẢI CÁCH 70 m"), khi đó bỏ qua f.to.
 f.at: vị trí bảng số trên thước (0 = sát xe này, 1 = đầu kia, mặc định 0,5).
 f.off: dịch thêm thước sang phải (m, âm = trái). f.cap: dòng chữ nhỏ trên số mét. f.mau: 'auto' | 'do' | 'xanh' | 'vang'; auto so với f.need (m): thiếu thì đỏ, đủ thì xanh, need = 0 thì vàng.
 Xe chạy lên đang được đo thì nhãn tốc độ chuyển xuống dưới đuôi xe.
 Chỉ là hình vẽ (toạ độ màn hình, cùng lớp dấu ✓ ✗). Bọc drawMarks, speedTags, playFx, fxExtraUI: ghép sau các file style_*, trước ui.js. */
FXT.gap={n:'📏 Thước đo khoảng cách',dur:4};TLCOL.gap='#ff7a59';
const GAPMAU={auto:'Tự động (thiếu: đỏ, đủ: xanh)',do:'Đỏ',xanh:'Xanh',vang:'Vàng'},GAPC={do:['#cf2a1c','#ffffff'],xanh:['#23803a','#ffffff'],vang:['#ffc72e','#2b211a']};
const gapDef=f=>{const d={to:'',len:0,off:0,need:0,cap:'ĐANG CÁCH',mau:'auto',at:.5,ben:'phai',size:1};for(const k in d)if(f[k]===undefined)f[k]=d[k];return f};
// hai đầu thước (toạ độ map) và số mét; null nếu không có xe phía trước
function gapOf(o,f){const a=posePt(o,TYPES[o.v.type].l/2,0),cs=Math.cos(o.h),sn=Math.sin(o.h);let g=+f.len||0;
 if(!(g>0)){const ahead_=q=>{const r=q.v.type=='container'?tailPt(q):posePt(q,-TYPES[q.v.type].l/2,0),dx=r[0]-a[0],dy=r[1]-a[1];return[dx*cs+dy*sn,-dx*sn+dy*cs]};g=null;
  if(f.to){const q=sim.find(q=>q.v.id==f.to&&q.visible&&q!==o);if(q)g=ahead_(q)[0]}
  else for(const q of sim){if(q===o||!q.visible||q.v.type=='ped'||Math.cos(q.h-o.h)<.7)continue;const [d,s]=ahead_(q);if(d>-.5&&Math.abs(s)<1.7&&(g==null||d<g))g=d}
  if(g==null||g<.15)return null}
 const p=+f.off||0,x=a[0]-sn*p,y=a[1]+cs*p;return{x,y,X:x+cs*g,Y:y+sn*g,g}}
const gapNow=()=>activeFx().filter(e=>e.f.type=='gap'&&e.o.visible);
const gapFont=(g,px,w=900)=>{g.font=`${w} ${px}px system-ui,"Segoe UI",Arial,sans-serif`};
// miếng nền: viền tối, viền kem rồi màu chính
const gapNen=(g,x,y,w,h,r,k,col)=>{for(const [d,c] of [[8,'#1b120c'],[4,'#fff6dc'],[0,col]]){g.fillStyle=c;rr(g,x-w/2-d*k,y-h/2-d*k,w+2*d*k,h+2*d*k,(r+d)*k)}};
/* Mẫu A (người dùng chọn 13/12/2026): thước mảnh đặt CẠNH xe, phần đường giữa hai xe để trống nên thấy đèn phanh, vệt bánh.
 Thước dài cố định (f.len) tự nép ngoài thước đo thật của cùng xe; mọi bảng số nằm ngoài cùng, nối về thước bằng nét mảnh. */
function drawGaps(g,W,H,c,k){const A=gapNow();if(!A.length)return;g.save();g.setTransform(1,0,0,1,0,0);g.lineJoin=g.lineCap='round';const bang=[];
 for(const {o,f,age,left} of A){gapDef(f);const G=gapOf(o,f);if(!G)continue;const z=c.z,s=clamp(+f.size||1,.5,2),u=k*s,ux=Math.cos(o.h),uy=Math.sin(o.h),sd=f.ben=='trai'?-1:1,nx=-uy*sd,ny=ux*sd,
   hw=TYPES[o.v.type].w/2*z,haiThuoc=(o.v.fx||[]).some(e=>e.type=='gap'&&!!(+e.len>0)!=!!(+f.len>0)),d=Math.max(1.75*z,50*u)+(+f.len>0&&haiThuoc?54*u:0),q=1-Math.pow(1-clamp(age/.55,0,1),3),
   X0=W/2+(G.x-c.x)*z,Y0=H/2+(G.y-c.y)*z,X1=X0+(G.X-G.x)*z*q,Y1=Y0+(G.Y-G.y)*z*q,x0=X0+nx*d,y0=Y0+ny*d,x1=X1+nx*d,y1=Y1+ny*d,L=Math.hypot(x1-x0,y1-y0),t=Math.min(20*u,L*.3),
   m=f.mau!='auto'&&GAPC[f.mau]?f.mau:+f.need>0?(G.g>=+f.need-.5?'xanh':'do'):'vang',[col,ink]=GAPC[m],al=clamp(Math.min(age/.15,left/.25),0,1);
  const net=(P,w)=>{for(const [e,cc] of [[w+9,'#1b120c'],[w+4,'#fff6dc'],[w,col]]){g.lineWidth=e*u;g.strokeStyle=cc;g.beginPath();for(const p of P){g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1])}g.stroke()}};
  g.globalAlpha=al;
  // nét gióng từ cản xe ra thước, rồi thước hai đầu mũi tên
  const goc=+f.len>0&&haiThuoc?d-14*u:hw*.9;net([[X0+nx*goc,Y0+ny*goc,x0+nx*14*u,y0+ny*14*u],[X1+nx*goc,Y1+ny*goc,x1+nx*14*u,y1+ny*14*u]],4);
  // mũi tên dừng trước vạch gióng một khe nhỏ, không đè lên vạch; thước quá ngắn thì chỉ vẽ đoạn thẳng
  const ho=Math.min(18*u,L*.25),ax=x0+ux*ho,ay=y0+uy*ho,ex=x1-ux*ho,ey=y1-uy*ho,P=[[ax,ay,ex,ey]];
  if(L>78*u)P.push([ax+(ux-nx*.7)*t,ay+(uy-ny*.7)*t,ax,ay,ax+(ux+nx*.7)*t,ay+(uy+ny*.7)*t],[ex-(ux+nx*.7)*t,ey-(uy+ny*.7)*t,ex,ey,ex-(ux-nx*.7)*t,ey-(uy-ny*.7)*t]);
  if(L>30*u)net(P,7);
  bang.push({o,f,G,u,nx,ny,x0,y0,x1,y1,d,col,ink,al,pop:backOut(clamp((age-.25)/.3,0,1)),ngoai:+f.len>0||!haiThuoc?0:54*u})}
 for(const b of bang){if(b.pop<=0)continue;const {f,u,nx,ny}=b,num=Math.round(b.G.g)+' m',cap=String(f.cap||'').trim(),vt=clamp(+f.at,0,1);
  gapFont(g,60*u);let w=Math.max(g.measureText('00 m').width,g.measureText(num).width);if(cap){gapFont(g,25*u,800);w=Math.max(w,g.measureText(cap).width)}w+=34*u;const h=(cap?108:82)*u,
   mx=b.x0+(b.x1-b.x0)*vt,my=b.y0+(b.y1-b.y0)*vt,ra=b.ngoai+30*u+Math.abs(nx)*w/2+Math.abs(ny)*h/2,bx=clamp(mx+nx*ra,w/2+10*k,W-w/2-10*k),by=clamp(my+ny*ra,h/2+80*k,H-h/2-20*k);
  g.globalAlpha=b.al;for(const [e,cc] of [[11,'#1b120c'],[5,b.col]]){g.lineWidth=e*u;g.strokeStyle=cc;g.beginPath();g.moveTo(mx+nx*5*u,my+ny*5*u);g.lineTo(bx,by);g.stroke()}
  g.save();g.translate(bx,by);g.scale(b.pop,b.pop);gapNen(g,0,0,w,h,16,u,b.col);g.fillStyle=b.ink;g.textAlign='center';g.textBaseline='middle';
  if(cap){gapFont(g,25*u,800);g.fillText(cap,0,-h/2+25*u)}gapFont(g,60*u);g.fillText(num,0,cap?h/2-39*u:3*u);g.restore()}
 g.restore()}
/* hiệu ứng 'phanh': nhãn cảnh báo cạnh xe (mặc định "PHANH GẤP!") và quầng đỏ mạnh hơn ở đèn phanh. f.text, f.ben 'phai' | 'trai'. Chỉ là hình vẽ, không làm xe phanh. */
FXT.phanh={n:'🛑 Nhãn phanh gấp',dur:2};TLCOL.phanh='#e2483a';
const phanhDef=f=>{const d={text:'PHANH GẤP!',ben:'phai'};for(const k in d)if(f[k]===undefined)f[k]=d[k];return f};
function drawPhanh(g,W,H,c,k){const A=activeFx().filter(e=>e.f.type=='phanh'&&e.o.visible);if(!A.length)return;g.save();g.setTransform(1,0,0,1,0,0);
 for(const {o,f,age,left} of A){phanhDef(f);const z=c.z,D=TYPES[o.v.type],x=W/2+(o.x-c.x)*z,y=H/2+(o.y-c.y)*z,w=D.w/2*z,al=clamp(Math.min(age/.12,left/.25),0,1),B=boxesOf(o),e=B[B.length-1],l=(e.dim||D).l;
  for(const s of [-1,1]){const p=posePt(e,-l/2,s*D.w*.36),px=W/2+(p[0]-c.x)*z,py=H/2+(p[1]-c.y)*z,r=Math.max(w*1.5,26*k),q=g.createRadialGradient(px,py,0,px,py,r);q.addColorStop(0,'#ff3a20');q.addColorStop(.3,'#ff2a14b0');q.addColorStop(1,'#ff200000');g.globalAlpha=al*(.8+.2*Math.sin(age*14));g.fillStyle=q;g.beginPath();g.arc(px,py,r,0,7);g.fill()}
  const t=String(f.text||'').trim();if(!t)continue;gapFont(g,36*k);const tw=g.measureText(t).width+80*k,h=62*k,bx=clamp(x+(f.ben=='trai'?-1:1)*(w+66*k+tw/2),tw/2+10*k,W-tw/2-10*k),by=clamp(y,h/2+80*k,H-h/2-20*k),pop=backOut(clamp(age/.25,0,1))*(1+.03*Math.sin(age*14));if(pop<=0)continue;
  g.globalAlpha=al;g.save();g.translate(bx,by);g.scale(pop,pop);gapNen(g,0,0,tw,h,16,k,'#cf2a1c');const i=-tw/2+36*k;g.fillStyle='#fff6dc';g.beginPath();g.moveTo(i,-21*k);g.lineTo(i+22*k,17*k);g.lineTo(i-22*k,17*k);g.fill();
  g.textAlign='center';g.textBaseline='middle';g.fillStyle='#cf2a1c';gapFont(g,28*k);g.fillText('!',i,4*k);g.fillStyle='#ffffff';gapFont(g,36*k);g.fillText(t,26*k,2*k);g.restore()}
 g.restore()}
{const f0=drawMarks;drawMarks=function(g,W,H,c,k){drawPhanh(g,W,H,c,k);drawGaps(g,W,H,c,k);return f0(g,W,H,c,k)}}
{const f0=speedTags;speedTags=function(g,W,H,c,k){const L=[...new Set(gapNow().filter(e=>Math.sin(e.o.h)<-.5).map(e=>e.o))].map(o=>[o,o.y]);
 for(const [o] of L)o.y+=2*(TYPES[o.v.type].l/2+1.6)+24*k/c.z;try{return f0(g,W,H,c,k)}finally{for(const [o,y] of L)o.y=y}}}
{const f0=playFx;playFx=function(f,v){if(f.type=='gap'||f.type=='phanh')return;return f0(f,v)}}
{const f0=fxExtraUI;fxExtraUI=function(f,q){if(f.type=='phanh'){phanhDef(f);return field('Chữ trên nhãn',f,'text','text','',q)+select('Đặt ở bên',f,'ben',{phai:'Phải xe',trai:'Trái xe'},q)}
 if(f.type!='gap')return f0(f,q);gapDef(f);const X={'':'Xe gần nhất phía trước'};for(const v of S.vehicles)if(v.type!='ped')X[v.id]=v.name;
 return select('Đo tới xe',f,'to',X,q)+field('Hoặc thước dài cố định (m, 0 = đo tới xe)',f,'len','number','min="0" max="300" step="1"',q)+field('Dòng chữ nhỏ',f,'cap','text','',q)+field('Khoảng cách cần có (m, 0 = không so)',f,'need','number','min="0" max="300" step="1"',q)
  +select('Màu',f,'mau',GAPMAU,q)+select('Đặt thước ở bên',f,'ben',{phai:'Phải xe',trai:'Trái xe'},q)+field('Dịch thêm sang phải (m, âm = trái)',f,'off','number','step="0.5"',q)+field('Vị trí bảng số (0 = sát xe này, 1 = đầu kia)',f,'at','number','min="0" max="1" step="0.05"',q)+field('Cỡ (1 = chuẩn)',f,'size','number','min="0.5" max="2" step="0.1"',q)}}
