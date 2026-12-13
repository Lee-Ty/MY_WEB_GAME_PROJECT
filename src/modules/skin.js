/* ---------- trang trí xe, mẫu xe chính ----------
 v.skin: '' không trang trí | 'song': Sóng chàm (mẫu 6, MẶC ĐỊNH của xe chính) | 'lc': mũi tên vàng + con dấu đỏ có chữ (mẫu 11). Chỉ cho ô tô con.
 v.skinText: chữ trên con dấu của mẫu 'lc', tối đa 3 ký tự. v.color0: màu trước khi mặc mẫu, để trả lại khi bỏ trang trí.
 LUÔN ƯU TIÊN CHO XE CHÍNH (người dùng yêu cầu): mở file, tạo cảnh, thêm xe đầu tiên, "Đặt làm xe chính" đều tự mặc mẫu mặc định cho xe chính,
 cùng các ô tô trùng màu xe chính (xe chính nhân bản cho từng trường hợp). Mỗi file chỉ tự mặc một lần (S.mainSkin), sau đó theo lựa chọn của người dùng.
 Mẫu mặc định và chữ: localStorage 'sabanXeChinh' {on,skin,text}.
 Bảng 20 mẫu: deliverables/model_thiet_ke/xe_chinh_trang/. Thêm mẫu: ghi tên vào SKINS, vẽ trong skinGoc (kiểu Gốc) và MAUXE của style_dongho.js.
 Ghép TRƯỚC styles.js để hình trang trí thuộc về kiểu Gốc. */
const SKINS={'':'Không',song:'Sóng chàm',lc:'Mũi tên + con dấu'};
function skinOf(o){const v=o&&o.v;return v&&v.type=='car'&&v.skin&&SKINS[v.skin]?v.skin:''}
function skinText(v){return String(v.skinText==null?'LC':v.skinText).trim().slice(0,3).toUpperCase()}
// các hàm dưới là hàm khai báo (không phải const) vì demo() gọi ngay lúc nạp trang
function skinPref(){let d={};try{d=JSON.parse(localStorage.getItem('sabanXeChinh'))||{}}catch(e){}return{on:d.on!==false,skin:d.skin=='lc'?'lc':'song',text:typeof d.text=='string'?d.text:'LC'}}
function skinPrefSet(o){try{localStorage.setItem('sabanXeChinh',JSON.stringify(Object.assign(skinPref(),o)))}catch(e){}}
function xeChinhMau(v,k){if(v.color!='#fffdf6'&&!v.skin){v.color0=v.color;v.color='#fffdf6'}v.skin=k||skinPref().skin;if(v.skinText==null)v.skinText=skinPref().text;return v}
function xeThuong(v){v.skin='';if(v.color=='#fffdf6'&&v.color0)v.color=v.color0;delete v.color0;return v}
function xeChinh(start,pts){return xeChinhMau(V('Xe chính','car','#de3730',start,pts))}
// các bản của cùng một chiếc xe: ô tô trùng màu (tính theo màu trước khi mặc mẫu)
function xeCungMau(v){const c=v.skin?v.color0:v.color;return c?S.vehicles.filter(q=>q.type=='car'&&(q.skin?q.color0:q.color)==c):[v]}
// mở file hoặc tạo cảnh: mặc mẫu cho xe chính một lần (migrate gọi). S.mainSkin===true: file từ bản cũ đã tự mặc 'lc', chuyển sang mẫu mặc định mới
function skinCfg(){const P=skinPref();if(!P.on||(S.mainSkin&&S.mainSkin!==true))return;const m=(S.vehicles||[]).find(v=>v.id==S.mainId);if(!m)return;const cu=S.mainSkin===true;S.mainSkin=P.skin;if(m.type!='car')return;
 if(cu){for(const v of S.vehicles)if(v.skin=='lc')v.skin=P.skin;return}for(const v of xeCungMau(m))if(!v.skin)xeChinhMau(v)}
// đổi xe chính: xe mới mặc mẫu của xe cũ, xe cũ về xe thường (trừ khi xe mới đã mặc sẵn, tức là các bản của cùng một xe chính)
function skinMain(v,cu){S.mainSkin=skinPref().skin;if(!skinPref().on||!v||v.type!='car'||v.skin)return;xeChinhMau(v,cu&&cu.skin);if(cu&&cu!==v&&cu.skin){v.skinText=cu.skinText;xeThuong(cu)}}
function skinGoc(g,o,w,l){g.save();if(skinOf(o)=='lc'){const t=skinText(o.v);g.lineJoin='miter';g.lineCap='butt';for(const y of [-1.98,-1.6]){g.strokeStyle='#f2b51d';g.lineWidth=.17;g.beginPath();g.moveTo(-.4,y+.3);g.lineTo(0,y);g.lineTo(.4,y+.3);g.stroke()}
  g.fillStyle='#d2322a';rr(g,-.42,.18,.84,.84,.12);g.strokeStyle='#ffffff';g.lineWidth=.04;g.strokeRect(-.34,.26,.68,.68);if(t)STK.chu(g,t,0,.61,t.length>2?.36:.46,'#ffffff',{max:.6})}
 else{const bw=w*.9;for(const s of [-1,1]){g.fillStyle='#2f6190';rr(g,s*(bw/2+.08)-.11,-l*.15,.22,.18,.06)}
  // sóng trên nửa sau nóc và nắp cốp, chừa kính và đèn hậu
  const p=new Path2D();p.roundRect(-bw*.35,l*.14,bw*.7,l*.185,.15);p.rect(-bw*.46,l*.412,bw*.92,l*.044);g.clip(p);const C=['#2f6190','#7fa3c2','#bcd0e0'];
  for(let y=l*.46,j=0;y>l*.1;y-=.19,j++)for(let x=-1.1+(j%2?.19:0);x<1.2;x+=.38){g.fillStyle=C[j%3];g.beginPath();g.arc(x,y,.2,0,7);g.fill();g.strokeStyle='#ffffffb0';g.lineWidth=.025;g.beginPath();g.arc(x,y,.12,Math.PI,Math.PI*2);g.stroke()}}
 g.restore()}
{const f=MODEL.car;MODEL.car=(g,w,l,col,a,o)=>{f(g,w,l,col,a,o);if(skinOf(o))skinGoc(g,o,w,l)}}
function skinUI(v){if(v.type!='car')return'';if(v.skin===undefined)v.skin='';if(v.skinText===undefined)v.skinText=skinPref().text;const P=skinPref(),xong=()=>{save();ui()};
 return select('Trang trí xe',v,'skin',SKINS,()=>{const k=v.skin;if(k){v.skin=v.color0?k:'';xeChinhMau(v,k)}else xeThuong(v);xong()})+(v.skin=='lc'?field('Chữ trên nóc (tối đa 3 ký tự)',v,'skinText','text','maxlength="3"',()=>{if(v.id==S.mainId)skinPrefSet({text:skinText(v)});xong()}):'')
  +row(btn('★ Dùng mẫu xe chính',keep(()=>xeChinhMau(v))),btn('Áp cho mọi ô tô cùng màu',keep(()=>{const k=v.skin||skinPref().skin,L=xeCungMau(v);for(const q of L){xeChinhMau(q,k);q.skinText=v.skinText}say(`Đã áp mẫu "${SKINS[k]}" cho ${L.length} xe`)})))
  +`<label>Mẫu mặc định của xe chính (mọi cảnh)<select onchange="skinPrefSet(this.value?{on:true,skin:this.value}:{on:false});say(this.value?'Xe chính của các cảnh sau sẽ dùng mẫu '+SKINS[this.value]:'Đã tắt: cảnh mở sau này giữ nguyên xe chính')">${Object.entries(SKINS).filter(([k])=>k).concat([['','Không tự đổi']]).map(([k,n])=>`<option value="${k}" ${(P.on?P.skin:'')==k?'selected':''}>${n}</option>`).join('')}</select></label>`}
