/* ---------- CHÉP CAPTION: Facebook / TikTok / YouTube (19/12/2026) ----------
 Nhóm #bCap trên thanh công cụ: ô chọn nền tảng #capNT và nút #capChep chép caption của bài đang mở, theo kênh đang bật (kenhNay).
 CAPTIONS do patch.py sinh lúc dựng từ data/video_mau/CAPTION_TONG_HOP.md (kênh Chính) và CAPTION_THAY_HIEU.md (kênh Thầy Hiếu):
   {chinh|thayhieu:{số bài:{fb,tt,yt}}}. Sửa caption thì sửa file .md rồi dựng lại, KHÔNG sửa ở đây.
 Số bài: lấy từ tên file lúc mở (số ngay sau chữ "video"; số ở cuối tên là số bản), ghi vào S.bai để lưu trang, hoàn tác và "Lưu file" vẫn nhớ.
 Bài riêng của kênh Thầy Hiếu (27/12/2026) có số thứ tự riêng: tên file "thayhieuN_….json", S.bai=N và S.baiTH=true; caption là mục "## Bài riêng N: …"
 trong CAPTION_THAY_HIEU.md, khoá 'rN' trong CAPTIONS.thayhieu. Nhờ vậy bài riêng 3 không lẫn với video 3.
 Tên file không có số bài thì dùng S.bai có sẵn trong file. Cảnh mẫu, map trống, map có sẵn: không có S.bai.
 Nền tảng đang chọn là cài đặt của app (localStorage 'sabanNenTang'). Ghép sau thayhieu.js, trước ui.js; ui() gọi capNut(). */
const CAPTIONS=/*CAPTIONS*/{};
const CAPNT={fb:'Facebook',tt:'TikTok',yt:'YouTube'};
let capNT='fb';try{const k=localStorage.getItem('sabanNenTang');if(CAPNT[k])capNT=k}catch(e){}
// "video31_khu_dong_dan_40_8.json" → 31; tên không bắt đầu bằng "video" + số → 0
const soBai=ten=>{const m=/^(?:video|thay[\s_-]*hieu)[\s_-]*(\d+)/i.exec(ten||'');return m?+m[1]:0};
const laBaiTH=ten=>/^thay[\s_-]*hieu[\s_-]*\d/i.test(ten||''); // "thayhieu3_ket_xe.json" → true
const baiNay=()=>Number.isInteger(S.bai)&&S.bai>0?S.bai:0;
const baiTen=()=>(S.baiTH?'riêng ':'')+baiNay(); // chữ đứng sau "bài": "51" hoặc "riêng 3"
// {t: caption} hoặc {loi: lý do}; không bao giờ lấy thay bài khác, kênh khác
function capLay(){const n=baiNay(),k=KIEUXE[kenhNay][0];
 if(!n)return{loi:'Chưa nhận ra số bài: hãy mở file có tên dạng videoN_….json hoặc thayhieuN_….json'};
 if(S.baiTH&&kenhNay!='thayhieu')return{loi:`Bài ${baiTen()} là của kênh Thầy Hiếu: hãy đổi sang kênh Thầy Hiếu rồi chép`};
 const c=(CAPTIONS[kenhNay]||{})[S.baiTH?'r'+n:n];if(!c)return{loi:`Bài ${baiTen()} chưa có caption cho kênh ${k}`};
 return c[capNT]?{t:c[capNT]}:{loi:`Bài ${baiTen()} chưa có caption ${CAPNT[capNT]} cho kênh ${k}`}}
// cách chép dự phòng khi trình duyệt không cho dùng navigator.clipboard
function chepTay(t){const o=document.createElement('textarea');o.value=t;o.style.cssText='position:fixed;left:0;top:0;opacity:0';document.body.append(o);o.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}o.remove();return ok}
async function capChep(){const c=capLay();if(c.loi){say('⚠ '+c.loi);return false}
 const ten=`caption ${CAPNT[capNT]} bài ${baiTen()}, kênh ${KIEUXE[kenhNay][0]}`;let ok=false;
 try{await navigator.clipboard.writeText(c.t);ok=true}catch(e){ok=chepTay(c.t)}
 say(ok?'✓ Đã chép '+ten:'⚠ Trình duyệt không cho chép, chưa chép được '+ten);return ok}
// ui() gọi: cập nhật nhãn theo bài, kênh, nền tảng
function capNut(){const h=$('#capNT'),b=$('#capChep'),n=baiNay(),c=capLay();
 if(!h.options.length){for(const k in CAPNT)h.add(new Option(CAPNT[k],k));
  h.onchange=()=>{capNT=h.value;try{localStorage.setItem('sabanNenTang',capNT)}catch(e){}h.blur();capNut()};b.onclick=()=>{b.blur();capChep()}}
 h.value=capNT;b.textContent=!n?'📋 Chưa rõ bài':c.loi?S.baiTH&&kenhNay!='thayhieu'?`📋 Bài ${baiTen()}: của Thầy Hiếu`:`📋 Bài ${baiTen()}: chưa có caption`:`📋 Chép caption bài ${baiTen()}`;
 b.classList.toggle('thieu',!!c.loi);b.title=c.loi||`Chép caption ${CAPNT[capNT]} của bài ${baiTen()}, kênh ${KIEUXE[kenhNay][0]}:\n\n${c.t}`}
