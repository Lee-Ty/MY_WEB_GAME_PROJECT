/* ---------- vệt bánh xe khi phanh gấp ----------
 Bật ở tab Xe > Hiển thị: VIEW().skid ('off' mặc định | 'on'). Khi xe giảm tốc mạnh hơn SKID_DEC (m/s²) lúc đang chạy,
 mỗi bước mô phỏng thêm một đoạn vệt cho từng bánh, từ vị trí trước tới vị trí hiện tại. Vệt lưu trong chính xe (o.skid)
 nên về đầu/tua là xoá và tạo lại đúng (bộ nhớ khung của thanh thời gian chép cùng sim). Vẽ ngay trên mặt đường, dưới xe. */
const SKID_DEC=5,SKID_MAX=1500;
function skidStep(){if(VIEW().skid!='on')return;
 for(const o of sim){const t=o.v.type;if(!o.visible||!o.pv||t=='ped'||t=='bike'||o.psp==null)continue;
  // bắt đầu khi phanh mạnh hơn SKID_DEC; đã trượt thì để vệt suốt lúc xe còn giảm tốc, tới khi gần dừng hoặc tăng tốc lại (vệt liền, không đứt quãng)
  // bỏ bước xe đang bò (<7 km/h): app gán tốc độ 0 tức thì khi tới điểm chờ/điểm cuối, không phải phanh
  // độ giảm tốc trung bình (trượt ~10 bước): bộ điều khiển tốc độ phanh kiểu răng cưa (9 m/s² rồi nhả), phanh thường trung bình ~4 m/s²
  const dec=o.skidDec=(o.skidDec||0)*.9+(o.psp>2||o.crashed?(o.psp-o.sp)/DT:0)*.1;o.skidOn=o.skidOn?dec>.5&&o.psp>.6:dec>SKID_DEC&&o.psp>1.5;if(!o.skidOn)continue;
  const A=TYPES[t],ax=AXLE[t]||{f:.3,r:.3},moto=t=='moto',half=moto?0:A.w/2-.22;
  const wheels=(x,y,h)=>{const c=Math.cos(h),s=Math.sin(h),out=[];for(const k of moto?[ax.f]:[ax.f,-ax.r]){const ax_=k*A.l;for(const sd of moto?[0]:[-1,1])out.push([x+c*ax_-s*sd*half,y+s*ax_+c*sd*half])}return out};
  const a=wheels(o.pv[0],o.pv[1],o.pv[2]),b=wheels(o.x,o.y,o.h),k=clamp((dec-SKID_DEC)/4+.75,.5,1);
  const S_=o.skid||(o.skid=[]);for(let i=0;i<a.length;i++)S_.push([+a[i][0].toFixed(3),+a[i][1].toFixed(3),+b[i][0].toFixed(3),+b[i][1].toFixed(3),moto?.12:.24,+k.toFixed(2)]);
  if(S_.length>SKID_MAX)S_.splice(0,S_.length-SKID_MAX)}}
// gom các đoạn cùng độ đậm vào một nét để chỗ nối không bị chồng màu (không thành chuỗi hạt)
function drawSkids(g){if(VIEW().skid!='on')return;g.save();g.lineCap='butt';g.lineJoin='round';
 for(const o of sim){if(!o.skid||!o.skid.length)continue;const by=new Map();
  for(const s of o.skid){const key=s[4]+'|'+Math.round(s[5]*4);(by.get(key)||by.set(key,[]).get(key)).push(s)}
  for(const [key,list] of by){const [w,k]=key.split('|').map(Number);g.strokeStyle=`rgba(22,22,24,${(.13*k).toFixed(3)})`;g.lineWidth=w;g.beginPath();
   for(const [x1,y1,x2,y2] of list){g.moveTo(x1,y1);g.lineTo(x2,y2)}g.stroke()}}
 g.restore()}
