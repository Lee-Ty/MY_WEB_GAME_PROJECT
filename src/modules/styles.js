/* ---------- kiểu hình vẽ (13/12/2026) ----------
 Mỗi kiểu thay HÌNH của xe, người, cảnh quan, đèn; không đổi S, vật lý, va chạm, luật. Chọn ở tab Map > "Kiểu hình vẽ".
 Lưu trong S.view.style (theo từng file dự án). File cũ chưa có thì migrate() lấy kiểu dùng gần nhất trên máy này
 (localStorage 'sabanStyle'), chưa có nữa thì STYLE_DEF.

 THÊM MỘT KIỂU MỚI:
 1. Tạo src/modules/style_<tên>.js, gọi addStyle('<mã>',{n:'Tên hiện trong app',mo:'mô tả ngắn',mau:{...},model:{...},ve:{...}}).
    mau:   asphalt, yellow, white, lot (bãi xe), drive (lối rẽ), side (vỉa hè mặc định), ground (nền mặc định). Thiếu màu nào lấy màu kiểu gốc.
    model: model.car(g,w,l,col,a,o)… giống MODEL của app (đầu xe hướng lên, đơn vị mét). Thiếu loại nào thì dùng hình gốc.
    mauXe: [['Tên','#rrggbb'],…] hàng ô màu chọn nhanh cho xe ở tab Xe; hienMau(c): màu thật khi vẽ ra (nếu kiểu có chỉnh màu). Thiếu thì dùng bảng của kiểu gốc.
    ve:    hàm cùng tên, cùng tham số với các hàm trong STYLE_HOOKS. Thiếu hàm nào thì dùng hàm gốc (gọi lại bản gốc: STYLE_GOC.drawObj(g,o)).
 2. Thêm tên file vào danh sách mods trong patch.py, SAU styles.js và trước ui.js.
 3. Vật vẽ nhiều nét thì bọc bằng STK.sp(...) để lưu sẵn thành ảnh. Không dùng Math.random() (dùng STK.ban). */
const STYLES={},STYLE_DEF='dongho',STYLE_GOC={},STYLE_MODEL={};
const STYLE_HOOKS=['drawRoads','drawRiver','drawObj','drawArea','drawBuilding','drawLampPost','drawLampShadow','drawRail','drawField','drawMedian','drawIsland','drawRoundabout','drawParking','drawTreeShade','drawShadow',
 'roadText','roadMoto','drawArc','drawRamp','drawMerge','mRail','drawSkids','drawYellowZones','windLines','drawPathGuides','drawMotionArrows',
 'housing','bulb','countBox','arrowIcon','pedIcon','drawGantry','drawPanelBoard','drawDoors','drawFallen','drawRevLamps','drawBeaconGlow','drawBlinkLamp','tailGlow',
 // lớp thông tin trên video (toạ độ màn hình)
 'popCard','popLayout','popLayoutDark','drawZooms','drawTitle','drawBubbles','drawMarks','drawHud','drawCaseBar','drawCut','drawScore','drawFlash','drawCamFx','drawCrash','drawFx','drawLook','drawRevTags','speedTags'];
const STYLE_MAU={asphalt:ASPHALT,yellow:YELLOW,white:WH,lot:'#6a6d74',drive:'#62656c',side:'#c4b296',ground:GROUND_DEF};
let styleForce=null,styleNow=''; // styleForce: ép kiểu khi vẽ ảnh xem trước; styleNow: kiểu đang nạp màu
const STYLE_MAUXE=[['Đỏ','#de3730'],['Trắng','#eef0f4'],['Bạc','#b4bbc4'],['Xám','#6f7780'],['Đen','#262a31'],['Xanh dương','#3770d4'],['Xanh đậm','#1f3f7a'],['Xanh ngọc','#1f9d8f'],['Xanh lá','#1f9d62'],['Vàng','#f2b51d'],['Cam','#ea7a1f'],['Nâu','#8a5a3c'],['Tím','#7a4fc0'],['Hồng','#e0668f']];
function addStyle(id,d){STYLES[id]=Object.assign({id,n:id,mo:'',model:{},ve:{},mauXe:STYLE_MAUXE,hienMau:c=>c},d,{mau:Object.assign({},STYLE_MAU,d.mau)})}
addStyle('goc',{n:'Gốc',mo:'Hình phẳng, gọn như từ trước tới nay'});
const stylePref=()=>{try{return localStorage.getItem('sabanStyle')}catch(e){return null}};
/* Kênh Thầy Hiếu có kiểu cảnh riêng: nhớ theo máy (localStorage 'sabanStyleTH'), không đụng S.view.style của kênh Chính. Kiểu có trường kenh chỉ hiện ở kênh đó. */
let styleTH='ngoctrai';try{styleTH=localStorage.getItem('sabanStyleTH')||styleTH}catch(e){}
const styleOf=()=>STYLES[styleForce||(thOn()?styleTH:S.view&&S.view.style)]||STYLES[thOn()?'ngoctrai':STYLE_DEF]||STYLES.goc;
// gọi ở đầu mỗi lần vẽ cảnh: đổi màu vạch và mặt đường theo kiểu đang chọn
function styleSync(){const s=styleOf();if(s.id==styleNow)return;styleNow=s.id;ASPHALT=s.mau.asphalt;YELLOW=s.mau.yellow;WH=s.mau.white}
const styleC=k=>styleOf().mau[k];
// vỉa hè, nền: người dùng để màu mặc định thì theo kiểu, đã chọn màu riêng thì giữ màu đó
const styleSide=()=>{const c=S.map&&S.map.sideColor;return !c||c.toLowerCase()==STYLE_MAU.side?styleC('side'):c};
function styleCfg(){const V=VIEW();if(!V.style)V.style=STYLES[stylePref()]?stylePref():STYLE_DEF}
function setStyle(id){if(!STYLES[id])return;if(thOn()){styleTH=id;try{localStorage.setItem('sabanStyleTH',id)}catch(e){}ui();say('Kiểu hình kênh Thầy Hiếu: '+STYLES[id].n);return}VIEW().style=id;try{localStorage.setItem('sabanStyle',id)}catch(e){}save();ui();say('Kiểu hình: '+STYLES[id].n)}
// ngữ cảnh vẽ giả (công cụ xuất SVG) luôn dùng hình gốc
const styleCtx=g=>g instanceof CanvasRenderingContext2D;
for(const k of STYLE_HOOKS){const f=window[k];if(typeof f!='function'){console.error('Kiểu hình: không có hàm '+k);continue}STYLE_GOC[k]=f;window[k]=function(g,...a){const v=styleCtx(g)&&styleOf().ve[k];return v?v(g,...a):f(g,...a)}}
for(const t of Object.keys(MODEL)){const f=STYLE_MODEL[t]=MODEL[t];MODEL[t]=(g,...a)=>{const v=styleCtx(g)&&styleOf().model[t];return v?v(g,...a):f(g,...a)}}

/* ---- bộ đồ nghề chung cho các kiểu ---- */
const STK=(()=>{
const rgb=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),hex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{a=rgb(a);b=rgb(b);return hex(a.map((v,i)=>v+(b[i]-v)*t))},sh=(c,k)=>k>=0?mix(c,'#ffffff',k):mix(c,'#0d1420',-k),lum=c=>{const [r,g,b]=rgb(c);return(r*.3+g*.59+b*.11)/255};
const ban=(x,y,n=0)=>{const v=Math.sin(x*127.1+y*311.7+n*74.7)*43758.5453;return v-Math.floor(v)}; // số giả ngẫu nhiên cố định 0–1
// hình: mỗi Path2D có thêm .b = khung [x0,y0,x1,y1]
function shape(pts,r){const p=new Path2D(),n=pts.length,xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]); // r trống: cong mượt; r là số: đa giác bo góc
 if(r==null){p.moveTo(...pts[0]);for(let i=0;i<n;i++){const a=pts[(i+n-1)%n],b=pts[i],c=pts[(i+1)%n],d=pts[(i+2)%n];p.bezierCurveTo(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,c[0],c[1])}}
 else{p.moveTo((pts[0][0]+pts[n-1][0])/2,(pts[0][1]+pts[n-1][1])/2);for(let i=0;i<n;i++){const b=pts[i],c=pts[(i+1)%n];p.arcTo(b[0],b[1],c[0],c[1],r)}}
 p.closePath();p.b=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];return p}
const sym=(half,w,l,r)=>shape(half.map(([x,y])=>[x*w/2,y*l/2]).concat(half.filter(q=>q[0]>0).map(([x,y])=>[-x*w/2,y*l/2]).reverse()),r); // nửa phải, tỉ lệ −1…1, tự đối xứng
const box=(x,y,w,h,r=0)=>{const p=new Path2D();p.roundRect(x,y,w,h,Math.max(0,Math.min(r,w/2,h/2)));p.b=[x,y,x+w,y+h];return p};
const ell=(x,y,a,b=a)=>{const p=new Path2D();p.ellipse(x,y,a,b,0,0,7);p.b=[x-a,y-b,x+a,y+b];return p};
const moved=(p,x,y)=>{const q=new Path2D();q.addPath(p,new DOMMatrix([1,0,0,1,x,y]));return q};
const fill=(g,p,c)=>{g.fillStyle=c;g.fill(p)},edge=(g,p,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round';g.stroke(p)};
const dash=(g,p,c,w,d,off=0)=>{g.save();g.setLineDash(d);g.lineDashOffset=off;g.lineCap='round';edge(g,p,c,w);g.restore()};
const ln=(g,x,y,X,Y,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()};
const flat=(g,x,y,X,Y,w,c,d)=>{g.save();g.setLineDash(d||[]);g.lineCap='butt';g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();g.restore()};
const put=(g,x,y,r,f,k=1)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(k,k);f(g);g.restore()};
const chu=(g,t,x,y,sz,c,o={})=>{g.save();g.translate(x,y);g.rotate(o.r||0);const k=sz/100;g.font='800 100px "Segoe UI",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';const m=g.measureText(t).width*k;g.scale(k*(o.max&&m>o.max?o.max/m:1),k);if(o.ink){g.strokeStyle=o.ic||'#2b211a';g.lineWidth=o.ink/k;g.lineJoin='round';g.strokeText(t,0,0)}g.fillStyle=c;g.fillText(t,0,0);g.restore()};
/* sp: vẽ một lần rồi lưu thành ảnh.
 key: chuỗi mô tả ĐỦ hình (loại, màu, trạng thái); b: khung theo mét [x0,y0,x1,y1]; fn vẽ hình quanh gốc. vien>0: viền màu vienC quanh hình (mét).
 Ảnh lưu theo nấc phóng 1,2 lần nên luôn nét; vật ngoài màn hình thì bỏ qua; ảnh lâu không dùng bị bỏ trước khi vượt PXMAX điểm ảnh. */
const KHO=new Map(),PXMAX=30e6,LG=Math.log(1.2);let px=0;
function sp(g,key,b,fn,vien=0,vienC='#ffffff'){const m=g.getTransform(),k=Math.hypot(m.a,m.b);if(!(k>0))return;const [x0,y0,x1,y1]=b,cw=g.canvas.width,ch=g.canvas.height;
 let X0=1/0,X1=-1/0,Y0=1/0,Y1=-1/0;for(const x of [x0,x1])for(const y of [y0,y1]){const X=m.a*x+m.c*y+m.e,Y=m.b*x+m.d*y+m.f;X0=Math.min(X0,X);X1=Math.max(X1,X);Y0=Math.min(Y0,Y);Y1=Math.max(Y1,Y)}
 if(X1<0||Y1<0||X0>cw||Y0>ch)return;
 const n=Math.max(8,Math.ceil(Math.log(k)/LG-1e-6)),q=Math.pow(1.2,n),w=Math.ceil((x1-x0)*q)+2,h=Math.ceil((y1-y0)*q)+2;if(w*h>5e6){fn(g);return}
 const id=styleOf().id+'|'+key+'|'+n;let c=KHO.get(id);
 if(c)KHO.delete(id);else{c=document.createElement('canvas');c.width=w;c.height=h;const t=c.getContext('2d');t.setTransform(q,0,0,q,-x0*q,-y0*q);fn(t);
  if(vien){const d=document.createElement('canvas');d.width=w;d.height=h;const u=d.getContext('2d'),r=vien*q;for(let i=0;i<12;i++)u.drawImage(c,Math.cos(i*Math.PI/6)*r,Math.sin(i*Math.PI/6)*r);u.globalCompositeOperation='source-in';u.fillStyle=vienC;u.fillRect(0,0,w,h);u.globalCompositeOperation='source-over';u.drawImage(c,0,0);c=d}
  px+=w*h;for(const [i,o] of KHO){if(px<=PXMAX)break;px-=o.width*o.height;KHO.delete(i)}}
 KHO.set(id,c);g.drawImage(c,x0,y0,w/q,h/q)}
return{rgb,hex,mix,sh,lum,ban,shape,sym,box,ell,moved,fill,edge,dash,ln,flat,put,chu,sp,kho:()=>({so:KHO.size,px})}})();

/* ---- ô chọn kiểu trong tab Map: mỗi kiểu một ảnh xem trước vẽ bằng chính kiểu đó ---- */
const styleThumbs={};
function styleThumb(id){if(styleThumbs[id])return styleThumbs[id];const c=document.createElement('canvas');c.width=300;c.height=170;const g=c.getContext('2d'),keep=lampBrake;styleForce=id;
 try{styleSync();lampBrake=false;g.fillStyle=styleC('ground');g.fillRect(0,0,300,170);g.setTransform(19,0,0,19,0,0);g.fillStyle=styleC('side');g.fillRect(4.9,0,1.1,9);g.fillStyle=ASPHALT;g.fillRect(6,0,9.8,9);line(g,10.9,0,10.9,9,.16,YELLOW);line(g,6.35,0,6.35,9,.14,WH);line(g,13.4,0,13.4,9,.14,WH,[1.5,1.2]);
  const ve=(t,x,y,r,col,o)=>{g.save();g.translate(x,y);g.rotate(r);MODEL[t](g,TYPES[t].w,TYPES[t].l,col,0,o);g.restore()};
  ve('car',12.1,4.4,0,'#de3730');ve('car',8.6,3,Math.PI,'#3770d4');ve('moto',14.6,5.6,0,'#1f9d62');drawObj(g,{id:'d',k:'house',x:2.2,y:3.4,r:0});g.save();g.translate(4.6,7.6);g.scale(.7,.7);drawObj(g,{id:'t',k:'tree',x:0,y:0,r:0});g.restore()}
 finally{styleForce=null;lampBrake=keep;styleSync()}return styleThumbs[id]=c.toDataURL()}
function stylePanel(){const cur=styleOf().id;return`<div class="styles">${Object.values(STYLES).filter(s=>!s.kenh||s.kenh==kieuXe()).sort((a,b)=>!!b.kenh-!!a.kenh).map(s=>btn(`<img src="${styleThumb(s.id)}" alt=""><b>${s.n}</b><span>${s.mo}</span>`,()=>setStyle(s.id),s.id==cur?'on':'')).join('')}</div><small>Chỉ đổi hình vẽ. Xe chạy, luật và biển báo giữ nguyên. ${thOn()?'Kiểu chọn ở đây chỉ dùng cho kênh Thầy Hiếu.':'Mỗi file dự án nhớ kiểu riêng.'}</small>`}
