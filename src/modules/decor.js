/* ---------- cảnh vật đường cao tốc: hộ lan, ruộng lúa, đèn hai cần (11/12/2026) ----------
 AREA.rail  (tab Map > Công trình > "Hộ lan tôn sóng"): dải tôn chạy dọc theo trục dài len (m), cột cách đều 2 m. Xoay bằng o.r.
 AREA.field (tab Map > Công trình > "Ruộng lúa"): ô ruộng w × len có bờ đất xung quanh; luống lúa kẻ theo hướng rows;
   shade 0/1 đổi sắc xanh để các ô cạnh nhau phân biệt được.
 Cột đèn đường (k='lamp') thêm o.arms: 'one' (mặc định, như cũ) | 'two' (hai cần đối xứng, đặt giữa dải phân cách).
 Cây (k='tree') thêm o.size: hệ số cỡ tán và bóng râm (1 = như cũ, bán kính 2 m).
 Không có trường nào thì như cũ, nên file JSON cũ mở bình thường. */
AREA.rail={n:'Hộ lan tôn sóng',g:'build',d:{w:.5,len:30,post:2},f:[['Dài (m)','len'],['Khoảng cách cột (m)','post']]};
AREA.field={n:'Ruộng lúa',g:'build',d:{w:12,len:11,rows:'h',shade:0,dike:.4},
 f:[['Rộng (m)','w'],['Dài (m)','len'],['Hướng luống','rows',{h:'Ngang',v:'Dọc'}],['Sắc lúa','shade',{0:'Xanh đậm',1:'Xanh nhạt'}],['Bờ ruộng (m)','dike']]};
AREA.lamp.d.arms='one';AREA.lamp.f=[['Số cần đèn','arms',{one:'Một cần',two:'Hai cần (giữa dải phân cách)'}]];
function drawRail(g,o){const L=Math.max(1,+o.len||30),pg=Math.max(.8,+o.post||2);
 g.fillStyle='#00000022';g.fillRect(-.12+.12,-L/2+.1,.34,L);                 // bóng
 const [ya,yb]=docThay(g);for(let y=-L/2+.3;y<=L/2-.2;y+=pg){if(y<ya||y>yb)continue;g.fillStyle='#5d6269';g.fillRect(-.13,y-.09,.26,.18)}   // cột
 g.fillStyle='#c9ced3';g.fillRect(-.09,-L/2,.18,L);g.fillStyle='#eef1f4';g.fillRect(-.09,-L/2,.06,L);  // tấm tôn
 g.strokeStyle='#7d838a';g.lineWidth=.03;g.strokeRect(-.09,-L/2,.18,L)}
function drawField(g,o){const w=Math.max(1,+o.w||12),L=Math.max(1,+o.len||11),dk=clamp(+o.dike||.4,0,2),sh=+o.shade==1;
 g.fillStyle='#c2a575';g.fillRect(-w/2,-L/2,w,L);                               // bờ đất
 g.fillStyle=sh?'#9cc277':'#86b062';g.fillRect(-w/2+dk,-L/2+dk,w-2*dk,L-2*dk);    // mặt ruộng
 g.strokeStyle=sh?'#8ab265':'#76a053';g.lineWidth=.08;g.beginPath();              // luống lúa
 if(o.rows=='v')for(let x=-w/2+dk+.6;x<w/2-dk;x+=1.05){g.moveTo(x,-L/2+dk);g.lineTo(x,L/2-dk)}
 else for(let y=-L/2+dk+.6;y<L/2-dk;y+=1.05){g.moveTo(-w/2+dk,y);g.lineTo(w/2-dk,y)}
 g.stroke()}
{const da0=drawArea;drawArea=function(g,o){if(o.k!='rail'&&o.k!='field')return da0(g,o);g.save();g.translate(o.x,o.y);g.rotate((o.r||0)*Math.PI/180);(o.k=='rail'?drawRail:drawField)(g,o);g.restore()}}
{const ha0=hitArea;hitArea=function(o,p,pad=0){if(o.k!='rail')return ha0(o,p,pad);const q=toLocal(o,p);return Math.abs(q.x)<=.6+pad&&Math.abs(q.y)<=(+o.len||30)/2+pad}}
{const fp0=footprint;footprint=function(o){if(o.k!='rail')return fp0(o);const a=(o.r||0)*Math.PI/180,L=(+o.len||30)/2,ex=Math.abs(Math.sin(a))*L+.4,ey=Math.abs(Math.cos(a))*L+.4;return[o.x-ex,o.y-ey,o.x+ex,o.y+ey]}}
// đèn hai cần: vẽ thêm một cần đối xứng (xoay 180°)
{const lp0=drawLampPost,ls0=drawLampShadow;
 drawLampPost=function(g,o){lp0(g,o);if(o.arms=='two')lp0(g,Object.assign({},o,{r:(+o.r||0)+180}))};
 drawLampShadow=function(g,o){ls0(g,o);if(o.arms=='two')ls0(g,Object.assign({},o,{r:(+o.r||0)+180}))}}
// cỡ cây: co giãn quanh gốc cây (tán và bóng râm)
const treeK=o=>{const k=+o.size;return k>0&&k!=1?clamp(k,.2,3):0};
{const dob0=drawObj;drawObj=function(g,o){const k=o.k=='tree'?treeK(o):0;if(!k)return dob0(g,o);g.save();g.translate(o.x,o.y);g.scale(k,k);g.translate(-o.x,-o.y);dob0(g,o);g.restore()}}
{const dts0=drawTreeShade;drawTreeShade=function(g,o){const k=treeK(o);if(!k)return dts0(g,o);g.save();g.translate(o.x,o.y);g.scale(k,k);g.translate(-o.x,-o.y);dts0(g,o);g.restore()}}
{const op0=objPanel;objPanel=function(o){const h=op0(o);return o.k=='tree'?h+field('Cỡ cây (1 = chuẩn)',o,'size','number','min="0.2" max="3" step="0.05"',soft):h}}
