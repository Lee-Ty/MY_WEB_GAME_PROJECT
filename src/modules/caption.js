/* ---------- CHÉP CAPTION: Facebook / TikTok / YouTube (19/12/2026) ----------
 Nhóm #bCap trên thanh công cụ: ô chọn nền tảng #capNT và nút #capChep chép caption của bài đang mở, theo kênh đang bật (kenhNay).
 CAPTIONS do patch.py sinh lúc dựng từ data/video_mau/CAPTION_TONG_HOP.md (kênh Chính) và CAPTION_THAY_HIEU.md (kênh Thầy Hiếu):
   {chinh|thayhieu:{số bài:{fb,tt,yt}}}. Sửa caption thì sửa file .md rồi dựng lại, KHÔNG sửa ở đây.
 Số bài: lấy từ tên file lúc mở (số ngay sau chữ "video"; số ở cuối tên là số bản), ghi vào S.bai để lưu trang, hoàn tác và "Lưu file" vẫn nhớ.
 Tên file không có số bài thì dùng S.bai có sẵn trong file. Cảnh mẫu, map trống, map có sẵn: không có S.bai.
 Nền tảng đang chọn là cài đặt của app (localStorage 'sabanNenTang'). Ghép sau thayhieu.js, trước ui.js; ui() gọi capNut(). */
const CAPTIONS=/*CAPTIONS*/{};
const CAPNT={fb:'Facebook',tt:'TikTok',yt:'YouTube'};
let capNT='fb';try{const k=localStorage.getItem('sabanNenTang');if(CAPNT[k])capNT=k}catch(e){}
// "video31_khu_dong_dan_40_8.json" → 31; tên không bắt đầu bằng "video" + số → 0
const soBai=ten=>{const m=/^video[\s_-]*(\d+)/i.exec(ten||'');return m?+m[1]:0};
const baiNay=()=>Number.isInteger(S.bai)&&S.bai>0?S.bai:0;
// {t: caption} hoặc {loi: lý do}; không bao giờ lấy thay bài khác, kênh khác
function capLay(){const n=baiNay(),k=KIEUXE[kenhNay][0];
 if(!n)return{loi:'Chưa nhận ra số bài: hãy mở file có tên dạng videoN_….json'};
 const c=(CAPTIONS[kenhNay]||{})[n];if(!c)return{loi:`Bài ${n} chưa có caption cho kênh ${k}`};
 return c[capNT]?{t:c[capNT]}:{loi:`Bài ${n} chưa có caption ${CAPNT[capNT]} cho kênh ${k}`}}
// cách chép dự phòng khi trình duyệt không cho dùng navigator.clipboard
function chepTay(t){const o=document.createElement('textarea');o.value=t;o.style.cssText='position:fixed;left:0;top:0;opacity:0';document.body.append(o);o.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}o.remove();return ok}
async function capChep(){const c=capLay();if(c.loi){say('⚠ '+c.loi);return false}
 const ten=`caption ${CAPNT[capNT]} bài ${baiNay()}, kênh ${KIEUXE[kenhNay][0]}`;let ok=false;
 try{await navigator.clipboard.writeText(c.t);ok=true}catch(e){ok=chepTay(c.t)}
 say(ok?'✓ Đã chép '+ten:'⚠ Trình duyệt không cho chép, chưa chép được '+ten);return ok}
// ui() gọi: cập nhật nhãn theo bài, kênh, nền tảng
function capNut(){const h=$('#capNT'),b=$('#capChep'),n=baiNay(),c=capLay();
 if(!h.options.length){for(const k in CAPNT)h.add(new Option(CAPNT[k],k));
  h.onchange=()=>{capNT=h.value;try{localStorage.setItem('sabanNenTang',capNT)}catch(e){}h.blur();capNut()};b.onclick=()=>{b.blur();capChep()}}
 h.value=capNT;b.textContent=!n?'📋 Chưa rõ bài':c.loi?`📋 Bài ${n}: chưa có caption`:`📋 Chép caption bài ${n}`;
 b.classList.toggle('thieu',!!c.loi);b.title=c.loi||`Chép caption ${CAPNT[capNT]} của bài ${n}, kênh ${KIEUXE[kenhNay][0]}:\n\n${c.t}`}
