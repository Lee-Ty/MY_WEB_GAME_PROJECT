/* ---------- vật trên map: vạch vùng, trạm buýt, bãi xe, công trình, giá long môn ---------- */
const ROT={0:'0°',45:'45°',90:'90°',135:'135°',180:'180°',225:'225°',270:'270°',315:'315°'};
// d: thông số mặc định; f: các ô chỉnh [nhãn, khóa, kiểu hoặc danh sách chọn]
const AREA={
 yellowbox:{n:'Vạch mắt võng',g:'mark',d:{w:7,len:10},f:[['Rộng (m)','w'],['Dài (m)','len']]},
 yellowarc:{n:'Vạch mắt võng rẽ (cung)',g:'mark',d:{w:4.9,len:4.9,R:3.25,bw:3.3,flip:false},f:[['Bán kính tim dải (m)','R'],['Rộng dải (m)','bw'],['Rẽ trái (lật ngang)','flip','check']]},
 chevron:{n:'Vạch xương cá',g:'mark',d:{w:3.2,w2:.3,len:18,style:'v',color:'white'},f:[['Rộng đầu lớn (m)','w'],['Rộng đầu nhọn (m)','w2'],['Dài (m)','len'],['Kiểu','style',{v:'Chữ V (xương cá)',slash:'Gạch chéo'}],['Màu','color',{white:'Trắng',yellow:'Vàng'}]]},
 crosswalk:{n:'Vạch đi bộ',g:'mark',d:{w:3.5,len:14},f:[['Bề rộng lối đi (m)','w'],['Chiều dài (m)','len']]},
 roadtext:{n:'Chữ trên đường',g:'mark',d:{w:6,len:3,text:'LÀN CHỜ XE 02 BÁNH',size:1,color:'white'},f:[['Nội dung','text','text'],['Cỡ chữ (m)','size'],['Màu','color',{white:'Trắng',yellow:'Vàng'}]]},
 busstop:{n:'Trạm xe buýt',g:'build',d:{w:3,len:16,shelter:true,name:'TRẠM XE BUÝT'},f:[['Rộng vạch đỗ (m)','w'],['Dài (m)','len'],['Có nhà chờ','shelter','check'],['Tên trạm','name','text']]},
 parking:{n:'Bãi giữ xe',g:'build',d:{w:20,len:24,slot:'car',fill:55,gate:'left',gatePos:0,barrier:'auto',name:'BÃI GIỮ XE'},f:[['Rộng (m)','w'],['Dài (m)','len'],['Loại ô đỗ','slot',{car:'Ô tô',moto:'Xe máy'}],['Tỉ lệ đã đỗ (%)','fill'],['Cổng nằm ở cạnh','gate',{left:'Trái',right:'Phải',top:'Trên',bottom:'Dưới'}],['Dịch cổng dọc cạnh (m)','gatePos'],['Thanh chắn','barrier',{auto:'Tự nâng khi xe tới',open:'Luôn mở',closed:'Luôn đóng',none:'Không lắp'}],['Tên bãi','name','text']]},
 driveway:{n:'Lối rẽ vào bãi',g:'build',d:{w:6,len:6,label:'LỐI VÀO',arrow:'in'},f:[['Rộng (m)','w'],['Dài (m)','len'],['Chữ','label','text'],['Mũi tên','arrow',{in:'Hướng vào (sang phải)',out:'Hướng ra (sang trái)',none:'Không'}]]},
 building:{n:'Tòa nhà',g:'build',d:{w:8,len:9,color:'',sign:'',style:''},f:[['Rộng (m)','w'],['Dài (m)','len'],['Màu mái (để trống: ngẫu nhiên)','color','text'],['Bảng hiệu','sign','text'],['Kiểu mái','style',{'':'Có máy lạnh, bồn nước, pin mặt trời',plain:'Khối trơn'}]]},
 island:{n:'Tiểu đảo tam giác',g:'build',d:{w:3,len:5,corner:'tl',curve:.3,grass:true,curbR:9},f:[['Rộng (m)','w'],['Dài (m)','len'],['Góc vuông ở','corner',{tl:'Trên trái',tr:'Trên phải',bl:'Dưới trái',br:'Dưới phải'}],['Độ cong cạnh huyền (0–0,8)','curve'],['Có cỏ ở giữa','grass','check'],['Bo cong mép vỉa hè góc ngoài nhánh rẽ (bán kính m, 0 = góc thường)','curbR']]},
 lamp:{n:'Cột đèn đường',g:'build',d:{w:3,len:1},f:[]}};
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const rng=seed=>{let a=hash(seed)||1;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const newArea=(k,x,y)=>Object.assign({id:uid(),k,x,y,r:0},AREA[k].d);
const toLocal=(o,p)=>{const a=-(o.r||0)*Math.PI/180,dx=p.x-o.x,dy=p.y-o.y;return{x:dx*Math.cos(a)-dy*Math.sin(a),y:dx*Math.sin(a)+dy*Math.cos(a)}};
function hitArea(o,p,pad=0){if(o.k=='yellowarc')return hitArc(o,p,pad);const q=toLocal(o,p),w=o.k=='chevron'?Math.max(+o.w,+o.w2,1.5):+o.w,len=+o.len;return Math.abs(q.x)<=w/2+pad&&Math.abs(q.y)<=len/2+pad}
function footprint(o){const w=+o.w||4,len=+o.len||4,a=(o.r||0)*Math.PI/180,ex=Math.abs(Math.cos(a))*w/2+Math.abs(Math.sin(a))*len/2,ey=Math.abs(Math.sin(a))*w/2+Math.abs(Math.cos(a))*len/2;
 let x0=o.x-ex,x1=o.x+ex,y0=o.y-ey,y1=o.y+ey;if(o.k=='busstop'&&o.shelter){const sx=Math.cos(a)*2.4,sy=Math.sin(a)*2.4;x0=Math.min(x0,x0+sx);x1=Math.max(x1,x1+sx);y0=Math.min(y0,y0+sy);y1=Math.max(y1,y1+sy)}return[x0,y0,x1,y1]}
const gateLocal=o=>{const w=+o.w/2,l=+o.len/2,p=+o.gatePos||0;return{left:[-w,p],right:[w,p],top:[p,-l],bottom:[p,l]}[o.gate||'left']};
function drawParking(g,o){const w=+o.w,len=+o.len,R=rng(o.id),x0=-w/2,y0=-len/2;
 g.fillStyle='#6a6d74';g.fillRect(x0,y0,w,len);
 const car_=o.slot!='moto',sw=car_?2.6:.95,sd=car_?5:2.1;
 const cols=[[x0+.5,1],[w/2-.5-sd,-1]];if(w>=2*sd+(car_?17:8))cols.push([-sd,-1],[0,1]);
 for(const [cx,face] of cols){for(let y=y0+.8;y+sw<=len/2-.6;y+=sw){const g_=gateLocal(o);if(Math.hypot(cx+sd/2-g_[0],y+sw/2-g_[1])<sd/2+2.6)continue;
  line(g,cx,y,cx+sd,y,.1,'#dfe2e6');line(g,cx,y+sw,cx+sd,y+sw,.1,'#dfe2e6');
  if(R()*100<+o.fill){const t=car_?'car':'moto',A=TYPES[t],col=['#e8ebf0','#2f6fd0','#c9352f','#262a31','#9aa3ad','#1f9d62','#e8a317'][R()*7|0];
   g.save();g.translate(cx+sd/2,y+sw/2);g.rotate(face*Math.PI/2);const k=car_?1:.95;g.scale(k,k);lampBrake=false;MODEL[t](g,A.w,A.l,col,0,{parked:true});g.restore()}}}
 // tường rào, chừa cổng
 const gp=gateLocal(o),side=o.gate||'left';g.strokeStyle='#d9d2c2';g.lineWidth=.45;
 for(const [s,ax,ay,bx,by] of [['top',x0,y0,-x0,y0],['bottom',x0,-y0,-x0,-y0],['left',x0,y0,x0,-y0],['right',-x0,y0,-x0,-y0]]){
  if(s!=side){line(g,ax,ay,bx,by,.45,'#d9d2c2');continue}const hor=s=='top'||s=='bottom',c=hor?gp[0]:gp[1];
  if(hor){line(g,ax,ay,c-3,ay,.45,'#d9d2c2');line(g,c+3,ay,bx,by,.45,'#d9d2c2')}else{line(g,ax,ay,ax,c-3,.45,'#d9d2c2');line(g,ax,c+3,bx,by,.45,'#d9d2c2')}}
 const nameY=0;roadText(g,0,y0+2.2,-(o.r||0)*Math.PI/180,o.name||'',1.15,'#ffffff',1);
 // trạm gác, biển P, thanh chắn
 const hor=side=='top'||side=='bottom',inx=side=='left'?1:side=='right'?-1:0,iny=side=='top'?1:side=='bottom'?-1:0,tx=hor?1:0,ty=hor?0:1;
 g.fillStyle='#e7e2d6';rr(g,gp[0]+tx*3.2+inx*.4-1,gp[1]+ty*3.2+iny*.4-1,2,2,.3);g.fillStyle='#b4443a';rr(g,gp[0]+tx*3.2+inx*.4-.75,gp[1]+ty*3.2+iny*.4-.75,1.5,1.5,.25);
 g.fillStyle=BLUE;rr(g,gp[0]-tx*4.4-1,gp[1]-ty*4.4-1,2,2,.3);g.fillStyle='#fff';g.font='bold 1.6px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('P',gp[0]-tx*4.4,gp[1]-ty*4.4+.08);
 if(o.barrier!='none'){let open=o.barrier=='open'?1:0;if(o.barrier=='auto'){const a=(o.r||0)*Math.PI/180,wx=o.x+gp[0]*Math.cos(a)-gp[1]*Math.sin(a),wy=o.y+gp[0]*Math.sin(a)+gp[1]*Math.cos(a);for(const s of sim)if(s.visible&&s.v.type!='ped')open=Math.max(open,clamp((9-Math.hypot(s.x-wx,s.y-wy))/3,0,1))}
  const bx=gp[0]+tx*2.7,by=gp[1]+ty*2.7,base=Math.atan2(-ty,-tx),turn=(inx*ty-iny*tx>0?-1:1)*open*1.45,L=5.4;
  g.save();g.translate(bx,by);g.rotate(base+turn);line(g,0,0,L,0,.34,'#f4f4f4');for(let s=.5;s<L-.4;s+=1.4)line(g,s,0,s+.7,0,.34,'#d71920');g.restore();g.fillStyle='#333';g.beginPath();g.arc(bx,by,.45,0,7);g.fill()}}
function drawBuilding(g,o){const R=rng(o.id),w=+o.w,len=+o.len,col=/^#[0-9a-f]{6}$/i.test(o.color)?o.color:['#a87967','#899397','#9a6d61','#b9b1a3','#b49370','#77877b','#d5cdbd','#8c8179'][R()*8|0];
 g.fillStyle='#00000030';rr(g,-w/2+.55,-len/2+.7,w,len,.42);g.fillStyle=shade(col,-.2);rr(g,-w/2,-len/2,w,len,.42);g.fillStyle=col;rr(g,-w/2+.28,-len/2+.28,w-.56,len-.56,.32);g.strokeStyle=shade(col,-.25);g.lineWidth=.09;rrPath(g,-w/2+.28,-len/2+.28,w-.56,len-.56,.32);g.stroke();
 g.fillStyle=shade(col,.16);rr(g,-w/2+.52,-len/2+.52,w-1.04,len-1.04,.24);g.fillStyle=shade(col,-.08);rr(g,-w/2+.7,-len/2+.7,w-1.4,.14,.06);line(g,-w/2+.55,-len/2+.94,w/2-.55,-len/2+.94,.07,'#f0e9d8');
 const spot=()=>[(R()-.5)*Math.max(0,w-3.2),(R()-.5)*Math.max(0,len-3.2)];
 if(o.style=='plain'){line(g,-w/2+.9,-len/2+.9,w/2-.9,-len/2+.9,.08,shade(col,-.08))} // khối trơn: không có máy lạnh, bồn nước trên mái
 else for(let i=0,n=2+(R()*3|0);i<n;i++){const [x,y]=spot(),t=R();
  if(t<.4){g.fillStyle='#d8dbdf';g.fillRect(x-.7,y-.5,1.4,1);g.fillStyle='#8d949c';g.beginPath();g.arc(x,y,.34,0,7);g.fill()}
  else if(t<.62){g.fillStyle='#0003';g.beginPath();g.arc(x+.25,y+.3,.95,0,7);g.fill();g.fillStyle='#c9d0d6';g.beginPath();g.arc(x,y,.95,0,7);g.fill();g.fillStyle='#e9eef2';g.beginPath();g.arc(x-.2,y-.2,.45,0,7);g.fill()}
  else if(t<.82){g.fillStyle='#23415f';g.fillRect(x-1.2,y-.8,2.4,1.6);for(let k=-.8;k<=.9;k+=.8)line(g,x+k,y-.8,x+k,y+.8,.06,'#7d9bbb')}
  else{g.fillStyle=shade(col,-.3);g.fillRect(x-1,y-.9,2,1.8);g.fillStyle=shade(col,.25);g.fillRect(x-.85,y-.75,1.7,1.5)}}
 if(o.front){const x=o.front>0?w/2:-w/2-.8;for(let y=-len/2+.2,i=0;y<len/2-.5;y+=.9,i++){g.fillStyle=i%2?'#f1ede4':shade(col,.05);g.fillRect(x,y,.8,Math.min(.9,len/2-y-.2))}}
 if(o.sign&&!(S.map||{}).hideNames){g.save();g.rotate(-(o.r||0)*Math.PI/180);g.font='bold 1.1px Arial';const tw=Math.min(w-.6,g.measureText(o.sign).width+.8);g.fillStyle='#fff';rr(g,-tw/2,-.8,tw,1.6,.3);txt(g,o.sign,0,.05,1.1,'#223',tw-.4);g.restore()}}
function drawArea(g,o){g.save();g.translate(o.x,o.y);g.rotate((o.r||0)*Math.PI/180);const w=+o.w,len=+o.len;
 if(o.k=='yellowbox')hatchRect(g,-w/2,-len/2,w,len,YELLOW,1.7);
 else if(o.k=='yellowarc')drawArc(g,o);
 else if(o.k=='chevron'){const col=o.color=='yellow'?YELLOW:WH,w2=+o.w2,half=y=>(w2+(w-w2)*(y+len/2)/len)/2;
  g.save();g.beginPath();g.moveTo(-w2/2,-len/2);g.lineTo(w2/2,-len/2);g.lineTo(w/2,len/2);g.lineTo(-w/2,len/2);g.closePath();g.fillStyle=ASPHALT;g.fill();g.clip();
  for(let y=-len/2-w;y<len/2+w;y+=1.9)if(o.style=='slash')line(g,-w,y+w,w,y-w,.34,col);else{line(g,0,y,w,y+w,.34,col);line(g,0,y,-w,y+w,.34,col)}g.restore();
  poly(g,[[-w2/2,-len/2],[w2/2,-len/2],[w/2,len/2],[-w/2,len/2]],null,col,.2)}
 else if(o.k=='crosswalk'){for(let y=-len/2+.2;y+.65<=len/2;y+=1.3){g.fillStyle='#f2f2f2';g.fillRect(-w/2,y,w,.65)}}
 else if(o.k=='roadtext')roadText(g,0,0,0,String(o.text||'').replace(/ XE /,'\nXE '),+o.size||1,o.color=='yellow'?YELLOW:'#e8e8e8');
 else if(o.k=='busstop'){line(g,-w/2,-len/2,-w/2,len/2,.18,YELLOW,[1.4,.7]);for(const y of [-len/2,len/2])line(g,-w/2,y,w/2,y,.18,YELLOW);
  g.strokeStyle=YELLOW;g.lineWidth=.18;g.beginPath();for(let y=-len/2,i=0;y<=len/2+.01;y+=1,i++)g[i?'lineTo':'moveTo'](w/2-(i%2?.85:.12),Math.min(y,len/2));g.stroke();
  roadText(g,-.3,0,0,'BUS',1.35,YELLOW,1.8);
  if(o.shelter){const L=Math.min(7,len*.55),x=w/2+.55;g.fillStyle='#b8a88c';g.fillRect(w/2+.2,-len/2,2.2,len);g.fillStyle='#0003';rr(g,x+.35,-L/2+.4,1.7,L,.3);g.fillStyle='#2f6f94';rr(g,x,-L/2,1.7,L,.3);g.fillStyle='#8cc3e0';rr(g,x+.22,-L/2+.22,1.26,L-.44,.2);for(let y=-L/2+1.2;y<L/2-.5;y+=1.2)line(g,x+.2,y,x+1.5,y,.07,'#2f6f94');
   g.save();g.translate(x+.85,L/2+1.3);g.rotate(-(o.r||0)*Math.PI/180);const d=SIGNS.find(s=>s.code=='I.434a');if(d){g.scale(.022,.022);paintSign(g,d,'','')}g.restore();
   g.save();g.translate(x+.85,0);g.rotate(Math.PI/2);txt(g,o.name||'',0,0,.62,'#10334a',L-.3);g.restore()}}
 else if(o.k=='parking')drawParking(g,o);
 else if(o.k=='driveway'){g.fillStyle='#c4b296';g.fillRect(-w/2,-len/2-.8,w,len+1.6);g.fillStyle='#62656c';g.beginPath();g.moveTo(-w/2,-len/2-1.2);g.quadraticCurveTo(-w/2+1.4,-len/2,-w/2+2,-len/2+.2);g.lineTo(w/2,-len/2+.2);g.lineTo(w/2,len/2-.2);g.lineTo(-w/2+2,len/2-.2);g.quadraticCurveTo(-w/2+1.4,len/2,-w/2,len/2+1.2);g.closePath();g.fill();
  line(g,-w/2,-len/2,-w/2,len/2,.16,'#eef0f0',[1,.8]);
  if(o.arrow!='none'){const s=o.arrow=='out'?-1:1;line(g,-1.3*s,len*.18,.7*s,len*.18,.3,'#eee');poly(g,[[1.7*s,len*.18],[.6*s,len*.18-.6],[.6*s,len*.18+.6]],'#eee')}
  if(o.label){g.save();g.translate(0,-len*.2);g.rotate(-(o.r||0)*Math.PI/180);txt(g,o.label,0,0,.9,'#ffe27a',w-.4);g.restore()}}
 else if(o.k=='building')drawBuilding(g,o);
 else if(o.k=='island')drawIsland(g,o);
 g.restore()}
// tiểu đảo tam giác (vỉa hè nổi giữa nhánh rẽ phải và giao lộ); cạnh huyền có thể cong lõm về phía góc vuông
function islandPts(o){const w=+o.w/2,l=+o.len/2,c=o.corner||'tl',sx=c[1]=='l'?-1:1,sy=c[0]=='t'?-1:1,P0=[sx*w,sy*l],P1=[-sx*w,sy*l],P2=[sx*w,-sy*l],k=clamp(+o.curve||0,0,.8),M=[(P1[0]+P2[0])/2,(P1[1]+P2[1])/2];return{P0,P1,P2,Q:[M[0]+(P0[0]-M[0])*k,M[1]+(P0[1]-M[1])*k]}}
function drawIsland(g,o){const {P0,P1,P2,Q}=islandPts(o),SIDE=(S.map&&S.map.sideColor)||'#c4b296';
 const path=(s=1,cx=0,cy=0)=>{const T_=p=>[cx+(p[0]-cx)*s,cy+(p[1]-cy)*s];g.beginPath();g.moveTo(...T_(P0));g.lineTo(...T_(P1));g.quadraticCurveTo(...T_(Q),...T_(P2));g.closePath()};
 g.lineJoin='round';path();g.fillStyle='#0003';g.save();g.translate(.15,.2);g.fill();g.restore();path();g.fillStyle=SIDE;g.fill();g.strokeStyle=WH;g.lineWidth=.3;g.stroke();
 if(o.grass){const cx=(P0[0]+P1[0]+P2[0])/3,cy=(P0[1]+P1[1]+P2[1])/3;path(.62,cx,cy);g.fillStyle='#7aa866';g.fill()}}
// bóng cột đèn: lớp mặt đất (dưới xe). Cột, cần và bóng đèn: vẽ sau xe vì đèn ở trên cao (10/12/2026)
function drawLampShadow(g,o){g.save();g.translate(o.x,o.y);g.rotate((o.r||0)*Math.PI/180);line(g,.25,.35,2.7,.35,.16,'#0003');g.restore()}
function drawLampPost(g,o){g.save();g.translate(o.x,o.y);g.rotate((o.r||0)*Math.PI/180);line(g,.03,.04,2.28,.04,.34,'#59625f');line(g,.05,-.02,2.28,-.02,.12,'#d5d0c2');g.fillStyle='#4d5653';g.beginPath();g.arc(0,0,.38,0,7);g.fill();g.fillStyle='#bdb7a8';g.beginPath();g.arc(0,0,.19,0,7);g.fill();line(g,1.82,0,2.1,0,.48,'#515b57');g.fillStyle='#3e4846';rr(g,1.92,-.39,.92,.78,.28);g.fillStyle='#d9d2c0';rr(g,2.05,-.27,.72,.54,.22);g.fillStyle='#faf2dc';rr(g,2.16,-.16,.47,.32,.16);g.strokeStyle='#3f4947';g.lineWidth=.07;rrPath(g,1.92,-.39,.92,.78,.28);g.stroke();g.restore()}

/* --- giá long môn --- */
const gantryAlongX=o=>o.dir=='up'||o.dir=='down';
const gantryPoint=(o,u)=>gantryAlongX(o)?{x:o.x+ +u,y:o.y}:{x:o.x,y:o.y+ +u};
const gantryLamp=(o,p)=>{const q=gantryPoint(o,p.u);return gantryAlongX(o)?{x:q.x,y:q.y+2.25}:{x:q.x+2.9,y:q.y+.9}};
const ICONS={car:'Ô tô con',bus:'Xe khách',truck:'Xe tải',moto:'Xe máy',bike:'Xe đạp'};
const newPanel=(u,o={})=>Object.assign({u,kind:'lane',icons:['car'],arrow:'S',sid:'',variant:'',value:'',text:'ĐƯỜNG\nPHÍA TRƯỚC',bg:'blue',w:2.8,h:3.4,light:'none',head:null},o);
const newGantry=(x,y,dir='up')=>({id:uid(),k:'gantry',x,y,r:0,dir,span:11,alpha:1,arch:true,stopBack:0,ctrl:true,panels:[newPanel(-2,{}),newPanel(2,{icons:['moto','bike']})]});
// tự đặt mỗi bảng giữa một làn của đường nằm dưới giá
function gantryAuto(o){const vert=gantryAlongX(o),r=S.roads.find(r=>r.dir==(vert?'v':'h')&&Math.abs((vert?o.x:o.y)-r.c)<hw(r)+3);if(!r){say('Hãy đặt giá long môn lên một đường cùng chiều với hướng xe');return false}
 const side=o.dir=='up'||o.dir=='right'?1:-1,m=medH(r),mid=r.c+side*(m+r.lanes*LW/2);if(vert)o.x=Math.round(mid*100)/100;else o.y=Math.round(mid*100)/100;
 o.span=r.lanes*LW+2.2;const old=o.panels||[];const list=[];
 for(let n=0;n<r.lanes;n++){const world=r.c+side*(m+(n+.5)*LW),u=Math.round((world-(vert?o.x:o.y))*100)/100,outer=n==r.lanes-1&&r.lanes>1;list.push(Object.assign(newPanel(u,{icons:outer?['moto','bike']:['car','truck']}),old[n]||{},{u,w:Math.min(3.1,old[n]?.w||2.9)}))}
 o.panels=list;return true}
function drawPanelBoard(g,o,p,x,y){const w=+p.w,h=+p.h;g.save();g.translate(x,y);g.globalAlpha=clamp(+o.alpha,.2,1);
 g.fillStyle='#0003';rr(g,-w/2+.3,-h/2+.35,w,h,.25);
 if(p.kind=='sign'){const d=signDef(p);if(d){const s=Math.min(w,h)+.2;g.scale(s/100,s/100);paintSign(g,d,p.variant,p.value)}else{g.fillStyle='#ddd';rr(g,-w/2,-h/2,w,h,.25);txt(g,'Chọn biển',0,0,.5,'#333',w-.3)}}
 else{const yel=p.bg=='yellow',ink=yel?'#15171a':'#fff';g.fillStyle=yel?'#f5a623':p.bg=='green'?GREEN:'#3f6fd1';rr(g,-w/2,-h/2,w,h,.25);g.strokeStyle=ink;g.lineWidth=yel?.07:.1;g.strokeRect(-w/2+.13,-h/2+.13,w-.26,h-.26);
  if(p.kind=='text'){const lines=String(p.text).split('\n'),fs=Math.min(.7,(h-.5)/lines.length*.7);lines.forEach((t,i)=>txt(g,t,0,(i-(lines.length-1)/2)*fs*1.35,fs,ink,w-.45))}
  else{const icons=(p.icons||[]).slice(0,3),aw=.5;g.save();g.translate(0,-h/2+.85);const ar=String(p.arrow||'S');g.strokeStyle=g.fillStyle=ink;g.lineWidth=.2;
    const tip=(hx,hy,a)=>{g.save();g.translate(hx,hy);g.rotate(a);poly(g,[[0,-.36],[.3,.08],[-.3,.08]],ink);g.restore()};
    if(ar.includes('S')){line(g,0,.55,0,-.2,.2,ink);tip(0,-.2,0)}for(const [k,s] of [['L',-1],['R',1]])if(ar.includes(k)){stroke(g,[[0,.55],[0,.12],[s*.5,.12]],.2,ink);tip(s*.5,.12,s*Math.PI/2)}g.restore();
   const top=-h/2+1.75,space=(h-2)/Math.max(1,icons.length),s=Math.min(.026,space/47,(w-.5)/64);
   icons.forEach((k,i)=>{g.save();g.translate(0,top+space*i+space/2-.12);g.scale(s,s);if(k=='car')car(g,0,0,1,ink);else if(k=='bus')bus(g,ink);else if(k=='truck')truck(g,ink);else{g.translate(0,-4);bike(g,ink,k=='moto')}g.restore()})}}
 g.restore()}
function drawGantry(g,o){const vert=!gantryAlongX(o),S2=+o.span/2;g.save();g.translate(o.x,o.y);if(vert)g.transform(0,1,1,0,0,0);
 line(g,-S2+.7,.9,S2+.7,.9,.42,'#00000026');
 for(const y of [-.28,.28])line(g,-S2,y,S2,y,.17,'#8e99a8');for(let x=-S2,i=0;x<S2-.01;x+=1.1,i++){const x2=Math.min(S2,x+1.1);line(g,x,i%2?.28:-.28,x2,i%2?-.28:.28,.09,'#aab4c2');line(g,x,-.28,x,.28,.09,'#8e99a8')}
 for(const s of [-1,1]){g.fillStyle='#0003';g.beginPath();g.arc(s*S2+.5,.6,.75,0,7);g.fill();g.fillStyle='#5b6573';g.beginPath();g.arc(s*S2,0,.72,0,7);g.fill();g.fillStyle='#c3cbd6';g.beginPath();g.arc(s*S2,0,.38,0,7);g.fill();
  if(o.arch){g.strokeStyle='#8e99a8';g.lineWidth=.16;g.beginPath();g.moveTo(s*S2,1.5);g.quadraticCurveTo(s*S2,.28,s*(S2-1.4),.28);g.stroke()}}
 g.restore();
 for(const p of o.panels||[]){const q=gantryPoint(o,p.u),X=vert?q.x-+p.w/2-.75:q.x,Y=vert?q.y:q.y-+p.h/2-.6;line(g,q.x,q.y,X,Y,.14,'#6d7785');drawPanelBoard(g,o,p,X,Y)}}

/* --- tạo cảnh phố tự động --- */
const boxHit=(a,b,pad=0)=>a[0]<b[2]+pad&&a[2]>b[0]-pad&&a[1]<b[3]+pad&&a[3]>b[1]-pad;
const roadBox=(r,extra)=>{const w=hw(r)+extra;return r.dir=='v'?[r.c-w,r.a,r.c+w,r.b]:[r.a,r.c-w,r.b,r.c+w]};
function cityFill(seed='pho'){const R=rng(seed+S.roads.length);S.objs=S.objs.filter(o=>!o.gen);S.map=S.map||{};S.map.tiles=true;
 const keep=S.objs.map(o=>AREA[o.k]?footprint(o):o.k=='sign'||o.k=='signal'?[o.x-1.5,o.y-1.5,o.x+1.5,o.y+1.5]:o.k=='tree'||o.k=='house'?[o.x-2.4,o.y-3,o.x+2.4,o.y+3]:o.k=='gantry'?(gantryAlongX(o)?[o.x-o.span/2-1,o.y-6,o.x+o.span/2+1,o.y+5]:[o.x-6,o.y-o.span/2-1,o.x+5,o.y+o.span/2+1]):null).filter(Boolean),roads=S.roads.map(r=>roadBox(r,2.7)),put=[];
 const free=b=>!roads.some(q=>boxHit(b,q))&&!keep.some(q=>boxHit(b,q,.5))&&!put.some(q=>boxHit(b,q,.25));
 const I=inters();
 for(const r of S.roads)for(const side of [-1,1]){let depth0=hw(r)+3;
  for(let row=0;row<2;row++){const D0=8+row*2;for(let s=r.a+1;s<r.b-5;){const L=5.5+R()*5.5,D=D0+R()*2.5,u=side*(depth0+D/2),c=s+L/2,
    o={id:uid(),k:'building',gen:true,r:0,x:r.dir=='v'?r.c+u:c,y:r.dir=='v'?c:r.c+u,w:r.dir=='v'?D:L,len:r.dir=='v'?L:D,color:'',sign:row==0&&R()<.16?['PHỞ BÒ','CÀ PHÊ','TẠP HÓA','NHÀ THUỐC','BÁNH MÌ','SỬA XE','NGÂN HÀNG'][R()*7|0]:'',front:row==0&&r.dir=='v'&&R()<.6?-side:0};
    const b=footprint(o);if(free(b)){S.objs.push(o);put.push(b);s+=L+.5}else s+=2.5}
   depth0+=D0+3.4}
  const cuts=roadCuts(r,I),clear=w=>!cuts.some(k=>Math.abs(w-k.c)<k.d+1.5);
  for(let s=r.a+4,i=0;s<r.b-2;s+=8.5,i++){const kind=i%3==2?'lamp':'tree',u=side*(hw(r)+(kind=='lamp'?.55:1.35)),x=r.dir=='v'?r.c+u:s,y=r.dir=='v'?s:r.c+u;
   if(!clear(s)||keep.some(q=>boxHit([x-1,y-1,x+1,y+1],q))||S.roads.some(q=>q!==r&&boxHit([x-.5,y-.5,x+.5,y+.5],roadBox(q,0))))continue;
   S.objs.push({id:uid(),k:kind,gen:true,x,y,r:kind=='lamp'?(r.dir=='v'?(side>0?180:0):(side>0?270:90)):0,w:3,len:1,small:true})}}}

/* Vạch mắt võng dạng cung (một phần tư vành khuyên) cho dải rẽ trong giao lộ. Gốc toạ độ = tâm cung; mặc định cung đi từ hướng tây
   lên hướng bắc (xe từ phía nam rẽ phải sang phía đông), xoay bằng r (độ), 'flip' lật ngang thành rẽ trái. Xe đứng trong dải
   được coi như đứng trong vạch mắt võng (giống yellowbox). */
function arcDims(o){const R=Math.max(.5,+o.R||3.25),bw=Math.max(.5,+o.bw||3.3);return{Ri:Math.max(0,R-bw/2),Ro:R+bw/2}}
function hitArc(o,p,pad=0){const q=toLocal(o,p),x=o.flip?-q.x:q.x,y=q.y,{Ri,Ro}=arcDims(o),r=Math.hypot(x,y);return x<=pad&&y<=pad&&r>=Ri-pad&&r<=Ro+pad}
function drawArc(g,o){const {Ri,Ro}=arcDims(o);g.save();if(o.flip)g.scale(-1,1);
 const path=()=>{g.beginPath();g.arc(0,0,Ro,Math.PI,1.5*Math.PI,false);g.lineTo(0,-Ri);g.arc(0,0,Ri,1.5*Math.PI,Math.PI,true);g.closePath()};
 g.save();path();g.clip();for(let d=-Ro*2;d<Ro*2;d+=1.7){line(g,-Ro+d,-Ro,-Ro+d+Ro,0,.13,YELLOW);line(g,-Ro+d,0,-Ro+d+Ro,-Ro,.13,YELLOW)}g.restore();
 path();g.strokeStyle=YELLOW;g.lineWidth=.28;g.stroke();g.restore()}
