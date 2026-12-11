/* ---------- vòng xuyến (10/12/2026) ----------
 Vật vùng k='roundabout' (tab Map > Công trình > "Vòng xuyến"). Đặt tâm vào chỗ hai đường giao nhau.
 w: đường kính ngoài mặt đường vòng (m); isl: bán kính đảo giữa (m); arm: nửa bề rộng các nhánh đường (m);
 lanes2: kẻ vạch đứt chia 2 làn trên vòng; yield: vạch nhường đường ở 4 lối vào; arrows: mũi tên chiều chạy (ngược chiều kim đồng hồ);
 grass: đảo giữa trồng cỏ, cây. Vẽ ở lớp mặt đất (dưới xe), che vạch dừng, vạch đi bộ cũ nằm trong vòng.
 Xe chạy vòng: đặt các điểm lịch trình quanh vòng (ngược chiều kim đồng hồ khi nhìn từ trên). */
AREA.roundabout={n:'Vòng xuyến',g:'build',d:{w:34,len:34,isl:7,arm:7.4,lanes2:true,yield:true,arrows:true,grass:true},
 f:[['Đường kính ngoài (m)','w'],['Bán kính đảo giữa (m)','isl'],['Nửa bề rộng nhánh đường (m)','arm'],['Vạch chia 2 làn trên vòng','lanes2','check'],['Vạch nhường đường ở lối vào','yield','check'],['Mũi tên chiều chạy','arrows','check'],['Đảo giữa có cỏ, cây','grass','check']]};
const rbR=o=>Math.max(6,+o.w/2||17);
function drawRoundabout(g,o){const R=rbR(o),ri=clamp(+o.isl||7,1,R-3),arm=clamp(+o.arm||7.4,1,R*.9),side=(S.map&&S.map.sideColor)||'#c4b296';
 // vỉa hè bo theo vòng giữa các nhánh, rồi mặt đường
 const da=Math.asin(clamp(arm/R,0,.99));
 for(let q=0;q<4;q++){const a0=q*Math.PI/2+da,a1=(q+1)*Math.PI/2-da;if(a1<=a0)continue;
  g.strokeStyle=side;g.lineWidth=2.4;g.beginPath();g.arc(0,0,R+1.2,a0,a1);g.stroke();
  g.strokeStyle='#d9dbd6';g.lineWidth=.3;g.beginPath();g.arc(0,0,R+.15,a0,a1);g.stroke()}
 g.fillStyle=ASPHALT;g.beginPath();g.arc(0,0,R,0,7);g.fill();
 // mép đường trắng giữa các nhánh
 for(let q=0;q<4;q++){const a0=q*Math.PI/2+da,a1=(q+1)*Math.PI/2-da;g.strokeStyle=WH;g.lineWidth=.15;g.beginPath();g.arc(0,0,R-.35,a0,a1);g.stroke()}
 // vạch chia làn trên vòng
 if(o.lanes2!==false&&R-ri>=6.5){g.strokeStyle=WH;g.lineWidth=.15;g.setLineDash([1.5,1.5]);g.beginPath();g.arc(0,0,(R+ri)/2,0,7);g.stroke();g.setLineDash([])}
 // vạch nhường đường (răng cá) ở phần đường đi vào của từng nhánh, mũi răng chĩa về phía xe đang tới
 if(o.yield!==false){g.fillStyle=WH;
  for(const [ux,uy] of [[0,-1],[1,0],[0,1],[-1,0]]){const tx=uy,ty=-ux; // tx,ty: vuông góc, phía làn đi vào
   for(let s=.5;s<arm-.3;s+=1.1){const cx=ux*(R+.6)+tx*s,cy=uy*(R+.6)+ty*s;
    g.beginPath();g.moveTo(cx-tx*.4,cy-ty*.4);g.lineTo(cx+tx*.4,cy+ty*.4);g.lineTo(cx+ux*.9,cy+uy*.9);g.closePath();g.fill()}}}
 // đảo giữa
 g.fillStyle='#d8d9d4';g.beginPath();g.arc(0,0,ri,0,7);g.fill();
 g.fillStyle=o.grass===false?'#bfc3c7':'#6fa65a';g.beginPath();g.arc(0,0,ri-.4,0,7);g.fill();
 if(o.grass!==false){g.fillStyle='#7fb868';g.beginPath();g.arc(0,0,(ri-.4)*.72,0,7);g.fill();
  const Rn=rng('rb'+o.id);for(let i=0;i<Math.min(9,Math.round(ri*1.1));i++){const a=Rn()*7,d=Rn()*(ri-1.6),r=.9+Rn()*.8;
   g.fillStyle='#4f9144';g.beginPath();g.arc(Math.cos(a)*d,Math.sin(a)*d,r,0,7);g.fill();g.fillStyle='#68aa56';g.beginPath();g.arc(Math.cos(a)*d-.3*r,Math.sin(a)*d-.3*r,r*.55,0,7);g.fill()}}
 // mũi tên chiều chạy: ngược chiều kim đồng hồ khi nhìn từ trên (góc giảm dần trên màn hình y hướng xuống)
 if(o.arrows!==false){const rm=(R+ri)/2+(o.lanes2!==false&&R-ri>=6.5?(R-ri)/4:0);g.strokeStyle=WH;g.fillStyle=WH;g.lineWidth=.35;
  for(const c of [Math.PI/4,3*Math.PI/4,5*Math.PI/4,7*Math.PI/4]){const a0=c+.22,a1=c-.22;g.beginPath();g.arc(0,0,rm,a0,a1,true);g.stroke();
   const hx=Math.cos(a1)*rm,hy=Math.sin(a1)*rm,tx=Math.sin(a1),ty=-Math.cos(a1); // hướng tiếp tuyến khi góc giảm
   g.beginPath();g.moveTo(hx+tx*1.1,hy+ty*1.1);g.lineTo(hx-ty*.6,hy+tx*.6);g.lineTo(hx+ty*.6,hy-tx*.6);g.closePath();g.fill()}}}
{const da0=drawArea;drawArea=function(g,o){if(o.k!='roundabout')return da0(g,o);g.save();g.translate(o.x,o.y);g.rotate((o.r||0)*Math.PI/180);drawRoundabout(g,o);g.restore()}}
{const ha0=hitArea;hitArea=function(o,p,pad=0){if(o.k!='roundabout')return ha0(o,p,pad);return Math.hypot(p.x-o.x,p.y-o.y)<=rbR(o)+pad}}
{const fp0=footprint;footprint=function(o){if(o.k!='roundabout')return fp0(o);const R=rbR(o)+2.6;return[o.x-R,o.y-R,o.x+R,o.y+R]}}
