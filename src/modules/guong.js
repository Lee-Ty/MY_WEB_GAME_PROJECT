/* ---------- nhìn ra phía sau như thật: gương chiếu hậu, camera lùi (14/12/2026) ----------
 Khung phóng to có z.nhin thì không phóng to cảnh nhìn từ trên xuống nữa mà vẽ cảnh phía sau nhìn từ XE CHÍNH, phối cảnh theo vị trí thật của xe, nhà, cây, đường.
 z.nhin: '' (phóng to như cũ) | 'trai', 'phai': gương cửa | 'trong': gương trong xe | 'cam': màn hình camera lùi. z.target: xe cần chú ý.
 Người dùng chọn 3 mẫu A, B, C (deliverables/mau_guong/), yêu cầu đúng ngữ cảnh, đủ và không rối. Xe phải hiện LIỀN MẠCH như thật: từ xa mờ dần vào, lớn dần, rồi trượt hẳn ra mép khung; không giới hạn số xe (giới hạn làm xe hiện rồi tắt vô cớ).
 z.them: [id…] các xe khác cần chú ý cùng z.target, khung tự nhấn chiếc gần nhất chưa qua, lần lượt theo thứ tự tới. Ngữ cảnh: mở cửa, chuyển làn, rẽ → gương cửa phía đó; xe bám ngay sau → gương trong xe;
 đang lùi → camera lùi. nhinGoi(): đoán loại từ cảnh (nút ✨ trong app); nhinThay(): xe cần chú ý có đang hiện trong khung không.
 S.view.guongLat: 'on' (mặc định, người dùng yêu cầu 15/12/2026) = lật ngang ảnh trong gương và camera; 'off' = bên trái xe nằm bên trái khung.
 Góc nhìn trong khung phải CỐ ĐỊNH, không tự phóng hay trôi (người dùng góp ý). Toạ độ trong canh() tính theo kiểu chưa lật; việc lật làm ở khung(). Hình chỉ phụ thuộc T và vị trí xe. Cảnh không có z.nhin giữ nguyên hình cũ.
 Bọc drawZooms: ghép sau các file style_*, trước ui.js. */
const NHINK={'':'Phóng to từ trên xuống (như cũ)',trai:'Gương cửa trái',phai:'Gương cửa phải',trong:'Gương trong xe',cam:'Màn hình camera lùi',ghe:'Từ ghế tài xế (điểm mù, bóng x-ray)'};
const GUONG=(()=>{const {box,ell,shape,moved,fill,ln,put,ban,sh}=STK,N=1.1,SON='#c8452e';
// gk: bộ màu của kiểu hình đang dùng (styles.js: gk); kiểu không có thì theo Đông Hồ. nap() gọi đầu mỗi lần vẽ khung
let GK=DH,{I,KEM,TR,KINH,SKIN,LOP,tone,K,nho,may}=DH;const nap=()=>{GK=styleOf().gk||DH;({I,KEM,TR,KINH,SKIN,LOP,tone,K,nho,may}=GK)},edge=(g,p,c,w)=>STK.edge(g,p,c,c==I&&GK.manh?w*GK.manh:w);
// mắt nhìn: l lệch ngang (m, dương = phải), d lùi về đuôi xe (m), cao (m), f độ gần, hor vị trí chân trời, lech lệch tâm khung
const mat=(nhin,o)=>{const A=TYPES[o.v.type]||TYPES.car,hai=twoWheel(o.v),s=nhin=='phai'?1:-1;
 if(nhin=='trai'||nhin=='phai')return hai?{l:s*.45,d:-.3,cao:1.3,f:1.6,hor:.42,lech:-s*.2,s}:{l:s*(A.w/2+.15),d:-A.l*.17,cao:A.l>6?1.9:1.05,f:1.8,hor:A.l>6?.36:.42,lech:-s*.16,s};
 if(nhin=='trong')return{l:0,d:-.3,cao:1.25,f:1.5,hor:.4,lech:0};return{l:0,d:A.l/2-.1,cao:1,f:1.25,hor:.32,lech:0}};
// xe máy không có gương trong và camera; xe tải, xe buýt không có gương trong
const loai=(z,o)=>twoWheel(o.v)||o.v.type=='ped'?(z.nhin=='phai'?'phai':'trai'):z.nhin=='trong'&&!['car','pickup','police','ambulance'].includes(o.v.type)?'trai':z.nhin;
const tuongDoi=(o,x,y,E)=>{const c=Math.cos(o.h),s=Math.sin(o.h),dx=x-o.x,dy=y-o.y;return[-dx*s+dy*c-E.l,-(dx*c+dy*s)-E.d]};
// mọi xe thấy được trong khung. al: độ rõ, xe ở 55–75 m mờ dần vào, xe vừa xuất phát cũng hiện dần; chỉ bỏ khi cả thân đã ra ngoài mép
const XA=75;function xeThay(o,E){const R=[];for(const q of sim){if(q===o||!q.visible||q.gone)continue;const A=q.dim||TYPES[q.v.type],ki=kieuXe(q,o),[l,d]=tuongDoi(o,q.x,q.y,E),dd=d-(ki=='ngang'?A.w:A.l)/2,nua=(ki=='ngang'?A.l:A.w+.5)/2;if(dd<.3||dd>XA)continue;const u=E.lech+E.f*l/dd,v=E.f*nua/dd;if(Math.abs(u)-v>.5)continue;R.push({q,ki,l,dd,u,v,al:clamp((XA-dd)/20,0,1)*clamp((T-(+q.v.start||0))/.6,0,1)})}return R}
const dsXe=z=>[...(Array.isArray(z.them)?z.them:[]),z.target];
// chiếc cần nhấn lúc này: gần nhất trong các xe cần chú ý mà chưa qua khỏi mắt gương
function xeNhan(z,o,E){let m=null;for(const id of dsXe(z)){const q=sim.find(q=>q.v.id==id&&q.visible&&!q.gone);if(!q)continue;const d=tuongDoi(o,q.x,q.y,E)[1]-(q.dim||TYPES[q.v.type]).l/2;if(d>.3&&(!m||d<m.d))m={q,d}}return m&&m.q}
// chữ theo tình hình: xe đã ra khỏi khung mà còn ngay bên xe chính thì "XE ĐANG QUA", qua hẳn rồi thì "ĐÃ TRỐNG"
const chuKhung=(z,o)=>{const t=z.caption||'',i=t.indexOf(': ');if(i<0||thay(z,o))return t;const L=TYPES[o.v.type].l/2,D=dsXe(z).map(id=>sim.find(q=>q.v.id==id&&q.visible&&!q.gone)).filter(Boolean).map(q=>-((q.x-o.x)*Math.cos(o.h)+(q.y-o.y)*Math.sin(o.h)));if(!D.length)return t;return D.some(s=>s>-L-1&&s<L+6)?t.slice(0,i)+': XE ĐANG QUA':D.some(s=>s>L)?t:t.slice(0,i)+': ĐÃ TRỐNG'};
/* ---- xe nhìn từ đầu (hoặc đuôi) và nhìn ngang; gốc ở mặt đất giữa xe, đơn vị mét, y âm là lên cao ---- */
const tia=(g,x,y,r,a=.6,m='255,244,190')=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${m},${a})`);q.addColorStop(1,`rgba(${m},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)};
const que=(g,P,w,c)=>{for(const [W,C] of [[w+.045,I],[w,c]]){g.strokeStyle=C;g.lineWidth=W;g.lineCap='round';g.lineJoin='round';g.beginPath();P.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()}};
const bong=(g,w)=>fill(g,ell(0,0,w,w*.14),'#1b120c55'),ao=c=>{const a=STK.rgb(c),b=STK.rgb('#4f86a6');return Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])+Math.abs(a[2]-b[2])>110?'#4f86a6':'#d9a13a'};
function dauNguoi(g,y,st,duoi){if(st=='helmet'||!st){const m=shape([[0,y-.21],[.15,y-.16],[.19,y],[.15,y+.16],[0,y+.21],[-.15,y+.16],[-.19,y],[-.15,y-.16]]);K(g,m,'#f7efd9',.9);if(!duoi){g.save();g.clip(m);fill(g,box(-.14,y-.04,.28,.18,.06),SKIN);fill(g,box(-.16,y-.08,.32,.1,.04),KINH);ln(g,-.1,y-.05,-.03,y-.05,.018,'#9fc2c8');g.restore();edge(g,box(-.14,y-.04,.28,.2,.06),I,.02)}return}
 K(g,ell(0,y,.14,.17),duoi?'#3a2f28':SKIN,.8);if(!duoi)for(const k of [-1,1])fill(g,ell(k*.05,y+.01,.014,.02),I);if(st=='nonla')K(g,shape([[0,y-.32],[.36,y-.02],[-.36,y-.02]],.03),'#e8c87c',.8);else fill(g,shape([[-.15,y-.02],[-.1,y-.18],[.1,y-.18],[.15,y-.02],[0,y-.08]]),'#3a2f28')}
const haiBanh=(g,c,q,duoi,dap)=>{const a=skinOf(q)?'#3d6680':ao(c);bong(g,dap?.4:.55);for(const k of [-1,1])que(g,[[k*.13,-.72],[k*(dap?.17:.3),-.66],[k*(dap?.16:.27),-.24]],.15,'#54453c');for(const k of [-1,1]){const p=ell(k*(dap?.17:.28),-.2,.1,.065);fill(g,p,'#2b2521');edge(g,p,I,.03)}
 K(g,box(dap?-.03:-.075,-.56,dap?.06:.15,.56,.07),LOP,.8);K(g,shape([[0,-1.46],[.17,-1.43],[.26,-1.32],[.25,-.82],[0,-.74],[-.25,-.82],[-.26,-1.32],[-.17,-1.43]]),a,.9);
 if(!dap){K(g,shape([[-.16,-1.02],[0,-1.06],[.16,-1.02],[.25,-.82],[.2,-.5],[.1,-.36],[-.1,-.36],[-.2,-.5],[-.25,-.82]]),c,.9);K(g,shape([[-.1,-.5],[0,-.54],[.1,-.5],[.11,-.32],[-.11,-.32]],.04),sh(c,-.25),.7)}else que(g,[[0,-.95],[0,-.5]],.06,c);
 for(const k of [-1,1])que(g,[[k*.22,-1.34],[k*.39,-1.16],[k*.33,-1.02]],.12,a);if(!duoi)que(g,[[-.4,-1.03],[-.16,-1],[.16,-1],[.4,-1.03]],.05,'#8c7a62');
 for(const k of [-1,1]){const t=ell(k*.34,-1.02,.065);fill(g,t,SKIN);edge(g,t,I,.025);if(!dap){ln(g,k*.36,-1.05,k*.45,-1.22,.035,I);const m=ell(k*.47,-1.26,.085,.06);fill(g,m,'#5b7486');edge(g,m,I,.03)}}
 if(duoi){const d=box(-.12,-.82,.24,.1,.04);fill(g,d,'#d8261c');edge(g,d,I,.03)}else if(!dap){tia(g,0,-.88,.42);const d=ell(0,-.88,.105,.085);fill(g,d,'#fff3c4');edge(g,d,I,.035);for(const k of [-1,1]){const x=ell(k*.19,-.84,.04,.03);fill(g,x,'#f2a33a');edge(g,x,I,.02)}}dauNguoi(g,-1.66,q.v.style||'helmet',duoi)};
const denDau=(g,x,y,w,h,duoi)=>{for(const k of [-1,1]){if(!duoi)tia(g,k*x,y,.5,.5);const d=box(k*x-w/2,y-h/2,w,h,.04);fill(g,d,duoi?'#d8261c':'#fff0ba');edge(g,d,I,.04)}},bien=(g,y)=>{const b=box(-.24,y,.48,.14,.02);fill(g,b,TR);edge(g,b,I,.025)},banh=(g,x)=>{for(const k of [-1,1])K(g,box(k*x-.14,-.5,.28,.5,.05),LOP)};
const chop=(g,y,q)=>{if(!beaconOn(q))return;const on=(T*3)%1<.5;for(const k of [-1,1]){const l=on==(k<0),m=k<0||q.v.type=='fire'?'255,48,40':'47,99,240';if(l)tia(g,k*.28,y,.7,.8,m);const b=box(k<0?-.5:.04,y-.1,.46,.18,.05);fill(g,b,`rgb(${m})`);edge(g,b,I,.04)}};
const con=(g,c,q,duoi,cao=0)=>{const t=q.v.type;bong(g,1.15);banh(g,.78);g.save();g.translate(0,-cao);K(g,shape([[-.62,-1.42],[0,-1.47],[.62,-1.42],[.82,-.92],[-.82,-.92]],.1),c,1.1);const kk=shape([[-.55,-1.36],[0,-1.4],[.55,-1.36],[.71,-.93],[-.71,-.93]],.06);fill(g,kk,KINH);ln(g,-.36,-1.28,-.48,-1.0,.03,'#8fb0b8');ln(g,-.26,-1.28,-.38,-1.0,.03,'#8fb0b8');edge(g,kk,I,.035);
 for(const k of [-1,1])K(g,box(k*1-.1,-1.0,.2,.14,.05),c,.8);K(g,shape([[-.84,-.93],[0,-.98],[.84,-.93],[.95,-.7],[.94,-.28],[.8,-.2],[-.8,-.2],[-.94,-.28],[-.95,-.7]],.1),c,1.1);
 for(const k of [-1,1]){const d=shape([[k*.88,-.78],[k*.52,-.71],[k*.55,-.59],[k*.88,-.6]],.04);if(!duoi)tia(g,k*.7,-.68,.5,.5);fill(g,d,duoi?'#d8261c':'#fff0ba');edge(g,d,I,.04)}if(!duoi)fill(g,box(-.4,-.66,.8,.16,.04),'#2b2521');if(t=='police'){fill(g,box(-.95,-.5,1.9,.1),'#1f53b5')}bien(g,-.44);ln(g,-.72,-.3,.72,-.3,.03,'#2b211a88');g.restore();chop(g,-1.56-cao,q)};
// xe thùng: cabin phía trước, thùng cao hơn phía sau; nhìn từ đuôi thì thấy cửa thùng
const thung=(g,c,q,duoi)=>{const t=q.v.type,H={truck:2.9,container:3.7,bus:3,ambulance:2.4,fire:2.9,army:2.7}[t]||2.9,w=t=='ambulance'?.98:1.18,th=t=='container'?tone(q.v.boxColor||'#b8442f'):t=='truck'?'#f2e6c6':c;bong(g,w+.2);banh(g,w-.22);
 if(duoi){K(g,box(-w,-H,2*w,H-.45,.1),th,1.3);if(t=='bus'){const k=box(-w*.8,-H+.35,w*1.6,.9,.08);fill(g,k,KINH);edge(g,k,I,.05)}else ln(g,0,-H+.1,0,-.55,.05,I);denDau(g,w*.78,-.62,.28,.16,true);bien(g,-.62);chop(g,-H-.06,q);return}
 const cb=t=='bus'||t=='ambulance'?H:2.35;if(cb<H)K(g,box(-w,-H,2*w,H-.6,.08),th,1.2);K(g,box(-w*.97,-cb,w*1.94,cb-.4,.2),c,1.3);const y0=-cb+(t=='bus'?.5:.22),kh=t=='bus'?1.15:.85,k=box(-w*.84,y0,w*1.68,kh,.1);fill(g,k,KINH);ln(g,-w*.5,y0+.15,-w*.66,y0+kh-.15,.04,'#8fb0b8');edge(g,k,I,.05);
 if(t=='bus'){const b=box(-w*.6,-cb+.12,w*1.2,.28,.04);fill(g,b,'#2b2521');fill(g,box(-w*.4,-cb+.2,w*.8,.11),'#f2a33a')}if(t=='ambulance'){fill(g,box(-.07,-1.16,.14,.4),'#e0322c');fill(g,box(-.2,-1.03,.4,.14),'#e0322c')}
 for(const s of [-1,1])K(g,box(s*(w+.12)-.08,y0+.1,.16,.5,.05),'#2c333b',.8);fill(g,box(-w*.5,-.95,w,.2,.04),'#2b2521');denDau(g,w*.72,-.82,.34,.2);bien(g,-.6);chop(g,-cb-.06,q)};
const nguoi=(g,c,q,duoi)=>{const tre=q.v.style=='child'?.72:1,b=q.sp>.08?Math.sin((q.s||0)/1.3*Math.PI*2)*.12:0;bong(g,.35);g.save();g.scale(tre,tre);for(const k of [-1,1])que(g,[[k*.1,-.8],[k*.11,-.06-Math.max(0,k*b)]],.15,'#54453c');K(g,shape([[0,-1.42],[.22,-1.36],[.2,-.78],[-.2,-.78],[-.22,-1.36]]),c);for(const k of [-1,1])que(g,[[k*.23,-1.3],[k*.36,-1.02],[k*.3,-.82]],.1,c);dauNguoi(g,-1.6,q.v.style||'adult',duoi);g.restore()};
// xe chạy ngang tầm mắt (ở ngã tư): s = 1 đầu xe quay sang phải khung
const ngang=(g,c,q,A)=>{const t=q.v.type,L=A.l/2;bong(g,L);if(t=='ped'){nguoi(g,c,q);return}if(twoWheel(q.v)){for(const x of [-.62,.62]){K(g,ell(x,-.3,.3),LOP,.7);fill(g,ell(x,-.3,.12),'#b5a482')}K(g,shape([[-.85,-.75],[-.1,-.72],[.35,-.5],[.55,-1],[.72,-.95],[.6,-.35],[-.5,-.32]]),c,.8);que(g,[[-.15,-.8],[.2,-.7],[.15,-.3]],.15,'#54453c');K(g,shape([[-.32,-1.4],[-.08,-1.45],[.08,-1.3],[0,-.75],[-.3,-.75]]),ao(c),.8);que(g,[[-.08,-1.3],[.2,-1.1],[.52,-1.05]],.11,ao(c));g.save();g.translate(-.08,0);dauNguoi(g,-1.64,q.v.style||'helmet',true);g.restore();return}
 if(A.l<5.6&&t!='ambulance'){for(const x of [-L*.62,L*.62])K(g,ell(x,-.32,.33),LOP,.8);K(g,shape([[-L*.62,-.9],[-L*.4,-1.42],[L*.15,-1.44],[L*.45,-.92]],.12),c,1.1);const k=shape([[-L*.52,-.92],[-L*.36,-1.34],[L*.12,-1.35],[L*.34,-.92]],.06);fill(g,k,KINH);edge(g,k,I,.04);K(g,shape([[-L,-.9],[L*.5,-.95],[L*.96,-.72],[L,-.3],[-L,-.3]],.12),c,1.1)}
 else{const H=t=='container'?3.6:t=='ambulance'?2.4:2.9;for(const x of [-L*.66,-L*.35,L*.68])K(g,ell(x,-.42,.43),LOP,.8);K(g,box(-L,-H,A.l*(t=='bus'||t=='ambulance'?1:.74),H-.55,.1),t=='truck'?'#f2e6c6':t=='container'?tone(q.v.boxColor||'#b8442f'):c,1.2);if(t!='bus'&&t!='ambulance')K(g,box(L*.5,-2.3,L*.5,1.75,.18),c,1.1);const k=t=='bus'?box(-L*.9,-2.5,A.l*.9,.8,.1):box(L*.66,-2.1,L*.3,.7,.08);fill(g,k,KINH);edge(g,k,I,.05)}};
function veXe(g,q,kieu,s){const c=q.v.skin?'#fffdf6':tone(q.v.color),t=q.v.type,d=kieu=='sau';nho(g=>{if(kieu=='ngang'){if(s<0)g.scale(-1,1);ngang(g,c,q,q.dim||TYPES[t])}else if(q.fallT!=null){g.translate(.75,-.22);g.rotate(-1.45);haiBanh(g,c,q,d)}else if(t=='moto'||t=='bike')haiBanh(g,c,q,d,t=='bike');else if(t=='ped')nguoi(g,c,q,d);else if(t=='car'||t=='police')con(g,c,q,d);else if(t=='pickup')con(g,c,q,d,.25);else thung(g,c,q,d)})(g)}
const kieuXe=(q,o)=>{if(q.v.type=='ped'&&!(q.sp>.2))return'truoc'; // người đứng yên: quay mặt về xe
 const c=Math.cos(q.h-o.h);return Math.abs(c)<.6&&q.fallT==null?'ngang':c<0?'sau':'truoc'};
/* ---- đèn đang sáng của xe trong khung (22/12/2026): nháy pha (fx 'flash', flash.js) và xi nhan, khẩn cấp (sigOf, blinkLit), cùng nhịp với xe trên đường ----
 Vẽ đè lên xe, gốc như veXe: x, y mặt đất giữa xe, s điểm ảnh mỗi mét. Quầng có cỡ tối thiểu theo bề rộng khung w để xe còn xa vẫn thấy. ki: 'truoc' thấy đầu xe | 'sau' thấy đuôi xe. */
const mucPha=q=>activeFx().reduce((m,e)=>e.o===q&&e.f.type=='flash'?Math.max(m,flashLevel(e.f,e.age,e.left)*flashGain(e.f).a):m,0);
function denXe(g,q,ki,x,y,s,w){const t=q.v.type;if(ki=='ngang'||t=='ped'||q.fallT!=null)return;const hai=twoWheel(q.v),lon=!hai&&!['car','police','pickup'].includes(t),cao=t=='pickup'?.25:0,rg=t=='ambulance'?.98:1.18,vt=(kx,ky)=>[x+kx*s,y-ky*s];
 const sg=sigOf(q);if(sg&&blinkLit(q.v,T)){const ph=ki=='truoc'?1:-1,kx=hai?.2:lon?rg*.93:.86,ky=hai?.84:lon?.82:.62+cao;for(const [b,k] of [['L',-1],['R',1]])if(sg==b||sg=='H'){const [X,Y]=vt(k*ph*kx,ky),R=Math.max(s*.75,w*.034);
   tia(g,X,Y,R,1,'255,150,20');fill(g,ell(X,Y,Math.max(s*.13,w*.009)),'#ffb52e');fill(g,ell(X,Y,Math.max(s*.06,w*.004)),'#fff2c8')}}
 const a=ki=='truoc'?Math.min(1,mucPha(q)):0;if(a>.01)for(const k of hai?[0]:[-1,1]){const [X,Y]=vt(k*(lon?rg*.72:.7),hai?.88:lon?.82:.68+cao),R=Math.max(s*1.9,w*.15);
   tia(g,X,Y,R,.95*a,'255,250,225');tia(g,X,Y,R*.45,a,'255,255,255');
   g.save();g.globalAlpha*=.75*a;g.fillStyle='#fffdf0';for(const [dx,dy] of [[1,0],[0,.6]]){const l=R*1.25,e=R*.05;g.beginPath();g.moveTo(X-dx*l,Y-dy*l);g.lineTo(X+dy*e,Y+dx*e);g.lineTo(X+dx*l,Y+dy*l);g.lineTo(X-dy*e,Y-dx*e);g.fill()}g.restore()}}
/* ---- cảnh phía sau trong khung (cx, cy, rộng w, cao h) ---- */
function canh(g,cx,cy,w,h,o,E,nham){const F=w*E.f,hor=cy-h/2+h*E.hor,vx=cx+E.lech*w,TD=(x,y)=>tuongDoi(o,x,y,E),P=(l,d,z)=>[vx+F*l/d,hor+F*(E.cao-z)/d];
 const ve=(A,c,v,lw)=>{const p=new Path2D();A.forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));p.closePath();if(c)fill(g,p,c);if(v)edge(g,p,v,lw);return p};
 // cắt đa giác mặt đất ở ngay trước mắt rồi chiếu; D: danh sách điểm trên bản đồ
 const dat=(D,c)=>{const Q=D.map(q=>TD(...q)),R=[];Q.forEach((a,i)=>{const b=Q[(i+1)%Q.length];if(a[1]>=N)R.push(a);if((a[1]>=N)!=(b[1]>=N)){const u=(N-a[1])/(b[1]-a[1]);R.push([a[0]+(b[0]-a[0])*u,N])}});if(R.length>2)ve(R.map(q=>P(q[0],q[1],0)),c)};
 // mặt đứng từ điểm a tới b, cao z0 → z1; trả về hàm lấy điểm theo tỉ lệ dọc mặt
 const dung=(a,b,z0,z1,c,v,lw)=>{let [l0,d0]=TD(...a),[l1,d1]=TD(...b);if(d0<N&&d1<N)return null;let u0=0,u1=1;if(d0<N)u0=(N-d0)/(d1-d0);if(d1<N)u1=(N-d0)/(d1-d0);const at=(u,z)=>P(l0+(l1-l0)*u,d0+(d1-d0)*u,z);ve([at(u0,z0),at(u0,z1),at(u1,z1),at(u1,z0)],c,v,lw);return{at,u0,u1}};
 // trời, chân trời
 const sky=g.createLinearGradient(0,cy-h/2,0,hor);sky.addColorStop(0,GK.troi?GK.troi[0]:'#9cc4cc');sky.addColorStop(1,GK.troi?GK.troi[1]:'#f1e3bd');g.fillStyle=sky;g.fillRect(cx-w,cy-h,2*w,2*h);may(g,cx-w*.2,hor-h*.22,w*.06);may(g,cx+w*.26,hor-h*.3,w*.045);g.fillStyle=groundCol();g.fillRect(cx-w,hor,2*w,h*2);
 const pho=S.objs.some(b=>b.k=='building');for(let i=-6;i<7;i++){const a=w*.1,H=h*(pho?.05+.06*ban(i,3):.03+.02*ban(i,3));g.fillStyle=(GK.xa||['#8f9f78','#a9b48a'])[Math.abs(i%2)];g.fillRect(cx+i*a-a/2,hor-H,a+1,H+1)}
 // mặt đường: hè, nhựa, dải phân cách, vạch
 const tram=130,D4=(r,a,b,s0,s1)=>r.dir=='v'?[[r.c+a,s0],[r.c+b,s0],[r.c+b,s1],[r.c+a,s1]]:[[s0,r.c+a],[s1,r.c+a],[s1,r.c+b],[s0,r.c+b]],kh=r=>{const m=r.dir=='v'?o.y:o.x;return[Math.max(r.a,m-tram),Math.min(r.b,m+tram)]},OB=S.objs.filter(objOn);
 for(const b of OB)if(b.k=='field'&&!b.r)dat([[b.x-b.w/2,b.y-b.len/2],[b.x+b.w/2,b.y-b.len/2],[b.x+b.w/2,b.y+b.len/2],[b.x-b.w/2,b.y+b.len/2]],GK.ruong||'#a9bd62');
 if(pho)for(const r of S.roads){const [a,b]=kh(r),W=hw(r);if(b>a)dat(D4(r,-W-2.7,W+2.7,a,b),styleSide())}for(const r of S.roads){const [a,b]=kh(r),W=hw(r);if(b>a)dat(D4(r,-W,W,a,b),ASPHALT)}
 const IN=inters();for(const r of S.roads){const [a,b]=kh(r),W=hw(r),m=medH(r),cut=roadCuts(r,IN),ho=s=>!cut.some(k=>Math.abs(s-k.c)<k.d);if(b<=a)continue;
  const doc=(u,c,dut,bw=.09)=>{for(let s=Math.floor(a/5)*5;s<b;s+=5){const s0=Math.max(a,s),s1=Math.min(b,s+(dut?3:5));if(s1>s0&&ho((s0+s1)/2))dat(D4(r,u-bw,u+bw,s0,s1),c)}};
  if(m)doc(0,'#b9b29c',false,m);else if(r.center=='dash')doc(0,YELLOW,true,.1);else if(r.center=='solid')doc(0,YELLOW,false,.1);else if(r.center!='none'){doc(-.18,YELLOW,false,.07);doc(.18,YELLOW,false,.07)}
  for(let i=1;i<r.lanes;i++)for(const s of [-1,1])doc(s*(m+i*LW),WH,true);if(r.lanes>=1)for(const s of [-1,1])doc(s*(W-.35),WH,false)}
 for(const b of OB)if(b.k=='ramp'&&!+b.ang&&!+b.ang0){const a=(b.r||0)*Math.PI/180,c=Math.cos(a),s=Math.sin(a),q=(x,y)=>[b.x+x*c-y*s,b.y+x*s+y*c],W=b.w/2,L=b.len/2;dat([q(-W,-L),q(W,-L),q(W,L),q(-W,L)],ASPHALT);for(const [k,e] of [[-1,b.edgeL],[1,b.edgeR]])if(e&&e!='none')dat([q(k*W-.08,-L),q(k*W+.08,-L),q(k*W+.08,L),q(k*W-.08,L)],b.edgeCol=='yellow'?YELLOW:WH)}
 // gom vật đứng và xe, vẽ từ xa tới gần
 const V=[],SANG=[],DEN=[];for(const b of OB){const nha=b.k=='building'||b.k=='house';if(!nha&&b.k!='tree'&&b.k!='lamp'&&b.k!='rail')continue;const [l,d]=TD(b.x,b.y);
  if(b.k=='rail'){const a=(b.r||0)*Math.PI/180,L=(+b.len||10)/2,p=[b.x+Math.sin(a)*L,b.y-Math.cos(a)*L],q=[b.x-Math.sin(a)*L,b.y+Math.cos(a)*L];V.push([400,()=>dung(p,q,.4,.8,'#cfd3d2',I,w*.003)]);continue}
  if(d<-14||d>110||Math.abs(l)>60)continue;
  if(b.k=='tree'||b.k=='lamp'){if(d<.6||Math.abs(E.lech+E.f*l/d)>.5+E.f*2.2/d)continue;V.push([d,()=>{const [x,y]=P(l,d,0),t=b.k=='tree'?treeK(b)||1:1;put(g,x,y,0,g=>{if(b.k=='lamp'){que(g,[[0,0],[0,-6.5],[l>0?-1.4:1.4,-6.9]],.14,'#8c8f8c');return}fill(g,ell(0,0,1,.16),'#1b120c44');K(g,box(-.13,-2,.26,2,.05),'#8a5f3c',1.2);K(g,shape([...Array(14)].map((_,i)=>{const a=i*Math.PI/7,q=1.5*(i%2?.9:1.08);return[Math.cos(a)*q,-3+Math.sin(a)*q]})),GK.tan||'#6f8a3c',1.4)},F/d*t)}]);continue}
  const bw=b.k=='house'?5:+b.w,bl=b.k=='house'?5:+b.len,thap=b.style=='plain'&&bw<2,a=(b.r||0)*Math.PI/180,C=Math.cos(a),Q=Math.sin(a),goc=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>[b.x+x*bw/2*C-y*bl/2*Q,b.y+x*bw/2*Q+y*bl/2*C]),H=thap?bw*.85:4.2+3.2*ban(Math.round(b.x)+7,Math.round(b.y)),c=tone((GK.nha?'':b.color)||(GK.nha||['#c9694f','#6f8fa8','#d9c58f','#a9b48a'])[hash(b.id)%4]),xa=Math.max(...goc.map(q=>TD(...q)[1]));if(xa<N)continue;
  V.push([thap?d:xa,()=>goc.forEach((p,i)=>{const q=goc[(i+1)%4],A=TD(...p),B=TD(...q);if(A[0]*B[1]-A[1]*B[0]>=0)return; // mặt quay đi
   const gan=Math.max(N,Math.min(A[1],B[1])),lw=clamp(F/gan*.05,w*.003,w*.02),f=dung(p,q,0,H,i%2?c:sh(c,-.18),I,lw);if(!f||thap)return;const dai=Math.hypot(p[0]-q[0],p[1]-q[1]),n=Math.max(1,Math.round(dai/3.2));if(gan>60)return;
   for(let j=0;j<n;j++){const u=(j+.2)/n,v=(j+.8)/n;if(u<f.u0||v>f.u1)continue;const o4=(z0,z1,c)=>ve([f.at(u,z0),f.at(u,z1),f.at(v,z1),f.at(v,z0)],c,I,lw*.6);o4(0,2.3,j%2?'#6b4a38':KINH);o4(2.45,2.85,j%2?SON:'#e9d9ae');if(H>5)o4(3.3,4.4,'#3d5f70')}})])}
 for(const {q,ki,l,dd,al:ro} of xeThay(o,E))
  V.push([dd,()=>{const [x,y]=P(l,dd,0),s=F/dd;g.save();g.globalAlpha*=ro;if(q.v.id==nham){const al=clamp(1.25-s/(w*.22),0,1);tia(g,x,y-s,s*1.6,.6*al,'255,230,105')}put(g,x,y,0,g=>veXe(g,q,ki,-Math.sin(q.h-o.h)),s*(twoWheel(q.v)?1.12:1));denXe(g,q,ki,x,y,s,w);g.restore();DEN.push([q,ki,x,y,s,ro]);if(ki=='truoc')SANG.push([x,y,s,q.v.type,ro])}]);
 V.sort((a,b)=>b[0]-a[0]).forEach(q=>q[1]());
 // đêm, mưa
 const toi=envDark(),mua=envCfg().rain;if(toi>0){g.fillStyle=`rgba(14,16,36,${(toi*.85).toFixed(3)})`;g.fillRect(cx-w,cy-h,2*w,2*h);for(const [x,y,s,t,ro] of SANG){if(t=='ped'||t=='bike')continue;for(const k of t=='moto'?[0]:[-.7,.7])tia(g,x+k*s,y-(t=='moto'?.98:.72)*s,s*.9,.95*ro)}
  for(const [q,ki,x,y,s,ro] of DEN){g.save();g.globalAlpha*=ro;denXe(g,q,ki,x,y,s,w);g.restore()}} // đêm: vẽ lại đèn trên lớp tối
 if(mua&&mua!='none'){g.save();g.globalAlpha*=.35;for(let i=0;i<(mua=='heavy'?46:26);i++){const x=cx-w/2+w*ban(i,1),y=cy-h/2+((ban(i,2)+T*(2.2+ban(i,3)))%1)*h;ln(g,x,y,x-w*.008,y+h*.07,w*.003,'#e8f1f4')}g.restore()}
 return{P,F,TD,ve,hor,vx}}
// mặt kính: vệt sáng chéo, tối nhẹ ở mép
function matKinh(g,p,cx,cy,w,h){g.save();g.clip(p);const a=g.globalAlpha;g.globalAlpha=a*.16;g.fillStyle='#ffffff';for(const [x,q] of [[-.36,.07],[-.25,.025],[.3,.05]]){g.beginPath();g.moveTo(cx+(x+.1)*w,cy-h/2);g.lineTo(cx+(x+.1+q)*w,cy-h/2);g.lineTo(cx+(x-.12+q)*w,cy+h/2);g.lineTo(cx+(x-.12)*w,cy+h/2);g.fill()}g.globalAlpha=a;const q=g.createRadialGradient(cx,cy,Math.min(w,h)*.35,cx,cy,w*.62);q.addColorStop(0,'rgba(20,16,12,0)');q.addColorStop(1,'rgba(20,16,12,.38)');g.fillStyle=q;g.fillRect(cx-w,cy-h,2*w,2*h);g.restore()}
const da=(cx,cy,w,h,P,r,m=1)=>shape(P.map(([x,y])=>[cx+x*w*m,cy+y*h]),r);
const kich={trai:[430,300],phai:[430,300],trong:[700,225],cam:[470,330]};
/* ---- vẽ một khung. e: độ hiện 0–1 ---- */
function khung(g,W,H,c,k,z,o,e){nap();const L=loai(z,o),E=mat(L,o),n=k*clamp((+z.size||34)/34,.5,1.8),[w,h]=kich[L].map(q=>q*n),hai=twoWheel(o.v),lat=VIEW().guongLat!='off',lx=lat?-1:1,bx=w*.57+6*k,cx=clamp((+z.px||25)/100*W,Math.min(bx,W/2),Math.max(W-bx,W/2)),cy=(+z.py||30)/100*H,mau=z.color||'#2fd17a';
 const sc=(x,y)=>[W/2+(x-c.x)*c.z,H/2+(y-c.y)*c.z],C=Math.cos(o.h),Q=Math.sin(o.h),m=sc(o.x-Q*E.l-C*E.d,o.y+C*E.l-Q*E.d),xe=xeNhan(z,o,E),sau=p=>fill(g,moved(p,10*k,13*k),'#1a120c66');
 g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=e;
 // đường nối: từ khung tới đúng gương, camera trên xe chính
 if(z.line!==false){const A=m,rs=20*k,d=Math.hypot(cx-A[0],cy-A[1])||1,ux=(cx-A[0])/d,uy=(cy-A[1])/d,ra=Math.min(w/2/(Math.abs(ux)||1e-6),h/2/(Math.abs(uy)||1e-6));
  for(const [a,b] of [[10,I],[5,mau]]){g.setLineDash(a>6?[]:[16*k,9*k]);ln(g,A[0]+ux*rs,A[1]+uy*rs,cx-ux*ra,cy-uy*ra,a*k,b);g.setLineDash([]);edge(g,ell(A[0],A[1],rs),b,a*k)}}
 let day=h/2;const ve=gp=>{g.save();g.clip(gp);if(lat){g.translate(2*cx,0);g.scale(-1,1)}return canh(g,cx,cy,w,h,o,E,xe&&xe.v.id)},xong=(gp,v=4)=>{g.restore();matKinh(g,gp,cx,cy,w,h);edge(g,gp,I,9*n);edge(g,gp,mau,v*n)};
 if((L=='trai'||L=='phai')&&hai){const s=E.s,t=s*lx,gp=ell(cx,cy,w*.46,h*.48),vo=ell(cx,cy,w*.51,h*.55);for(const [a,b] of [[30,I],[16,'#59636c']])ln(g,cx-t*w*.2,cy+h*.45,cx-t*w*.36,cy+h*.78,a*n,b);sau(vo);fill(g,vo,'#2c333b');edge(g,vo,I,12*n);ve(gp);
  const a=ell(cx-s*w*.47,cy+h*.46,w*.17,h*.3),m=skinOf(o)||o.v.skin?(GK.dai||['#3d6680'])[0]:ao(tone(o.v.color));fill(g,a,m);edge(g,a,I,8*n);xong(gp);day=h*.56}
 else if(L=='trai'||L=='phai'){const s=-E.s,c0=o.v.skin?'#fffdf6':tone(o.v.color),gp=da(cx,cy,w,h,[[-.5,-.36],[-.4,-.5],[.42,-.46],[.5,-.34],[.47,.34],[.36,.5],[-.34,.48],[-.48,.3]],34*n,s*lx),vo=da(cx,cy,w,h,[[-.565,-.42],[-.44,-.62],[.44,-.58],[.565,-.4],[.535,.4],[.4,.62],[-.38,.6],[-.545,.36]],44*n,s*lx);
  sau(vo);fill(g,vo,c0);g.save();g.clip(vo);const d=o.v.skin?GK.dai||['#3d6680','#7fa3c2']:[sh(c0,-.35),sh(c0,-.15)];fill(g,box(cx-w*.6,cy+h*.42,w*1.2,h*.3),d[0]);fill(g,box(cx-w*.6,cy+h*.42,w*1.2,h*.05),d[1]);g.restore();edge(g,vo,I,13*n);const R=ve(gp);
  // sườn xe mình ở mép trong của gương: thân, kính cửa, đèn hậu, tay nắm
  const A=TYPES[o.v.type],to=A.l>6,dai=A.l/2-E.d-.05,px=(d,z)=>[R.vx+s*.13*R.F/d,R.hor+R.F*(E.cao-z)/d],q=(a,b,u,v,c,lw)=>R.ve([px(a,u),px(b,u),px(b,v),px(a,v)],c,I,lw*n);
  if(to){q(.3,dai,o.v.type=='bus'?3:2.8,.5,o.v.type=='truck'?'#f2e6c6':c0,8);if(o.v.type=='bus')q(.3,dai*.92,2.5,1.5,KINH,5)}else{q(.3,dai,.95,.28,c0,8);q(.3,dai*.93,1.42,.95,c0,6);q(.3,dai*.6,1.36,.99,KINH,5);q(dai*.64,dai*.85,1.34,.99,KINH,5);q(dai*.85,dai*.99,.82,.62,SON,4);q(dai*.4,dai*.5,.84,.78,'#d8cfb8',4)}xong(gp);day=h*.6}
 else if(L=='trong'){const D=[[-.5,-.3],[-.42,-.5],[0,-.54],[.42,-.5],[.5,-.3],[.47,.36],[.36,.5],[0,.53],[-.36,.5],[-.47,.36]],gp=da(cx,cy,w,h,D,40*n),vo=da(cx,cy,w*1.06,h*1.19,D,52*n),t=box(cx-26*n,cy-h*.95,52*n,h*.5,12*n);fill(g,t,'#2c333b');edge(g,t,I,9*n);sau(vo);fill(g,vo,'#2c333b');edge(g,vo,I,12*n);ve(gp);
  const p=new Path2D();p.rect(cx-w,cy-h,2*w,2*h);const ks=da(cx,cy,w,h,[[-.33,-.41],[.33,-.41],[.42,.33],[-.42,.33]],26*n);p.addPath(ks);g.fillStyle='#332a25';g.fill(p,'evenodd');edge(g,ks,I,8*n);edge(g,ks,'#5b4a3f',3*n);for(const s of [-1,1]){const b=box(cx+s*w*.33-w*.06,cy+h*.18,w*.12,h*.3,18*n);fill(g,b,'#4b3d35');edge(g,b,I,6*n)}xong(gp);day=h*.6}
 else{const gp=box(cx-w/2,cy-h/2,w,h,12*n),vo=box(cx-w/2-24*n,cy-h/2-24*n,w+48*n,h+62*n,30*n);sau(vo);fill(g,vo,'#262c33');edge(g,vo,I,11*n);for(let i=0;i<4;i++){const q=ell(cx+(i-1.5)*52*n,cy+h/2+20*n,9*n);fill(g,q,i?'#56616c':SON);edge(g,q,I,3*n)}const R=ve(gp);
  // vạch dẫn hướng theo khoảng cách: đỏ, vàng, xanh
  g.lineCap='round';for(const [a,b,c] of [[1.15,1.8,'#ff4136'],[1.8,3.1,'#ffd435'],[3.1,6,'#3ddc84']])for(const s of [-1,1])for(const [lw,cc] of [[13,'#1a120c99'],[8,c]]){g.strokeStyle=cc;g.lineWidth=lw*n;g.beginPath();g.moveTo(...R.P(s,a,0));g.lineTo(...R.P(s,b,0));g.lineTo(...R.P(s*.62,b,0));g.stroke()}
  if(xe&&Math.sin(T*9)>-.4){const A=xe.dim||TYPES[xe.v.type],ng=kieuXe(xe,o)=='ngang',[l,d]=R.TD(xe.x,xe.y),dd=d-(ng?A.w:A.l)/2;if(dd>.6&&Math.abs(E.f*l/dd)<.5){const [x,y]=R.P(l,dd,0),s=R.F/dd,bw=(ng?A.l:Math.max(1,A.w))*1.18*s,bh=({moto:2.1,bike:2.1,ped:1.9,car:1.65,police:1.8,pickup:1.9}[xe.v.type]||3.1)*s*1.08,u=Math.min(bw,bh)*.28;for(const [lw,cc] of [[11,I],[6,'#ff4136']]){g.strokeStyle=cc;g.lineWidth=lw*n;for(const a of [-1,1])for(const b of [0,1]){const X=x+a*bw/2,Y=y-b*bh,v=b?1:-1;g.beginPath();g.moveTo(X-a*u,Y);g.lineTo(X,Y);g.lineTo(X,Y+v*u);g.stroke()}}}}
  if(lat){g.translate(2*cx,0);g.scale(-1,1)} // chữ trên màn hình không lật
  g.fillStyle='#1a120caa';g.fillRect(cx-60*n,cy+h/2-46*n,120*n,34*n);g.font=`800 ${22*n}px system-ui,sans-serif`;g.textAlign='left';g.textBaseline='middle';g.fillStyle='#ffffff';g.fillText('● CAM SAU',cx-53*n,cy+h/2-28*n,106*n);g.fillStyle='rgba(0,0,0,.06)';for(let y=cy-h/2;y<cy+h/2;y+=6*n)g.fillRect(cx-w/2,y,w,2*n);g.restore();edge(g,gp,I,6*n);edge(g,gp,mau,3*n);day=h/2+38*n}
 const chu=chuKhung(z,o);if(chu){g.font=`800 ${32*k}px system-ui,sans-serif`;const i=(z.caption||'').indexOf(': '),dai=i<0?0:g.measureText(z.caption.slice(0,i)+': XE ĐANG QUA').width,cw=Math.min(W-20*k,Math.max(dai,g.measureText(z.caption).width)+44*k),x=clamp(cx,cw/2+10*k,W-cw/2-10*k),y=cy+day+38*k,q=box(x-cw/2,y-28*k,cw,56*k,8*k);fill(g,moved(q,5*k,6*k),'#1a120c66');fill(g,q,KEM);edge(g,q,I,4.5*k);g.fillStyle=I;g.textAlign='center';g.textBaseline='middle';g.fillText(chu,x,y+k,cw-20*k)}
 g.restore();popRects.push({id:z.id,zoom:true,box:[cx-w/2,cy-h/2,w,h],fw:W,fh:H})}
// xe cần chú ý có nằm trong khung và không bị xe to hơn che không
function thay(z,o){const L=loai(z,o),E=mat(L,o),R=xeThay(o,E),b=L=='trong'?.4:.5,D=dsXe(z);
 return R.some(a=>D.includes(a.q.v.id)&&a.al>.2&&Math.abs(a.u)<b&&!R.some(c=>c!==a&&!twoWheel(c.q.v)&&c.q.v.type!='ped'&&c.dd<a.dd&&Math.abs(c.u-a.u)<c.v*.8))}
// danh sách xe đang hiện trong khung, cho kiem_tra.py soi xe hiện hoặc mất đột ngột
const hien=(z,o)=>xeThay(o,mat(loai(z,o),o)).map(r=>({id:r.q.v.id,u:r.u,v:r.v,dd:r.dd,al:r.al}));
return{khung,thay,loai,hien}})();
const nhinXe=()=>sim.find(o=>o.visible&&!o.gone&&laXeChinh(o.v));
const nhinCo=z=>!!(z.nhin&&!['ghe','khoang','bandap'].includes(z.nhin)&&NHINK[z.nhin]&&z.target&&z.target!='point');
function nhinThay(z){const o=nhinXe();return!!o&&nhinCo(z)&&GUONG.thay(z,o)}
// đoán loại khung hợp cảnh tại giây đang xem: lùi → camera; xe lệch hẳn sang một bên, hoặc cửa xe sắp mở → gương cửa bên đó; còn lại → gương trong xe
function nhinGoi(z){const o=nhinXe(),q=sim.find(q=>q.v.id==z.target);if(!o||!q)return'trong';if(revOn(o)||o.revT!=null&&T-o.revT<5)return'cam'; // kể cả lúc đang lùi thì dừng lại nhường
 const l=-(q.x-o.x)*Math.sin(o.h)+(q.y-o.y)*Math.cos(o.h),d=doorList(o.v).find(d=>Math.abs(+d.t-T)<6),thu=d?[d.side=='right'?'phai':'trai']:[];
 if(Math.abs(l)>1.2)thu.push(l<0?'trai':'phai');thu.push('trong',l<0?'trai':'phai');return thu.find(k=>GUONG.thay({...z,nhin:k},o))||thu[0]}
{const f0=drawZooms;drawZooms=function(g,W,H,c,k,preview){const Z=S.zooms||[],o=Z.some(nhinCo)&&nhinXe();if(!o)return f0(g,W,H,c,k,preview);S.zooms=Z.filter(z=>!nhinCo(z));try{f0(g,W,H,c,k,preview)}finally{S.zooms=Z}
 for(const z of Z){if(!nhinCo(z)||!z.on)continue;let age=T-z.t,dur=+z.dur||3;const chon=preview&&sel.zoom==z.id,trong=age>=0&&age<=dur;if(!trong&&!chon)continue;if(!trong){age=9;dur=99}const a=clamp(Math.min(age/.3,(dur-age)/.3),0,1);GUONG.khung(g,W,H,c,k,z,o,1-Math.pow(1-a,3))}}}
function nhinUI(z){if(!z.target||z.target=='point')return'<small>Chọn "Bám theo" một chiếc xe ở trên thì có thêm kiểu nhìn qua gương chiếu hậu, camera lùi.</small>';if(z.nhin===undefined)z.nhin='';if(VIEW().guongLat!='off')VIEW().guongLat='on';
 return select('Kiểu khung',z,'nhin',NHINK,()=>{save();ui()})+row(btn('✨ Tự chọn theo tình huống',()=>{if(!(T>=+z.t&&T<=+z.t+ +z.dur))seek(+z.t+(+z.dur||3)/2);z.nhin=nhinGoi(z);save();ui();say('Kiểu khung: '+NHINK[z.nhin])}))+(z.nhin=='ghe'?gheUI(z):z.nhin?'<small>Cảnh trong khung nhìn từ xe chính ra phía sau. Mở cửa, chuyển làn, rẽ: gương cửa. Xe bám sau: gương trong xe. Lùi: camera lùi.</small>'+select('Chiều ảnh trong gương, camera (mọi khung)',VIEW(),'guongLat',{on:'Lật ngang',off:'Không lật'},soft):'')}
