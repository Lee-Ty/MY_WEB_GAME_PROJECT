/* ---------- thư mục mở sẵn khi Export và khi Mở file (22/12/2026) ----------
 Trang web không được tự mở một đường dẫn viết sẵn (E:\...). Chrome và Edge chỉ cho mở đúng chỗ khi người dùng đã chọn thư mục đó một lần.
 Vì vậy: lần đầu bấm Export hoặc Mở file, app nhờ chọn thư mục gốc "drive_car"; app nhớ ba thư mục con (THUMUC) trong IndexedDB của máy:
   chinh: Export kênh Chính · thayhieu: Export kênh Thầy Hiếu · canh: mở file cảnh .json
 Từ đó hộp thoại luôn mở sẵn đúng thư mục, kể cả khi lần trước lưu ở chỗ khác. Đổi lại: tab Tệp > "Chọn lại thư mục mở sẵn".
 Là cài đặt của máy, không ghi vào file cảnh. Trình duyệt không hỗ trợ (hoặc bấm "Để sau") thì tải về, mở file như trước. */
const THUMUC={chinh:['ExportVideo'],thayhieu:['ExportVideo','ThayHieu'],canh:['MY_WEB_GAME_PROJECT','data','video_mau']};
let tmNho=null,tmBoQua=false; // tmNho: ba thư mục đã nhớ; tmBoQua: đã bấm "Để sau" trong lần mở app này
const tmCo=()=>!!(window.showSaveFilePicker&&window.showOpenFilePicker&&window.showDirectoryPicker&&window.indexedDB);
const tmHuy=e=>!!e&&e.name=='AbortError'; // người dùng đóng hộp thoại
function tmKho(kieu,fn){return new Promise((ok,no)=>{const q=indexedDB.open('sabanThuMuc',1);q.onupgradeneeded=()=>q.result.createObjectStore('h');q.onerror=()=>no(q.error);
 q.onsuccess=()=>{const d=q.result,t=d.transaction('h',kieu),r=fn(t.objectStore('h'));t.oncomplete=()=>{d.close();ok(r.result)};t.onerror=t.onabort=()=>{d.close();no(t.error)}}})}
async function tmDoc(){if(!tmNho)try{tmNho=await tmKho('readonly',s=>s.get('ba'))||null}catch(e){}return tmNho}
// từ thư mục gốc người dùng vừa chọn, tìm ba thư mục con; thiếu cái nào thì báo tên
async function tmNhan(goc){const R={};for(const k in THUMUC){let h=goc;for(const n of THUMUC[k])try{h=await h.getDirectoryHandle(n)}catch(e){throw new Error(`Trong "${goc.name}" không có thư mục ${THUMUC[k].join('\\')}. Hãy chọn đúng thư mục drive_car.`)}R[k]=h}
 tmNho=R;try{await tmKho('readwrite',s=>s.put(R,'ba'))}catch(e){console.warn('Không nhớ được thư mục cho lần sau',e)}return R}
// hộp nhờ chọn thư mục gốc. Xong trả 'co' | 'sau' | 'dong'. Nút "Tiếp tục" cần có: Chrome chỉ mở hộp thoại kế tiếp ngay sau một cú bấm.
function tmHoi(tiep){return new Promise(xong=>{const d=document.createElement('dialog');d.id='tmHop';d.style.cssText='margin:auto;background:#1c2029;color:inherit;border:1px solid #444a58;border-radius:12px;padding:16px 20px;width:min(480px,92vw);line-height:1.5;font-size:14px';
 d.innerHTML='<b>📁 Chọn thư mục một lần</b><p id="tmChu">Hãy chọn thư mục <b>drive_car</b> (E:\\Youtube\\Channels\\Laixe\\Github\\drive_car) rồi đồng ý cho xem. Từ sau, Export và Mở file sẽ mở sẵn đúng thư mục.</p><div class="row"><button id="tmChon" class="on">Chọn thư mục drive_car</button><button id="tmSau">Để sau</button></div>';
 let kq='dong',co=false;const $1=s=>d.querySelector(s);d.addEventListener('keydown',e=>e.stopPropagation());d.onclose=()=>{d.remove();xong(kq)};
 $1('#tmChon').onclick=async()=>{if(co){kq='co';d.close();return}try{await tmNhan(await showDirectoryPicker({id:'sabanGoc',mode:'read'}));co=true;$1('#tmChu').textContent='Đã nhớ ba thư mục: ExportVideo, ExportVideo\\ThayHieu, data\\video_mau.';$1('#tmChon').textContent=tiep;$1('#tmSau').remove();$1('#tmChon').focus()}catch(e){if(!tmHuy(e))$1('#tmChu').textContent=e.message}};
 $1('#tmSau').onclick=()=>{kq='sau';d.close()};document.body.append(d);d.showModal()})}
// chuẩn bị trước khi mở hộp thoại: false = người dùng đóng hộp, dừng lại
async function tmSan(tiep){if(await tmDoc()||tmBoQua)return true;const k=await tmHoi(tiep);if(k=='sau')tmBoQua=true;return k!='dong'}
const tmDau=k=>tmNho&&tmNho[k]?{startIn:tmNho[k]}:{};
const tmGoi=async(f,o)=>{try{return await f(o)}catch(e){if(tmHuy(e)||!o.startIn)throw e;const {startIn,...q}=o;return f(q)}}; // thư mục đã nhớ không dùng được nữa thì mở như thường
// chọn chỗ lưu video: trả file để ghi, null = dùng cách tải về như trước, false = người dùng hủy
async function tmLuu(ten){if(!tmCo())return null;try{if(!await tmSan('Tiếp tục Export'))return false;return await tmGoi(o=>showSaveFilePicker(o),{id:'sabanXuat_'+kenhNay,...tmDau(kenhNay),suggestedName:ten,types:[{description:'Video MP4',accept:{'video/mp4':['.mp4']}}]})}catch(e){if(tmHuy(e))return false;console.warn(e);return null}}
async function tmGhi(f,blob){const w=await f.createWritable();try{await w.write(blob);await w.close()}catch(e){try{await w.abort()}catch(_){}throw e}}
// hủy hoặc lỗi giữa chừng: hộp thoại đã tạo sẵn file rỗng, xoá đi (chỉ khi đúng là 0 byte)
async function tmDon(f){try{if((await f.getFile()).size===0&&f.remove)await f.remove()}catch(e){}}
// mở file cảnh: trả File, null = dùng ô chọn file cũ, false = người dùng hủy
async function tmMo(){if(!tmCo())return null;try{if(!await tmSan('Tiếp tục mở file'))return false;const [h]=await tmGoi(o=>showOpenFilePicker(o),{id:'sabanCanh',...tmDau('canh'),types:[{description:'File cảnh',accept:{'application/json':['.json']}}]});return await h.getFile()}catch(e){if(tmHuy(e))return false;console.warn(e);return null}}
const tmNut=()=>tmCo()?row(btn('📁 Chọn lại thư mục mở sẵn',()=>tmHoi('Xong')))+'<small>Export mở sẵn ExportVideo (kênh Chính) hoặc ExportVideo\\ThayHieu (kênh Thầy Hiếu); Mở file mở sẵn data\\video_mau.</small>':'';
