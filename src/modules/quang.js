/* ---------- quầng sáng xe chính (14/12/2026) ----------
 Một vầng sáng mềm ôm quanh thân xe chính để người xem nhận ra ngay. Người dùng yêu cầu: nhẹ, không che vật hay tình huống khác.
 Vì vậy vầng sáng nằm TRÊN MẶT ĐƯỜNG, DƯỚI mọi xe, người, nhà, cây, biển (drawScene gọi ngay trước khi vẽ xe), và trong suốt nên vạch sơn vẫn thấy.
 S.view.quang: 'on' (mặc định, cả cảnh cũ) | 'off'. S.view.quangK: độ sáng 0,3–2 (1 = chuẩn). S.view.quangMau: màu.
 v.quang: '' theo cài đặt chung | 'on' | 'off' cho riêng một xe. Áp cho mọi bản của xe chính ở từng trường hợp (laXeChinh, audio2.js).
 Kênh Thầy Hiếu (người dùng chốt 19/12/2026): KHÔNG có quầng sáng, kể cả xe đặt 'on'; không ghi gì vào file cảnh.
 Nhịp thở rất nhẹ tính từ T nên xem, tua và xuất video giống nhau. */
const QUANG_MAU='#8fe6ff',QUANG_LOP=24,QUANG_RA=1.5; // màu mặc định, số lớp chồng, độ loang ra ngoài thân xe (m)
function quangOn(o){const v=o.v;if(!o.visible||o.gone||!v.id||v.quang=='off')return false;if(v.quang=='on')return true;return VIEW().quang!='off'&&laXeChinh(v)}
function drawQuang(g){if(thOn())return;const V=VIEW(),K=clamp(+V.quangK||1,.3,2),col=/^#[0-9a-f]{6}$/i.test(V.quangMau||'')?V.quangMau:QUANG_MAU;
 for(const o of sim){if(!quangOn(o))continue;const nho=twoWheel(o.v)||o.v.type=='ped',B=o.v.type=='container'?boxesOf(o).filter(b=>b.v===o.v):[o],tho=.94+.06*Math.sin(T*2.4);
  for(const b of B){const A=b.dim||TYPES[o.v.type],ra=QUANG_RA*(nho?.95:1);g.save();g.translate(b.x,b.y);g.rotate(b.h+Math.PI/2);g.fillStyle=col;if(o.fade!=null)g.globalAlpha*=o.fade;const a0=g.globalAlpha;
   // nhiều lớp bo tròn chồng nhau: sát thân xe sáng nhất, ra ngoài tắt dần
   for(let i=0;i<QUANG_LOP;i++){const u=1-i/QUANG_LOP,d=ra*u*tho;g.globalAlpha=a0*clamp((.013+.05*(1-u))*K,0,.4);rr(g,-A.w/2-d,-A.l/2-d,A.w+2*d,A.l+2*d,Math.min(A.w/2+d,.35+d*1.15))}
   g.restore()}}}
function quangPanel(){if(thOn())return'<small>Quầng sáng xe chính: kênh Thầy Hiếu không dùng.</small>';const V=VIEW();if(V.quang!='off')V.quang='on';if(V.quangK===undefined)V.quangK=1;if(!V.quangMau)V.quangMau=QUANG_MAU;
 return select('Quầng sáng xe chính',V,'quang',{on:'Bật',off:'Tắt'},soft)+(V.quang=='off'?'':field('Độ sáng quầng (1 = chuẩn)',V,'quangK','number','min="0.3" max="2" step="0.1"',soft)+field('Màu quầng sáng',V,'quangMau','color','',soft))}
function quangUI(v){if(thOn())return'';if(v.quang===undefined)v.quang='';return select('Quầng sáng của xe này',v,'quang',{'':'Theo cài đặt chung (xe chính)',on:'Luôn có',off:'Không có'},soft)}
