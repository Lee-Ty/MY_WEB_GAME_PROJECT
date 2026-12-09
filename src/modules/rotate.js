/* ---------- xoay vật theo độ (10/12/2026) ----------
 o.r (độ, 0–359) đã có sẵn cho vật vùng, mũi tên, nhà... Thêm:
 - Bảng "Vật đang chọn": ô "Góc xoay (độ)" nhập số bất kỳ, nút −15° / +15° / về 0°. Biển báo cũng có (trước đây biển luôn đứng thẳng).
 - Trên map (tab Map, đang sửa): vật đang chọn có tay nắm xoay; kéo tay nắm thì góc nhảy mỗi 15°, giữ Shift để xoay từng 1°.
 - Biển báo vẽ xoay quanh chân cột theo o.r (0 = như cũ, nên file cũ không đổi).
 Không có trường mới trong S. */
const ROTSTEP=15;
const rotOk=o=>!!o&&o.k!='signal'&&o.k!='gantry';
const rotNorm=a=>Math.round((((+a||0)%360)+360)%360*10)/10;
function rotBy(o,d){o.r=rotNorm((+o.r||0)+d)}
function rotUI(o){if(!rotOk(o))return'';if(o.r===undefined)o.r=0;
 return field('Góc xoay (độ, 0–359)',o,'r','number','step="15"',()=>{o.r=rotNorm(o.r);stop();changed()})
  +row(btn('⟲ −15°',mut(()=>rotBy(o,-ROTSTEP))),btn('⟳ +15°',mut(()=>rotBy(o,ROTSTEP))),btn('0°',mut(()=>{o.r=0})))
  +'<small>Trên map: kéo nút tròn ↻ cạnh vật để xoay, mỗi nấc 15°. Giữ Shift để xoay từng 1°.</small>'}
// vị trí tay nắm (toạ độ map): phía "trên" của vật theo góc xoay, cách tâm một khoảng cố định trên màn hình
function rotHandle(o,z){const r=(+o.r||0)*Math.PI/180,R=Math.max(64/z,(o.k=='sign'?(+o.size||3.2)*.9:2.2));return{x:o.x+Math.sin(r)*R,y:o.y-Math.cos(r)*R,R}}
const rotActive=()=>tab=='map'&&!tool&&mode=='edit'&&!playing&&!recording&&!exporting&&!framed();
const rotSel=()=>{if(!rotActive())return null;const o=S.objs.find(q=>q.id==sel.obj);return rotOk(o)?o:null};
function drawRotHandle(g,W,H,c){const o=rotSel();if(!o)return;const h=rotHandle(o,c.z),k=1/c.z;
 g.save();g.setTransform(c.z,0,0,c.z,W/2-c.x*c.z,H/2-c.y*c.z);
 g.strokeStyle='#00e5ffaa';g.lineWidth=1.5*k;g.setLineDash([6*k,5*k]);g.beginPath();g.arc(o.x,o.y,h.R,0,7);g.stroke();g.setLineDash([]);
 g.strokeStyle='#00e5ff';g.lineWidth=2*k;g.beginPath();g.moveTo(o.x,o.y);g.lineTo(h.x,h.y);g.stroke();
 g.fillStyle='#00e5ff';g.beginPath();g.arc(h.x,h.y,13*k,0,7);g.fill();g.strokeStyle='#06313a';g.lineWidth=2*k;g.stroke();
 g.fillStyle='#06313a';g.font=`900 ${16*k}px system-ui,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('↻',h.x,h.y+k);
 const t=`${rotNorm(o.r)}°`;g.font=`800 ${13*k}px system-ui,Arial,sans-serif`;const tw=g.measureText(t).width+12*k;
 g.fillStyle='#0d1117e6';rr(g,h.x-tw/2,h.y-34*k,tw,18*k,5*k);g.fillStyle='#fff';g.fillText(t,h.x,h.y-25*k);g.restore()}
// biển báo xoay quanh chân cột
{const ds0=drawSign;drawSign=function(g,o){const r=+o.r||0;if(!r)return ds0(g,o);g.save();g.translate(o.x,o.y);g.rotate(r*Math.PI/180);g.translate(-o.x,-o.y);ds0(g,o);g.restore()}}
{const de0=drawEdit;drawEdit=function(g,W,H,c){de0(g,W,H,c);drawRotHandle(g,W,H,c)}}
// kéo tay nắm. Đăng ký trước events.js nên chặn được thao tác chọn/kéo vật mặc định khi bấm trúng tay nắm
let rotDrag=null;
cv.addEventListener('pointerdown',e=>{const o=rotSel();if(!o||(e.pointerType=='mouse'&&e.button!=0))return;const p=world(e.clientX,e.clientY),h=rotHandle(o,cam.z);
 if(Math.hypot(p.x-h.x,p.y-h.y)>16/cam.z)return;e.stopImmediatePropagation();e.preventDefault();cv.setPointerCapture(e.pointerId);stop();rotDrag={o,id:e.pointerId}});
cv.addEventListener('pointermove',e=>{if(!rotDrag||e.pointerId!==rotDrag.id)return;e.stopImmediatePropagation();const o=rotDrag.o,p=world(e.clientX,e.clientY);
 let a=Math.atan2(p.x-o.x,-(p.y-o.y))*180/Math.PI;const st=e.shiftKey?1:ROTSTEP;a=Math.round(a/st)*st;o.r=rotNorm(a);say(`Góc xoay: ${o.r}°`)});
for(const ev of ['pointerup','pointercancel'])cv.addEventListener(ev,e=>{if(!rotDrag||e.pointerId!==rotDrag.id)return;e.stopImmediatePropagation();rotDrag=null;changed()});
