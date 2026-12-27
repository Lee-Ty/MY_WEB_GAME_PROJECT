/* ---------- mặt đường hỏng, vùng ngập, quả bóng (28/12/2026) ----------
 AREA.oga (tab Map > Công trình > "Ổ gà"): hố lõm có mép nhựa vỡ, đá dăm văng quanh (da: số viên, vang: văng xa mấy mét).
 AREA.dadam ("Đá dăm rơi vãi"): đá rải trong một vùng w × len, day: số viên mỗi m².
 AREA.ngap ("Vùng nước ngập"): vũng nước trên mặt đường w × len, mép lượn, giữa sâu. sau (0–1): đậm nhạt.
   Xe đang ở trong nước tự có vòng nước quanh thân, sóng rẽ hai bên; chạy nhanh (trên khoảng 25 km/h) thì nước bắn lên đầu xe.
 Người đi bộ kiểu 'bong': quả bóng lăn, đi bằng lịch trình như người đi bộ. Kiểu 'chau': chậu hoa đứng yên (là "người đi bộ" để xe húc vào thì có hiệu ứng va chạm).
 Tòa nhà style 'cauvuot': mặt cầu vượt bắc ngang trên đường, trong mờ để thấy xe dưới gầm.
 Mọi hình theo giờ cảnh T và hàm băm, không ngẫu nhiên. Ba kiểu hình: Gốc, Đông Hồ (nét mực), Sa bàn ngọc trai (bóng mềm, không nét mực).
 Không có vật nào loại này thì hình ra không đổi. Nạp sau style_*.js vì bọc drawArea và drawVehicle. */
AREA.oga={n:'Ổ gà',g:'build',d:{w:1.5,len:1.8,da:26,vang:1.1},f:[['Rộng (m)','w'],['Dài (m)','len'],['Số viên đá quanh miệng','da'],['Đá văng xa (m)','vang']]};
AREA.dadam={n:'Đá dăm rơi vãi',g:'build',d:{w:2.4,len:5,day:9},f:[['Rộng (m)','w'],['Dài (m)','len'],['Số viên mỗi m²','day']]};
AREA.ngap={n:'Vùng nước ngập',g:'build',d:{w:14,len:30,sau:.6},f:[['Rộng (m)','w'],['Dài (m)','len'],['Độ sâu (0–1, càng lớn càng đậm)','sau']]};
PEDSTYLE.bong='Quả bóng lăn';PEDSTYLE.chau='Chậu hoa (đứng yên)';
const MATD=(()=>{const {shape,ell,fill,edge,ln,moved,ban,mix,sh}=STK;
const kieu=()=>styleOf().id,muc=()=>kieu()=='dongho',ngoc=()=>kieu()=='ngoctrai';
const so=id=>hash('md'+id)%997;
// hình méo tự nhiên: n điểm quanh tâm, lồi lõm theo hàm băm
const meo=(a,b,n,s,k=.16)=>shape([...Array(n)].map((_,i)=>{const q=i/n*Math.PI*2,r=1+(ban(i,s,1)-.5)*2*k;return[Math.cos(q)*a*r,Math.sin(q)*b*r]}));
// một viên đá dăm: đa giác nhỏ, sáng trên trái, bóng dưới phải
function vien(g,x,y,r,s){const n=5+(ban(s,1)*3|0),P=[...Array(n)].map((_,i)=>{const q=i/n*Math.PI*2+ban(s,2)*6,k=r*(.75+.45*ban(i,s,3));return[x+Math.cos(q)*k,y+Math.sin(q)*k*.85]}),p=shape(P,0),c=['#a9a49a','#8f8a80','#c4beb0','#7d7a74'][ban(s,4)*4|0];
 fill(g,moved(p,r*.35,r*.42),'#00000059');fill(g,p,c);g.save();g.clip(p);fill(g,ell(x-r*.3,y-r*.35,r*.55),sh(c,.3));g.restore();if(muc())edge(g,p,'#2b211a',r*.26)}
function oga(g,o){const w=Math.max(.4,+o.w||1.5)/2,l=Math.max(.4,+o.len||1.8)/2,s=so(o.id),I='#2b211a';
 const van=meo(w*1.28,l*1.24,15,s+1,.1),mieng=meo(w,l,15,s,.13),long=meo(w*.74,l*.74,13,s+2,.12);
 g.save();if(ngoc()){g.shadowColor='rgba(14,20,32,.35)';g.shadowBlur=.2*Math.hypot(g.getTransform().a,g.getTransform().b)}fill(g,van,sh(ASPHALT,muc()?.13:.16));g.restore(); // vành nhựa bạc màu quanh miệng
 // vết nứt toả ra
 for(let i=0;i<7;i++){const q=i/7*Math.PI*2+ban(i,s)*.6,L=.35+.5*ban(i,s,2);let x=Math.cos(q)*w*1.05,y=Math.sin(q)*l*1.05;for(let j=0;j<3;j++){const a=q+(ban(i,j,s)-.5)*1.3,X=x+Math.cos(a)*L/3*1.6,Y=y+Math.sin(a)*L/3*1.6;ln(g,x,y,X,Y,.07-.018*j,sh(ASPHALT,-.5));x=X;y=Y}}
 fill(g,mieng,'#4a3a2c');g.save();g.clip(mieng);fill(g,moved(meo(w,l,15,s,.13),.13,.17),'#7a6248');fill(g,moved(long,.1,.13),'#93795a');
 for(let i=0;i<14;i++)vien(g,(ban(i,s,5)-.5)*w*1.5,(ban(i,s,6)-.5)*l*1.5,.05+.05*ban(i,s,7),i*7+s);
 // thành hố phía nắng tối, phía đối diện hắt sáng
 g.lineWidth=.3;g.strokeStyle='#1a120bcc';g.save();g.translate(.07,.09);g.stroke(mieng);g.restore();g.restore();
 edge(g,mieng,muc()?I:'#26211d',muc()?.11:.05);if(!muc()){g.save();g.clip(van);g.translate(.05,.06);edge(g,mieng,'#ffffff38',.05);g.restore()}
 const n=Math.min(120,Math.max(0,+o.da||0)),v=+o.vang||1;for(let i=0;i<n;i++){const q=ban(i,s,8)*Math.PI*2,k=v*ban(i,s,9)*ban(i,s,10);vien(g,Math.cos(q)*(w*1.1+k),Math.sin(q)*(l*1.1+k),.055+.07*ban(i,s,11),i*3+s+50)}}
function dadam(g,o){const w=Math.max(.3,+o.w||2.4),l=Math.max(.3,+o.len||5),s=so(o.id),n=Math.min(500,Math.round(w*l*Math.max(0,+o.day||0)));
 fill(g,meo(w*.5,l*.5,16,s,.1),'#a3957c3d');for(let i=0;i<n;i++){const q=ban(i,s,1)*Math.PI*2,r=Math.sqrt(ban(i,s,2)),k=.9+.2*ban(i,s,4);vien(g,Math.cos(q)*r*w/2*k,Math.sin(q)*r*l/2*k,.055+.085*ban(i,s,3)*ban(i,s,5),i+s)}}
/* ---- nước ngập ---- */
const bien=(o,d=0)=>{const w=Math.max(2,+o.w||14)/2-d,l=Math.max(2,+o.len||30)/2-d,s=so(o.id),P=[],b=(k,q)=>.35*Math.sin(k*.45+s+q*1.9)+.22*Math.sin(k*1.1+s*.7+q*3.1);
 // hai đầu lượn nhiều (nước tràn lên dốc), hai bên sát lề thì thẳng
 const nx=Math.max(4,Math.round(w*2/1.6)),ny=Math.max(4,Math.round(l*2/2.4));for(let i=0;i<=nx;i++){const x=-w+2*w*i/nx,u=Math.abs(x)/w;P.push([x,-l+1.6*Math.pow(u,3)+b(x,1)*1.7])}for(let i=1;i<ny;i++){const y=-l+1.6+(2*l-3.2)*i/ny;P.push([w+b(y,2)*.25,y])}
 for(let i=nx;i>=0;i--){const x=-w+2*w*i/nx,u=Math.abs(x)/w;P.push([x,l-1.6*Math.pow(u,3)+b(x,3)*1.7])}for(let i=ny-1;i>0;i--){const y=-l+1.6+(2*l-3.2)*i/ny;P.push([-w+b(y,4)*.25,y])}return shape(P)};
const trongNuoc=(o,x,y)=>{const q=toLocal(o,{x,y});return Math.abs(q.x)<(+o.w||14)/2&&Math.abs(q.y)<(+o.len||30)/2-.6};
const vung=(x,y)=>(S.objs||[]).find(o=>o.k=='ngap'&&objOn(o)&&trongNuoc(o,x,y));
const MAU=()=>ngoc()?{n:'#7d97a6',s:'#4c6b80',v:'#e8f4fa',t:'#c6dde8'}:muc()?{n:'#a08a63',s:'#77694e',v:'#f6ecd0',t:'#d9c79c'}:{n:'#8d8a76',s:'#66685c',v:'#eef4f2',t:'#c9cfc4'};
function ngap(g,o){const M=MAU(),sau=clamp(o.sau==null?.6:+o.sau,0,1),w=+o.w||14,l=+o.len||30,p=bien(o),t=songT(),s=so(o.id);
 g.save();fill(g,bien(o,-.45),'#1a1c2033'); // mặt đường ướt sẫm quanh mép
 g.save();g.globalAlpha*=.62+.3*sau;fill(g,p,M.n);g.restore();g.clip(p);
 // sâu dần vào giữa
 const gr=g.createLinearGradient(0,-l/2,0,l/2),c=a=>{const [r,q,b]=STK.rgb(M.s);return`rgba(${r},${q},${b},${a})`};gr.addColorStop(0,c(0));gr.addColorStop(.22,c(.75*sau));gr.addColorStop(.78,c(.75*sau));gr.addColorStop(1,c(0));g.fillStyle=gr;g.fillRect(-w/2-1,-l/2-2,w+2,l+4);
 // ánh trời loang và gợn sóng nhỏ trôi chậm
 for(let i=0;i<Math.round(w*l/16);i++){const x=(ban(i,s,1)-.5)*w,y=(ban(i,s,2)-.5)*l,L=.7+1.3*ban(i,s,3),q=.55+.45*Math.sin(t*(.8+ban(i,s,4))+i),d=.25*Math.sin(t*.7+i*2);g.globalAlpha=.2+.38*q;g.strokeStyle=ban(i,s,5)>.35?M.t:M.v;g.lineWidth=muc()?.1:.075;g.lineCap='round';g.beginPath();g.moveTo(x-L,y+d);g.quadraticCurveTo(x-L/2,y+d-.24,x,y+d);g.quadraticCurveTo(x+L/2,y+d+.24,x+L,y+d);g.stroke()}
 g.globalAlpha=1;
 // sóng của từng xe đang lội nước
 g.rotate(-(o.r||0)*Math.PI/180);g.translate(-o.x,-o.y);for(const v of sim){if(!v.visible||v.v.type=='ped'||!trongNuoc(o,v.x,v.y))continue;song(g,v,M,t)}
 g.restore();if(muc()){g.save();edge(g,p,'#2b211a88',.08);g.restore()}else{g.save();g.globalAlpha*=.5;edge(g,p,M.v,.08);g.restore()}}
// sóng rẽ hai bên và đuôi sóng phía sau; xe đứng yên thì chỉ còn vòng gợn lan ra
function song(g,v,M,t){const A=TYPES[v.v.type],l=A.l/2,w=A.w/2,sp=v.sp,k=clamp(sp/9,0,1.25);g.save();g.translate(v.x,v.y);g.rotate(v.h+Math.PI/2);g.lineCap='round';
 for(let i=0;i<3;i++){const u=(t*.55+i/3)%1,r=.25+u*1.5;g.globalAlpha=(1-u)*.55*(1-.5*Math.min(1,k));g.strokeStyle=M.v;g.lineWidth=.09;g.beginPath();g.roundRect(-w-r,-l-r,2*(w+r),2*(l+r),w*.6+r);g.stroke()}
 if(k>.05){const L=2+8*k,R=.6+4.2*k;for(const s of [-1,1]){for(let j=0;j<3;j++){const f=1-j*.27,d=Math.sin(t*7+j*2)*.08;g.globalAlpha=(.85-.22*j)*Math.min(1,.35+k);g.strokeStyle=j?M.t:M.v;g.lineWidth=(.34-.09*j)*(.5+.7*k);g.beginPath();g.moveTo(s*w*.75,-l-.15-.5*k*f);g.bezierCurveTo(s*(w+.5+R*.3*f),-l+.3+d,s*(w+R*.75*f),l*.4,s*(w+R*f),l+L*f*.6);g.stroke()}
   // bọt trắng dọc hông
   for(let j=0;j<12;j++){const u=(j/12+t*.9)%1,x=s*(w+.15+R*.55*u+.25*ban(j,s+3)),y=-l+u*(2*l+L*.5);g.globalAlpha=(1-u)*.8*Math.min(1,k*1.5);fill(g,ell(x,y,.1+.13*ban(j,9)*(1+k)),M.v)}}
  g.globalAlpha=.4*Math.min(1,k);const q=shape([[-w*.7,l],[w*.7,l],[w*1.1,l+L*.8],[0,l+L],[-w*1.1,l+L*.8]]);fill(g,q,M.v)}
 g.restore()}
// phần nước nằm TRÊN xe: ngập ngang thân (dải nước ôm mép xe) và nước bắn lên đầu xe khi chạy nhanh
function trenXe(g,v,o){const M=MAU(),A=TYPES[v.v.type],l=A.l/2,w=A.w/2,k=clamp((v.sp-6)/6,0,1),t=songT();g.save();g.translate(v.x,v.y);g.rotate(v.h+Math.PI/2);
 g.globalAlpha=.55;g.strokeStyle=M.n;g.lineWidth=.3;g.beginPath();g.roundRect(-w-.02,-l-.02,2*w+.04,2*l+.04,w*.5);g.stroke();
 if(k>0){for(let j=0;j<34;j++){const s=j%2?1:-1,u=(ban(j,1)+t*(1.5+ban(j,2)))%1,x=s*(ban(j,3)*w*1.1+u*(.7+1.9*k)*ban(j,4)),y=-l-.7*Math.sin(u*Math.PI)*(1+k)+u*(1.4+1.3*k)*(.5+ban(j,5));g.globalAlpha=(1-u)*.9*k;fill(g,ell(x,y,.09+.17*ban(j,6)*(.6+.6*k)),M.v)}
  g.globalAlpha=.6*k;for(const s of [-1,1]){const p=shape([[0,-l-.35],[s*w*.7,-l-.75-.5*k],[s*(w+.9*k),-l-.1],[s*(w+1.5*k),-l+1.2],[s*w*.95,-l+.7],[s*w*.4,-l+.25+.4*k]]);fill(g,p,M.v)}}
 g.restore()}
/* ---- cầu vượt bắc ngang phía trên đường (vật 'building' có style 'cauvuot'): mặt cầu vẽ trong mờ để thấy xe đứng dưới gầm; w dài cầu, len bề rộng mặt cầu ---- */
function cauVuot(g,o){const w=+o.w/2,l=+o.len/2,m=muc(),mat=ngoc()?'#6c727c':'#8a8577',I=m?'#2b211a':'#4a505a';g.save();
 g.globalAlpha*=.2;g.fillStyle='#0c1018';g.fillRect(-w,-l+1.1,2*w,2*l+.7);g.restore();
 g.save();g.globalAlpha*=.14;g.fillStyle=mat;g.fillRect(-w,-l,2*w,2*l);g.globalAlpha=.85;g.fillRect(-w,-l,w-7.8,2*l);g.fillRect(7.8,-l,w-7.8,2*l);g.restore();
 g.save();g.globalAlpha*=.55;line(g,-w,0,w,0,.14,WH,[2,1.6]);g.restore();
 for(const s of [-1,1]){const y=s*(l-.4);g.fillStyle='#00000040';g.fillRect(-w,y-.4+.28,2*w,.95);g.fillStyle=ngoc()?'#e6dfd0':'#cfc6ae';g.fillRect(-w,y-.42,2*w,.84);line(g,-w,y-.42,w,y-.42,m?.12:.07,I);line(g,-w,y+.42,w,y+.42,m?.12:.07,I);for(let x=-w+1;x<w;x+=2.4)line(g,x,y-.3,x,y+.3,.09,I+'99')}
 if(o.sign)for(const s of [-1,1])STK.chu(g,o.sign,s*11.6,1.9,1.15,'#ffffff',{max:7.2})}
/* ---- quả bóng lăn: sọc trên bóng chạy theo quãng đường đi ---- */
function bong(g,o){const k=clamp(+VIEW().actorScale||1.3,.8,2.2),r=.32*k,c=/^#[0-9a-f]{6}$/i.test(o.v.color||'')?o.v.color:'#e8503a',ph=(o.s||0)/r;g.save();if(o.fade!=null)g.globalAlpha*=o.fade;fill(g,ell(o.x+r*.45,o.y+r*.55,r*1.02,r*.95),'#0000004d');g.translate(o.x,o.y);g.rotate(o.h);
 const p=ell(0,0,r);fill(g,p,'#fffaf0');g.save();g.clip(p);for(let i=0;i<4;i++){const q=ph+i*Math.PI/2,z=Math.cos(q),x=Math.sin(q)*r;if(z<=0)continue;fill(g,ell(x,0,r*.34*z+.01,r*.98),i%2?c:'#f2b52c')}g.rotate(-o.h);fill(g,ell(-r*.35,-r*.4,r*.3,r*.24),'#ffffffb0');g.restore();edge(g,p,muc()?'#2b211a':sh(c,-.55),r*(muc()?.2:.1));g.restore()}
/* ---- chậu hoa nhìn từ trên; bị xe húc thì đất, cánh hoa văng quanh ---- */
function chau(g,o){const k=clamp(+VIEW().actorScale||1.3,.8,2.2)*.62,s=so(o.v.id),c=/^#[0-9a-f]{6}$/i.test(o.v.color||'')?o.v.color:'#d7574b';g.save();if(o.fade!=null)g.globalAlpha*=o.fade;g.translate(o.x,o.y);g.scale(k,k);
 if(o.crashed)for(let i=0;i<22;i++){const q=ban(i,s)*7,r=1+1.3*ban(i,s,2);fill(g,ell(Math.cos(q)*r,Math.sin(q)*r,.07+.1*ban(i,s,3)),i%3?'#6b4a30':c)}
 fill(g,ell(.18,.24,1),'#00000045');const p=ell(0,0,.95);fill(g,p,'#b0643f');edge(g,p,muc()?'#2b211a':'#6e3a22',muc()?.12:.06);fill(g,ell(0,0,.76),'#5a3d28');
 for(let i=0;i<13;i++){const q=i*2.4,r=.18+.6*ban(i,s,5);fill(g,ell(Math.cos(q)*r,Math.sin(q)*r,.3),i%2?'#4f8a4c':'#3c7040')}
 for(let i=0;i<11;i++){const q=i*2.05+1,r=.62*ban(i,s,6)+.08,x=Math.cos(q)*r,y=Math.sin(q)*r;for(let j=0;j<5;j++)fill(g,ell(x+Math.cos(j*1.257)*.09,y+Math.sin(j*1.257)*.09,.075),i%3?c:'#f6d04d');fill(g,ell(x,y,.05),'#fff6cf')}g.restore()}
return{oga,dadam,ngap,vung,trenXe,bong,chau,cauVuot}})();
{const f0=drawArea;drawArea=function(g,o){const f=styleCtx(g)&&(o.k=='oga'||o.k=='dadam'||o.k=='ngap')&&MATD[o.k];if(!f)return f0(g,o);g.save();g.translate(o.x,o.y);g.rotate((o.r||0)*Math.PI/180);f(g,o);g.restore()}}
{const f0=drawBuilding;drawBuilding=function(g,o){return o.style=='cauvuot'&&styleCtx(g)?MATD.cauVuot(g,o):f0(g,o)}}
{const f0=drawVehicle;drawVehicle=function(g,o,t){if(o.v.type=='ped'&&(o.v.style=='bong'||o.v.style=='chau')&&styleCtx(g))return MATD[o.v.style](g,o);f0(g,o,t);if(o.v.type!='ped'&&styleCtx(g)&&S.objs.some(q=>q.k=='ngap')){const q=MATD.vung(o.x,o.y);if(q)MATD.trenXe(g,o,q)}}}
