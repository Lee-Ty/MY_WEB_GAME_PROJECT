/* ---------- chuyển cảnh "Lần 1/2/3", vật hiện theo giờ, màu nền, mũi tên quay đầu, biển phụ dựng sẵn ---------- */
// màu nền ngoài vỉa hè (S.map.groundColor), mặc định là màu cỏ cũ
const GROUND_DEF='#8dbb7f';
const groundCol=()=>{const c=S.map&&S.map.groundColor;return /^#[0-9a-f]{6}$/i.test(c||'')&&c.toLowerCase()!=GROUND_DEF?c:styleC('ground')}; // nền mặc định theo kiểu hình
// các loại mũi tên mặt đường (U: quay đầu)
const ARROWK=['S','L','R','SL','SR','U','SU','LU'];

/* --- vật trên map hiện/ẩn theo giờ: o.tOn, o.tOff (giây, 0 = luôn hiện) --- */
function objOn(o){const a=+o.tOn||0,b=+o.tOff||0;if(a<=0&&b<=0)return true;
 // vật đang chọn ở tab Map luôn hiện để chỉnh được
 if(tab=='map'&&mode=='edit'&&!playing&&!exporting&&!recording&&sel.obj==o.id)return true;
 return!(a>0&&T<a-1e-9)&&!(b>0&&T>=b-1e-9)}
const ARROWSTY={diag:'Rẽ xéo 45° (kiểu 2)',square:'Rẽ vuông góc (kiểu 1)'};
function objTimeFields(o){if(o.k=='signal'||o.k=='gantry')return'';
 return(ARROWK.includes(o.k)&&/[LR]/.test(o.k)?select('Kiểu mũi tên này',o,'as',{'':'Theo cài đặt chung (tab Map)',...ARROWSTY},soft):'')+'<h4>Hiện theo thời gian</h4>'+field('Hiện từ giây (0 = ngay từ đầu)',o,'tOn','number','min="0" step="0.1"',soft)+field('Ẩn từ giây (0 = không ẩn)',o,'tOff','number','min="0" step="0.1"',soft)+'<small>Chỉ đổi hình vẽ, không đổi cách xe chạy. Vật đang chọn luôn hiện khi chỉnh ở tab Map.</small>'}

/* --- chuyển cảnh: S.cuts=[{id,t,fade,clear,label}] ---
 Tại mốc t: khung hình tối dần trước t, sáng lại sau t (tổng thời lượng fade). label (nếu có) hiện giữa màn hình.
 clear: mọi xe có giờ xuất phát < t biến mất tại t. v.hideAt (giây, 0 = không) ẩn riêng một xe.
 Xe đã ẩn: o.gone = true, không chạy, không vẽ, không va chạm, không chặn xe khác, không phát tiếng (xem sub trong patch.py). */
const newCut=(o={})=>Object.assign({id:uid(),t:Math.round(T*10)/10,fade:.6,clear:true,label:''},o);
function cutGone(v){const h=+v.hideAt||0;if(h>0&&T>=h-DT/2)return true;
 for(const c of S.cuts||[])if(c.clear!==false&&T>=+c.t-DT/2&&+v.start<+c.t-1e-6)return true;return false}
const vGone=v=>sim.some(o=>o.v===v&&o.gone);
function cutStep(t0){if(!(S.cuts||[]).length&&!S.vehicles.some(v=>+v.hideAt>0))return;
 // qua mốc chuyển cảnh: bỏ thông báo lỗi của lần trước
 for(const c of S.cuts||[]){const t=+c.t-DT/2;if(t>t0&&t<=T+1e-9)flash=null}
 for(const o of sim)if(!o.gone&&!o.manual&&cutGone(o.v)){o.gone=true;o.visible=false;o.sp=0;o.skid=[];o.trail=[];o.yBy=null}}
// độ tối a (0–1) và chữ giữa màn hình tại thời điểm T (thời lượng fade: một nửa tối dần trước t, một nửa sáng lại sau t)
function cutFade(){let a=0,lab='',la=0;
 for(const c of S.cuts||[]){const t=+c.t,h=Math.max(.05,+c.fade||.6)/2,d=T-t;if(!(d>-h&&d<h))continue;
  const u=1-Math.abs(d)/h,s=u*u*(3-2*u);a=Math.max(a,s);
  // chữ chỉ hiện khi khung đang tối, mờ đi khi sáng lại (không che xe của lần sau)
  const L=String(c.label||'').trim(),q=clamp((s-.2)*2,0,1);if(L&&q>la){la=q;lab=L}}
 return{a,lab,la}}
// màn tối phủ toàn khung: trên cảnh, hiệu ứng, khung phóng to, tiêu đề; dưới popup mẹo
function drawCut(g,W,H){if(!(S.cuts||[]).length)return false;const f=cutFade();if(f.a<=0&&f.la<=0)return false;const k=Math.min(W,H)/1080;
 g.save();g.setTransform(1,0,0,1,0,0);if(f.a>0){g.fillStyle=`rgba(0,0,0,${f.a.toFixed(3)})`;g.fillRect(0,0,W,H)}
 if(f.la>0&&f.lab){g.globalAlpha=clamp(f.la,0,1);g.font=`900 ${110*k}px system-ui,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';
  const tw=Math.min(W-40*k,g.measureText(f.lab).width+110*k),th=180*k;g.fillStyle='#0d0f14e0';g.beginPath();rrPath(g,W/2-tw/2,H/2-th/2,tw,th,30*k);g.fill();g.strokeStyle='#f5c518';g.lineWidth=7*k;g.stroke();
  g.fillStyle='#f5c518';g.fillText(f.lab,W/2,H/2+4*k,tw-60*k)}
 g.restore();return true}
function cutPanel(){S.cuts=S.cuts||[];const L=S.cuts,re=()=>{L.sort((a,b)=>a.t-b.t);camRefresh();soft()};
 let h='<small>Tại mỗi mốc khung hình tối dần rồi sáng lại (có cả trong video xuất). Bật "Xóa xe lần trước" để mọi xe xuất phát trước mốc biến mất đúng mốc. Ẩn riêng một xe: ô "Ẩn lúc" ở tab Xe. Mốc cũng hiện màu vàng trên thanh thời gian, hàng Camera.</small>'
  +row(btn('+ Chuyển cảnh tại giây đang xem',()=>{L.push(newCut({label:'LẦN '+(L.length+2)}));re()}));
 L.forEach((c,i)=>{h+=`<div class="fxbox"><b>Mốc ${i+1}</b>`+field('Tại giây',c,'t','number','min="0" step="0.1"',v=>{c.t=Math.max(0,v);re()})
  +field('Thời lượng tối rồi sáng (giây)',c,'fade','number','min="0.1" max="3" step="0.1"',v=>{c.fade=clamp(v,.1,3);re()})
  +field('Chữ giữa màn hình (để trống: không hiện)',c,'label','text','',soft)+field('Xóa xe lần trước (xe xuất phát trước mốc)',c,'clear','check','',re)
  +row(pvBtn('cut'+c.id,()=>{seek(Math.max(0,+c.t-1.5));follow=true;playing=true;ui()}),btn('Xóa',()=>{S.cuts=L.filter(q=>q!==c);re()},'red'))+'</div>'});
 return sec('cuts',`⬛ Chuyển cảnh Lần 1, 2, 3 (${L.length})`,h)}

/* --- làm sáng nhấp nháy một vật hoặc một xe: .hl, .hlFrom, .hlTo (giây, 0 = không giới hạn), .hlColor, .hlRate, .hlW (độ dày viền, m), .hlGlow (cỡ quầng sáng, m, 0 = tắt), .hlGlowA (độ đậm quầng 1–4) --- */
function hlDef(o){if(o.hl===undefined)o.hl=false;if(o.hlFrom===undefined)o.hlFrom=0;if(o.hlTo===undefined)o.hlTo=0;if(!o.hlColor)o.hlColor='#ffe100';if(!o.hlRate)o.hlRate=2;if(!o.hlW)o.hlW=.3;if(o.hlGlow===undefined)o.hlGlow=.8;if(!o.hlGlowA)o.hlGlowA=2;return o}
const hlLit=o=>!!o.hl&&!(+o.hlFrom>0&&T<+o.hlFrom-1e-9)&&!(+o.hlTo>0&&T>=+o.hlTo-1e-9)&&(T*clamp(+o.hlRate||2,.5,6))%1<.6;
// vẽ vật bằng draw(ctx). Khi đang sáng: viền màu ôm đúng hình vật và vật sáng lên, vẫn ở lớp của nó nên vật nằm trên không bị đè
// box (toạ độ map [x0,y0,x1,y1], phủ dư quanh vật): chỉ dựng viền trong ô này. Không có box thì dựng trên cả khung hình, rất chậm
// (hơn 50 lần chép cả khung cho mỗi vật: từng làm app đơ ở cảnh có người đi bộ được viền, 19/12/2026)
const hlBuf=[];
const hlBox=o=>{if(o.v){const k=Math.max(1,+VIEW().actorScale||1),r=/^(ped|moto|bike)$/.test(o.v.type)?(reachOf(o)+.8)*k:reachOf(o)+8;return[o.x-r,o.y-r,o.x+r,o.y+r]}if(o.k=='sign'){const r=(+o.size||2.6)*2+3;return[o.x-r,o.y-r,o.x+r,o.y+r]}if(AREA[o.k]){const b=footprint(o);return[b[0]-3,b[1]-3,b[2]+3,b[3]+3]}return null};
function hlDraw(g,q,draw,box){if(!hlLit(q))return draw(g);
 const m=g.getTransform(),r=clamp(+q.hlW||.3,.05,1.5)*Math.hypot(m.a,m.b);let X=0,Y=0,W=g.canvas.width,H=g.canvas.height;
 if(box){const xs=[],ys=[];for(const x of [box[0],box[2]])for(const y of [box[1],box[3]]){xs.push(m.a*x+m.c*y+m.e);ys.push(m.b*x+m.d*y+m.f)}
  X=Math.max(0,Math.floor(Math.min(...xs)-r));Y=Math.max(0,Math.floor(Math.min(...ys)-r));W=Math.min(W,Math.ceil(Math.max(...xs)+r))-X;H=Math.min(H,Math.ceil(Math.max(...ys)+r))-Y;if(!(W>0&&H>0))return draw(g)}
 const [A,B,C]=[0,1,2].map(i=>{const c=hlBuf[i]||(hlBuf[i]=document.createElement('canvas'));if(c.width!=W||c.height!=H){c.width=W;c.height=H}const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);return x});
 A.setTransform(m.a,m.b,m.c,m.d,m.e-X,m.f-Y);draw(A);
 // bóng của viền: nhân độ đậm nhiều lần để bóng đổ, quầng sáng mờ không bị viền theo
 B.drawImage(A.canvas,0,0);B.globalCompositeOperation='destination-in';for(let i=0;i<3;i++)B.drawImage(A.canvas,0,0);
 B.globalCompositeOperation='source-in';B.fillStyle=/^#[0-9a-f]{6}$/i.test(q.hlColor||'')?q.hlColor:'#ffe100';B.fillRect(0,0,W,H);
 for(const k of [1,.5])for(let i=0;i<24;i++){const a=i*Math.PI/12;C.drawImage(B.canvas,Math.cos(a)*r*k,Math.sin(a)*r*k)}
 g.save();g.setTransform(1,0,0,1,0,0);
 const glow=clamp(+q.hlGlow||0,0,4)*Math.hypot(m.a,m.b);
 if(glow>0){g.shadowColor=B.fillStyle;g.shadowBlur=glow;for(let i=Math.round(clamp(+q.hlGlowA||2,1,4));i>0;i--)g.drawImage(C.canvas,X,Y);g.shadowBlur=0;g.shadowColor='transparent'}
 g.drawImage(C.canvas,X,Y);
 g.filter='brightness(1.35)';g.drawImage(A.canvas,X,Y);g.restore()}
function hlFields(o){hlDef(o);let h='<h4>Nhấp nháy làm nổi bật</h4>'+field('Bật sáng nhấp nháy (có trong video)',o,'hl','check','',soft);
 if(!o.hl)return h;
 return h+field('Màu viền',o,'hlColor','color','',soft)+field('Độ dày viền (m)',o,'hlW','number','min="0.05" max="1.5" step="0.05"',soft)+field('Cỡ quầng sáng (m, 0 = tắt)',o,'hlGlow','number','min="0" max="4" step="0.1"',soft)+field('Độ đậm quầng sáng (1–4)',o,'hlGlowA','number','min="1" max="4" step="1"',soft)+field('Số lần nháy mỗi giây',o,'hlRate','number','min="0.5" max="6" step="0.5"',soft)+field('Nháy từ giây (0 = ngay từ đầu)',o,'hlFrom','number','min="0" step="0.1"',soft)+field('Thôi nháy từ giây (0 = đến hết)',o,'hlTo','number','min="0" step="0.1"',soft)+row(pvBtn('hl'+o.id,()=>{audioInit();seek(Math.max(0,(+o.hlFrom||0)-.5));follow=true;playing=true;ui()}))}

/* --- mặc định cho trường mới: file cũ mở được, hiển thị như trước --- */
function migrate3(){if(!Array.isArray(S.cuts))S.cuts=[];scoreCfg();for(const o of [...(S.objs||[]),...S.vehicles])hlDef(o);
 for(const c of S.cuts){if(c.id==null)c.id=uid();if(c.fade===undefined)c.fade=.6;if(c.clear===undefined)c.clear=true;if(c.label===undefined)c.label=''}
 S.map=S.map||{};if(!S.map.groundColor)S.map.groundColor=GROUND_DEF;if(!S.map.arrowStyle)S.map.arrowStyle='diag';
 for(const v of S.vehicles){if(v.hideAt===undefined)v.hideAt=0;if(v.skin===undefined)v.skin='';if(v.v0===undefined)v.v0=0;if(v.react===undefined)v.react=0;if(v.stopLamp===undefined)v.stopLamp=true;if(v.v0kmh===undefined)v.v0kmh=+((+v.v0||0)*3.6).toFixed(1)}
 for(const v of S.vehicles)for(const f of v.fx||[])if(f.type=='tuyen')Object.assign(f,{type:'path',color:'#37d67a',len:80,area:false,wheels:true,arrows:true,tag:false,tagText:''}); // 'tuyen' chỉ có ở bản app 20/12/2026 lần 128, đã bỏ
 for(const p of S.popups||[]){if(p.kicker===undefined)p.kicker='';if(p.footer===undefined)p.footer=''}
 for(const o of S.objs||[])if(o.k!='signal'&&o.k!='gantry'){if(o.tOn===undefined)o.tOn=0;if(o.tOff===undefined)o.tOff=0;if(o.k=='island'&&o.curbR===undefined)o.curbR=9}
 for(const r of S.roads){if(r.lanesA===undefined)r.lanesA=0;if(r.lanesB===undefined)r.lanesB=0}}

/* --- biển phụ dựng sẵn (vẽ bằng mã, không nhúng ảnh) --- */
SIGNS.push({id:'S.RP',g:'S',code:'S.RP',vars:[],name:'Biển phụ dựng sẵn: xe máy, xe đạp được rẽ phải khi đèn đỏ'});
DRAW[norm('S.RP')]=g=>{g.fillStyle='#1f4fb0';rr(g,-49,-29,98,58,5);g.strokeStyle='#fff';g.lineWidth=1.6;g.strokeRect(-45.5,-25.5,91,51);
 txt(g,'XE MÁY, XE ĐẠP',0,-14,12.5,'#fff',86);txt(g,'ĐƯỢC RẼ PHẢI KHI ĐÈN ĐỎ',0,1.5,7.6,'#fff',86);txt(g,'VÀ NHƯỜNG ĐƯỜNG',0,11.5,7.6,'#fff',86);txt(g,'CHO NGƯỜI ĐI BỘ',0,20.5,7.6,'#fff',86)};
LAW[norm('S.RP')]='Biển phụ đặt cùng đèn tín hiệu: chỉ xe máy, xe đạp được rẽ phải khi đèn tròn đỏ, phải nhường người đi bộ và xe đang đi theo đèn xanh. Ô tô vẫn chờ đèn xanh. Tóm tắt theo Luật Trật tự, an toàn giao thông đường bộ 2024 (Điều 11); đối chiếu văn bản gốc và QCVN 41:2024/BGTVT.';
SIGNS.push({id:'S.RP2',g:'S',code:'S.RP2',vars:[],name:'Biển phụ dựng sẵn: xe 02 bánh được phép rẽ phải khi đèn đỏ'});
DRAW[norm('S.RP2')]=g=>{g.fillStyle='#1f4fb0';rr(g,-49,-29,98,58,5);g.strokeStyle='#fff';g.lineWidth=1.6;g.strokeRect(-45.5,-25.5,91,51);
 txt(g,'XE 02 BÁNH',0,-11,15,'#fff',86);txt(g,'ĐƯỢC PHÉP RẼ PHẢI',0,6,9.2,'#fff',86);txt(g,'KHI ĐÈN ĐỎ',0,17.5,9.2,'#fff',86)};
LAW[norm('S.RP2')]='Biển phụ đặt cùng đèn tín hiệu: xe 02 bánh (xe máy, xe đạp) được rẽ phải khi đèn tròn đỏ, phải nhường người đi bộ và xe đang đi theo đèn xanh. Ô tô và xe khác vẫn chờ đèn xanh. Tóm tắt theo Luật Trật tự, an toàn giao thông đường bộ 2024 (Điều 11); đối chiếu văn bản gốc và QCVN 41:2024/BGTVT.';
