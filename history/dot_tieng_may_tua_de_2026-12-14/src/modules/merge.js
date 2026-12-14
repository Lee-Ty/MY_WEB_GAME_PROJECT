/* ---------- nút nhập cao tốc, vẽ liền một khối (11/12/2026) ----------
 Vật vùng k='merge' (tab Map > Công trình > "Nút nhập cao tốc"). Gốc vật = MŨI vùng xương cá, đặt đúng trên vạch mép
 phải của đường chính (đường dọc, xe đi lên). Toạ độ của vật: x sang phải, y xuống; phía trên mũi là y âm.
 Toàn bộ mép phải là MỘT đường cong liền: đoạn vát (chữ S, từ mép đường chính ra tới mép làn tăng tốc) → làn tăng tốc
 thẳng → đoạn chuyển tiếp (Bézier, tiếp tuyến liên tục) → mép phải nhánh nhập. Vạch mép, vạch lề, mép lề, hộ lan
 đều là đường song song với đường cong này nên luôn liền mạch, không gãy ở chỗ nối.
 Mép trái nhánh nhập đi từ mũi, góc a0 (độ so với phương đứng, dương = lệch phải khi đi xuống) đổi đều tới a1 sau rlen m.
 Trường: W (rộng làn), sh (lề nhựa phải), solid (m vạch dày LIỀN từ mũi lên), dash (m vạch dày ĐỨT tiếp theo),
  taper (m đoạn vát), thick (độ dày vạch chia làn tăng tốc), a0, a1, rlen, gore (m vùng xương cá), island, islandIn,
  rail (hộ lan bên phải; ở đoạn vát nới dần ra tới railTop m tính từ mép đường chính), railIsland (hộ lan trên đảo).
 Vạch mép nằm ĐÚNG trên đường mép (đỉnh đoạn vát trùng vạch mép đường chính).
 Không có vật này thì app như cũ. */
AREA.merge={n:'Nút nhập cao tốc',g:'build',d:{w:8,len:8,W:3.5,sh:1,solid:35,dash:95,taper:40,thick:.4,a0:9,a1:24,rlen:90,gore:16,island:true,islandIn:1,rail:true,railIsland:true,railTop:2.4},
 f:[['Rộng làn (m)','W'],['Lề nhựa bên phải (m)','sh'],['Vạch dày LIỀN từ mũi lên (m)','solid'],['Vạch dày ĐỨT tiếp theo (m)','dash'],['Đoạn vát hết làn (m)','taper'],
  ['Độ dày vạch chia làn tăng tốc (m)','thick'],['Góc nhánh ở mũi (độ)','a0'],['Góc nhánh ở đầu xa (độ)','a1'],['Dài nhánh nhập (m)','rlen'],
  ['Vùng xương cá dài (m)','gore'],['Đảo cỏ mũi tròn','island','check'],['Bó vỉa đảo cách mép đường chính (m)','islandIn'],
  ['Hộ lan bên phải','rail','check'],['Hộ lan sau khi hết làn cách mép đường chính (m)','railTop'],['Hộ lan dọc mép đường chính trên đảo','railIsland','check']]};
const mNum=(o,k,a,b)=>clamp(+o[k]||AREA.merge.d[k],a,b);
// hình học (toạ độ của vật). Trả về: L (mép trái nhánh, từ mũi đi xuống, có hướng φ), R (mép phải liền, từ đỉnh đoạn vát xuống tới cuối nhánh)
function mergeGeo(o){const W=mNum(o,'W',2.5,6),solid=mNum(o,'solid',0,500),dash=mNum(o,'dash',0,800),taper=mNum(o,'taper',5,200),
  a0=clamp(+o.a0||0,-60,60)*Math.PI/180,a1=clamp(+o.a1||0,-80,80)*Math.PI/180,rl=mNum(o,'rlen',10,400),yD=-(solid+dash),yT=yD-taper;
 const L=[];{const n=Math.ceil(rl/1);let x=0,y=0;for(let i=0;i<=n;i++){const s=rl*i/n,ph=a0+(a1-a0)*s/rl;L.push({x,y,s,ph});const ph2=a0+(a1-a0)*(s+rl/n/2)/rl;x+=Math.sin(ph2)*rl/n;y+=Math.cos(ph2)*rl/n}}
 const Lat=s=>L[Math.min(L.length-1,Math.max(0,Math.round(s/rl*(L.length-1))))];
 const R=[];
 for(let i=0;i<=40;i++){const u=i/40;R.push([W*u*u*(3-2*u),yT+u*taper])}                       // đoạn vát chữ S
 const Lb=Math.min(14,solid+dash);for(let y=yD+2;y<-Lb;y+=2)R.push([W,y]);                         // làn tăng tốc thẳng
 const s1=Math.min(10,rl*.3),q=Lat(s1),P3=[q.x+W*Math.cos(q.ph),q.y-W*Math.sin(q.ph)],P0=[W,-Lb],dd=Math.hypot(P3[0]-P0[0],P3[1]-P0[1])/3,
  P1=[W,-Lb+dd],P2=[P3[0]-Math.sin(q.ph)*dd,P3[1]-Math.cos(q.ph)*dd];
 for(let i=0;i<=24;i++){const t=i/24,u=1-t;R.push([u*u*u*P0[0]+3*u*u*t*P1[0]+3*u*t*t*P2[0]+t*t*t*P3[0],u*u*u*P0[1]+3*u*u*t*P1[1]+3*u*t*t*P2[1]+t*t*t*P3[1]])}  // chuyển tiếp
 for(const p of L)if(p.s>s1+.5)R.push([p.x+W*Math.cos(p.ph),p.y-W*Math.sin(p.ph)]);              // mép phải nhánh
 return{W,yD,yT,L,R,Lat,rl}}
// đường song song: d > 0 lệch sang phải theo chiều đi xuống
function mergeOff(P,d){return P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return[p[0]+dy/l*d,p[1]-dx/l*d]})}
const mLine=(g,P,w,dash,col)=>{g.strokeStyle=col||WH;g.lineWidth=w;g.setLineDash(dash||[]);g.lineJoin='round';g.beginPath();P.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke();g.setLineDash([])};
function drawMerge(g,o){const G=mergeGeo(o),{W,yD,yT,L,R}=G,sh=Math.max(0,+o.sh||0),tk=clamp(+o.thick||.4,.1,1);
 const Lp=L.map(p=>[p.x,p.y]),Lin=Lp;
 // mặt đường: trái = mép đường chính (lùi 0,25 m để phủ vạch mép cũ) từ đỉnh vát tới mũi, rồi mép trái nhánh; phải = mép lề
 const outer=mergeOff(R,sh);g.fillStyle=ASPHALT;g.beginPath();g.moveTo(-.25,yT);g.lineTo(-.25,0);for(const p of Lp)g.lineTo(p[0],p[1]);
 for(let i=outer.length-1;i>=0;i--)g.lineTo(outer[i][0],outer[i][1]);g.closePath();g.fill();
 // vùng xương cá + đảo cỏ
 const gl=Math.max(0,+o.gore||0);if(gl>0){const n=Math.min(L.length-1,Math.round(gl/G.rl*(L.length-1))),Q=Lin.slice(0,n+1);
  g.save();g.beginPath();g.moveTo(0,0);for(const q of Q)g.lineTo(q[0],q[1]);g.lineTo(0,Q[n][1]);g.closePath();g.fillStyle=ASPHALT;g.fill();g.clip();
  g.strokeStyle=WH;g.lineWidth=.36;const span=Q[n][0]+2;for(let y=1.2;y<=Q[n][1]+span;y+=1.6){g.beginPath();g.moveTo(0,y);g.lineTo(span,y-span*1.15);g.stroke()}g.restore();
  mLine(g,[[0,0],[0,Q[n][1]],Q[n]],.18);
  if(o.island!==false){const inL=Math.max(.2,+o.islandIn||1),A=[],B=[];for(let i=n+1;i<L.length;i++){const lx=inL,rx=Lin[i][0]-.4;if(rx-lx<.3)continue;A.push([lx,Lin[i][1]]);B.push([rx,Lin[i][1]])}
   if(A.length>1){const r0=(B[0][0]-A[0][0])/2,top=[(A[0][0]+B[0][0])/2,A[0][1]-r0];
    const path=()=>{g.beginPath();g.moveTo(...A[A.length-1]);for(let i=A.length-1;i>=0;i--)g.lineTo(...A[i]);g.quadraticCurveTo(A[0][0],top[1],top[0],top[1]);g.quadraticCurveTo(B[0][0],top[1],...B[0]);for(const q of B)g.lineTo(...q)};
    path();g.closePath();g.fillStyle=groundCol();g.fill();path();g.strokeStyle='#e4e6e3';g.lineWidth=.3;g.stroke();
    if(o.railIsland!==false){const x=inL+.55,ys=A.filter(a=>B[A.indexOf(a)][0]-x>.8).map(a=>a[1]);if(ys.length>1)mRail(g,[[x,ys[0]+1.5],[x,ys[ys.length-1]]])}}}}
 // vạch: mép phải, mép lề, mép trái nhánh, vạch dày chia làn tăng tốc (liền rồi đứt)
 mLine(g,R,.18);if(sh>0)mLine(g,mergeOff(R.slice(40),sh-.12),.12);mLine(g,Lin,.18);
 mLine(g,[[0,0],[0,-Math.max(0,+o.solid||0)]],tk);if(+o.dash>0){g.save();g.lineDashOffset=0;mLine(g,[[0,-(+o.solid||0)],[0,yD]],tk,[2.6,2.9]);g.restore()}
 if(o.rail!==false){const rt=Math.max(sh+.3,+o.railTop||2.4),RO=mergeOff(R,sh+.3);
  // đoạn vát (41 điểm đầu): hộ lan nới dần từ sh+0,3 ra rt, theo chữ S để nối tiếp hộ lan dọc lề cứng phía trên
  for(let i=0;i<=40;i++){const u=i/40,k=1-u*u*(3-2*u),q=mergeOff(R,sh+.3+(rt-sh-.3)*k)[i];RO[i]=q}
  mRail(g,RO)}}
// hộ lan dọc một đường gấp khúc (tấm tôn + cột cách 2 m)
function mRail(g,P){mLine(g,mergeOff(P,.12),.34,null,'#00000022');let acc=0;g.fillStyle='#5d6269';
 for(let i=1;i<P.length;i++){const dx=P[i][0]-P[i-1][0],dy=P[i][1]-P[i-1][1],l=Math.hypot(dx,dy);for(let t=(2-acc%2)%2;t<=l;t+=2){const x=P[i-1][0]+dx*t/l,y=P[i-1][1]+dy*t/l;g.fillRect(x-.13,y-.09,.26,.18)}acc+=l}
 mLine(g,P,.18,null,'#c9ced3');mLine(g,mergeOff(P,-.05),.06,null,'#eef1f4')}
{const da0=drawArea;drawArea=function(g,o){if(o.k!='merge')return da0(g,o);g.save();g.translate(o.x,o.y);g.rotate((o.r||0)*Math.PI/180);drawMerge(g,o);g.restore()}}
function mergeBox(o){const G=mergeGeo(o),a=(o.r||0)*Math.PI/180,c=Math.cos(a),s=Math.sin(a);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
 for(const p of [...G.R,...G.L.map(q=>[q.x,q.y]),[0,G.yT]]){const X=o.x+p[0]*c-p[1]*s,Y=o.y+p[0]*s+p[1]*c;x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y)}
 const e=(+o.sh||0)+1;return[x0-e,y0-e,x1+e,y1+e]}
{const ha0=hitArea;hitArea=function(o,p,pad=0){if(o.k!='merge')return ha0(o,p,pad);const b=mergeBox(o);return p.x>=b[0]-pad&&p.x<=b[2]+pad&&p.y>=b[1]-pad&&p.y<=b[3]+pad&&Math.hypot(p.x-o.x,p.y-o.y)<6+pad}}
{const fp0=footprint;footprint=function(o){if(o.k!='merge')return fp0(o);return mergeBox(o)}}
