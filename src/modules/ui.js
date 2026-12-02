/* ---------- bảng điều khiển ---------- */
const TABS={car:'🚗 Xe',map:'🗺 Map',light:'🚦 Đèn',popup:'💬 Mẹo',camera:'🎥 Camera',sound:'🔊 Âm thanh',file:'💾 Tệp & xuất'};
// mục chỉnh nâng cao: chỉ hiện khi bật chế độ "Nâng cao" (body.adv). Thêm khoá ở đây để ẩn một ô.
const ADV=new Set(['actorScale','speedScale','hornAlpha','shadow','lightScale','numScale','blinkRate','blinkGlow','blinkSound','offY','ox','oy','hide','stopBack','ctrl','boxLen','boxText','centerNear','size','medW','medStyle','busLine','busFill','hzIcon','hazAlways']);
const advCls=k=>ADV.has(k)?' x-adv':'';
// bảng phím tắt (nút ⌨ Phím tắt và phím ?)
const HELP_HTML=`<div id="help" role="dialog" aria-label="Phím tắt"><div>
<h4>Phím tắt</h4><table>
<tr><td><kbd>Space</kbd></td><td>Chạy hoặc dừng cảnh</td></tr>
<tr><td><kbd>Ctrl</kbd> + <kbd>Z</kbd></td><td>Hoàn tác</td></tr>
<tr><td><kbd>Ctrl</kbd> + <kbd>Y</kbd></td><td>Làm lại</td></tr>
<tr><td><kbd>?</kbd> hoặc <kbd>Esc</kbd></td><td>Mở, đóng bảng này</td></tr></table>
<h4>Tự lái (bấm 🎮 Tự lái trước)</h4><table>
<tr><td><kbd>W</kbd> hoặc <kbd>↑</kbd></td><td>Ga. Ở số R thì xe lùi</td></tr>
<tr><td><kbd>S</kbd> hoặc <kbd>↓</kbd></td><td>Phanh</td></tr>
<tr><td><kbd>A</kbd> <kbd>D</kbd> hoặc <kbd>←</kbd> <kbd>→</kbd></td><td>Đánh lái trái, phải</td></tr>
<tr><td><kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> <kbd>4</kbd></td><td>Số P, R, N, D (chỉ đổi khi xe đã dừng)</td></tr>
<tr><td><kbd>Q</kbd> <kbd>E</kbd></td><td>Xi nhan trái, phải</td></tr>
<tr><td><kbd>X</kbd></td><td>Đèn khẩn cấp</td></tr>
<tr><td><kbd>H</kbd></td><td>Bóp còi</td></tr></table>
<small>Trên map: lăn chuột để phóng to, giữ chuột giữa kéo để di chuyển vùng nhìn (chuột trái để chọn và dời vật).</small>
<div style="text-align:right;margin-top:10px"><button id="helpX">Đóng</button></div></div></div>`;
let binds={},acts={};
const bind=(obj,key,type,after)=>{const id=uid()+uid();binds[id]=[obj,key,type,after];return id};
const field=(lab,obj,key,type='number',extra='',after)=>{const id=bind(obj,key,type,after);
 if(type=='check')return`<label class="${advCls(key).trim()}">${lab}<input type="checkbox" data-b="${id}" ${obj[key]?'checked':''}></label>`;
 if(type=='area')return`<div class="ta${advCls(key)}">${lab}<textarea data-b="${id}" rows="3" ${extra}>${esc(obj[key]??'')}</textarea></div>`;
 return`<label class="${advCls(key).trim()}">${lab}<input type="${type}" data-b="${id}" value="${esc(obj[key]??'')}" ${extra}></label>`};
const select=(lab,obj,key,opts,after)=>{const id=bind(obj,key,'select',after);return`<label class="${advCls(key).trim()}">${lab}<select data-b="${id}">${Object.entries(opts).map(([k,n])=>`<option value="${esc(k)}" ${String(obj[key])==k?'selected':''}>${n}</option>`).join('')}</select></label>`};
const btn=(label,fn,cls='')=>{const id=uid()+uid();acts[id]=fn;return`<button data-fn="${id}" class="${cls}">${label}</button>`};
const row=(...a)=>`<div class="row">${a.join('')}</div>`;
// thay đổi cảnh: đưa về giây 0; chỉnh nhẹ: giữ nguyên thời điểm đang xem
const redo=()=>{stop();changed()},soft=()=>{save();ui()};
const mut=f=>()=>{stop();f();changed()},keep=f=>()=>{f();save();ui()};
const openSec=new Set(['road','objsel','add','sigsel']);
const sec=(id,title,html)=>`<details data-sec="${id}" ${openSec.has(id)?'open':''}><summary>${title}</summary>${html}</details>`;
const SIG={'':'Tắt',L:'Trái',R:'Phải',H:'Khẩn cấp'};
const OBJ={tree:'Cây',house:'Nhà nhỏ',S:'Mũi tên thẳng',L:'Mũi tên trái',R:'Mũi tên phải',SL:'Thẳng + trái',SR:'Thẳng + phải'};
const objName=o=>OBJ[o.k]||AREA[o.k]?.n||{sign:'Biển báo',signal:'Đèn đặt riêng',gantry:'Giá long môn'}[o.k]||o.k;

/* --- tab Xe --- */
const DEFSPEED={ped:5,bike:14};
function carPanel(){const V_=VIEW();if(!V_.hud)V_.hud='off';if(!V_.arrows)V_.arrows='on';if(!V_.actorScale)V_.actorScale=1.3;if(!V_.speedScale)V_.speedScale=1;if(V_.hornAlpha===undefined)V_.hornAlpha=.6;if(!V_.shadow)V_.shadow='medium';if(!V_.skid)V_.skid='off';let h=`<h4>Hiển thị</h4>`+select('Popup tốc độ',V_,'speed',{off:'Tắt',main:'Chỉ xe chính',all:'Tất cả xe',each:'Chọn từng xe'},v=>{if(v!='off')V_.speedOn=v;soft()})+field('Cỡ popup tốc độ (1 = chuẩn)',V_,'speedScale','number','min="0.5" max="2.5" step="0.1"',soft)+select('Bóng đổ của xe và cây',V_,'shadow',SHADOWS,soft)+select('Vệt bánh xe khi phanh gấp',V_,'skid',{off:'Tắt',on:'Bật'})+field('Cỡ vẽ người đi bộ, xe đạp (1 = thật)',V_,'actorScale','number','min="0.8" max="2.2" step="0.1"',soft)+field('Tự hiện ✗ khi xe chính mắc lỗi',V_,'autoX','check','',soft)+select('Bảng số và vô lăng (góc trái dưới video)',V_,'hud',{off:'Tắt',on:'Bật'},soft)+select('Mũi tên tiến/lùi (dày, thưa theo ga)',V_,'arrows',{on:'Bật',off:'Tắt'},soft)+field('Độ đậm hiệu ứng còi (0,1–1)',V_,'hornAlpha','number','min="0.1" max="1" step="0.05"',soft)+crashPanel()+'<h4>Xe và người</h4>';
 if(!S.vehicles.some(v=>v.id==sel.veh))sel.veh=S.mainId;const v=S.vehicles.find(v=>v.id==sel.veh)||S.vehicles[0];if(v)sel.veh=v.id;
 h+=`<div class="row"><select id="vsel" style="flex:1">${S.vehicles.map(q=>`<option value="${q.id}" ${q.id==sel.veh?'selected':''}>${q.id==S.mainId?'★ ':''}${esc(q.name)}</option>`).join('')}</select></div><div class="row">${Object.entries(TYPES).map(([k,t])=>`<button data-act="addv" data-v="${k}">+ ${t.n}</button>`).join('')}</div>`;
 if(!v)return h;const ped=v.type=='ped';
 h+=field('Tên',v,'name','text')+select('Loại',v,'type',Object.fromEntries(Object.entries(TYPES).map(([k,t])=>[k,t.n])),t=>{if(DEFSPEED[t])for(const p of v.pts)p.v=Math.min(+p.v,DEFSPEED[t]);redo()})+field(ped?'Màu áo':'Màu',v,'color','color');
 if(v.type=='container'){if(!v.cont)v.cont='40';if(!v.boxColor)v.boxColor='#b8442f';h+=select('Chiều dài thùng',v,'cont',{'40':'40 feet','20':'20 feet'})+field('Màu thùng',v,'boxColor','color')+'<small>Ô "Màu" phía trên là màu đầu kéo. Khi rẽ, rơ-moóc cắt vào phía trong cua: hãy đặt điểm lịch trình rộng ra. Chưa hỗ trợ lùi xe.</small>'}
 if(ped){const buses=S.vehicles.filter(q=>q.type=='bus');if(v.board&&!buses.some(q=>q.id==v.board))v.board='';if(v.board===undefined)v.board='';
  h+=select('Lên xe buýt',v,'board',Object.fromEntries([['','Không'],...buses.map(q=>[q.id,esc(q.name)])]));
  if(v.board){if(v.busWait===undefined)v.busWait=true;h+=field('Xe buýt chờ người này lên xong',v,'busWait','check')+'<small>Đặt điểm cuối của người đi bộ sát bên phải xe buýt (phía cửa), chọn "Đứng lại" khi hết lịch trình. Điểm dừng của xe buýt cần có thời gian Chờ lớn hơn 0.</small>'}}
 if(ped||v.type=='bike'){if(!v.style)v.style=ped?'adult':'helmet';h+=select('Kiểu người',v,'style',PEDSTYLE)}
 h+=(V_.speed=='each'?field('Hiện tốc độ xe này',v,'showSpeed','check','',soft):'')+field('Xuất phát sau (giây)',v,'start','number','min="0" step="0.5"')+field(ped?'Tự dừng khi đèn người đi bộ đỏ':'Tự dừng đèn đỏ/vàng',v,'obey','check')+field(ped?'Tự giữ khoảng cách':'Tự giữ khoảng cách, nhường người đi bộ',v,'keep','check')+(ped?'':'<h4>Nhường đường</h4>'+field('Nhường xe ưu tiên đang hú còi',v,'yPrio','check')+field('Nhường ở giao lộ (xe bên phải, xe trên đường chính, xe đi thẳng khi mình rẽ trái)',v,'yJunc','check')+field('Dừng nhường người đi bộ sang đường',v,'yPed','check')
  +row(btn('Bật cả 3 cho mọi xe',mut(()=>{for(const q of S.vehicles)if(q.type!='ped')Object.assign(q,{yPrio:true,yJunc:true,yPed:true})})),btn('Tắt cho mọi xe',mut(()=>{for(const q of S.vehicles)Object.assign(q,{yPrio:false,yJunc:false,yPed:false})})))
  +'<small>Xe tự giảm tốc và dừng trước chỗ sẽ gặp nhau. Ở giao lộ có đèn đang bật, xe đi cắt ngang theo đèn; xe rẽ trái vẫn nhường xe đi thẳng ngược chiều. Xe chờ quá 6 giây ở giao lộ thì đi tiếp để không kẹt.</small>')+select('Hết lịch trình',v,'end',{stop:'Đứng lại',hide:'Biến mất'})+
  `<div class="row"><button data-act="main">★ Đặt làm xe chính</button><button data-act="dupv">Nhân bản</button><button data-act="delv" class="red">Xóa</button></div>`;
 if(v.type=='army')h+=field('Là xe ưu tiên (đèn nháy, còi hú)',v,'prio','check');
 if(isPrio(v)){if(!v.beacon)v.beacon='on';h+=sec('prio','Xe ưu tiên: đèn và còi hú',select('Đèn ưu tiên (xanh đỏ)',v,'beacon',{on:'Luôn nháy',auto:'Chỉ nháy khi hú còi',off:'Tắt'},soft)+row(btn('+ Còi hú từ giây đang xem',()=>fxClick('addfx','siren')))+'<small>Khi đang hú còi, xe này được đi qua đèn đỏ và không bị chấm lỗi vượt đèn. Kiểu tiếng chỉnh ở tab Âm thanh.</small>')}
 if(!ped){if(v.lights===undefined)v.lights='';h+=select('Đèn pha, đèn hậu',v,'lights',{'':'Tự bật khi tối hoặc mưa',on:'Luôn bật',off:'Luôn tắt'},soft)}
 if(!ped){if(v.blinkRate===undefined)Object.assign(v,{blinkRate:1.5,blinkGlow:1,hazAlways:false,hzIcon:false,blinkSound:''});
  h+=sec('blink','Đèn xi nhan, đèn khẩn cấp',field('Số lần nháy mỗi giây',v,'blinkRate','number','min="0.5" max="4" step="0.1"',soft)+field('Cỡ quầng sáng',v,'blinkGlow','number','min="0.5" max="2.5" step="0.1"',soft)+select('Tiếng tích tắc của xe này',v,'blinkSound',{'':'Theo cài đặt ở tab Âm thanh',on:'Luôn có tiếng',off:'Không tiếng'},soft)+field('Bật đèn khẩn cấp suốt',v,'hazAlways','check','',soft)+field('Hiện biểu tượng ⚠ khi bật khẩn cấp',v,'hzIcon','check','',soft)+row(btn('+ Đèn khẩn cấp từ giây đang xem',()=>fxClick('addfx','hazard')))+'<small>Cũng có thể chọn "Khẩn cấp" ở cột Xi nhan trong lịch trình.</small>')}
 h+=fxPanel(v)+`<h4>Lịch trình</h4>`;
 if(v.rec)h+=`<small>Đang chạy theo lượt lái đã ghi (${(v.rec.length/(v.recHz||20)).toFixed(1)} giây).</small><button data-act="norec">Bỏ bản ghi, dùng điểm</button>`;
 else{h+=`<div class="row"><button data-act="addp" class="${tool=='pt'?'on':''}">${tool=='pt'?'✓ Xong thêm điểm':'+ Thêm điểm trên map'}</button><button data-act="clr">Vẽ lại từ đầu</button></div><small>Kéo các số trên map để chỉnh đường đi. Tốc độ là km/h trên đoạn đi tới điểm đó. Chờ là số giây đứng tại điểm. Xi nhan áp dụng từ điểm đó trở đi.</small><div class="pt"><span>#</span><span>km/h</span><span>Chờ</span><span>${ped?'':'Xi nhan'}</span><span></span></div>`;
  v.pts.forEach((p,i)=>{const a=bind(p,'v','number'),b=bind(p,'wait','number'),c=bind(p,'sig','select');
   h+=`<div class="pt"><span>${i+1}</span><input type="number" min="0" data-b="${a}" value="${p.v}"><input type="number" min="0" step="0.5" data-b="${b}" value="${p.wait}">${ped?'<span></span>':`<select data-b="${c}">${Object.entries(SIG).map(([k,n])=>`<option value="${k}" ${p.sig==k?'selected':''}>${n}</option>`).join('')}</select>`}<button data-act="delp" data-v="${i}">×</button></div>`})}
 return h}

/* --- tab Map --- */
function roadPanel(r){roadDef(r);const vert=r.dir=='v',A=vert?'bên PHẢI':'phía DƯỚI',B=vert?'bên TRÁI':'phía TRÊN',before=medH(r),beforeW=hw(r),med=()=>{shiftForMedian(r,before,beforeW);redo()};
 let h=field('Vị trí tim đường',r,'c')+field(vert?'Đầu trên':'Đầu trái',r,'a')+field(vert?'Đầu dưới':'Đầu phải',r,'b')+select('Số làn mỗi chiều',r,'lanes',{1:'1',2:'2',3:'3',4:'4'},()=>{r.lanes=+r.lanes;shiftForMedian(r,before,beforeW);redo()});
 h+=sec('rcenter','Vạch vàng chia hai chiều',select('Kiểu vạch tim',r,'center',{double:'Đôi, hai nét liền',solid:'Đơn, nét liền',dash:'Một vạch đứt',mixR:`Đứt ${A}, liền ${B}`,mixL:`Đứt ${B}, liền ${A}`,none:'Không kẻ'})+field('Chuyển thành liền khi gần giao lộ',r,'centerNear','check')+(medH(r)?'<small>Đang có dải phân cách nên không kẻ vạch tim.</small>':'<small>Xe ở phía nét đứt được đè vạch (phải bật xi nhan). Xe ở phía nét liền thì không.</small>'));
 h+=sec('rlane','Vạch trắng chia làn',select('Kiểu phân làn',r,'lane',{auto:'Đứt, tới gần giao lộ thành liền',dash:'Đứt toàn bộ',solid:'Liền toàn bộ'})+field('Đoạn liền trước giao lộ (m)',r,'solid','number','min="0"'));
 h+=sec('rstop','Vạch dừng xe máy, ô tô',select('Kiểu vạch dừng',r,'stopStyle',{single:'Một vạch chung',motoBox:'Làn chờ xe 2 bánh phía trước ô tô',stagger:'Làn ngoài cho xe máy dừng trước'})+field('Ô tô dừng lùi lại (m)',r,'boxLen','number','min="2" max="12" step="0.5"')+field('Hiện chữ và ký hiệu trên mặt đường',r,'boxText','check'));
 const bo={none:'Không có',outer:'Làn ngoài cùng (sát lề)',inner:'Làn trong cùng (sát tim)'};
 h+=sec('rbus','Làn xe buýt',select(vert?'Chiều đi lên':'Chiều sang phải',r,'busA',bo)+select(vert?'Chiều đi xuống':'Chiều sang trái',r,'busB',bo)+select('Vạch giới hạn',r,'busLine',{solid:'Nét liền (xe khác không được vào)',dash:'Nét đứt'})+field('Tô màu nền làn',r,'busFill','check'));
 h+=sec('rmed','Dải phân cách cứng',select('Loại',r,'median',{none:'Không có',small:'Nhỏ (con lươn)',large:'Lớn'},t=>{r.medW=t=='large'?3:.6;r.medStyle=t=='large'?'tree':'concrete';med()})+(r.median!='none'?field('Bề rộng (m)',r,'medW','number','min="0.2" max="10" step="0.2"',v=>{r.medW=clamp(v,.2,10);med()})+select('Kiểu',r,'medStyle',{concrete:'Bê tông',fence:'Rào sắt',grass:'Thảm cỏ',tree:'Cỏ và cây xanh'})+field(`Chỗ mở, tọa độ ${vert?'y':'x'}, cách nhau dấu phẩy`,r,'medOpen','text','placeholder="ví dụ: 40, -35"')+field('Rộng chỗ mở (m)',r,'openW','number','min="2"')+'<small>Khi đổi bề rộng, các điểm lịch trình trên đường này được dời theo để xe vẫn đúng làn.</small>':''));
 return h+row(`<button data-act="delr" class="red">Xóa đường</button>`)}
function findSign(code){const k=norm(code);if(!k)return null;for(const d of [...SIGNS,...(S.custom||[])])for(const v of d.vars.length?d.vars:[''])if(signKey(d,v)==k||norm(d.code+v)==k)return{sid:d.id,variant:v};for(const d of SIGNS)if(norm(d.code)==k)return{sid:d.id,variant:d.vars[0]||''};return null}
const ctrlName=c=>c.ap?`Đèn ngã tư ${inters().findIndex(i=>i.k==c.ap.I.k)+1} (${DIRN[dirKey(c.dx,c.dy)].toLowerCase()})`:`Đèn đặt riêng ${S.objs.filter(o=>o.k=='signal').findIndex(o=>'s:'+o.id==c.key)+1}`;
function gantryPanel(o){let h=select('Chiều xe đi qua giá',o,'dir',DIRN)+field('Chiều dài giá (m)',o,'span','number','min="4" max="60" step="0.5"')+field('Độ đậm bảng (0,2–1)',o,'alpha','number','min="0.2" max="1" step="0.1"',soft)+field('Có thanh cong ở chân cột',o,'arch','check','',soft)+row(btn('⇔ Tự chia bảng theo làn',mut(()=>gantryAuto(o))),btn('+ Thêm bảng',mut(()=>o.panels.push(newPanel((o.panels.at(-1)?.u??-3)+3.2)))),`<button data-act="delo" class="red">Xóa giá</button>`);
 (o.panels||[]).forEach((p,i)=>{let b=field(gantryAlongX(o)?'Vị trí ngang so với tâm giá (m)':'Vị trí dọc so với tâm giá (m)',p,'u','number','step="0.25"')+select('Nội dung bảng',p,'kind',{lane:'Bảng làn đường (mũi tên + loại xe)',sign:'Biển báo từ thư viện',text:'Bảng chữ'})+field('Rộng (m)',p,'w','number','min="1" max="10" step="0.2"')+field('Cao (m)',p,'h','number','min="1" max="8" step="0.2"');
  if(p.kind=='lane')b+=select('Mũi tên',p,'arrow',{S:'Đi thẳng',L:'Rẽ trái',R:'Rẽ phải',SL:'Thẳng + trái',SR:'Thẳng + phải',LR:'Trái + phải','':'Không'})+`<div class="row">${Object.entries(ICONS).map(([k,n])=>btn(((p.icons||[]).includes(k)?'✓ ':'')+n,mut(()=>{const s=p.icons||[];p.icons=s.includes(k)?s.filter(x=>x!=k):[...s,k].slice(-3)}),(p.icons||[]).includes(k)?'on':'')).join('')}</div>`+select('Nền',p,'bg',{blue:'Xanh dương',green:'Xanh lá'});
  if(p.kind=='sign'){const d=signDef(p),q={code:d?signCode(d,p.variant):''};b+=field('Mã biển, ví dụ P.127',q,'code','text','',v=>{const f=findSign(v);if(f){Object.assign(p,f);redo()}else{say('Không tìm thấy mã biển: '+v)}})+(signUI.pick?row(btn('Dùng biển đang chọn trong thư viện',mut(()=>{p.sid=signUI.pick;p.variant=signUI.variant}))):'')+field('Số trên biển',p,'value','text')+(d?`<small>${esc(signCode(d,p.variant))}: ${esc(vname(d,p.variant))}</small>`:'')}
  if(p.kind=='text')b+=field('Chữ trên bảng',p,'text','area')+select('Nền',p,'bg',{blue:'Xanh dương',green:'Xanh lá'});
  const opts={none:'Không gắn đèn',own:'Đèn riêng trên giá'};for(const c of CTRL)if(!c.gantry)opts[c.key]='Theo: '+ctrlName(c);
  b+=select('Đèn dưới bảng',p,'light',opts,v=>{if(v=='own'&&!p.head)p.head=Object.assign(newHead('own'),{orient:'h'});redo()});
  if(p.light=='own'&&p.head)b+=headEditor(p.head,null,'g'+i);
  b+=row(btn('Xóa bảng',mut(()=>o.panels.splice(i,1)),'red'));h+=sec('gp'+i,`Bảng ${i+1}`,b)});
 if((o.panels||[]).some(p=>p.light=='own'))h+=field('Đèn trên giá điều khiển xe',o,'ctrl','check')+field('Vạch dừng lùi trước giá (m)',o,'stopBack');
 return h}
function objPanel(o){if(o.k=='sign'){const d=signDef(o);let h=`<h4>Biển đang chọn: ${d?esc(signCode(d,o.variant)):''}</h4><small>${d?esc(vname(d,o.variant)):''}</small>`;if(o.value===undefined)o.value='';if(o.plate===undefined)o.plate='';if(!o.size)o.size=3.2;
  const k=d&&signKey(d,o.variant);if(k&&DEFVAL[k]&&!(S.signImg&&S.signImg[k]))h+=field('Số trên biển',o,'value','text',`placeholder="${DEFVAL[k]}"`);return h+field('Cỡ biển (m)',o,'size','number','min="1" max="12" step="0.4"')+field('Chữ biển phụ',o,'plate','text')+field('Biển phụ: lệch ngang (m, 0 = mặc định)',o,'plateX','number','step="0.1"',soft)+field('Biển phụ: lệch dọc (m, 0 = mặc định)',o,'plateY','number','step="0.1"',soft)+row(d?btn('💡 Tạo popup luật từ biển này',()=>popupFromSign(d,o.variant,o.value)):'','<button data-act="delo" class="red">Xóa biển</button>')}
 if(o.k=='signal')return'<h4>Đèn đặt riêng</h4><small>Chỉnh đèn này ở tab Đèn.</small>'+row(btn('Mở tab Đèn',()=>{tab='light';sel.sig=o.id;openSec.add('sigsel');ui()}),'<button data-act="delo" class="red">Xóa đèn</button>');
 let h=`<h4>${objName(o)} đang chọn</h4>`;
 if(o.k=='gantry')return h+gantryPanel(o);
 const A=AREA[o.k];if(A){h+=select('Góc xoay',o,'r',ROT);for(const [lab,key,t] of A.f){if(o[key]===undefined)o[key]=A.d[key];h+=typeof t=='object'?select(lab,o,key,t):t=='check'?field(lab,o,key,'check'):t=='text'?field(lab,o,key,'text'):field(lab,o,key,'number','step="0.5"')}}
 return h+row('<button data-act="rot">↻ Xoay 45°</button>',btn('Nhân bản',mut(()=>{const n=JSON.parse(JSON.stringify(o));n.id=uid();n.x+=3;n.y+=3;delete n.gen;S.objs.push(n);sel.obj=n.id})),'<button data-act="delo" class="red">Xóa</button>')}
const toolBtn=(k,n)=>`<button data-act="tool" data-v="${k}" class="${tool==k?'on':''}">${n}</button>`;
function mapPanel(){S.map=S.map||{};if(!S.map.sideColor)S.map.sideColor='#c4b296';let h=field('Ẩn tên các toà nhà (bảng hiệu trên mái)',S.map,'hideNames','check','',soft)+`<div class="row"><button data-act="addr" data-v="v">+ Đường dọc</button><button data-act="addr" data-v="h">+ Đường ngang</button></div><small>Bấm vào đường hoặc vật để chọn, kéo để di chuyển. Đơn vị là mét.</small>`+sec('side','Màu vỉa hè',field('Màu vỉa hè',S.map,'sideColor','color','',soft)+'<small>Chọn nhanh:</small><div class="row">'+[['Vàng nhạt (mặc định)','#c4b296'],['Bê tông xám','#a9adb3'],['Gạch đỏ','#b8664a'],['Đá sáng','#e3dccb']].map(([n,c])=>btn(n,keep(()=>{S.map.sideColor=c}))).join('')+'</div>');
 const r=S.roads.find(r=>r.id==sel.road);if(r)h+=sec('road',`Đường ${r.dir=='v'?'dọc':'ngang'} đang chọn`,roadPanel(r));
 const o=S.objs.find(o=>o.id==sel.obj);if(o)h+=sec('objsel','Vật đang chọn',objPanel(o));
 const mark=Object.entries(AREA).filter(a=>a[1].g=='mark').map(([k,a])=>toolBtn(k,a.n)).join('')+['S','L','R','SL','SR'].map(k=>toolBtn(k,OBJ[k])).join('');
 const build=Object.entries(AREA).filter(a=>a[1].g=='build').map(([k,a])=>toolBtn(k,a.n)).join('')+toolBtn('gantry','Giá long môn')+toolBtn('tree','Cây')+toolBtn('house','Nhà nhỏ');
 h+=sec('add','Thêm lên map: chọn loại rồi bấm vào map',`<small>Vạch và mũi tên</small><div class="row">${mark}</div><small>Công trình, cảnh, giá long môn</small><div class="row">${build}</div>`);
 h+=sec('tpl','Map mẫu và cảnh phố',`<small>Map mẫu thay toàn bộ cảnh đang mở (thư viện biển và âm thanh vẫn giữ).</small><div class="row">${Object.entries(TEMPLATES).map(([k,t])=>btn(t.n,()=>loadTemplate(k))).join('')}</div>`+row(btn('🏙 Tạo cảnh phố quanh đường',mut(()=>cityFill(uid()))),btn('Xóa cảnh phố tự tạo',mut(()=>S.objs=S.objs.filter(o=>!o.gen))))+field('Lát gạch vỉa hè',S.map,'tiles','check','',soft)+(S.map.autoScene===undefined?(S.map.autoScene=true,''):'')+field('Tự dời cảnh vật khi đổi số làn, dải phân cách',S.map,'autoScene','check','',soft)+row(btn('🧹 Đẩy cảnh vật ra khỏi đường, vỉa hè',mut(()=>{const n=pushOutScene();say(n?`Đã dời ${n} vật`:'Không có vật nào đè lên đường')}))));
 const E=envCfg();h+=sec('env','Thời tiết, ngày đêm',select('Thời gian',E,'time',{day:'Ban ngày',dusk:'Chiều tối',night:'Ban đêm'},soft)+select('Mưa',E,'rain',{none:'Không mưa',light:'Mưa nhỏ',heavy:'Mưa to, có sấm chớp'},()=>{stopAudio();soft()})+field('Xe tự bật đèn khi tối hoặc mưa',E,'lights','check','',soft)+field('Đèn đường sáng khi tối',E,'lamps','check','',soft)+field('Biển báo, bảng hiệu sáng hơn khi tối',E,'signGlow','check','',soft)+field('Biển báo, bảng hiệu sáng hơn khi tối',E,'signGlow','check','',soft)+field('Cửa sổ nhà sáng đèn khi tối',E,'windows','check','',soft)+field('Xe tự chạy chậm và giữ xa hơn khi mưa, tối',E,'slow','check')+field('Tiếng mưa',E,'rainSound','check','',()=>{stopAudio();soft()})+field('Âm lượng tiếng mưa',E,'rainVol','number','min="0" max="1.5" step="0.1"',soft)+field('Chớp và sấm khi mưa to',E,'thunder','check','',soft)+'<small>Mưa nhỏ: xe chạy chậm 10%, phanh dài hơn. Mưa to: chậm 22%, giữ khoảng cách xa thêm 2 m. Ban đêm: chậm thêm 10%. Từng xe có thể đặt đèn luôn bật hoặc tắt ở tab Xe.</small>');
 return h+sec('signs','Biển báo giao thông (thư viện)',signPanel())}

/* --- bộ chỉnh một cụm đèn --- */
const COLN={G:'Xanh',Y:'Vàng',R:'Đỏ',F:'Vàng nháy',X:'Tắt'};
function lampEditor(l,after){let h='';
 if(l.mode=='own')h+=field('Xanh (giây)',l,'g','number','min="0"',after)+field('Vàng (giây)',l,'y','number','min="0"',after)+field('Đỏ (giây)',l,'r','number','min="0"',after)+field('Lệch pha (giây)',l,'off','number','',after)+`<small>Chu kỳ ${(+l.g+ +l.y+ +l.r)} giây, bắt đầu bằng xanh.</small>`;
 if(l.mode=='manual'){l.plan=l.plan||[];h+=l.plan.map((p,i)=>{const a=bind(p,'t','number',after),b=bind(p,'c','select',after);return`<div class="row"><span>Từ giây</span><input type="number" step="0.5" min="0" data-b="${a}" value="${p.t}" style="width:80px"><select data-b="${b}">${Object.entries(COLN).map(([k,n])=>`<option value="${k}" ${p.c==k?'selected':''}>${n}</option>`).join('')}</select>${btn('×',()=>{l.plan.splice(i,1);after()})}</div>`}).join('');
  h+=row(btn('+ Thêm mốc',()=>{const last=l.plan.at(-1);l.plan.push({t:last?+last.t+5:0,c:last?({G:'Y',Y:'R',R:'G'}[last.c]||'G'):'R'});after()}))+'<small>Có thể đổi màu bằng tay: mở tab Đèn, bấm Chạy, rồi bấm vào đèn trên map. Mỗi lần bấm được ghi thành một mốc.</small>'}
 if(l.mode!='none'&&l.mode!='off')h+=field('Hiện số đếm giây',l,'num','check','',after);
 return h}
function headEditor(head,store,id){const after=()=>{store&&store();redo()},numDefault=m=>l=>{if(m=='green'||m=='red')l.num=false;else if(m=='own'||m=='manual'||m=='auto')l.num=true;after()};
 let h=select('Loại đèn',head,'style',{3:'3 màu (đỏ, vàng, xanh)',2:'2 màu (đỏ, xanh)',1:'Một đèn vàng',ped:'Người đi bộ'},v=>{if(v=='1')head.main.mode='flash';after()})+select('Kiểu lắp',head,'orient',{v:'Dọc',h:'Ngang'},after)+select('Đèn chính: cách điều khiển',head.main,'mode',MAINMODE,v=>numDefault(v)(head.main))+lampEditor(head.main,after);
 if(head.style!='ped'){for(const [m,n] of [['L','Mũi tên rẽ trái'],['S','Mũi tên đi thẳng'],['R','Mũi tên rẽ phải']]){const l=head[m]||(head[m]=lamp('none'));h+=sec(`ar${id}${m}`,`${n}: ${ARRMODE[l.mode]}`,select('Cách điều khiển',l,'mode',ARRMODE,v=>numDefault(v)(l))+lampEditor(l,after))}
  h+=select('Khi mũi tên không xanh',head,'dark',{dark:'Tắt, đi theo đèn chính',red:'Sáng mũi tên đỏ (cấm hướng đó)'},after)}
 return h+field('Dịch cụm đèn ngang (m)',head,'ox','number','step="0.5"',after)+field('Dịch cụm đèn dọc (m)',head,'oy','number','step="0.5"',after)+field('Ẩn hình đèn (vẫn điều khiển xe)',head,'hide','check','',after)}
function lightPanel(){const V_=VIEW();if(!V_.lightScale)V_.lightScale=LIGHT_DEF;if(!V_.numScale)V_.numScale=NUM_DEF;let h='<div class="x-adv"><h4>Kích thước hiển thị</h4>'+field('Cỡ cụm đèn (1 = chuẩn)',V_,'lightScale','number','min="0.5" max="2.5" step="0.1"',soft)+field('Cỡ số đếm giây (1 = chuẩn)',V_,'numScale','number','min="0.5" max="3" step="0.1"',soft)+'</div>';
 const I=inters();if(!I.some(i=>i.k==sel.light))sel.light=I[0]&&I[0].k;
 if(I.length){h+=`<h4>Đèn ngã tư</h4><div class="row">${I.map((i,n)=>`<button data-act="sell" data-v="${i.k}" class="${i.k==sel.light?'on':''}">Giao lộ ${n+1}</button>`).join('')}</div>`;
  const L=S.lights[sel.light];h+=field('Bật đèn',L,'on','check')+field('Kẻ vạch mắt võng giữa giao lộ',L,'box','check')+sec('phase','Pha chung của ngã tư',field('Hiện số đếm giây',L,'num','check')+field('Xanh hướng dọc (giây)',L,'gv','number','min="1"')+field('Xanh hướng ngang (giây)',L,'gh','number','min="1"')+field('Vàng (giây)',L,'y','number','min="0"')+field('Đỏ cả hai hướng (giây)',L,'ar','number','min="0"')+field('Lệch pha (giây)',L,'off')+`<small>Chu kỳ: ${+L.gv+ +L.gh+2*+L.y+2*+L.ar} giây. Tại giây 0 (lệch pha 0), hướng dọc bắt đầu xanh.</small>`);
  const list=CTRL.filter(c=>c.ap&&c.ap.I.k==sel.light);
  if(list.length){const dirs=list.map(c=>dirKey(c.dx,c.dy));if(!dirs.includes(sel.dir))sel.dir=dirs[0];const C=list.find(c=>dirKey(c.dx,c.dy)==sel.dir);
   const custom=L.heads&&L.heads[sel.dir];
   h+=sec('appr','Chỉnh riêng từng hướng, thêm đèn rẽ',`<div class="row">${dirs.map(d=>btn(DIRN[d]+(L.heads&&L.heads[d]?' •':''),()=>{sel.dir=d;ui()},d==sel.dir?'on':'')).join('')}</div>`+headEditor(C.head,()=>storeHead(C),'a')+(custom?row(btn('↺ Trả hướng này về mặc định',mut(()=>delete L.heads[sel.dir]))):''))}}
 else h+='<small>Chưa có giao lộ. Vẫn có thể đặt đèn riêng bên dưới.</small>';
 const sigs=S.objs.filter(o=>o.k=='signal');
 let s='<small>Chọn loại, bấm vào đúng chỗ muốn đặt VẠCH DỪNG trên map. Kéo để di chuyển.</small>'+row(toolBtn('sig:3','+ Đèn 3 màu'),toolBtn('sig:2','+ Đèn 2 màu'),toolBtn('sig:1','+ Đèn vàng nháy'),toolBtn('sig:ped','+ Đèn người đi bộ'));
 if(sigs.length){if(!sigs.some(o=>o.id==sel.sig))sel.sig=sigs[0].id;const o=sigs.find(o=>o.id==sel.sig);
  s+=`<div class="row">${sigs.map((q,i)=>btn('Đèn '+(i+1),()=>{sel.sig=q.id;ui()},q.id==sel.sig?'on':'')).join('')}</div>`+select(o.head.style=='ped'?'Chiều người đi bộ qua':'Chiều xe bị điều khiển',o,'dir',DIRN)+field('Bề rộng được điều khiển (m)',o,'width','number','min="1" max="30" step="0.5"')+field('Điều khiển xe/người dừng',o,'ctrl','check')+field('Kẻ vạch dừng',o,'line','check')+headEditor(o.head,null,'s')+row(btn('Xóa đèn này',mut(()=>{S.objs=S.objs.filter(q=>q!==o)}),'red'))}
 return h+sec('sigsel',`Đèn đặt riêng (${sigs.length})`,s)}

/* --- tab Mẹo --- */
let popQ='';
function popupFromSign(d,variant,value){stop();const m=sim.find(o=>o.v.id==S.mainId);S.popups.push(newPopup({theme:'law',title:vname(d,variant).toUpperCase(),t:2,dur:7,signs:[{sid:d.id,variant,value:value||''}]}));sel.pop=S.popups.at(-1).id;tab='popup';tool='';changed()}
function popSignResults(){const q=plain(popQ.trim());if(!q)return'';const out=[];for(const d of [...SIGNS,...(S.custom||[])]){for(const v of d.vars.length?d.vars:['']){if(plain(d.code+v+' '+vname(d,v)).includes(q)||(/\d/.test(q)&&norm(d.code+v).includes(norm(q))))out.push({d,v});if(out.length>=12)break}if(out.length>=12)break}
 return out.map(({d,v})=>`<button data-act="popadd" data-v="${esc(d.id)}" data-var="${v}" class="sg" title="${esc(vname(d,v))}"><img src="${thumb(d,v)}" alt=""><b>${esc(d.code+v)}</b><span>${esc(vname(d,v))}</span></button>`).join('')||'<small>Không có biển phù hợp.</small>'}
function popupPanel(){S.popups=S.popups||[];if(S.popupsOn===undefined)S.popupsOn=true;let h=field('Hiện popup trong khi chạy và khi quay',S,'popupsOn','check','',soft)+row(btn('+ Popup mẹo',keep(()=>{S.popups.push(newPopup({t:Math.round(T*10)/10,body:'Nhập nội dung mẹo ở đây.'}));sel.pop=S.popups.at(-1).id})),btn('+ Popup luật biển báo',keep(()=>{S.popups.push(newPopup({theme:'law',title:'BIỂN BÁO CẦN NHỚ',t:Math.round(T*10)/10}));sel.pop=S.popups.at(-1).id})));
 if(!S.popups.length)return h+'<small>Chưa có popup nào.</small>';
 if(!S.popups.some(p=>p.id==sel.pop))sel.pop=S.popups[0].id;const p=S.popups.find(p=>p.id==sel.pop);
 h+=`<div class="row">${S.popups.map((q,i)=>btn(`${q.on?'':'⏻ '}${i+1}. ${q.atEnd?'cuối':(+q.t).toFixed(1)+'s'}`,()=>{sel.pop=q.id;ui()},q.id==sel.pop?'on':'')).join('')}</div>`;
 if(p.dx===undefined)Object.assign(p,{dx:0,dy:0,wpct:100});h+=field('Bật popup này',p,'on','check','',soft)+select('Kiểu',p,'theme',Object.fromEntries(Object.entries(PTHEME).map(([k,t])=>[k,t.n])),soft)+field('Hiện khi xe chính đi hết lịch trình',p,'atEnd','check','',soft)+(p.atEnd?'':field('Bắt đầu hiện (giây)',p,'t','number','min="0" step="0.5"',v=>{p.t=Math.max(0,v);soft()}))+field('Thời gian hiển thị (giây, 0 = đến hết)',p,'dur','number','min="0" step="0.5"',v=>{p.dur=Math.max(0,v);soft()})+field('Thanh đếm thời gian',p,'bar','check','',soft)+select('Vị trí',p,'pos',{auto:'Tự động: né xe chính',bottom:'Dưới',middle:'Giữa',top:'Trên'},soft)+field('Dịch ngang (% khung, âm = sang trái)',p,'dx','number','min="-40" max="40" step="1"',soft)+field('Dịch dọc (% khung, âm = lên trên)',p,'dy','number','min="-60" max="60" step="1"',soft)+field('Độ rộng khung (%)',p,'wpct','number','min="50" max="120" step="5"',soft)+'<small>Có thể kéo thẳng popup trên màn hình xem trước để đổi vị trí. Kéo khối Mẹo trên thanh thời gian để đổi giây bắt đầu.</small>'+presetUI(p)+field('Cỡ chữ (1 = chuẩn)',p,'size','number','min="0.7" max="1.4" step="0.05"',soft);
 h+='<h4>1. Tiêu đề</h4>'+field('',p,'title','area','rows="2"',soft);
 h+='<h4>2. Biển báo (không bắt buộc)</h4>';
 (p.signs||[]).forEach((s,i)=>{const d=signDef(s);if(!d)return;const k=signKey(d,s.variant);h+=`<div class="pick"><img src="${thumb(d,s.variant)}" alt=""><div style="flex:1"><b>${esc(signCode(d,s.variant))}</b><br><small>${esc(vname(d,s.variant))}</small></div>${btn('×',keep(()=>p.signs.splice(i,1)),'red')}</div>`+(DEFVAL[k]?field('Số trên biển',s,'value','text',`placeholder="${DEFVAL[k]}"`,soft):'')});
 h+=`<input type="search" id="psq" placeholder="Tìm biển để thêm: mã hoặc tên" value="${esc(popQ)}" style="width:100%"><div id="pgrid" class="sgrid2">${popSignResults()}</div>`;
 const notes=popSigns(p).map(({s,d})=>{const e=lawEntry(d,s.variant);return`${signCode(d,s.variant)}: ${LAWNOTE[e.src]}`});
 h+='<h4>3. Nội dung luật</h4>'+field('Tự lấy nội dung theo biển đã chọn khi ô bên dưới để trống',p,'autoLaw','check','',soft)+field('',p,'law','area',`rows="5" placeholder="${esc(popLawText(Object.assign({},p,{law:''}))||'Nhập nội dung quy định')}"`,soft)+row(btn('✎ Đưa nội dung tự động vào ô để sửa',keep(()=>{p.law=popLawText(Object.assign({},p,{law:'',autoLaw:true}))})))+(notes.length?`<small>${notes.map(esc).join('<br>')}<br>Hãy đối chiếu QCVN 41:2024/BGTVT trước khi đăng.</small>`:'');
 h+='<h4>4. Mẹo, lưu ý (không bắt buộc)</h4>'+field('',p,'body','area','rows="3"',soft);
 return h+row(pvBtn('pop'+p.id,()=>{if(!p.on){say('Popup này đang tắt');return}audioInit();let t=popStart(p);if(p.atEnd){seek(0);for(let i=0;i<60*180&&popEnd==null;i++){seeking=true;step();seeking=false}if(popEnd==null){say('Xe chính chưa đi hết lịch trình');return}playing=true}else{seek(Math.max(0,+p.t-.5));playing=true}follow=true;S.popupsOn=true;ui()}),btn('Nhân bản',keep(()=>{const n=JSON.parse(JSON.stringify(p));n.id=uid();n.t=+n.t+(+n.dur||5);S.popups.push(n);sel.pop=n.id})),btn('Xóa',keep(()=>{S.popups=S.popups.filter(q=>q!==p)}),'red'))+'<small>Trong lúc xem trước, bấm dấu × trên popup để tắt nó. Dấu × không xuất hiện trong video.</small>'}

/* --- tab Camera --- */
function cameraPanel(){const c=camCfg(),V_=VIEW();if(!V_.followId)V_.followId='script';
 const veh=Object.fromEntries([['main','★ Xe chính'],...S.vehicles.map(v=>[v.id,esc(v.name)])]);
 let h='<h4>Camera mặc định của video</h4>'+select('Theo',c,'vid',veh,soft2)+field('Độ phóng (lớn = gần)',c,'zoom','number','min="8" max="90" step="2"',soft2)+field('Nhìn trước xe (m, tính lên trên)',c,'offY','number','step="1"',soft2);
 h+='<h4>Kịch bản camera theo thời gian</h4><small>Chạy cảnh, bấm Dừng ở đúng giây, rồi thêm lệnh. Từ giây đó camera làm theo lệnh cho tới lệnh kế tiếp.</small>'+row(btn('+ Theo xe khác',()=>addCue('follow')),btn('+ Dừng theo',()=>addCue('hold')),btn('+ Chuyển tới khung đang xem',()=>addCue('point')));
 [...c.cues].sort((a,b)=>a.t-b.t).forEach(q=>{let b=select('Lệnh',q,'mode',CAMMODE,soft2)+field('Từ giây',q,'t','number','min="0" step="0.5"',soft2)+field('Chuyển cảnh trong (giây)',q,'trans','number','min="0" step="0.2"',soft2);
  if(q.mode=='follow')b+=select('Xe được theo',q,'vid',veh,soft2)+field('Độ phóng',q,'zoom','number','min="8" max="90" step="2"',soft2);
  if(q.mode=='point')b+=field('Tâm x (m)',q,'x','number','step="1"',soft2)+field('Tâm y (m)',q,'y','number','step="1"',soft2)+field('Độ phóng',q,'zoom','number','min="4" max="90" step="2"',soft2);
  h+=`<div class="fxbox">${b}${row(pvBtn('cue'+c.cues.indexOf(q),()=>{seek(Math.max(0,+q.t-1));VIEW().followId='script';VIEW().frame916=true;follow=true;playing=true;ui()}),btn('Xóa',()=>{c.cues=c.cues.filter(x=>x!==q);soft2()},'red'))}</div>`});
 h+='<h4>Chọn nhanh xe được theo</h4>'+select('Camera đang theo',V_,'followId',Object.assign({script:'Theo kịch bản ở trên'},veh),()=>{follow=true;if(!playing)camSnap();soft()})+'<small>Ô này cũng nằm cạnh nút 🎥. Chọn một xe thì cả màn hình xem trước và video đều theo xe đó, các lệnh kịch bản tạm không dùng.</small>'+field('Xem đúng khung video khi chạy',V_,'frame916','check','',soft)+'<small>Bấm nút 🎥 trên thanh công cụ để bật hoặc dừng theo. Kéo map (chuột giữa) cũng sẽ dừng theo. Đang quay mà bấm 🎥 thì camera trong video đứng lại, bấm lần nữa thì theo tiếp.</small>';
 return h}
function soft2(){camRefresh();soft()}
function camRefresh(){const t=T;if(!playing&&!recording){if(t>0)seek(t);else reset()}}

function addCue(mode){const c=camCfg(),t=Math.round(T*10)/10;if(playing)stop();VIEW().followId='script';
 const q={t,mode,trans:mode=='hold'?0:.8,vid:S.vehicles.find(v=>v.id!=S.mainId)?.id||'main',zoom:c.zoom,x:Math.round(cam.x),y:Math.round(cam.y)};
 if(mode=='point'){const r=cv.getBoundingClientRect();q.zoom=frameViewOn()&&frameCam?Math.round(clamp(frameCam.z,4,90)*10)/10:Math.round(clamp(cam.z*frameDim().w/Math.max(200,r.width),6,90))}
 c.cues=c.cues.filter(x=>Math.abs(x.t-t)>.05);c.cues.push(q);soft2()}

/* --- tab Âm thanh --- */
const sndFiles=extra=>Object.assign(extra,Object.fromEntries(Object.entries(S.audio||{}).map(([k,a])=>[k,esc(a.name)])));
function soundPanel(){S.audio=S.audio||{};S.sfx=S.sfx||{};S.tracks=S.tracks||[];const B=blinkCfg(),H=hornCfg(),q=()=>{stopAudio();soft()};
 let h=`<h4>Còi theo loại xe</h4>`+Object.entries(TYPES).filter(([k])=>k!='ped').map(([k,t])=>`<div class="hrow">${select(t.n,H,k,sndFiles(Object.assign({},HORNS,{none:'Không tiếng'})),q)}${btn('▶',()=>previewSound('horn',H[k]))}</div>`).join('')+'<small>Từng lần bóp còi vẫn có thể chọn tiếng riêng ở tab Xe.</small>';
 h+=`<h4>Tiếng xi nhan, đèn khẩn cấp</h4><div class="hrow">${select('Kiểu tiếng',B,'sound',sndFiles({tingtong:'Ting tong',relay:'Tích tắc rơ-le',none:'Tắt tiếng'}),q)}${btn('▶',()=>previewSound('blink',B.sound))}</div>`+select('Phát cho',B,'who',{main:'Chỉ xe chính',follow:'Xe camera đang theo',all:'Tất cả xe'},q)+field('Âm lượng (0–1,5)',B,'vol','number','min="0" max="1.5" step="0.1"',v=>{B.vol=clamp(v,0,1.5);q()});
 const SC=sirenCfg();h+=`<h4>Còi hú xe ưu tiên</h4>`+[...PRIO,'army'].map(k=>`<div class="hrow">${select(TYPES[k].n,SC,k,sndFiles(Object.assign({},SIRENS)),q)}${btn('▶',()=>previewSound('siren',SC[k]))}</div>`).join('')+field('Âm lượng còi hú (0–1,5)',SC,'vol','number','min="0" max="1.5" step="0.1"',v=>{SC.vol=clamp(v,0,1.5);q()});
 if(S.sfx.cam===undefined)S.sfx.cam='synth';h+=`<h4>Camera phạt nguội</h4><div class="hrow">${select('Âm thanh khi camera quay',S.sfx,'cam',sndFiles({synth:'Bíp khi bắt đầu quay + tiếng chụp',shutter:'Chỉ tiếng chụp',none:'Tắt tiếng'}),q)}${btn('▶',()=>previewSound('cam',S.sfx.cam))}</div>`;
 h+=`<h4>Tiếng của hiệu ứng</h4>`+['focus','x','v'].map(k=>{if(S.sfx[k]===undefined)S.sfx[k]=k=='focus'?'none':'synth';return select(FXT[k].n,S.sfx,k,sndFiles({synth:'Tiếng có sẵn',none:'Không tiếng'}),q)}).join('');
 h+=`<h4>Tệp âm thanh của bạn</h4><div class="row"><button data-act="addaudio">🎵 Tải âm thanh lên</button><button data-act="hush">⏹ Tắt tiếng đang phát</button></div><input type="file" id="afile" accept="audio/*" multiple hidden>`;
 const list=Object.entries(S.audio);h+=list.length?list.map(([k,a])=>`<div class="row"><span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(a.name)}</span><button data-act="hear" data-v="${k}">▶</button><button data-act="delaudio" data-v="${k}" class="red">×</button></div>`).join(''):'<small>Chưa có tệp. Web đang dùng tiếng tự tạo sẵn.</small>';
 h+=`<h4>Lời đọc, nhạc nền theo thời gian</h4><div class="row"><button data-act="addtrack">+ Thêm đoạn âm thanh</button></div>`;
 S.tracks.forEach((tr,i)=>{h+=`<div class="fxbox">`+select('Tệp',tr,'a',sndFiles({'':'(chọn tệp)'}),q)+field('Bắt đầu (giây)',tr,'t','number','min="0" step="0.1"',v=>{tr.t=Math.max(0,v);q()})+field('Âm lượng (0–1,5)',tr,'vol','number','min="0" max="1.5" step="0.1"',v=>{tr.vol=clamp(v,0,1.5);q()})+field('Lặp lại',tr,'loop','check','',q)+`<button data-act="deltrack" data-v="${i}" class="red">Xóa đoạn</button></div>`});
 return h+'<small>Âm thanh được thu cùng video khi quay. Tệp âm thanh được lưu trong file dự án.</small>'}

function filePanel(){if(S.titleDur===undefined)S.titleDur=0;return field('Tiêu đề trên video',S,'title','text','',soft)+field('Tiêu đề hiện trong (giây, 0 = suốt video)',S,'titleDur','number','min="0" step="0.5"',soft)+titlePanel()+`<small>Mẹo cuối video giờ nằm ở tab Mẹo.</small><h4>Dự án</h4><div class="row"><button data-act="export">💾 Lưu file</button><button data-act="import">📂 Mở file</button><button data-act="demo">Cảnh mẫu</button><button data-act="blank">Map trống</button></div><input type="file" id="fin" accept=".json" hidden>
 <h4>Tự lái</h4><small>Phím mũi tên hoặc WASD: ga, phanh, lái. Số: 1 = P (đỗ), 2 = R (lùi), 3 = N (không truyền động), 4 = D (tiến). Chỉ đổi sang P, R, D khi xe đã dừng. Q: xi nhan trái, E: xi nhan phải, X: đèn khẩn cấp, H: bóp còi. Bấm "Tự lái" lần nữa để dừng.</small><div class="row"><button data-act="userec">Dùng lượt vừa lái cho xe chính</button></div>
 <h4>Quay video</h4>${recPanel()}
 <h4>Lỗi của xe chính (${events.length})</h4><small>${events.map(e=>e.t.toFixed(1)+'s: '+esc(e.msg)).join('<br>')||'Chưa ghi nhận lỗi'}</small>`}
function recPanel(){const R=recCfg(),was=R.frame;return select('Khung hình đăng',R,'frame',{doc:FRAMES.doc.n,ngang:FRAMES.ngang.n},v=>{if(exporting||recording){R.frame=was;say('Đang quay hoặc xuất, chưa đổi được khung');ui();return}switchFrame(was,v);soft()})+'<small>'+frameDim().use+' Vị trí và cỡ của mẹo, khung phóng to, tiêu đề được nhớ riêng cho từng khung; camera dùng chung. Bấm 🖼 Khung xuất trên thanh công cụ để sửa ngay trên khung này.</small>'+(R.frame=='ngang'?'<small>Video ngang không được tính là YouTube Shorts. Trên TikTok video ngang hiện nhỏ, có viền đen trên dưới. Cảnh dựng cho khung dọc có thể cần chỉnh lại camera, vị trí mẹo và khung phóng to.</small>':'')+field('Bấm quay thì xe chạy lại từ đầu chu trình',R,'restart','check','',soft)+(R.restart?field('Bắt đầu quay từ giây',R,'from','number','min="0" step="0.5"',v=>{R.from=Math.max(0,v);soft()}):'<small>Đang tắt: video bắt đầu từ đúng giây đang xem.</small>')+field('Kết thúc ở giây (0 = tự động)',R,'to','number','min="0" step="0.5"',v=>{R.to=Math.max(0,v);soft()})+
 `<small>Khung ${R.frame=='ngang'?'ngang 1920×1080':'dọc 1080×1920'}, camera theo kịch bản ở tab Camera, có hiệu ứng, popup và âm thanh. Có thể kéo hai mốc xanh trên thanh thời gian. Kết thúc tự động: dừng khi xe chính đã đi hết lịch trình và popup đã hiện xong.</small>`+
 '<h4>Xuất video từng khung (khuyên dùng)</h4>'+select('Số hình mỗi giây',R,'fps',{60:'60 hình/giây',30:'30 hình/giây'},soft)+select('Chất lượng',R,'rate',{8:'Vừa (8 Mbps)',12:'Cao (12 Mbps)',20:'Rất cao (20 Mbps)'},soft)+
 row(btn(exporting?'⏹ Hủy xuất':'🎞 Xuất MP4 từng khung',()=>{exporting?exportBusy():exportVideo();ui()},exporting?'red':'on'))+'<small>Mỗi khung được vẽ và mã hóa lần lượt nên video luôn mượt, kể cả trên máy chậm, và thường xong nhanh hơn thời lượng video. Tệp MP4 dùng H.264. Cần Chrome, Edge hoặc Safari bản mới.</small>'+
 '<h4>Quay trực tiếp</h4><small>Nút ⏺ Quay video trên thanh công cụ ghi lại màn hình theo thời gian thực, dùng được khi muốn tự lái hoặc bấm đèn bằng tay lúc đang quay. Máy chậm có thể bị giật.</small>'}
const PANELS={car:carPanel,map:mapPanel,light:lightPanel,popup:()=>popupPanel()+zoomPanel(),camera:cameraPanel,sound:soundPanel,file:filePanel};
function ui(){binds={};acts={};$('#tabs').innerHTML=Object.entries(TABS).map(([k,n])=>`<button data-tab="${k}" class="${tab==k?'on':''}">${n}</button>`).join('');
 $('#panel').classList.toggle('full',tab=='light'); // tab Đèn luôn hiện đủ mọi mục, kể cả ở chế độ Đơn giản
 $('#panel').innerHTML=PANELS[tab]();
 $('#camSel').innerHTML=[['script','Theo kịch bản'],['main','★ Xe chính'],...S.vehicles.map(v=>[v.id,esc(v.name)])].map(([k,n])=>`<option value="${k}">${n}</option>`).join('');$('#camSel').value=VIEW().followId||'script';if(!$('#camSel').value)$('#camSel').value=VIEW().followId='script';
 $('#bMode').textContent=document.body.classList.contains('adv')?'⚙ Nâng cao':'⚙ Đơn giản';
 $('#bPlay').textContent=playing?'⏸ Dừng':'▶ Chạy';$('#bDrive').className=mode=='drive'?'on':'';$('#bCam').className=follow&&!camLive?'on':'';$('#bCam').textContent=recording?(camLive?'🎥 Theo tiếp':'🎥 Dừng theo'):follow?'🎥 Đang theo':'🎥 Theo xe';$('#bRec').className=recording?'red':'';$('#bRec').textContent=recording?'⏹ Dừng quay':'⏺ Quay video';
 {const on=VIEW().speed!='off';$('#bSpeed').textContent=on?'🏷 Tốc độ: Bật':'🏷 Tốc độ: Tắt';$('#bSpeed').className=on?'on':''}
 histBtns();
 $('#bFrame').className=frameView?'on':'';
 $('#bTl').className=document.body.classList.contains('tloff')?'':'on';
 $('#pad').style.display=mode=='drive'?'flex':'none'}
