/* ---------- vệt bánh xe khi phanh gấp ----------
 Bật riêng từng xe (tab Xe > "Phanh gấp và vệt bánh"): v.skid ('off' mặc định | 'on'), giờ v.skidFrom/v.skidTo. Khi xe giảm tốc mạnh hơn SKID_DEC (m/s²) lúc đang chạy,
 mỗi bước mô phỏng thêm một đoạn vệt cho từng bánh, từ vị trí trước tới vị trí hiện tại. Vệt lưu trong chính xe (o.skid)
 (độ đậm k tăng dần: mới phanh thì mờ, mảnh; càng gần lúc dừng càng đậm, rõ, theo quãng đã trượt)
 nên về đầu/tua là xoá và tạo lại đúng (bộ nhớ khung của thanh thời gian chép cùng sim). Vẽ ngay trên mặt đường, dưới xe. */
const SKID_DEC=5,SKID_MAX=1500;
// khoảng thời gian có vệt (giây; 0 = không giới hạn). Ngoài khoảng: không tạo vệt mới và ẩn vệt đã có.
const skidWin=(a,b)=>{a=+a||0;b=+b||0;return T>=a-DT/2&&(!(b>0)||T<b-DT/2)};
// vệt bánh của từng xe: v.skid 'on' (trong giờ v.skidFrom–v.skidTo) | 'off'
const skidVis=v=>v.skid=='on'&&skidWin(v.skidFrom,v.skidTo);
// phanh gấp theo giờ: từ v.brakeAt (0 = không) tới v.brakeTo (0 = đứng yên tới hết). envSpeed() trả 0 nên xe phanh mức tối đa của engine.
const brakeHold=v=>+v.brakeAt>0&&skidWin(v.brakeAt,v.brakeTo);
// file cũ: cài đặt chung VIEW().skid/skidFrom/skidTo (bản v67–v68) chuyển thành cài đặt riêng của từng xe chưa đặt
function skidMigrate(){const V_=S.view||{},on=V_.skid=='on';
 for(const v of S.vehicles||[])if(v.skid!='on'&&v.skid!='off'){v.skid=on?'on':'off';if(on){if(v.skidFrom===undefined)v.skidFrom=+V_.skidFrom||0;if(v.skidTo===undefined)v.skidTo=+V_.skidTo||0}}
 delete V_.skid;delete V_.skidFrom;delete V_.skidTo}
{const mig0=migrate;migrate=function(){const r=mig0.apply(this,arguments);skidMigrate();return r}}
function skidStep(){
 for(const o of sim){const t=o.v.type;if(!o.visible||!o.pv||t=='ped'||t=='bike'||o.psp==null||!skidVis(o.v))continue;
  // bắt đầu khi phanh mạnh hơn SKID_DEC; đã trượt thì để vệt suốt lúc xe còn giảm tốc, tới khi gần dừng hoặc tăng tốc lại (vệt liền, không đứt quãng)
  // bỏ bước xe đang bò (<7 km/h): app gán tốc độ 0 tức thì khi tới điểm chờ/điểm cuối, không phải phanh
  // độ giảm tốc trung bình (trượt ~10 bước): bộ điều khiển tốc độ phanh kiểu răng cưa (9 m/s² rồi nhả), phanh thường trung bình ~4 m/s²
  const dec=o.skidDec=(o.skidDec||0)*.9+(o.psp>2||o.crashed?(o.psp-o.sp)/DT:0)*.1;const dang=o.skidOn;o.skidOn=o.skidOn?dec>.5&&o.psp>.6:dec>SKID_DEC&&o.psp>1.5;if(!o.skidOn)continue;if(!dang)o.skidV0=o.psp;
  const A=TYPES[t],ax=AXLE[t]||{f:.3,r:.3},moto=t=='moto',half=moto?0:A.w/2-.22;
  const wheels=(x,y,h)=>{const c=Math.cos(h),s=Math.sin(h),out=[];for(const k of moto?[ax.f]:[ax.f,-ax.r]){const ax_=k*A.l;for(const sd of moto?[0]:[-1,1])out.push([x+c*ax_-s*sd*half,y+s*ax_+c*sd*half])}return out};
  const a=wheels(o.pv[0],o.pv[1],o.pv[2]),b=wheels(o.x,o.y,o.h),k=.1+.9*clamp(1-Math.pow(o.sp/Math.max(1,o.skidV0||o.psp),2),0,1); // bình phương tốc độ giảm đều theo quãng trượt nên vệt đậm lên đều
  const S_=o.skid||(o.skid=[]);for(let i=0;i<a.length;i++)S_.push([+a[i][0].toFixed(3),+a[i][1].toFixed(3),+b[i][0].toFixed(3),+b[i][1].toFixed(3),moto?.12:.24,+k.toFixed(2)]);
  if(S_.length>SKID_MAX)S_.splice(0,S_.length-SKID_MAX)}}
// gom các đoạn cùng độ đậm vào một nét để chỗ nối không bị chồng màu (không thành chuỗi hạt)
function drawSkids(g){g.save();g.lineCap='butt';g.lineJoin='round';
 for(const o of sim){if(!o.skid||!o.skid.length||!skidVis(o.v))continue;const by=new Map();
  for(const s of o.skid){const key=s[4]+'|'+Math.round(s[5]*24);(by.get(key)||by.set(key,[]).get(key)).push(s)}
  for(const [key,list] of by){const [w,k]=key.split('|').map(Number);const q=k/24;g.strokeStyle=`rgba(22,22,24,${(.5*q).toFixed(3)})`;g.lineWidth=w*(.72+.36*q);g.beginPath();
   for(const [x1,y1,x2,y2] of list){g.moveTo(x1,y1);g.lineTo(x2,y2)}g.stroke()}}
 g.restore()}
// ô chỉnh trong bảng xe (không có cho người đi bộ, xe đạp)
function skidUI(v){if(v.type=='ped')return'';if(v.skid!='on')v.skid='off';for(const k of ['brakeAt','brakeTo','skidFrom','skidTo'])if(v[k]===undefined)v[k]=0;
 let h='<h4>Phanh gấp và vệt bánh</h4>'+field('Phanh gấp lúc (giây, 0 = không phanh)',v,'brakeAt','number','min="0" step="0.1"')
  +(+v.brakeAt>0?field('Thả phanh, chạy tiếp lúc (giây, 0 = đứng yên tới hết)',v,'brakeTo','number','min="0" step="0.1"'):'');
 if(v.type=='bike')return h;h+=squealUI(v);
 return h+select('Vệt bánh khi phanh gấp (xe này)',v,'skid',{off:'Tắt',on:'Bật'})
  +(v.skid=='on'?field('Vệt bánh: bắt đầu từ giây (0 = từ đầu)',v,'skidFrom','number','min="0" step="0.1"')+field('Vệt bánh: kết thúc ở giây (0 = tới hết)',v,'skidTo','number','min="0" step="0.1"'):'')}
