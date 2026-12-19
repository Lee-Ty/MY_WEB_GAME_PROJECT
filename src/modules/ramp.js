/* ---------- đoạn đường nhánh, cong được (10/12/2026) ----------
 Vật vùng k='ramp' (tab Map > Công trình > "Đoạn đường nhánh"). Dải mặt đường rộng w, dài len, bắt đầu ở đầu trên
 (toạ độ vật trước khi xoay). Hướng tim dải đổi đều từ ang0 (ở đầu trên) tới ang (ở đầu dưới), tính bằng độ so với
 phương thẳng đứng, dương = lệch sang phải khi đi xuống. ang0 = ang = 0 là dải thẳng. Xoay cả dải bằng o.r.
 edgeL/edgeR: vạch mép 'none' | 'solid' | 'dash'; edgeW: độ dày vạch mép (m); edgeWL: độ dày riêng vạch trái (0 = như edgeW). edgeCol: màu vạch mép '' trắng | 'yellow' vàng (dùng làm vạch tim đường).
  Vạch dày (≥ 0,3 m) kiểu đứt: nét 2,6 m, chu kỳ 5,5 m (vạch chia làn tăng tốc).
 w1 (m, 17/12/2026): bề rộng ở đầu dưới, đổi đều từ w ở đầu trên (đường thu hẹp trước cầu); 0 = như w.
 shoulder (m): lề nhựa bên phải ngoài vạch mép, có vạch ngoài mảnh.
 verge: lề ngoài cùng 'none' | 'side' (màu vỉa hè) | 'grass'; vergeW: bề rộng; vergeSide: 'both' | 'left' | 'right'.
 gore (m): vùng xương cá trong khe nêm giữa mép dải (phía goreSide) và đường thẳng đứng đi qua mép ở đầu trên
  (= mép đường chính khi nhánh chập vào đường dọc). Mũi nhọn ở đầu trên, đáy kẻ vạch ngang. Xe chạy trên dải không đè lên.
 island: dưới đáy vùng xương cá là đảo cỏ có bó vỉa, mũi bo tròn; islandIn: khoảng cách từ mép đường chính tới bó vỉa (m).
 Vẽ ở lớp mặt đất, trước các vạch sơn khác (mũi tên, chữ, xương cá rời vẽ đè lên được). */
AREA.ramp={n:'Đoạn đường nhánh (cong được)',g:'build',d:{w:3.5,w1:0,len:40,ang0:0,ang:0,edgeL:'solid',edgeR:'solid',edgeW:.15,edgeWL:0,edgeCol:'',shoulder:0,
  verge:'side',vergeW:1.8,vergeSide:'both',gore:0,goreSide:'left',island:false,islandIn:1},
 f:[['Rộng mặt đường (m)','w'],['Rộng ở đầu dưới (m, 0 = như trên; khác thì thu hẹp hoặc nở dần)','w1'],['Dài (m)','len'],['Góc ở đầu trên (độ, dương = lệch phải)','ang0'],['Góc ở đầu dưới (độ)','ang'],
  ['Màu vạch mép','edgeCol',{'':'Trắng',yellow:'Vàng (vạch tim đường)'}],['Vạch mép trái','edgeL',{solid:'Liền',dash:'Đứt',none:'Không kẻ'}],['Vạch mép phải','edgeR',{solid:'Liền',dash:'Đứt',none:'Không kẻ'}],
  ['Độ dày vạch mép (m)','edgeW'],['Độ dày riêng vạch mép trái (m, 0 = như trên)','edgeWL'],['Lề nhựa bên phải (m, 0 = không)','shoulder'],
  ['Lề ngoài','verge',{side:'Màu vỉa hè',grass:'Cỏ',none:'Không có'}],['Rộng lề ngoài (m)','vergeW'],['Lề ngoài ở','vergeSide',{both:'Hai bên',left:'Bên trái',right:'Bên phải'}],
  ['Vùng xương cá ở khe nêm, dài (m, 0 = không)','gore'],['Khe nêm ở mép','goreSide',{left:'Trái',right:'Phải'}],
  ['Đảo cỏ mũi tròn dưới vùng xương cá','island','check'],['Bó vỉa đảo cách mép đường chính (m)','islandIn']]};
const rampDeg=v=>clamp(+v||0,-170,170)*Math.PI/180;
// các điểm trên tim dải (toạ độ của vật, chưa xoay): {x,y,nx,ny}; (nx,ny) là pháp tuyến chỉ sang mép phải
function rampPts(o){const L=Math.max(1,+o.len||40),a0=rampDeg(o.ang0),a1=rampDeg(o.ang),n=Math.max(2,Math.ceil(L/1.5)),out=[],ds=L/n;
 let x=0,y=-L/2;const ph=i=>a0+(a1-a0)*i/n;
 // hướng tim dải (sinφ, cosφ) đi xuống; pháp tuyến (cosφ, −sinφ): khi φ=0 chỉ sang phải màn hình (+x)
 for(let i=0;i<=n;i++){out.push({x,y,nx:Math.cos(ph(i)),ny:-Math.sin(ph(i))});x+=Math.sin(ph(i+.5))*ds;y+=Math.cos(ph(i+.5))*ds}
 return out}
const rampOff=(P,d)=>P.map((p,i)=>{const k=typeof d=='function'?d(i):d;return[p.x+p.nx*k,p.y+p.ny*k]});
// nửa bề rộng tại điểm thứ i (w1: thu hẹp, nở dần tới đầu dưới)
const rampHalf=(o,P)=>{const a=Math.max(1,+o.w||3.5)/2,b=+o.w1>0?Math.max(1,+o.w1)/2:a;return a==b?a:i=>a+(b-a)*i/(P.length-1)};
const rampAdd=(h,d)=>typeof h=='function'?i=>h(i)+d:h+d,rampMul=(h,s,d)=>typeof h=='function'?i=>s*(h(i)+d):s*(h+d);
const rampLine=(g,Q,wid,dash,c)=>{g.strokeStyle=c||WH;g.lineWidth=wid;g.setLineDash(dash||[]);g.beginPath();Q.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke();g.setLineDash([])};
function drawRamp(g,o){const P=rampPts(o),w=Math.max(1,+o.w||3.5)/2,hw=rampHalf(o,P),sh=Math.max(0,+o.shoulder||0),vw=Math.max(0,+o.vergeW||0),ew=clamp(+o.edgeW||.15,.05,1),
  poly=(A,B,col)=>{g.fillStyle=col;g.beginPath();A.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));for(let i=B.length-1;i>=0;i--)g.lineTo(B[i][0],B[i][1]);g.closePath();g.fill()};
 if(o.verge&&o.verge!='none'&&vw>0){const col=o.verge=='grass'?groundCol():(styleSide()),sd=o.vergeSide||'both';
  poly(rampOff(P,rampMul(hw,-1,sd=='right'?0:vw)),rampOff(P,rampAdd(hw,sd=='left'?sh:sh+vw)),col)}
 poly(rampOff(P,rampMul(hw,-1,0)),rampOff(P,rampAdd(hw,sh)),ASPHALT);
 if(sh>0)rampLine(g,rampOff(P,rampAdd(hw,sh-.12)),.12);
 drawRampGore(g,o,P,w);
 for(const [k,s] of [['edgeL',-1],['edgeR',1]]){const m=o[k]||'solid';if(m=='none')continue;const wd=s<0&&+o.edgeWL>0?clamp(+o.edgeWL,.05,1):ew;
  rampLine(g,rampOff(P,rampMul(hw,s,-.18)),wd,m=='dash'?(wd>=.3?[2.6,2.9]:[3,3]):[],o.edgeCol=='yellow'?YELLOW:WH)}}
// vùng xương cá trong khe nêm + đảo cỏ mũi tròn (đầu nhọn ở đầu trên dải)
function drawRampGore(g,o,P,w){const G=Math.max(0,+o.gore||0);if(!G)return;const sd=o.goreSide=='right'?1:-1,Q=rampOff(P,sd*(w-.18)),L=Math.max(1,+o.len||40),ds=L/(P.length-1);
 const n=Math.min(P.length-1,Math.max(1,Math.round(G/ds))),x0=Q[0][0],T=i=>[x0,Q[i][1]]; // T: đường thẳng đứng qua mép ở đầu trên (mép đường chính)
 const dir=Math.sign(Q[n][0]-x0)||1;
 g.save();g.beginPath();for(let i=0;i<=n;i++)i?g.lineTo(Q[i][0],Q[i][1]):g.moveTo(Q[i][0],Q[i][1]);for(let i=n;i>=0;i--)g.lineTo(...T(i));g.closePath();
 g.fillStyle=ASPHALT;g.fill();g.clip();
 // vạch chéo xương cá: từ mép đường chính chéo lên về phía mũi nhọn
 g.strokeStyle=WH;g.lineWidth=.36;const span=Math.abs(Q[n][0]-x0)+2,y0=Q[0][1],y1=Q[n][1];
 for(let y=y0+1.2;y<=y1+span;y+=1.6){g.beginPath();g.moveTo(x0,y);g.lineTo(x0+dir*span,y-span*1.15);g.stroke()}
 g.restore();
 // viền: mép đường chính và đáy khe
 g.strokeStyle=WH;g.lineWidth=.18;g.beginPath();g.moveTo(...T(0));g.lineTo(...T(n));g.lineTo(Q[n][0],Q[n][1]);g.stroke();
 // đảo cỏ dưới đáy: giữa (mép đường chính + islandIn) và (mép dải − 0,4), mũi bo tròn
 if(o.island){const inL=Math.max(.2,+o.islandIn||1),k0=Math.min(P.length-1,n+Math.max(1,Math.round(.5/ds)));
  const Lp=[],Rp=[];for(let i=k0;i<P.length;i++){const lx=x0+dir*inL,rx=Q[i][0]-dir*.4;if((rx-lx)*dir<.3)continue;Lp.push([lx,Q[i][1]]);Rp.push([rx,Q[i][1]])}
  if(Lp.length>1){const r0=Math.abs(Rp[0][0]-Lp[0][0])/2,top=[(Lp[0][0]+Rp[0][0])/2,Lp[0][1]-r0];
   const path=()=>{g.beginPath();g.moveTo(...Lp[Lp.length-1]);for(let i=Lp.length-1;i>=0;i--)g.lineTo(...Lp[i]);g.quadraticCurveTo(Lp[0][0],top[1],top[0],top[1]);g.quadraticCurveTo(Rp[0][0],top[1],...Rp[0]);for(const q of Rp)g.lineTo(...q)};
   path();g.closePath();g.fillStyle=groundCol();g.fill();path();g.strokeStyle='#e4e6e3';g.lineWidth=.3;g.stroke()}}}
// đổi điểm của dải sang toạ độ map
function rampWorld(o){const a=(o.r||0)*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return rampPts(o).map(p=>({x:o.x+p.x*c-p.y*s,y:o.y+p.x*s+p.y*c}))}
{const da0=drawArea;drawArea=function(g,o){if(o.k!='ramp')return da0(g,o);g.save();g.translate(o.x,o.y);g.rotate((o.r||0)*Math.PI/180);drawRamp(g,o);g.restore()}}
{const ha0=hitArea;hitArea=function(o,p,pad=0){if(o.k!='ramp')return ha0(o,p,pad);const w=Math.max(+o.w||3.5,+o.w1||0)/2+pad;return rampWorld(o).some(q=>Math.hypot(q.x-p.x,q.y-p.y)<=w+.8)}}
{const fp0=footprint;footprint=function(o){if(o.k!='ramp')return fp0(o);const e=Math.max(+o.w||3.5,+o.w1||0)/2+(+o.shoulder||0)+(o.verge&&o.verge!='none'?+o.vergeW||0:0)+(+o.gore>0?4:0);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
 for(const q of rampWorld(o)){x0=Math.min(x0,q.x-e);x1=Math.max(x1,q.x+e);y0=Math.min(y0,q.y-e);y1=Math.max(y1,q.y+e)}return[x0,y0,x1,y1]}}
