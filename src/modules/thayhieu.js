/* ---------- HAI KÊNH: Chính / Thầy Hiếu (19/12/2026) ----------
 Nút chuyển ở đầu thanh công cụ (#bKenh) và tab Map > "📺 Kênh". Kênh là cài đặt của APP (localStorage 'sabanKieuXe'), KHÔNG nằm trong file cảnh: hai kênh dùng chung file video mẫu, mở file nào cũng theo kênh đang chọn.
 (S.view.kieuXe của file lưu ở bản v127–v128 bị bỏ qua.) Đổi kênh chỉ đổi hình và chữ nhận diện, không đổi vật lý, luật, âm thanh, "Kiểu hình vẽ", và không sửa gì trong S.
 'chinh' (Lái Cứng): như trước nay. 'thayhieu' đổi theo:
 - Xe vẽ theo chất "Ngọc trai vàng". XE CHÍNH (laXeChinh, gồm các bản của nó ở từng trường hợp): trắng ngọc, viền vàng, logo Hiếu Phan và chữ THẦY HIẾU. Người dùng chốt: LOGO CHỈ CÓ TRÊN XE CHÍNH.
   Xe phụ: giữ màu riêng, viền crôm, không logo. Xe ưu tiên, xe quân sự giữ màu nhận diện và không bao giờ có logo.
 - Chữ trong thẻ mẹo, tiêu đề, tựa đề: kenhChu() đổi tên kênh và hashtag lúc vẽ. Dòng chân mọi thẻ: CHAN_TH; riêng từng thẻ: p.footerTH.
 - Cảnh vật, thẻ, chữ: kiểu 'Sa bàn ngọc trai' (style_ngoctrai.js), đổi được ở tab Map > Kiểu hình vẽ, nhớ riêng cho kênh này (styleTH, styles.js).
 - Tựa đề mở đầu: hình vô lăng, logo và nhãn THẦY HIẾU DẠY LÁI XE (tdVeTH, style_ngoctrai.js). Nhãn góc trái video (S.view.nhanTH: 'on' | 'off'). Bảng đào tạo dưới thẻ tổng kết (S.view.dtTH). Tên file xuất thêm đuôi (kenhDuoi).
 Thêm chỗ nào mang tên kênh thì cho chữ đi qua kenhChu().
 Ghép sau mọi style_* và tuade.js, TRƯỚC ui.js: bọc MODEL, drawBlinkLamp, drawDoors, drawFallen, drawHud, popCard, drawTitle. */
const KIEUXE={chinh:['Chính','Kênh Lái Cứng, xe như từ trước tới nay'],thayhieu:['Thầy Hiếu','Cảnh sa bàn ngọc trai, xe viền vàng, logo trên xe chính']};
let kenhNay='chinh';try{const k=localStorage.getItem('sabanKieuXe');if(KIEUXE[k])kenhNay=k}catch(e){}
const kieuXe=()=>kenhNay;
let kieuXeEp=null; // ép kiểu khi vẽ ảnh xem trước
const thOn=()=>(kieuXeEp||(styleForce?'chinh':kieuXe()))=='thayhieu';
const theMo=()=>thOn()?.5:1; // độ đậm nền thẻ tốc độ trên đầu xe (người dùng chốt 19/12/2026: kênh này nền còn 50%, số vẫn rõ)
function setKieuXe(k){if(!KIEUXE[k]||k==kenhNay)return;if(exporting||recording){say('Đang xuất hoặc quay video, xong rồi hãy đổi kênh');return}kenhNay=k;try{localStorage.setItem('sabanKieuXe',k)}catch(e){}ui();say('Đang ở kênh '+KIEUXE[k][0])}
/* tên kênh trong chữ: file cảnh viết theo kênh nào cũng hiện đúng kênh đang chọn */
function kenhChu(s){if(typeof s!='string'||!s)return s;return thOn()?s.replace(/#LaiCung(?![\p{L}\d_])/giu,'#ThayHieuDayLaiXe').replace(/LÁI CỨNG/g,'THẦY HIẾU').replace(/Lái Cứng/gi,'Thầy Hiếu')
 :s.replace(/#ThayHieuDayLaiXe(?![\p{L}\d_])/giu,'#LaiCung').replace(/THẦY HIẾU/g,'LÁI CỨNG').replace(/Thầy Hiếu/gi,'Lái Cứng')}
const CHAN_TH='Follow Thầy Hiếu để lái xe an toàn'; // người dùng chốt 19/12/2026: dòng chân chung của mọi thẻ ở kênh này
// nhãn thẻ tổng kết: kênh Thầy Hiếu ghi "THẦY DẶN" thay "LUẬT NÓI GÌ?", "GHI NHỚ" (bài 5, 6), "BẠN NGHĨ SAO?" (bài 3) (người dùng chốt 20/12/2026); đổi lúc vẽ, file cảnh giữ nguyên
const thayDan=s=>thOn()&&/^\s*(LUẬT NÓI GÌ|GHI NHỚ|BẠN NGHĨ SAO)\s*\??\s*$/u.test(String(s||'').normalize('NFC'))?'THẦY DẶN':s;
// bảng KẾT QUẢ (và tiếng đúng/sai của nó) ẩn ở kênh Thầy Hiếu cho đỡ rối; hiện lại: S.view.kqTH 'on'
const kqAn=()=>thOn()&&VIEW().kqTH!='on';
function kenhThe(p){const rieng=thOn()&&String(p.footerTH||'').trim(),q={...p};for(const k of ['kicker','title','body','law','footer'])q[k]=kenhChu(p[k]);q.kicker=thayDan(q.kicker);if(thOn()){if(String(p.footer||'').trim()||rieng)q.footer=rieng||CHAN_TH;if(typeof q.body=='string')q.body=q.body.replace(/[ \t]*(?<=[.!?\n]\s*|^)Camera ghi hình[^.!?\n]*[.!?]?/g,'').replace(/,\s*camera ghi hình[^.!?\n]*/g,'')}return q}
const kenhDuoi=()=>kenhNay=='thayhieu'?'-thay-hieu':'';
/* logo dạng nét, lần theo ảnh gốc 480 px của người dùng: tâm (240,237), đường kính 426 */
const HPL_DO=new Path2D('M134 52.3A213 213 0 0 1 361 412.3V368.2A178.5 178.5 0 0 0 181 68.5V212H249L201 261H181V354Q136 312 134 262Z');
const HPL_DEN=new Path2D('M119.5 61.4A213 213 0 0 0 95 393H153A178.5 178.5 0 0 1 119.5 105.3ZM299 120Q344 162 346 212V420Q330 437 299 441V261H230L278 212H299Z');
// chữ HIEUPHAN: tâm x,y, rộng w, chữ cao h; rải đều chữ cho đúng bề ngang
function chuHP(g,x,y,w,h,c='#0f1c26'){const L=[...'HIEUPHAN'],s=h/.7/100;g.save();g.translate(x-w/2,y);g.scale(s,s);g.font='800 100px "Segoe UI",Arial,sans-serif';g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle=c;const R=L.map(q=>g.measureText(q).width),d=(w/s-R.reduce((a,b)=>a+b))/7;let u=0;L.forEach((q,i)=>{g.fillText(q,u,35);u+=R[i]+d});g.restore()}
// logo đủ chữ. Mặc định chữ nằm đúng chỗ như bản gốc (trong khe dưới bên trái, to hơn chút cho dễ đọc); chu=0: chỉ hình (chỗ quá nhỏ)
function logoTH(g,x,y,D,chu=1){g.save();g.translate(x,y);g.scale(D/426,D/426);g.translate(-240,-237);g.fillStyle='#bf1a2b';g.fill(HPL_DO);g.fillStyle='#15161a';g.fill(HPL_DEN);if(chu)chuHP(g,180,421,226,28);g.restore()}
// logo xếp dọc: hình trên, HIEUPHAN to bằng bề ngang hình ở dưới; dùng khi logo nhỏ mà vẫn phải đọc được chữ. y: tâm hình
function logoDoc(g,x,y,D){logoTH(g,x,y,D,0);chuHP(g,x,y+D*.635,D,D*.145)}
const THXE=(()=>{const {shape,box,ell,fill,edge,ln,sh,mix,lum,chu,put,sp}=STK,DO='#bf1a2b',NGOC='#f8f7f3',model={};
const hai=f=>{f(1);f(-1)},guongH=H=>H.concat(H.filter(q=>q[0]>0).map(([x,y])=>[-x,y]).reverse()),doi=H=>shape(guongH(H)),da=(H,r)=>shape(guongH(H),r),trong=(g,P,f)=>{g.save();g.clip(P);f();g.restore()},pg=(L,r=.001)=>shape(L,r);
const G=(g,x0,y0,x1,y1,L)=>{const q=g.createLinearGradient(x0,y0,x1,y1);L.forEach(([p,c])=>q.addColorStop(p,c));return q};
const cong=(g,s,P,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(s*P[0],P[1]);g.bezierCurveTo(s*P[2],P[3],s*P[4],P[5],s*P[6],P[7]);g.stroke()};
const CROM=['#6f767f','#f7f9fb','#aab0b8','#ffffff','#7c838c'],VANG=['#8a6222','#fbe6a8','#c99a3e','#fff0c2','#94692a'];
const HEX=c=>/^#[0-9a-f]{6}$/i.test(c||''),VIEN='#14171c',toi=c=>lum(c)<.5;
// q: bộ màu của một xe. c: sơn; M: 5 sắc kim loại; chinh: xe chính
const kimLoai=(g,q,l)=>G(g,-1.2,-l/2,1.2,l/2,q.M.map((c,i)=>[i/4,c]));
const son=(g,c,X)=>G(g,-X,0,X,0,lum(c)>.7?[[0,sh(c,-.38)],[.09,sh(c,-.12)],[.28,sh(c,.7)],[.55,c],[.78,sh(c,.35)],[.92,sh(c,-.12)],[1,sh(c,-.42)]]:[[0,sh(c,-.58)],[.1,sh(c,-.15)],[.17,sh(c,.34)],[.24,sh(c,.05)],[.5,sh(c,.1)],[.74,sh(c,.03)],[.84,sh(c,.22)],[.92,sh(c,-.2)],[1,sh(c,-.62)]]);
const lop=(g,x,y,w,h,a,m)=>put(g,x,y,a,g=>{fill(g,box(-w/2,-h/2,w,h,.09),'#101114');fill(g,box(-w*.1,-h*.39,w*.2,h*.78,.02),m)});
const banh=(g,t,X,l,a,w,h,sau,m)=>hai(s=>{lop(g,s*X,-AXLE[t].f*l,w,h,a,m);for(const y of sau)lop(g,s*X,y*l,w,h,0,m)});
const quang=(g,x,y,r)=>{const z=g.createRadialGradient(x,y,0,x,y,r);z.addColorStop(0,'rgba(255,50,40,.9)');z.addColorStop(.45,'rgba(255,50,40,.4)');z.addColorStop(1,'rgba(255,50,40,0)');g.fillStyle=z;g.fillRect(x-r,y-r,2*r,2*r)};
const hatDo=(g,X,y)=>{if(lampBrake)hai(s=>quang(g,s*X,y,.85))}; // vẽ trước thân xe nên chỉ hắt ra sau đuôi
const hau=(g,P,q)=>{edge(g,P,toi(q.c)?q.M[1]:'#23272e',.05);fill(g,P,lampBrake?'#ff3527':'#b3121f');if(lampBrake){const b=P.b;fill(g,ell((b[0]+b[2])/2,(b[1]+b[3])/2,(b[2]-b[0])*.28,(b[3]-b[1])*.16),'#ffe9e2')}edge(g,P,'#4d090f',.016)};
const denTruoc=(g,s,L)=>{const f=pg(L.map(([x,y])=>[s*x,y]),.03);fill(g,f,'#fff3c6');edge(g,f,'#23272e',.02)};
const kinh=(g,P,kim,v=.05)=>{const [x0,y0,x1,y1]=P.b,h=y1-y0,W=x1-x0;fill(g,P,G(g,x0,y0,x1,y1,[[0,'#3a4b5f'],[.4,'#18222f'],[1,'#0c1119']]));trong(g,P,()=>{for(const [x,w,c] of [[.06,.13,'#d2e6fa3c'],[.26,.045,'#d2e6fa30']])fill(g,pg([[x0+x*W-h*.35,y1],[x0+(x+w)*W-h*.35,y1],[x0+(x+w)*W+h*.35,y0],[x0+x*W+h*.35,y0]]),c)});edge(g,P,kim,v);edge(g,P,'#0d1219',.014)};
const guong=(g,q,X,y,kim)=>hai(s=>{const m=shape([[s*X,y],[s*(X+.16),y-.04],[s*(X+.23),y+.06],[s*(X+.19),y+.15],[s*(X+.01),y+.12]]);fill(g,m,G(g,0,y-.05,0,y+.16,[[0,sh(q.c,.25)],[.5,q.c],[1,sh(q.c,-.35)]]));edge(g,m,'#1b1e24',.02);cong(g,s,[X+.04,y+.02,X+.11,y-.005,X+.16,y-.005,X+.2,y+.05],.018,kim)});
const luoi=(g,w,y,h,kim,M)=>{const R=da([[0,y],[w/2,y],[w*.43,y+h],[0,y+h]],.03);fill(g,R,'#0e1014');trong(g,R,()=>{for(let x=-w/2;x<w/2;x+=.04)ln(g,x,y-.1,x,y+h+.1,.013,M[1])});edge(g,R,kim,.026)};
const bong=(g,c,y,r)=>{const z=g.createRadialGradient(-.12,y,.05,-.12,y,r);z.addColorStop(0,toi(c)?'#ffffff42':'#ffffffb8');z.addColorStop(1,'#ffffff00');fill(g,box(-r-.2,y-r,2*r+.2,2*r),z)};
const dauDuoi=(g,l)=>{fill(g,box(-1.4,-l/2-.1,2.8,.5),G(g,0,-l/2,0,-l/2+.36,[[0,'#0508104d'],[1,'#05081000']]));fill(g,box(-1.4,l/2-.35,2.8,.45),G(g,0,l/2-.32,0,l/2+.02,[[0,'#05081000'],[1,'#05081055']]))};
const boMau=(col,o)=>{const chinh=!!(o&&o.v&&o.v.id&&laXeChinh(o.v));return chinh?{c:NGOC,M:VANG,chinh}:{c:HEX(col)?col:'#b4bbc4',M:CROM,chinh}};
const khoa=q=>(q.chinh?'*':q.c)+(lampBrake?1:0),khung=(w,l)=>[-w/2-.45,-l/2-.35,w/2+.45,l/2+1.1];

// thanh đèn ưu tiên: nháy đúng nhịp của app (beaconOn, sirenOn), quầng sáng tan dần
function denUT(g,y,w,kind,o){const on=o&&o.v&&beaconOn(o),ph=(T*(on&&sirenOn(o)?4:2.4))%1,lit=on&&ph*8%1<.7?(ph<.5?-1:1):0,M=kind=='fire'?['#ff2a2a','#ff2a2a']:['#ff2a2a','#2f6bff'];
 if(lit){const c=M[lit<0?0:1],x=lit*w/4,z=g.createRadialGradient(x,y,0,x,y,1);z.addColorStop(0,c+'d0');z.addColorStop(.4,c+'60');z.addColorStop(1,c+'00');g.fillStyle=z;g.fillRect(x-1,y-1,2,2)}
 const p=box(-w/2,y-.17,w,.34,.1);fill(g,p,'#202227');edge(g,p,'#c3c9d1',.025);hai(s=>{const c=M[s<0?0:1],q=box(s<0?-w/2+.05:.03,y-.115,w/2-.08,.23,.06);fill(g,q,lit==s?c:mix(c,'#14171c',.55));if(lit==s)fill(g,box(s<0?-w/2+.12:.1,y-.05,w/2-.22,.06,.03),'#ffffffd0')})}

/* ---- ô tô con (xe công an dùng chung dáng) ---- */
const B=doi([[0,-2.19],[.42,-2.15],[.72,-2.0],[.85,-1.66],[.875,-1.1],[.855,-.3],[.86,.6],[.875,1.3],[.84,1.8],[.7,2.08],[.4,2.17],[0,2.19]]),K=doi([[0,-1.0],[.4,-.96],[.64,-.82],[.7,-.45],[.69,.5],[.66,1.15],[.52,1.42],[0,1.5]]),N=doi([[0,-.42],[.38,-.4],[.53,-.28],[.56,.1],[.55,.65],[.48,.92],[0,.98]]);
const VAI=[.77,-1.72,.815,-.9,.79,.7,.785,1.74],TRU=[[.66,-.8,.6,-.6,.56,-.45,.5,-.3],[.6,1.3,.56,1.15,.52,1.02,.46,.88]];
function sedan(g,q,them){const t=q.c,kim=kimLoai(g,q,4.4),nep=toi(t)?'#00000080':'#1a203055',sang=toi(t)?'#ffffff3c':'#ffffffd0';
 hatDo(g,.6,2.1);guong(g,q,.84,-.72,kim);fill(g,B,son(g,t,.88));
 trong(g,B,()=>{bong(g,t,-1.6,.62);
  hai(s=>{cong(g,s,[.3,-2.02,.46,-1.7,.55,-1.3,.6,-.86],.026,nep);cong(g,s,[.33,-2.0,.49,-1.7,.58,-1.3,.63,-.86],.014,sang);
   if(q.chinh)cong(g,s,[.1,-1.96,.14,-1.6,.17,-1.3,.19,-1.0],.016,kim);else cong(g,s,[.06,-1.98,.16,-1.65,.3,-1.3,.38,-.95],.02,nep);
   cong(g,s,VAI,q.chinh?.035:.022,kim);for(const y of [-.28,.62])ln(g,s*.8,y,s*.88,y,.015,nep);for(const y of [-.1,.8])ln(g,s*.835,y,s*.835,y+.12,.022,q.M[1])});
  if(q.chinh)ln(g,0,-1.98,0,-1.02,.03,kim);cong(g,1,[-.58,1.56,-.3,1.6,.3,1.6,.58,1.56],.016,nep);dauDuoi(g,4.4);if(q.chinh)chu(g,'THẦY HIẾU',0,1.78,.175,q.M[0],{max:.84});if(them)them()});
 luoi(g,.54,-2.175,.14,kim,q.M);kinh(g,K,kim);
 hai(s=>{for(const P of TRU){cong(g,s,P,.085,sh(t,-.45));cong(g,s,P,.062,t)}ln(g,s*.56,.3,s*.69,.3,.045,'#0b0e13')});
 fill(g,N,son(g,t,.56));edge(g,N,kim,q.chinh?.04:.026);
 trong(g,B,()=>hai(s=>{const f=shape([[s*.4,-2.12],[s*.68,-2.0],[s*.81,-1.74],[s*.83,-1.56],[s*.75,-1.76],[s*.62,-1.93]]);fill(g,f,'#fff3c6');edge(g,f,'#23272e',.02);hau(g,shape([[s*.38,2.06],[s*.64,2.0],[s*.78,1.76],[s*.95,1.74],[s*.95,2.3],[s*.38,2.3]],.04),q)}));
 ln(g,-.34,2.11,.34,2.11,.022,kim);edge(g,B,VIEN,.03);if(q.chinh)logoDoc(g,0,.17,.87)}
model.car=(g,w,l,col,a,o)=>{const q=boMau(col,o);banh(g,'car',.79,l,a,.22,.64,[AXLE.car.r],q.M[2]);sp(g,'th-car'+khoa(q),khung(w,l),g=>sedan(g,q))};
model.police=(g,w,l,col,a,o)=>{const q={c:HEX(col)?col:'#eef0f4',M:CROM},k=l/4.4;banh(g,'police',.79,l,a,.22,.64,[AXLE.police.r],q.M[2]);
 sp(g,'th-ca'+khoa(q),khung(w,l),g=>{g.scale(1,k);sedan(g,q,()=>{hai(s=>fill(g,box(s*.8-.07,-1.5,.14,3.1),'#1f4fbf'));fill(g,box(-.5,-1.72,1,.34,.05),'#1f4fbf');chu(g,'CSGT',0,-1.55,.25,'#ffffff')})});denUT(g,l*.04,1.1,'police',o)};

/* ---- bán tải: logo của xe chính nằm trên nắp thùng ---- */
model.pickup=(g,w,l,col,a,o)=>{const q=boMau(col,o),t=q.c;banh(g,'pickup',.83,l,a,.28,.78,[AXLE.pickup.r],q.M[2]);
 sp(g,'th-bt'+khoa(q),khung(w,l),g=>{const kim=kimLoai(g,q,l),nep=toi(t)?'#00000080':'#1a203055',P=da([[0,-2.63],[.6,-2.6],[.84,-2.3],[.9,-1.7],[.9,2.5],[.82,2.62],[0,2.62]],.16);hatDo(g,.72,2.55);guong(g,q,.86,-1.0,kim);fill(g,P,son(g,t,.9));
  trong(g,P,()=>{bong(g,t,-1.95,.6);hai(s=>{cong(g,s,[.34,-2.5,.46,-2.1,.56,-1.7,.62,-1.3],.028,nep);cong(g,s,[.82,-2.1,.84,-.9,.835,.9,.83,2.3],q.chinh?.035:.022,kim);ln(g,s*.8,-.25,s*.92,-.25,.016,nep)});if(q.chinh)ln(g,0,-2.45,0,-1.42,.03,kim);dauDuoi(g,l)});
  luoi(g,.72,-2.61,.15,kim,q.M);kinh(g,doi([[0,-1.36],[.5,-1.32],[.72,-1.12],[.75,-.6],[.74,.2],[.66,.52],[0,.56]]),kim);
  const n=da([[0,-.82],[.54,-.8],[.58,.24],[0,.26]],.12),T_=box(-.74,.72,1.48,1.72,.08);hai(s=>{cong(g,s,[.7,-1.14,.65,-1,.6,-.86,.55,-.72],.062,t);cong(g,s,[.66,.46,.62,.38,.58,.28,.54,.18],.062,t)});fill(g,n,son(g,t,.58));edge(g,n,kim,q.chinh?.04:.026);
  if(q.chinh){fill(g,T_,son(g,NGOC,.74));edge(g,T_,kim,.045);logoDoc(g,0,1.42,1.2)}else{fill(g,T_,'#23262c');for(let i=-4;i<=4;i++)ln(g,i*.155,.82,i*.155,2.34,.03,'#3b4048');edge(g,T_,kim,.03)}
  trong(g,P,()=>hai(s=>{denTruoc(g,s,[[.5,-2.58],[.78,-2.42],[.88,-2.05],[.8,-2.1],[.68,-2.36],[.5,-2.45]]);hau(g,box(s*.76-.13,2.4,.26,.2,.03),q)}));edge(g,P,VIEN,.03)})};

/* ---- xe thùng: cabin, thùng, bảng tên dùng chung ---- */
function cabin(g,q,X,y0,h,kim){const t=q.c,P=da([[0,y0],[X-.26,y0],[X,y0+.3],[X,y0+h],[0,y0+h]],.16);
 hai(s=>{ln(g,s*(X-.05),y0+.5,s*(X+.2),y0+.42,.045,'#17191e');const m=box(s*(X+.22)-.07,y0+.26,.14,.38,.05);fill(g,m,q.chinh?t:'#1d2026');edge(g,m,kim,.018)});fill(g,P,son(g,t,X));
 trong(g,P,()=>{fill(g,box(-X,y0,2*X,.3),G(g,0,y0,0,y0+.3,[[0,'#0508104d'],[1,'#05081000']]));hai(s=>ln(g,s*(X-.09),y0+.5,s*(X-.09),y0+h,.028,kim))});kinh(g,da([[0,y0+.16],[X*.62,y0+.2],[X*.86,y0+.36],[X*.78,y0+.74],[0,y0+.7]],.05),kim,.035);
 const n=box(-X*.76,y0+.84,X*1.52,h-1.0,.12);fill(g,n,son(g,sh(t,.06),X*.76));edge(g,n,kim,q.chinh?.035:.022);trong(g,P,()=>hai(s=>denTruoc(g,s,[[X*.58,y0],[X+.1,y0],[X+.1,y0+.4],[X-.1,y0+.34],[X*.58,y0+.12]])));edge(g,P,VIEN,.032)}
const bang=(g,y,D,w,q)=>{logoTH(g,0,y,D);chu(g,'THẦY HIẾU',0,y+D/2+w*.2,w*.2,q.M[0],{max:w*.84});chu(g,'DẠY LÁI XE',0,y+D/2+w*.37,w*.125,DO,{max:w*.8})}; // chỉ gọi cho xe chính
function thung(g,X,y0,y1,c,kim){const P=box(-X,y0,2*X,y1-y0,.09),s=toi(c)?'#00000055':'#1a203030',n=Math.round((y1-y0)/.85);fill(g,P,son(g,c,X));for(let i=1;i<n;i++)ln(g,-X+.12,y0+(y1-y0)*i/n,X-.12,y0+(y1-y0)*i/n,.028,s);hai(k=>ln(g,k*(X-.1),y0+.14,k*(X-.1),y1-.14,.034,kim));edge(g,P,VIEN,.032);return P}
model.truck=(g,w,l,col,a,o)=>{const q=boMau(col,o);banh(g,'truck',1.02,l,a,.34,.84,[AXLE.truck.r-.065,AXLE.truck.r+.065],q.M[2]);
 sp(g,'th-tai'+khoa(q),khung(w,l),g=>{const kim=kimLoai(g,q,l);hatDo(g,.85,3.4);fill(g,box(-.6,-1.9,1.2,.6),'#23262c');cabin(g,q,1.1,-3.5,1.8,kim);thung(g,1.14,-1.58,3.48,q.chinh?NGOC:'#e3e6ea',kim);if(q.chinh)bang(g,.45,1.75,2.2,q);hai(s=>hau(g,box(s*.86-.2,3.31,.4,.13,.03),q))})};
model.bus=(g,w,l,col,a,o)=>{const q=boMau(col,o),t=q.c;banh(g,'bus',1.08,l,a,.34,.94,[AXLE.bus.r],q.M[2]);
 sp(g,'th-buyt'+khoa(q),khung(w,l),g=>{const kim=kimLoai(g,q,l),P=da([[0,-4.47],[.86,-4.47],[1.16,-4.1],[1.17,4.2],[1.02,4.47],[0,4.47]],.16),n=box(-.84,-3.2,1.68,7.1,.2);hatDo(g,.9,4.4);
  hai(s=>{ln(g,s*1.05,-4.05,s*1.33,-4.22,.05,'#17191e');const m=box(s*1.36-.07,-4.5,.14,.42,.05);fill(g,m,q.chinh?t:'#1d2026');edge(g,m,kim,.018)});fill(g,P,son(g,t,1.17));trong(g,P,()=>dauDuoi(g,l));
  kinh(g,da([[0,-4.32],[.72,-4.28],[1.0,-4.02],[.92,-3.62],[0,-3.66]],.05),kim,.035);hai(s=>{for(let i=0;i<7;i++)fill(g,box(s*1.07-.05,-3.35+i*1.02,.1,.9,.03),'#16202c');ln(g,s*.97,-3.4,s*.97,4.1,.034,kim)});fill(g,n,son(g,sh(t,.1),.84));edge(g,n,kim,q.chinh?.04:.024);
  if(q.chinh)bang(g,-.2,1.45,1.62,q);for(const y of q.chinh?[-2.45,2.95]:[-2.1,2.2]){const m=box(-.46,y-.45,.92,.9,.1);fill(g,m,q.chinh?'#e9e4d6':sh(t,-.14));edge(g,m,kim,.02);for(let i=-2;i<=2;i++)ln(g,-.3,y+i*.14,.3,y+i*.14,.03,'#2a2e3560')}fill(g,box(-.75,4.12,1.5,.17,.04),'#16202c');
  trong(g,P,()=>hai(s=>{denTruoc(g,s,[[.62,-4.5],[1.2,-4.5],[1.2,-3.98],[1.06,-4.12],[.62,-4.36]]);hau(g,box(s*.93-.2,4.28,.42,.15,.03),q)}));edge(g,P,VIEN,.034)})};
/* ---- container: đầu kéo (Âu hoặc Mỹ) và rơ-moóc xoay theo khớp ---- */
function dauMy(g,q,kim){const t=q.c,m=da([[0,-3.08],[.66,-3.06],[.84,-2.8],[.95,-1.15],[0,-1.15]],.1),c=box(-1.12,-1.3,2.24,1.35,.14),n=box(-.86,-.72,1.72,.64,.1);
 hai(s=>{const v=box(s*.97-.19,-2.7,.38,1.25,.16);fill(g,v,son(g,t,1.2));edge(g,v,VIEN,.026);fill(g,box(s*.97-.12,-2.76,.24,.16,.05),'#fff3c6');fill(g,ell(s*1.16,-.2,.13),q.M[1]);fill(g,ell(s*1.16,-.2,.065),'#17191e')});
 fill(g,m,son(g,t,.95));trong(g,m,()=>{bong(g,t,-2.2,.7);ln(g,0,-2.9,0,-1.2,.03,kim)});luoi(g,1.0,-3.07,.17,kim,q.M);edge(g,m,VIEN,.03);
 fill(g,c,son(g,t,1.12));kinh(g,da([[0,-1.3],[.95,-1.16],[.86,-.8],[0,-.9]],.04),kim,.035);fill(g,n,son(g,sh(t,.06),.86));edge(g,n,kim,.026);edge(g,c,VIEN,.03)}
model.container=(g,w,l,col,a,o)=>{const q=boMau(col,o),v=o&&o.v,D=contDim(v),us=v&&v.cab=='us',cm=q.chinh?NGOC:v&&HEX(v.boxColor)?v.boxColor:'#b8442f',y0=-FRONT,y1=D.len-FRONT-.08;banh(g,'container',1.03,l,a,.4,.94,[AXLE.container.r-.09,AXLE.container.r+.09],q.M[2]);
 sp(g,'th-dk'+khoa(q)+(us?1:0),[-1.75,-3.4,1.75,3.2],g=>{const kim=kimLoai(g,q,l);fill(g,box(-.5,-1,1,3.9,.06),'#2b2f36');fill(g,ell(0,KP,.5),'#15171b');edge(g,ell(0,KP,.5),q.M[2],.03);us?dauMy(g,q,kim):cabin(g,q,1.16,-3.08,2.3,kim)});
 put(g,0,KP,bendOf(o),g=>{hai(s=>{for(const k of D.axles)lop(g,s*1.06,D.axle+k,.42,.94,0,q.M[2])});
  sp(g,'th-rm'+khoa(q)+cm+D.len,[-1.9,y0-.2,1.9,y1+1],g=>{const kim=G(g,-1.2,y0,1.2,y1,q.M.map((c,i)=>[i/4,c]));hatDo(g,.95,y1);thung(g,1.22,y0,y1,cm,kim);hai(s=>{for(const y of [y0+.02,y1-.24])fill(g,box(s*1.1-.11,y,.22,.22,.03),q.M[1])});ln(g,0,y1-.5,0,y1-.05,.03,'#0000004d');if(q.chinh)bang(g,(y0+y1)/2-.5,1.85,2.3,q);hai(s=>hau(g,box(s*.86-.2,y1-.16,.4,.13,.03),q))})})};
/* ---- xe ưu tiên, quân sự: giữ màu nhận diện, không logo ---- */
model.fire=(g,w,l,col,a,o)=>{const q={c:HEX(col)?col:'#d52b2b',M:CROM};banh(g,'fire',1.06,l,a,.36,.9,[AXLE.fire.r-.06,AXLE.fire.r+.06],q.M[2]);
 sp(g,'th-ch'+khoa(q),khung(w,l),g=>{const kim=kimLoai(g,q,l);hatDo(g,.88,4.1);fill(g,box(-.6,-2.5,1.2,.6),'#23262c');cabin(g,q,1.14,-4.2,2.0,kim);thung(g,1.17,-2.08,4.18,q.c,kim);hai(s=>{fill(g,box(s*.98-.06,-1.9,.12,5.8,.03),'#f4d35e');for(let i=0;i<4;i++)fill(g,box(s*.76-.11,-1.75+i*1.42,.22,1.2,.04),'#c9ced6')});
  for(const x of [-.26,.26]){ln(g,x,-2.3,x,3.7,.13,'#5c636d');ln(g,x,-2.3,x,3.7,.075,'#f1f4f7')}for(let y=-2.1;y<3.6;y+=.38)ln(g,-.26,y,.26,y,.06,'#d5dae0');fill(g,ell(0,3.6,.3),'#e9ecef');edge(g,ell(0,3.6,.3),'#5c636d',.04);hai(s=>hau(g,box(s*.88-.2,4.0,.4,.14,.03),q))});denUT(g,-l*.36,1.62,'fire',o)};
model.ambulance=(g,w,l,col,a,o)=>{const q={c:HEX(col)?col:'#f4f6f8',M:CROM};banh(g,'ambulance',.87,l,a,.28,.74,[AXLE.ambulance.r],q.M[2]);
 sp(g,'th-ct'+khoa(q),khung(w,l),g=>{const kim=kimLoai(g,q,l),R='#d52b2b',P=da([[0,-2.68],[.52,-2.66],[.82,-2.3],[.95,-1.7],[.95,2.6],[.86,2.68],[0,2.68]],.14),n=box(-.74,-1.28,1.48,3.75,.16);hatDo(g,.74,2.6);guong(g,q,.9,-1.75,kim);fill(g,P,son(g,q.c,.95));
  trong(g,P,()=>{bong(g,q.c,-2.3,.4);dauDuoi(g,l);hai(s=>fill(g,box(s*.88-.07,-1.5,.14,3.9),R))});luoi(g,.6,-2.66,.12,kim,q.M);kinh(g,da([[0,-2.2],[.56,-2.12],[.8,-1.85],[.72,-1.42],[0,-1.46]],.06),kim,.035);
  fill(g,n,son(g,'#ffffff',.74));edge(g,n,kim,.028);fill(g,box(-.15,.2,.3,1.15,.04),R);fill(g,box(-.575,.625,1.15,.3,.04),R);
  trong(g,P,()=>hai(s=>{denTruoc(g,s,[[.46,-2.64],[.76,-2.42],[.88,-2.05],[.78,-2.12],[.66,-2.38],[.46,-2.5]]);hau(g,box(s*.78-.12,2.46,.24,.17,.03),q)}));edge(g,P,VIEN,.03)});denUT(g,-.95,1.3,'ambulance',o)};
model.army=(g,w,l,col,a,o)=>{const q={c:HEX(col)?col:'#4f5d3a',M:['#3a3f34','#8b927c','#5d6451','#a3aa93','#42483a']},t=q.c;banh(g,'army',1.02,l,a,.38,.9,[AXLE.army.r-.07,AXLE.army.r+.07],'#4c5243');
 sp(g,'th-qs'+khoa(q),khung(w,l),g=>{const kim=kimLoai(g,q,l);hatDo(g,.85,3.3);fill(g,box(-.6,-1.8,1.2,.6),'#23262c');cabin(g,q,1.08,-3.4,1.8,kim);fill(g,ell(0,-2.05,.34),'#23271e');fill(g,ell(0,-2.05,.15),'#6b7259');const P=thung(g,1.12,-1.5,3.38,t,kim);
  trong(g,P,()=>{for(let y=-1.1;y<3.3;y+=.9){fill(g,box(-1.2,y,2.4,.12),'#ffffff16');fill(g,box(-1.2,y+.12,2.4,.1),'#00000030')}});
  fill(g,ell(0,1,.62),'#c62833');fill(g,shape([...Array(10)].map((_,i)=>{const k=-Math.PI/2+i*Math.PI/5,r=i%2?.2:.48;return[Math.cos(k)*r,1+Math.sin(k)*r]}),0),'#ffd435');hai(s=>hau(g,box(s*.84-.2,3.2,.4,.13,.03),q))});if(o&&o.v&&o.v.prio)denUT(g,-2.55,1.4,'police',o)};

/* ---- hai bánh, người: logo của xe chính nằm trên mũ bảo hiểm ---- */
const DA='#e8b48f',tron=(g,y,r,L)=>{const z=g.createRadialGradient(-r*.35,y-r*.4,r*.05,0,y,r*1.15);L.forEach(([p,c])=>z.addColorStop(p,c));return z};
function mu(g,y,r,kieu,q){
 if(kieu=='nonla'){const p=ell(0,y,r*1.35);fill(g,p,tron(g,y,r*1.3,[[0,'#fdf0c8'],[1,'#c9a75c']]));for(const k of [.95,.55])edge(g,ell(0,y,r*k),'#a98f5788',.014);edge(g,p,'#7d6430',.022);return}
 if(kieu=='adult'||kieu=='child'){fill(g,ell(0,y-r*.2,r*.92),DA);fill(g,ell(0,y+r*.08,r),tron(g,y,r,[[0,'#6b5444'],[1,'#2a2320']]));return}
 const p=ell(0,y,r,r*1.06);fill(g,p,tron(g,y,r,[[0,'#ffffff'],[.6,'#f1f2f4'],[1,'#a9afb8']]));if(q.chinh)logoTH(g,0,y+r*.06,r*1.62,0);else{trong(g,p,()=>fill(g,box(-r,y-r*1.2,2*r,r*.62),'#16202c'));ln(g,0,y-r*.5,0,y+r*.9,r*.18,q.ao)}edge(g,p,q.chinh?'#b98a34':'#4d535c',.026)}
const tay=(g,x,y,X,Y,w,c)=>{ln(g,x,y,X,Y,w+.03,'#15181d');ln(g,x,y,X,Y,w,c);fill(g,ell(X,Y,w*.55),DA)},vaiNg=(g,y,a,b,c)=>{const p=ell(0,y,a,b);fill(g,p,G(g,-a,0,a,0,[[0,sh(c,-.4)],[.35,sh(c,.22)],[1,sh(c,-.42)]]));edge(g,p,'#15181d',.024)};
const KEMAO='#f3efe4',aoNg=q=>q.chinh?KEMAO:lum(q.c)>.62||lum(q.c)<.16?'#48566f':mix(q.c,'#33405c',.55);
model.moto=(g,w,l,col,a,o)=>{const q=boMau(col,o),u=Math.round(a/.06)*.06;q.ao=aoNg(q);
 sp(g,'th-xm'+khoa(q)+u.toFixed(2),[-.75,-1.35,.75,1.5],g=>{const kim=kimLoai(g,q,2),t=q.c,F=-AXLE.moto.f*l,R=AXLE.moto.r*l;if(lampBrake)quang(g,0,.92,.45);
  lop(g,0,R,.17,.6,0,q.M[2]);lop(g,0,F,.16,.62,u,q.M[2]);const P=doi([[0,-.5],[.15,-.4],[.2,-.1],[.17,.12],[.25,.42],[.2,.72],[0,.84]]),d=box(-.1,.72,.2,.1,.04);fill(g,P,son(g,t,.25));trong(g,P,()=>hai(s=>cong(g,s,[.15,.2,.2,.4,.17,.6,.08,.76],.022,kim)));edge(g,P,VIEN,.026);fill(g,box(-.12,.22,.24,.42,.1),'#1b1d22');edge(g,d,q.M[1],.03);fill(g,d,lampBrake?'#ff3527':'#b3121f');
  put(g,0,F,u,g=>{ln(g,-.45,.2,.45,.2,.06,'#23262d');hai(s=>{ln(g,s*.33,.2,s*.48,.2,.1,'#101114');ln(g,s*.37,.17,s*.45,.02,.026,'#2b2f36');const m=ell(s*.46,-.01,.085,.055);fill(g,m,q.chinh?t:'#1b1d22');edge(g,m,kim,.018)});const m=doi([[0,-.26],[.1,-.19],[.17,.02],[.14,.16],[0,.2]]);fill(g,m,son(g,t,.17));edge(g,m,VIEN,.024);fill(g,ell(0,-.13,.085,.05),'#fff3c6');ln(g,0,-.04,0,.14,.022,kim)});
  const C=Math.cos(u),Z=Math.sin(u);hai(s=>tay(g,s*.26,.13,s*.38*C-.2*Z,F+s*.38*Z+.2*C,.1,q.ao));vaiNg(g,.2,.34,.2,q.ao);mu(g,.1,.225,'helmet',q)})};
model.bike=(g,w,l,col,a,o)=>{const q=boMau(col,o),st=o&&o.v&&o.v.style||'helmet',di=o&&o.sp>.08,n=di?Math.round(Math.sin(((o.s)||0)/3.2*Math.PI*2)*5)/5:.35,u=Math.round(a/.08)*.08;q.ao=q.chinh?KEMAO:st=='child'?'#d7574b':'#3d7e8c';
 sp(g,`th-xd${khoa(q)}${st}${n}${u.toFixed(2)}`,[-.6,-1.1,.6,1.05],g=>{const R=AXLE.bike.r*l,F=-AXLE.bike.f*l,kim=kimLoai(g,q,1.8);lop(g,0,R,.085,.64,0,q.M[2]);lop(g,0,F,.085,.64,u,q.M[2]);ln(g,0,R,0,F+.2,.085,'#15181d');ln(g,0,R,0,F+.2,.055,q.c);
  hai(s=>{tay(g,s*.09,.2,s*.18,.12+s*n*.17,.1,'#33405c');fill(g,ell(s*.18,.07+s*n*.17,.065,.1),'#1b1d22')});fill(g,box(-.08,.22,.16,.28,.07),'#1b1d22');put(g,0,F,u,g=>{ln(g,-.32,.18,.32,.18,.05,kim);hai(s=>ln(g,s*.24,.18,s*.34,.18,.085,'#101114'))});
  const C=Math.cos(u),Z=Math.sin(u);hai(s=>tay(g,s*.2,.1,s*.29*C-.18*Z,F+s*.29*Z+.18*C,.08,q.ao));vaiNg(g,.15,.27,.17,q.ao);mu(g,.04,.165,st,q)})};
model.ped=(g,w,l,col,a,o)=>{const q=boMau(col,o),st=o&&o.v&&o.v.style||'adult',k=st=='child'?.95:1.28,n=o&&o.sp>.08?Math.round(Math.sin(((o.s)||0)/1.3*Math.PI*2)*6)/6:0;q.ao=q.chinh?KEMAO:q.c;
 sp(g,`th-ng${khoa(q)}${st}${n.toFixed(2)}`,[-.7,-.7,.7,.7],g=>{g.scale(k,k);hai(s=>{const y=-s*n*.28;ln(g,s*.1,0,s*.1,y,.14,'#2f3a52');fill(g,ell(s*.1,y-.06,.08,.13),'#1b1d22')});hai(s=>tay(g,s*.23,0,s*.32,s*n*.21,.095,sh(q.ao,-.12)));vaiNg(g,.01,.3,.175,q.ao);if(st=='child')fill(g,box(-.15,.06,.3,.22,.07),'#e0912f');mu(g,-.02,.17,st,{...q,chinh:false})})};
/* ---- vị trí mắt đèn xi nhan: [nửa bề ngang, y đầu, y đuôi] ---- */
const XN={car:[.8,-1.72,1.84],police:[.8,-1.84,1.96],pickup:[.84,-2.2,2.36],truck:[1.04,-3.2,3.25],bus:[1.1,-4.05,4.15],fire:[1.06,-3.88,3.95],army:[1.03,-3.1,3.15],ambulance:[.88,-2.15,2.36],container:[1.08,-2.78,0]};
return{model,XN}})();
STYLES.ngoctrai.model=THXE.model; // để ảnh xem trước của kiểu này cũng có xe ngọc trai
for(const t of Object.keys(THXE.model)){const f=MODEL[t];MODEL[t]=(g,...a)=>thOn()&&styleCtx(g)?THXE.model[t](g,...a):f(g,...a)}
{const f=drawBlinkLamp;drawBlinkLamp=function(g,o,sx,x,y,k,narrow){if(!thOn()||!styleCtx(g))return f(g,o,sx,x,y,k,narrow);const P=THXE.XN[o.v.type],c=Math.sqrt(k),{ell,fill,edge}=STK;
 if(!narrow&&P&&!(o.v.type=='container'&&y>0)){x=sx*P[0];y=y<0?P[1]:P[2]} // đuôi rơ-moóc: giữ vị trí app đã tính theo góc gập
 const r=(narrow?.4:.8)*c,z=g.createRadialGradient(x,y,0,x,y,r);z.addColorStop(0,'rgba(255,176,32,.95)');z.addColorStop(.35,'rgba(255,170,20,.45)');z.addColorStop(1,'rgba(255,170,20,0)');g.fillStyle=z;g.fillRect(x-r,y-r,2*r,2*r);
 const e=narrow?ell(x,y,.075,.055):ell(x,y,.085,.16);fill(g,e,'#ffb01f');edge(g,e,'#7a4700',.018);fill(g,narrow?ell(x,y,.035,.025):ell(x,y,.035,.08),'#fff3c4')}}
{const f=drawDoors;drawDoors=function(g,...a){return thOn()&&styleCtx(g)?STYLE_GOC.drawDoors(g,...a):f(g,...a)}}
{const f=drawFallen;drawFallen=function(g,...a){return thOn()&&styleCtx(g)?STYLE_GOC.drawFallen(g,...a):f(g,...a)}}
/* ---- nhãn góc trái video: dưới thanh tiến độ, trên thẻ mẹo. Có tiêu đề thì nằm ngay dưới tiêu đề; chạm khung phóng to thì nhường chỗ ---- */
const SDT_TH='0945 614 614'; // số điện thoại Thầy Hiếu: chỉ ở nhãn góc video và tựa đề mở đầu, KHÔNG ghi lên xe (người dùng, 20/12/2026)
// mẫu 1 "Dải số đỏ" (người dùng chọn 20/12/2026 trong 5 mẫu ở deliverables/mau_nhan_sdt/). Vẽ trong khung 430 × 150 rồi thu còn 95% để không chạm thẻ mẹo
const TEL_TH=new Path2D('M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z');
function nhanTH(g,W,H){if(!thOn()||VIEW().nhanTH=='off')return;const {box,ell,fill}=STK,k=Math.min(W,H)/1080,z=.95,w=430,h=150,t=popRects.find(q=>q.title),x=36,y=Math.max(108,t?(t.box[1]+t.box[3])/k+20:0),R=[x*k,y*k,(x+w*z)*k,(y+h*z)*k];
 if(popRects.some(q=>q.zoom&&q.box&&q.box[0]<R[2]&&q.box[0]+q.box[2]>R[0]&&q.box[1]<R[3]&&q.box[1]+q.box[3]>R[1]))return;
 const viet=(s,X,Y,co,dam,mau,ls)=>{g.font=`${dam} ${co}px "Segoe UI",Arial,sans-serif`;g.letterSpacing=ls+'px';g.fillStyle=mau;g.fillText(s,X,Y)},p=box(0,0,w,h,24);
 g.save();g.setTransform(k*z,0,0,k*z,x*k,y*k);g.textAlign='left';g.textBaseline='alphabetic';
 g.save();g.shadowColor='#00000066';g.shadowBlur=14*k;g.shadowOffsetY=4*k;fill(g,p,'#101218');g.restore();
 g.save();g.clip(p);fill(g,box(0,94,w,56,0),'#bf1a2b');g.restore();
 fill(g,ell(54,47,39),'#ffffff');logoTH(g,54,47,65);viet('THẦY HIẾU',108,49,42,800,'#ffffff',0);viet('DẠY LÁI XE',110,79,21,600,'#c9ced6',4.2);
 g.save();g.translate(58,105);g.scale(34/24,34/24);g.fillStyle='#ffffff';g.fill(TEL_TH);g.restore();viet(SDT_TH,104,136,40,800,'#ffffff',1);g.letterSpacing='0px';g.restore()}
{const f=drawHud;drawHud=function(g,W,H){const r=f.apply(this,arguments);nhanTH(g,W,H);return r}}
// người dùng chốt: kênh Thầy Hiếu không có camera phạt nguội (khung quay, REC, khung bám xe, chấm đỏ, dòng ĐÃ GHI HÌNH, chớp và tiếng chụp)
{const f=drawCamFx;drawCamFx=function(...a){if(!thOn())return f(...a)}}
{const f=playCamSound;playCamSound=function(...a){if(!thOn())return f(...a)}}
/* ---- bảng đào tạo: hiện cùng thẻ tổng kết cuối video (thẻ nền đen, cùng điều kiện với mayHet), ở khoảng trống giữa thẻ và bảng KẾT QUẢ ----
 Mẫu 2 "Cột đỏ trái" (người dùng chọn 20/12/2026 trong 10 mẫu ở deliverables/mau_dao_tao/). Vẽ trong khung 1000 × 400. Không đủ chỗ thì thu tới 70%, chật hơn nữa thì không vẽ. Ẩn: S.view.dtTH 'off' */
const DT_TH={hang:'A1 – A – B – C',y:['Lịch học linh hoạt','Học phí minh bạch – không phát sinh','Đội ngũ giáo viên kinh nghiệm','Xe đời mới – sân tập đạt chuẩn','Hỗ trợ hồ sơ đến khi nhận bằng']};
const CK_TH=new Path2D('M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z');
function bangDT(g){const {box,ell,fill}=STK,DO='#bf1a2b',DEN='#101218',p=box(0,0,1000,400,28),t=(s,x,y,co,dam,mau,max,giua)=>{g.textAlign=giua?'center':'left';g.fillStyle=mau;do g.font=`${dam} ${co}px "Segoe UI",Arial,sans-serif`;while(g.measureText(s).width>max&&--co>12);g.fillText(s,x,y)};
 g.save();g.textBaseline='alphabetic';g.letterSpacing='0px';g.save();g.shadowColor='#00000066';g.shadowBlur=16;g.shadowOffsetY=5;fill(g,p,'#ffffff');g.restore();g.save();g.clip(p);fill(g,box(0,0,316,400,0),DO);g.restore();
 fill(g,ell(158,100,72),'#ffffff');logoTH(g,158,100,119.5);t('THẦY HIẾU',158,232,48,800,'#ffffff',280,1);t('ĐÀO TẠO LÁI XE',158,280,34,700,'#ffffff',276,1);fill(g,box(38,310,240,58,29),'#ffffff');t('Bổ túc tay lái',158,350,31,800,DO,216,1);
 t('HẠNG',350,74,28,800,'#5c626c',96);t(DT_TH.hang,452,78,54,800,DEN,514);fill(g,box(350,108,616,3,1),'#dcdfe4');
 const co=Math.min(34,...DT_TH.y.map(s=>{g.font='700 34px "Segoe UI",Arial,sans-serif';return Math.floor(34*562/g.measureText(s).width)})),n=DT_TH.y.length,d=Math.min(68,224/(n-1)); // mọi dòng cùng một cỡ chữ, 4 hay 5 dòng đều vừa
 DT_TH.y.forEach((s,i)=>{const y=255+(i-(n-1)/2)*d;fill(g,ell(370,y,20),DO);g.save();g.translate(355.5,y-14.5);g.scale(29/24,29/24);g.fillStyle='#ffffff';g.fill(CK_TH);g.restore();t(s,406,y+co*.35,co,700,DEN,570)});g.restore()}
// thẻ tổng kết: thẻ nền đen hiện sau cùng
function theCuoi(){let p=null,t=-1;for(const q of S.popups||[]){if(!q.on)continue;const a=q.atEnd?1e9:+q.t;if(a>=t){t=a;p=q}}return p&&(p.atEnd||p.theme=='dark')?p:null}
// mép trên bảng KẾT QUẢ nếu nó nằm dưới; công thức như drawScore (style_dongho_chu.js), kể cả khi dải LUẬT đẩy lên
function dtDay(W,H){const s=S.score,k=Math.min(W,H)/1080;if(kqAn()||!s||!s.on||!(s.items||[]).length||s.pos!='bottom')return 0;const q=k*clamp(+s.size||1,.5,1.6),bh=190*q+(s.title?96*q:0)+40*q;return clamp(H-bh-120*k+((+s.dy||0)+luatScoreDy(H))*H/100,4,Math.max(4,H-bh-4))}
function dtVe(g,p,W,H,age,left){if(g!==og||!thOn()||VIEW().dtTH=='off')return;const c=theCuoi(),r=popRects.find(q=>q.id==p.id&&q.box);if(!c||c.id!=p.id||!r)return;
 const k=Math.min(W,H)/1080,y0=r.box[1]+r.box[3],ho=12*k,vua=d=>Math.min(1,(d-y0-2*ho)/(400*k));let day=dtDay(W,H);if(!day){day=H-446*k;if(vua(day)<1)day=H-120*k}const z=vua(day);if(z<.7)return;
 const e=u=>1-Math.pow(1-clamp(u,0,1),3),al=Math.min(e((age-.35)/.35),e(left/.25));if(al<=0)return;
 g.save();g.globalAlpha=al;g.translate((W-1000*k*z)/2,y0+(day-y0-400*k*z)/2+(1-al)*60*k);g.scale(k*z,k*z);bangDT(g);g.restore()}
{const f=popCard;popCard=function(g,p,W,H,k,age,left,...a){const r=f(g,kenhThe(p),W,H,k,age,left,...a);dtVe(g,p,W,H,age,left);return r}}
{const f=drawScore;drawScore=function(...a){if(!kqAn())return f(...a)}}
{const f=drawTitle;drawTitle=function(...a){const t=S.title,c=kenhChu(t);if(c===t)return f(...a);S.title=c;try{return f(...a)}finally{S.title=t}}}
/* chuyển cảnh: không hiện thẻ "TRƯỜNG HỢP n" giữa màn tối (người dùng chốt 19/12/2026); màn tối và các thẻ khác giữ nguyên, "LUẬT NÓI GÌ?" thành "THẦY DẶN" */
{const f0=cutFade;cutFade=function(){const r=f0.apply(this,arguments);return thOn()&&/^\s*TRƯỜNG HỢP(?!\p{L})/iu.test(String(r.lab||'').normalize('NFC'))?{...r,la:0,lab:''}:r&&r.lab?{...r,lab:thayDan(r.lab)}:r}}
/* ---- ô chọn ---- */
const kieuAnh={};
function kieuThumb(k){const id=[k,S.view&&S.view.style,styleTH].join();if(kieuAnh[id])return kieuAnh[id];const c=document.createElement('canvas');c.width=300;c.height=170;const g=c.getContext('2d'),keep=lampBrake,m=S.vehicles.find(v=>v.id==S.mainId);kieuXeEp=k;lampBrake=false;
 try{styleSync();g.setTransform(22,0,0,22,0,0);g.fillStyle=styleC('ground');g.fillRect(0,0,14,8);g.fillStyle=styleC('side');g.fillRect(5.5,0,1,8);g.fillStyle=ASPHALT;g.fillRect(6.5,0,8,8);line(g,6.8,0,6.8,8,.13,WH);line(g,10.1,0,10.1,8,.14,WH,[1.5,1.2]);drawObj(g,{id:'d',k:'house',x:2.5,y:3.3,r:0});STK.put(g,4.6,6.5,0,g=>drawObj(g,{id:'t',k:'tree',x:0,y:0,r:0}),.6);const ve=(t,x,y,col,v)=>{g.save();g.translate(x,y);MODEL[t](g,TYPES[t].w,TYPES[t].l,col,0,{v:v||{type:t,color:col},sp:0});g.restore()};
  ve('car',8.4,3.9,'#fffdf6',m&&m.type=='car'?m:{type:'car',color:'#fffdf6',skin:'song'});ve('car',11.8,3.1,'#3770d4')}
 finally{kieuXeEp=null;lampBrake=keep}const u=c.toDataURL();if(m&&m.type=='car')kieuAnh[id]=u;return u}
function kieuPanel(){const cur=kieuXe(),V=VIEW();if(!V.nhanTH)V.nhanTH='on';if(!V.dtTH)V.dtTH='on';if(!V.kqTH)V.kqTH='off';return sec('kieuxe','📺 Kênh: '+KIEUXE[cur][0],`<div class="styles">${Object.entries(KIEUXE).map(([k,[n,m]])=>btn(`<img src="${kieuThumb(k)}" alt=""><b>${n}</b><span>${m}</span>`,()=>setKieuXe(k),k==cur?'on':'')).join('')}</div>`
 +(cur=='thayhieu'?select('Nhãn logo + THẦY HIẾU DẠY LÁI XE trên video',V,'nhanTH',{on:'Hiện',off:'Ẩn'},soft)+select('Bảng đào tạo lái xe cùng thẻ tổng kết cuối video',V,'dtTH',{on:'Hiện',off:'Ẩn'},soft)+select('Bảng KẾT QUẢ (SAI / ĐÚNG) cuối video',V,'kqTH',{off:'Ẩn',on:'Hiện'},soft):'')+'<small>Giống nút Chính / Thầy Hiếu trên thanh công cụ. Đổi kênh thì bản đồ, cảnh vật, xe, thẻ mẹo, tựa đề mở đầu, nhãn góc video và tên file xuất đổi theo. Hai kênh dùng chung file cảnh; app nhớ kênh bạn chọn lần cuối.</small>')}
/* nút chuyển trên thanh công cụ: dựng một lần, ui() gọi kenhNut() để tô nút đang chọn */
function kenhNut(){const h=$('#bKenh');if(!h.childElementCount){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#fff';g.fill(STK.ell(32,32,32));logoTH(g,32,32,54,0);const A={chinh:LOGO_LC,thayhieu:c.toDataURL()};
  for(const k in KIEUXE){const b=document.createElement('button'),i=new Image();b.dataset.kenh=k;b.title='Chuyển sang kênh '+KIEUXE[k][0]+': bản đồ, xe, thẻ mẹo, tựa đề mở đầu, nhãn video đổi theo';i.src=A[k];i.alt='';b.append(i,KIEUXE[k][0]);b.onclick=()=>{setKieuXe(k);b.blur()};h.append(b)}}
 for(const b of h.children){const on=b.dataset.kenh==kenhNay;b.className=on?'on':'';b.setAttribute('aria-pressed',on)}}
