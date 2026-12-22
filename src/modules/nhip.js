/* ---------- tiếng nhịp: vụt, ting khi popup, khung phóng to, thước đo hiện ra (14/12/2026) ----------
 S.nhip: {on: true (mặc định), vol: 0–1,5 (mặc định .5), vut: tiếng vụt, ting: tiếng ting, cut: thẻ chuyển trường hợp, thuoc: thước đo và ô bảng kết quả, sai, dung, coi: âm lượng dấu ✗, dấu ✓, còi xe (0–1,5; 1 = như cũ)}.
 Riêng từng popup, khung phóng to: p.tieng, z.tieng = '' tự chọn | 'canh' vụt + hai tiếng gõ báo nguy | 'vut' chỉ vụt | 'off'. Tự chọn: khung viền đỏ thì báo nguy, còn lại là ting.
 Nguyên tắc trộn (để nghe thoải mái):
  - mỗi lúc một ý: hai tiếng vụt cách nhau ít nhất .9 giây, tới sát nhau thì bỏ tiếng sau; popup hiện sát dấu ✓ ✗ thì không ting thêm;
  - khung phóng to nhẹ nhất, popup đầy hơn; popup SAI dùng hai nốt trầm đi xuống, ĐÚNG và luật là ting ting đi lên;
  - đang có tiếng phanh, còi, va chạm thì tự nhỏ còn 60%; nhiều khung liên tiếp thì đổi nhẹ cao độ cho đỡ nhàm.
 Chỉ phụ thuộc T nên xem, tua và xuất video giống nhau. Đi qua playBuf. Bọc step, migrate, playFx, ghép sau squeal.js, trước ui.js. */
const nhipCfg=()=>{const c=S.nhip=S.nhip||{},d={on:true,vol:.5,vut:true,ting:true,cut:true,thuoc:true,sai:1,dung:1,coi:1};for(const k in d)if(c[k]===undefined)c[k]=d[k];return c};
const NHIPBUF=new Map();
let nhipRT={T:-1,pop:new Set(),vut:-9,dau:-9,to:-9,n:0};
/* vut: gió lướt, dải lọc quét lên rồi xuống, không có đầu nhọn. ting: chuông nhỏ, tắt dần; go: gõ gỗ trầm cho phần SAI; bop: tiếng bật rất ngắn. */
function nhipBuf(id){if(NHIPBUF.has(id))return NHIPBUF.get(id);const sr=AC.sampleRate,[k,a]=id.split(':'),N=+a||0,Rn=rng('nhip'+id),
  V={vut:[.36,520,1750,800],vutto:[.5,380,1450,600],vutcut:[.66,280,1250,440]}[k],
  C={ting:[[0,[1046.5,1174.7,1318.5][N]||1174.7,.5,.55]],tingting:[[0,1046.5,.8,.55],[.13,1568,.8,.75]],go:[[0,392,1,.4],[.15,311,1,.5]],canh:[[0,740,.9,.16],[.11,740,1,.28]],bop:[[0,N?880:660,.7,.11]],chipok:[[0,1318.5,.6,.45]],chipsai:[[0,349,.8,.2]]}[k];
 const dur=V?V[0]:Math.max(...C.map(c=>c[0]+c[3]))+.02,n=Math.round(sr*dur),b=AC.createBuffer(1,n,sr),d=b.getChannelData(0);
 if(V){const m=1+(N-1)*.12;let l=0,bd=0,g=0,q=1/1.15,A=0,l2=0,l3=0;for(let i=0;i<n;i++){const u=i/n;if(i%32==0){const f=(u<.42?V[1]*Math.pow(V[2]/V[1],u/.42):V[2]*Math.pow(V[3]/V[2],(u-.42)/.58))*m;g=Math.tan(Math.PI*f/sr);A=1/(1+g*(g+q))}
   const h=Rn()*2-1-l,v=A*(bd+g*h),w=l+g*v;bd=2*v-bd;l=2*w-l;l2+=(v*q-l2)*.4;l3+=(l2-l3)*.4;const e=u<.42?Math.pow(Math.sin(Math.PI/2*u/.42),2.2):Math.pow(Math.cos(Math.PI/2*(u-.42)/.58),2);d[i]=l3*e}}
 else for(const [t0,f,amp,len] of C){const go=k=='go'||k=='canh'||k=='chipsai'||k=='bop',P=go?[[1,1,7],[3.93,.16,28],[2,.12,14]]:[[1,1,5.5],[2.003,.3,8],[3.01,.11,13],[4.17,.05,20]];
   for(let i=Math.round(t0*sr);i<n;i++){const t=i/sr-t0;if(t>len)break;let s=0;for(const [r,x,dc] of P)s+=Math.sin(2*Math.PI*f*r*t)*x*Math.exp(-dc*t*(.55/len));d[i]+=s*amp*Math.min(1,t/(go?.004:.003))*Math.min(1,(len-t)/.05)}}
 // cân: vụt theo độ to trung bình, nốt theo đỉnh
 let s=0,p=0;for(const v of d){s+=v*v;p=Math.max(p,Math.abs(v))}const g=V?{vut:.066,vutto:.075,vutcut:.075}[k]/Math.sqrt(s/n):{ting:.26,tingting:.33,go:.3,canh:.3,bop:.24,chipok:.26,chipsai:.24}[k]/p;for(let i=0;i<n;i++)d[i]*=g;
 NHIPBUF.set(id,b);return b}
function nhipPhat(id,vol=1){const c=nhipCfg();if(seeking||!AC||!c.on)return;const on=sim.some(o=>o.sqH&&o.sqTo&&o.sqEnd>T)||T-nhipRT.to<.9;playBuf(nhipBuf(id),{vol:clamp(+c.vol,0,1.5)*2*vol*(on?.6:1)})}
function nhipVut(id,vol){if(!nhipCfg().vut||T-nhipRT.vut<.9)return;nhipRT.vut=T;nhipPhat(id,vol)}
const nhipDo=c=>{if(!/^#[0-9a-f]{6}$/i.test(c||''))return false;const [r,g,b]=[1,3,5].map(i=>parseInt(c.substr(i,2),16));return r>170&&g<110&&b<110};
const nhipTing=(id,vol)=>{if(nhipCfg().ting&&T-nhipRT.dau>.6)nhipPhat(id,vol)};
function nhipStep(t0){const r=nhipRT,hit=t=>+t>=t0-1e-9&&+t<T-1e-9,c=nhipCfg();if(T<r.T)nhipRT=Object.assign(r,{pop:new Set(),vut:-9,dau:-9,to:-9,n:0,cho:[]});r.T=T;const cho=r.cho=r.cho||[];
 const now=popActive(),moi=now.filter(a=>!r.pop.has(a.p.id));r.pop=new Set(now.map(a=>a.p.id));if(crashes.length&&hit(crashes[crashes.length-1].t))r.to=T;
 if(seeking||!c.on){cho.length=0;return}
 for(const q of S.cuts||[])if(c.cut&&q.snd!='brake'&&hit(Math.max(DT,+q.t-Math.max(.05,+q.fade||.6)/2)))nhipVut('vutcut',.85); // thẻ bay vào trước mốc nửa nhịp
 for(const {p} of moi){if(p.tieng=='off')continue;nhipVut('vutto',.85);if(p.tieng=='vut')continue;const sai=p.theme=='chSai',id=p.tieng=='canh'?'canh':sai?'go':'tingting';cho.push([T+.17,id,id=='tingting'?.75:.8])}
 for(const z of S.zooms||[])if(z.on&&z.tieng!='off'&&hit(z.t)){const i=r.n++%3,nguy=z.tieng=='canh'||!z.tieng&&nhipDo(z.color);nhipVut('vut:'+i,.7);if(z.tieng!='vut')cho.push([T+.15,nguy?'canh':'ting:'+i,nguy?.75:.6])}
 if(c.thuoc){for(const v of S.vehicles)for(const f of v.fx||[])if(f.type=='gap'&&hit(f.t)&&!vGone(v))nhipPhat('bop:'+(+f.len>0?1:0),.8);
  const q=S.score;if(q&&q.on&&!kqAn())(q.items||[]).forEach((it,i)=>{if(hit(+q.t+i*.5))nhipPhat(it.ok?'chipok':'chipsai',.8)})}
 for(let i=cho.length-1;i>=0;i--)if(T>=cho[i][0]-1e-9){const [,id,v]=cho.splice(i,1)[0];nhipTing(id,v)}}
{const step0=step;step=function(){const t0=T;step0();nhipStep(t0)}}
{const mig0=migrate;migrate=function(){const r=mig0.apply(this,arguments);nhipCfg();return r}}
// dấu ✓ ✗: nhớ giờ để popup không ting chồng lên; chỉnh độ to của dấu và còi xe
{const f0=playFx;playFx=function(f,v){if(f.type=='horn')nhipRT.to=T+Math.max(0,+f.dur-.9);if(f.type!='x'&&f.type!='v'&&f.type!='horn')return f0(f,v);if(f.type!='horn')nhipRT.dau=T;const c=nhipCfg(),k=clamp(+(f.type=='horn'?c.coi:f.type=='x'?c.sai:c.dung),0,1.5);if(k==1)return f0(f,v);if(k<=0||!AC)return;
 const p0=playBuf;try{playBuf=(b,o={})=>p0(b,Object.assign({},o,{vol:(o.vol??1)*k}));return f0(f,v)}finally{playBuf=p0}}}
function nhipPanel(q){const c=nhipCfg(),nghe=(...L)=>{if(!audioInit()){say('Trình duyệt không phát được âm thanh');return}stopAudio();for(const [ms,id,v] of L)setTimeout(()=>playBuf(nhipBuf(id),{vol:+c.vol*2*v}),ms)};
 return`<h4>Tiếng nhịp: vụt, ting khi popup và khung phóng to hiện ra</h4>`+field('Bật tiếng nhịp',c,'on','check','',q)+(c.on?field('Âm lượng (0–1,5)',c,'vol','number','min="0" max="1.5" step="0.1"',v=>{c.vol=clamp(v,0,1.5);q()})+field('Tiếng vụt',c,'vut','check','',q)+field('Tiếng ting',c,'ting','check','',q)+field('Thẻ chuyển trường hợp',c,'cut','check','',q)+field('Thước đo, bảng kết quả',c,'thuoc','check','',q)
  +row(btn('▶ Khung phóng to',()=>nghe([0,'vut:1',.7],[150,'ting:1',.6])),btn('▶ Khung báo nguy',()=>nghe([0,'vut:1',.7],[150,'canh',.75])),btn('▶ Popup đúng',()=>nghe([0,'vutto',.85],[170,'tingting',.75])),btn('▶ Popup sai',()=>nghe([0,'vutto',.85],[170,'go',.8]))):'')
  +field('Âm lượng dấu ✗ (0–1,5)',c,'sai','number','min="0" max="1.5" step="0.1"',v=>{c.sai=clamp(v,0,1.5);q()})+field('Âm lượng dấu ✓ (0–1,5)',c,'dung','number','min="0" max="1.5" step="0.1"',v=>{c.dung=clamp(v,0,1.5);q()})+field('Âm lượng còi xe (0–1,5)',c,'coi','number','min="0" max="1.5" step="0.1"',v=>{c.coi=clamp(v,0,1.5);q()})}
const nhipRieng=o=>{if(o.tieng===undefined)o.tieng='';return select('Tiếng khi hiện ra',o,'tieng',{'':'Tự chọn theo nội dung',canh:'Vụt + gõ báo nguy',vut:'Chỉ tiếng vụt',off:'Không tiếng'},soft)};
