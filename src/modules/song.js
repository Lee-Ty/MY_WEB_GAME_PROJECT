/* ---------- sông và cầu (17/12/2026, vẽ lại lần 2 cùng ngày) ----------
 AREA.river (tab Map > Công trình > "Sông, kênh"): dòng sông chạy theo trục ngang (trước khi xoay), dài w (m) × rộng len (m).
   bank (m): dải bờ đất dốc ở hai mép, mép nước lượn tự nhiên, có cỏ lau sát nước. Nước chảy theo giờ cảnh T (không ngẫu nhiên):
   flow = tốc độ trôi (m/s, âm = trôi ngược), giữa dòng chảy nhanh hơn sát bờ; 0 = mặt nước đứng yên. Xoay bằng o.r.
 AREA.bridge (tab Map > Công trình > "Cầu"): cầu bắc qua sông theo trục dọc, mặt cầu rộng w × dài len, lan can có cột hai bên,
   lề bộ hành, trụ đầu cầu ở bốn góc, hộ lan tôn sóng dẫn vào cầu dọc đoạn đường thu hẹp (apron, flare), trụ cầu giữa sông (piers: số trụ, 0 = tự chia nhịp khoảng 22 m),
   bóng cầu đổ xuống nước (shadow, m). Nước rẽ quanh trụ, vệt nước trôi về phía hạ lưu theo flow của sông nằm dưới cầu.
   name: tên cầu khắc trên bia ở đầu cầu (bên phải, phía xe đi lên tới; rỗng = không có bia).
   Đặt cầu đè lên sông; mặt đường (dải 'ramp') vẽ đè lên giữa mặt cầu, rộng bằng w trừ 2 × 1,3 m (lề + lan can).
 Thứ tự vẽ ở lớp mặt đất: sông -> cầu -> ruộng -> dải đường. Không có vật nào thì không đổi gì, nên file JSON cũ mở bình thường. */
AREA.river={n:'Sông, kênh',g:'build',d:{w:80,len:30,bank:2.4,flow:.6},
 f:[['Dài dọc dòng sông (m)','w'],['Bề rộng sông (m)','len'],['Bờ đất (m)','bank'],['Nước trôi (m/giây, 0 = đứng yên)','flow']]};
AREA.bridge={n:'Cầu',g:'build',d:{w:9.2,len:40,shadow:2.2,piers:0,apron:0,flare:1.2,name:''},
 f:[['Rộng mặt cầu (m)','w'],['Dài cầu (m)','len'],['Bóng cầu trên nước (m)','shadow'],['Số trụ giữa sông (0 = tự chia)','piers'],['Hộ lan dẫn vào cầu, dài (m, 0 = không)','apron'],['Hộ lan xoè ra ở đầu xa (m)','flare'],['Tên cầu trên bia','name','text']]};
const songHash=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
// mép nước lượn: tổng vài sóng sin cố định theo x (m), biên độ khoảng ±0,7 m
const songBo=(x,k)=>.38*Math.sin(x*.21+k*1.7)+.22*Math.sin(x*.53+k*4.1)+.12*Math.sin(x*1.31+k*2.3);
const songT=()=>typeof T=='number'?T:0;
function drawRiver(g,o){const w=Math.max(4,+o.w||80),L=Math.max(4,+o.len||30),bk=clamp(+o.bank||2.4,0,12),fl=+o.flow||0,t=songT();
 const X0=-w/2,X1=w/2,step=1;
 const top=x=>-L/2+bk+songBo(x,1)*(bk>0?1:0),bot=x=>L/2-bk+songBo(x,2)*(bk>0?1:0);
 const edge=(f,d)=>{for(let x=X0;x<=X1+.01;x+=step)g.lineTo(x,f(x)+d)};
 // bờ đất: cỏ ở trên, đất ẩm sẫm dần xuống mép nước
 for(const s of [-1,1]){const ya=s*L/2,yb=s*(L/2-bk-.9),gr=g.createLinearGradient(0,ya,0,yb);
  gr.addColorStop(0,'#9fb27a');gr.addColorStop(.45,'#b49d70');gr.addColorStop(1,'#7f6c4c');g.fillStyle=gr;g.fillRect(X0,Math.min(ya,yb),w,Math.abs(yb-ya))}
 // mặt nước: hai mép lượn, sâu thẫm ở giữa dòng
 g.beginPath();g.moveTo(X0,top(X0));edge(top,0);for(let x=X1;x>=X0-.01;x-=step)g.lineTo(x,bot(x));g.closePath();
 const gr=g.createLinearGradient(0,-L/2+bk,0,L/2-bk);gr.addColorStop(0,'#78bfe0');gr.addColorStop(.12,'#4f9acb');gr.addColorStop(.5,'#2f6ea8');gr.addColorStop(.88,'#4f9acb');gr.addColorStop(1,'#78bfe0');
 g.fillStyle=gr;g.fill();
 g.save();g.clip();
 // nước nông sát bờ: dải sáng hơn bám theo mép
 for(const [f,s] of [[top,1],[bot,-1]]){g.beginPath();g.moveTo(X0,f(X0));edge(f,0);for(let x=X1;x>=X0-.01;x-=step)g.lineTo(x,f(x)+s*1.3);g.closePath();g.fillStyle='#a5d6ec55';g.fill()}
 // dòng chảy: vệt dài trôi theo flow, giữa dòng nhanh, sát bờ chậm
 const W2=(L-2*bk)/2,rows=Math.max(3,Math.floor((L-2*bk)/1.5));g.lineCap='round';
 for(let r=0;r<rows;r++){const y=-W2+(r+.5)*(2*W2)/rows,c=y/W2,sp=fl*(.35+.65*(1-c*c))*(.85+songHash(r,3)*.3),gap=9+songHash(r,9)*7;
  const mid=1-Math.abs(c);g.strokeStyle=mid>.35?'#d6ecff':'#e9f6ff';g.globalAlpha=.25+.35*mid;g.lineWidth=.1+.08*mid;
  let x=X0-gap+(((t*sp+songHash(r,1)*gap)%gap)+gap)%gap;
  for(let i=0;x<X1+gap;x+=gap,i++){const len=2.5+songHash(r,i)*4*(.5+mid),yy=y+(songHash(i,r)-.5)*.8,b=(songHash(r,i+7)-.5)*.5;
   const ka=g.globalAlpha,ks=g.strokeStyle;g.strokeStyle='#123f6b';g.globalAlpha=ka*.45;g.beginPath();g.moveTo(x+.1,yy+.16);g.bezierCurveTo(x+len*.33,yy-.09+b,x+len*.66,yy+.41-b,x+len-.1,yy+.16);g.stroke();
   g.strokeStyle=ks;g.globalAlpha=ka;g.beginPath();g.moveTo(x,yy);g.bezierCurveTo(x+len*.33,yy-.25+b,x+len*.66,yy+.25-b,x+len,yy);g.stroke()}}
 // lấp lánh: chấm sáng ngắn, chớp theo T
 g.fillStyle='#ffffff';for(let i=0;i<w*L/90;i++){const x=X0+songHash(i,5)*w,y=-W2+songHash(5,i)*2*W2,a=Math.sin(t*2.2+i*1.7);if(a<.55)continue;
  g.globalAlpha=(a-.55)*1.6;g.fillRect(x+(fl*t*.9%7),y,.5,.07)}
 g.globalAlpha=1;g.restore();
 // viền mép nước: bọt trắng mảnh + mép đất ướt
 for(const f of [top,bot]){g.beginPath();g.moveTo(X0,f(X0));edge(f,0);g.strokeStyle='#5b4a33';g.lineWidth=.22;g.stroke();
  g.beginPath();const d=f===top?.25:-.25;g.moveTo(X0,f(X0)+d);edge(f,d);g.strokeStyle='#ffffffaa';g.lineWidth=.1;g.stroke()}
 // cỏ lau, đá sát mép nước
 if(bk>0)for(const [f,s,k] of [[top,-1,1],[bot,1,2]])for(let x=X0+1;x<X1;x+=1.6){const h=songHash(x,k);if(h<.35)continue;const y=f(x)+s*(.35+h*.6);
  if(h>.9){g.fillStyle='#8e8a80';g.beginPath();g.ellipse(x,y,.35,.25,h,0,7);g.fill();continue}
  g.strokeStyle=h>.7?'#5f7f3a':'#76924a';g.lineWidth=.09;for(let j=-1;j<=1;j++){g.beginPath();g.moveTo(x+j*.12,y);g.lineTo(x+j*.35+(h-.6)*.3,y+s*.75);g.stroke()}}}
// sông nằm dưới cầu (để lấy hướng và tốc độ nước cho vệt nước sau trụ)
function songDuoi(o){const L=S.objs||[];return L.find(r=>r.k=='river'&&objOn(r)&&Math.abs(r.y-o.y)<(+r.len||30)/2+(+o.len||40)/2&&Math.abs(r.x-o.x)<(+r.w||80)/2)}
function drawBridge(g,o){const w=Math.max(4,+o.w||9.2),L=Math.max(6,+o.len||40),sd=+o.shadow||0,t=songT(),hw=w/2,R=hw-.35;
 const sa=typeof shadowAlpha=='function'?shadowAlpha():.32,riv=songDuoi(o),fl=riv?+riv.flow||0:0;
 const nP=+o.piers>0?Math.round(+o.piers):Math.max(0,Math.round(L/22)-1),piers=[];for(let i=1;i<=nP;i++)piers.push(-L/2+L*i/(nP+1));
 const ex=hw+2.3;                                                                                      // trụ nhô ra khỏi mép cầu
 // nước quanh trụ: sóng ôm mũi trụ phía thượng lưu, bọt chảy dọc hai bên thân trụ, phía hạ lưu là vệt nước xáo
 // (dải sáng mờ toả rộng dần), bọt lấm tấm trôi theo dòng và xoáy nhỏ so le hai bên
 if(riv&&fl){const s=Math.sign(fl),v=Math.abs(fl);g.save();g.lineCap='round';g.lineJoin='round';
  for(const py of piers){const xa=-s*ex,xb=s*ex,TL=15;
   // vệt nước xáo sau trụ: nhiều vệt elip mờ chồng nhau, không có cạnh cứng, toả rộng và tan dần
   for(let i=0;i<9;i++){const d=i*TL/9,rw=1.2+d*.22,rl=2.2+d*.1;g.save();g.translate(xb+s*(d+1.4),py+Math.sin(i*1.3+t*.8)*.12);g.scale(rl,rw);
    const rg=g.createRadialGradient(0,0,0,0,0,1);rg.addColorStop(0,'rgba(238,248,255,.16)');rg.addColorStop(1,'rgba(238,248,255,0)');g.globalAlpha=1-i/10;g.fillStyle=rg;
    g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore()}
   // bọt lấm tấm: nét cong ngắn trôi theo dòng, toả ra và nhạt dần
   g.strokeStyle='#ffffff';
   for(let k=0;k<22;k++){const ph=((t*v*(.8+songHash(k,4)*.4)/TL+songHash(k,py))%1+1)%1,d=.3+ph*TL,sp=.9+d*.24,yy=py+(songHash(py,k)-.5)*2*sp+Math.sin(t*1.7+k)*.12,
     ln=.35+songHash(k,2)*.8*(1-ph*.5),bw=(songHash(k,6)-.5)*.5;
    g.globalAlpha=Math.pow(1-ph,1.5)*(.55+songHash(k,8)*.4);g.lineWidth=.07+.07*(1-ph);
    g.beginPath();g.moveTo(xb+s*d,yy);g.quadraticCurveTo(xb+s*(d+ln/2),yy+bw*.4,xb+s*(d+ln),yy+bw*.1);g.stroke()}
   // xoáy nhỏ so le hai bên, quay theo T, trôi ra rồi tan
   for(let k=0;k<4;k++){const ph=((t*v*.75/TL+k/4)%1+1)%1,d=1+ph*TL*.8,sd2=k%2?1:-1,cy=py+sd2*(.85+d*.17),r=.3+d*.035;
    g.globalAlpha=Math.sin(ph*Math.PI)*.3;g.lineWidth=.06;const a0=t*2.4*sd2*s+k;g.beginPath();g.arc(xb+s*d,cy,r*.8,a0,a0+Math.PI*.9);g.stroke()}
   // bọt chảy sát hai bên thân trụ
   g.globalAlpha=.55;g.lineWidth=.1;for(const z of [-1,1]){g.beginPath();g.moveTo(xa+s*.6,py+z*.75);g.quadraticCurveTo(0,py+z*1.18,xb-s*.3,py+z*1.12);g.stroke()}
   // sóng ôm mũi trụ: hai vòng cung đập nhịp nhẹ
   for(const [o2,al,wd] of [[.18,.85,.13],[.55,.4,.08]]){const pu=o2+.06*Math.sin(t*3.1+py);g.globalAlpha=al;g.lineWidth=wd;g.beginPath();
    g.moveTo(xa+s*1.6,py-1.05-pu);g.quadraticCurveTo(xa-s*(pu*1.6+.2),py-.95-pu*.6,xa-s*(pu+.12),py);g.quadraticCurveTo(xa-s*(pu*1.6+.2),py+.95+pu*.6,xa+s*1.6,py+1.05+pu);g.stroke()}
   g.globalAlpha=1}
  g.restore()}
 // bóng cầu đổ xuống nước, lệch sang phải như bóng xe, cây; thu dần về hai đầu cầu (mố cầu sát đất)
 if(sd&&sa){g.save();g.globalAlpha=Math.min(.55,sa*1.3);g.fillStyle='#0d2233';g.beginPath();g.moveTo(hw,-L/2+.5);g.lineTo(hw+sd,-L/2+8);g.lineTo(hw+sd,L/2-8);g.lineTo(hw,L/2-.5);g.closePath();g.fill();g.restore()}
 // trụ cầu: thân trụ thuôn, mũi nhọn đón dòng nước, nhô ra hai bên mặt cầu
 for(const py of piers){g.fillStyle='#00000038';g.beginPath();g.ellipse(.45,py+.45,ex,1.05,0,0,7);g.fill();
  g.beginPath();g.moveTo(-ex,py);g.lineTo(-ex+1.3,py-1);g.lineTo(ex-1.3,py-1);g.lineTo(ex,py);g.lineTo(ex-1.3,py+1);g.lineTo(-ex+1.3,py+1);g.closePath();
  const gp=g.createLinearGradient(0,py-1,0,py+1);gp.addColorStop(0,'#dcd7cc');gp.addColorStop(1,'#9d978a');g.fillStyle=gp;g.fill();g.strokeStyle='#6e695f';g.lineWidth=.1;g.stroke()}
 // hộ lan tôn sóng hai bên đoạn đường thu hẹp vào cầu (apron: dài, m; flare: xoè ra thêm ở đầu xa, m)
 const ap=Math.max(0,+o.apron||0),fr=+o.flare||0;
 if(ap)for(const e of [-1,1])for(const s of [-1,1]){const x0=s*(hw-.18),y0=e*L/2,x1=s*(hw-.18+fr),y1=e*(L/2+ap),n=Math.max(2,Math.round(ap/2));
  g.strokeStyle='#00000030';g.lineWidth=.32;g.beginPath();g.moveTo(x0+.15,y0+.15);g.lineTo(x1+.15,y1+.15);g.stroke();
  g.strokeStyle='#cfd4d8';g.lineWidth=.3;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();
  g.strokeStyle='#8c9399';g.lineWidth=.06;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();
  g.fillStyle='#5d646b';for(let i=1;i<=n;i++){const k=i/n;g.fillRect(x0+(x1-x0)*k-.12+s*.18,y0+(y1-y0)*k-.12,.24,.24)}
  g.fillStyle='#d23b2f';g.beginPath();g.arc(x1,y1,.28,0,7);g.fill()}                               // đầu hộ lan sơn đỏ
 // mặt cầu
 g.fillStyle='#9a9c9e';g.fillRect(-hw,-L/2,w,L);
 g.fillStyle='#c6c5c0';g.fillRect(-R,-L/2,.95,L);g.fillRect(R-.95,-L/2,.95,L);                    // lề bộ hành
 g.fillStyle='#8a8c8f';g.fillRect(-R+.95,-L/2,.12,L);g.fillRect(R-1.07,-L/2,.12,L);                 // bó vỉa
 g.strokeStyle='#a9a8a2';g.lineWidth=.05;g.beginPath();for(let y=-L/2+1.5;y<L/2;y+=1.5){g.moveTo(-R,y);g.lineTo(-R+.95,y);g.moveTo(R-.95,y);g.lineTo(R,y)}g.stroke();
 // khe co giãn trên đỉnh trụ và hai đầu cầu (thấy ở lề bộ hành; mặt đường vẽ đè giữa)
 g.fillStyle='#4f555b';for(const y of [-L/2+.3,L/2-.3,...piers])g.fillRect(-hw,y-.1,w,.2);
 // lan can: dầm chân bê tông, cột đều 2 m, hai thanh ống thép; bóng lan can đổ ra ngoài
 for(const s of [-1,1]){const x=s*(hw-.18);
  if(s>0&&sa){g.fillStyle='#00000040';g.fillRect(hw,-L/2,.45,L)}
  g.fillStyle='#e4e3de';g.fillRect(x-.18,-L/2,.36,L);g.strokeStyle='#7a7d80';g.lineWidth=.05;g.strokeRect(x-.18,-L/2,.36,L);
  g.strokeStyle='#5d646b';g.lineWidth=.07;g.beginPath();g.moveTo(x-.07,-L/2);g.lineTo(x-.07,L/2);g.moveTo(x+.07,-L/2);g.lineTo(x+.07,L/2);g.stroke();
  for(let y=-L/2+1,i=0;y<L/2-.5;y+=2,i++){g.fillStyle='#00000035';g.fillRect(x-.2+.12,y-.2+.12,.4,.4);g.fillStyle='#f6f5f1';g.fillRect(x-.2,y-.2,.4,.4);
   g.strokeStyle='#6f7377';g.lineWidth=.04;g.strokeRect(x-.2,y-.2,.4,.4)}}
 // trụ đầu cầu ở bốn góc
 for(const e of [-1,1])for(const s of [-1,1]){const x=s*(hw-.15),y=e*(L/2-.05);g.fillStyle='#00000040';g.fillRect(x-.55+.2,y-.55+.2,1.1,1.1);
  g.fillStyle='#ecebe6';g.fillRect(x-.55,y-.55,1.1,1.1);g.fillStyle='#c9c7c0';g.fillRect(x-.32,y-.32,.64,.64);g.strokeStyle='#6f7377';g.lineWidth=.06;g.strokeRect(x-.55,y-.55,1.1,1.1)}
 // bia tên cầu: phiến đá bên phải ở đầu cầu phía xe đi lên tới (đầu dưới)
 const nm=String(o.name||'').trim();if(nm){g.save();g.font='bold .95px Arial,system-ui,sans-serif';const tw=g.measureText(nm).width+1.2,bx=hw+4.2,by=L/2+1.4;
  g.fillStyle='#00000040';g.fillRect(bx+.2,by+.2,tw,1.6);g.fillStyle='#f3efe4';g.fillRect(bx,by,tw,1.6);g.strokeStyle='#5a4e3c';g.lineWidth=.12;g.strokeRect(bx,by,tw,1.6);
  g.strokeStyle='#5a4e3c80';g.lineWidth=.05;g.strokeRect(bx+.18,by+.18,tw-.36,1.24);
  g.fillStyle='#2a3f66';g.textAlign='left';g.textBaseline='middle';g.fillText(nm,bx+.6,by+.83);g.restore()}}
{const da0=drawArea;drawArea=function(g,o){if(o.k!='river'&&o.k!='bridge')return da0(g,o);g.save();g.translate(o.x,o.y);g.rotate((o.r||0)*Math.PI/180);(o.k=='river'?drawRiver:drawBridge)(g,o);g.restore()}}
