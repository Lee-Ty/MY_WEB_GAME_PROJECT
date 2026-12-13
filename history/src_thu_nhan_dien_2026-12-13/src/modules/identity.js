/* ---------- Bộ tạo hình nhận diện: sa bàn đô thị Việt Nam đương đại ---------- */
(()=>{
 const ink='#40504f',GLASS='#536d70',trim='#f2eadb',accent='#b98268';
 const tire=(g,x,y,w,h,a=0)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle='#202527';rr(g,-w/2,-h/2,w,h,.1);g.strokeStyle='#111718';g.lineWidth=.045;g.stroke();line(g,-w*.28,0,w*.28,0,.025,'#89908a');g.restore()};
 function shell(g,w,l,col,front=.4,rear=.32){g.beginPath();g.moveTo(-w*.32,-l/2);g.quadraticCurveTo(-w*.49,-l/2,-w*.5,-l/2+front);g.lineTo(-w*.5,l/2-rear);g.quadraticCurveTo(-w*.49,l/2,-w*.34,l/2);g.lineTo(w*.34,l/2);g.quadraticCurveTo(w*.49,l/2,w*.5,l/2-rear);g.lineTo(w*.5,-l/2+front);g.quadraticCurveTo(w*.49,-l/2,w*.32,-l/2);g.closePath();g.fillStyle=paint(g,w,col);g.fill();g.strokeStyle=ink;g.lineWidth=.095;g.lineJoin='round';g.stroke();g.strokeStyle='#ffffff66';g.lineWidth=.028;g.beginPath();g.moveTo(-w*.3,-l/2+.12);g.quadraticCurveTo(0,-l/2+.02,w*.3,-l/2+.12);g.stroke()}
 function drawGlass(g,pts){g.beginPath();pts(g);g.closePath();g.fillStyle=GLASS;g.fill();g.strokeStyle=trim;g.lineWidth=.055;g.stroke();g.strokeStyle='#ffffff66';g.lineWidth=.025;g.beginPath();g.moveTo(-.2,-.1);g.lineTo(.2,-.1);g.stroke()}
 function marks(g,w,l){for(const s of [-1,1]){g.fillStyle='#fff0ce';rr(g,s*w*.32-.12,-l*.48,.24,.12,.045);g.fillStyle=accent;rr(g,s*w*.32-.11,l*.45,.22,.12,.04);rr(g,s*w*.5-.02,-l*.13,.12,.27,.04);rr(g,s*w*.5-.02,l*.12,.12,.27,.04)}
  // Nét hai đoạn màu ngà là dấu nhận diện lặp lại trên mui xe.
  g.fillStyle=trim;rr(g,-.19,-l*.31,.1,.24,.045);rr(g,.09,-l*.31,.1,.24,.045);
  g.fillStyle='#26302f';rr(g,-w*.19,-l/2+.12,w*.38,.12,.05);for(let i=-1;i<=1;i++)line(g,i*.09,-l/2+.15,i*.09,-l/2+.21,.025,'#b6b5a9')}
 function sedan(g,w,l,col,a=0,type='car'){
  const bw=w*.91,ax=type=='police'?AXLE.car:AXLE[type]||AXLE.car;
  wheels(g,type=='police'?'car':type,bw,l,a,.31,.72,[ax.r]);
  shell(g,bw,l,col,.48,.35);
  // mui xe tách thành ca-pô, cabin và cốp, nhìn rõ ngay khi thu nhỏ.
  g.fillStyle=shade(col,.16);rr(g,-bw*.39,-l*.43,bw*.78,l*.2,.16);g.strokeStyle='#ffffff3d';g.lineWidth=.035;g.stroke();
  drawGlass(g,g=>{g.moveTo(-bw*.34,-l*.2);g.lineTo(-bw*.22,-l*.29);g.lineTo(bw*.22,-l*.29);g.lineTo(bw*.34,-l*.2);g.lineTo(bw*.3,-l*.04);g.lineTo(-bw*.3,-l*.04)});
  g.fillStyle=shade(col,.22);rr(g,-bw*.3,-l*.035,bw*.6,l*.26,.12);g.strokeStyle='#ffffff55';g.lineWidth=.035;g.stroke();
  drawGlass(g,g=>{g.moveTo(-bw*.3,l*.245);g.lineTo(-bw*.27,l*.31);g.lineTo(bw*.27,l*.31);g.lineTo(bw*.3,l*.245)});
  for(const s of [-1,1]){line(g,s*bw*.37,-l*.04,s*bw*.37,l*.25,.035,'#d8d0bd');rr(g,s*bw*.42,-l*.24,.24,.36,.07);g.fillStyle=trim;rr(g,s*bw*.48,-l*.28,.16,.1,.035);g.fillStyle=accent;rr(g,s*bw*.48,l*.32,.16,.1,.035)}
  line(g,-bw*.38,l*.38,bw*.38,l*.38,.04,'#ffffff55');marks(g,bw,l)
 }
 MODEL.car=(g,w,l,col,a)=>sedan(g,w,l,col,a,'car');
 MODEL.pickup=(g,w,l,col,a)=>{const bw=w*.92;wheels(g,'truck',bw,l,a,.36,.82,[AXLE.truck.r]);shell(g,bw,l,col,.43,.28);
  // thùng bán tải mở: thành thùng dày, lòng sàn có gân và cabin ngắn.
  g.fillStyle='#293638';rr(g,-bw*.42,.04,bw*.84,l*.4,.1);g.strokeStyle=trim;g.lineWidth=.06;g.stroke();g.fillStyle=shade(col,-.12);rr(g,-bw*.36,.1,bw*.72,l*.31,.08);
  for(let y=.17;y<l*.39;y+=.22)line(g,-bw*.32,y,bw*.32,y,.035,'#7d8981');
  g.fillStyle=shade(col,.16);rr(g,-bw*.39,-l*.43,bw*.78,l*.22,.14);drawGlass(g,g=>{g.moveTo(-bw*.33,-l*.18);g.lineTo(-bw*.24,-l*.3);g.lineTo(bw*.24,-l*.3);g.lineTo(bw*.33,-l*.18);g.lineTo(bw*.3,-l*.09);g.lineTo(-bw*.3,-l*.09)});
  for(const s of [-1,1]){rr(g,s*bw*.42,-l*.2,.23,.3,.06);g.fillStyle=trim;rr(g,s*bw*.45,-l*.47,.16,.1,.035)}marks(g,bw,l)};
 MODEL.truck=(g,w,l,col,a)=>{const bw=w*.91;wheels(g,'truck',bw,l,a,.38,.88,[AXLE.truck.r-.07,AXLE.truck.r+.07]);
  shell(g,bw,l,col,.42,.18);g.fillStyle=shade(col,-.12);rr(g,-bw*.43,-l*.08,bw*.86,l*.54,.12);g.strokeStyle=ink;g.lineWidth=.075;g.stroke();
  g.fillStyle=shade(col,.12);rr(g,-bw*.39,-l*.045,bw*.78,l*.46,.08);for(let i=0;i<6;i++)line(g,-bw*.36,-l*.01+i*l*.075,bw*.36,-l*.01+i*l*.075,.045,'#4a5553');
  g.fillStyle=shade(col,.18);rr(g,-bw*.38,-l*.42,bw*.76,l*.22,.14);drawGlass(g,g=>{g.moveTo(-bw*.32,-l*.2);g.lineTo(-bw*.24,-l*.31);g.lineTo(bw*.24,-l*.31);g.lineTo(bw*.32,-l*.2);g.lineTo(bw*.3,-l*.12);g.lineTo(-bw*.3,-l*.12)});
  line(g,-bw*.42,-l*.08,bw*.42,-l*.08,.08,trim);for(const s of [-1,1]){rr(g,s*bw*.43,-l*.14,.2,.3,.05);g.fillStyle=trim;rr(g,s*bw*.38,-l*.47,.17,.1,.035)}marks(g,bw,l)};
 MODEL.bus=(g,w,l,col,a)=>{const bw=w*.92;wheels(g,'bus',bw,l,a,.38,1,[AXLE.bus.r]);shell(g,bw,l,col,.42,.26);
  g.fillStyle=shade(col,.14);rr(g,-bw*.41,-l*.42,bw*.82,l*.82,.2);g.strokeStyle=ink;g.lineWidth=.07;g.stroke();
  for(let i=0;i<7;i++){const y=-l*.36+i*l*.104;if(i==0){drawGlass(g,g=>{g.moveTo(-bw*.32,y);g.lineTo(-bw*.22,y-.035);g.lineTo(bw*.22,y-.035);g.lineTo(bw*.32,y);g.lineTo(bw*.3,y+l*.065);g.lineTo(-bw*.3,y+l*.065)})}else{g.fillStyle=GLASS;rr(g,-bw*.31,y,bw*.62,l*.073,.07);g.strokeStyle=trim;g.lineWidth=.035;g.stroke()}}
  g.fillStyle=trim;rr(g,bw*.19,-l*.22,bw*.12,l*.46,.05);line(g,bw*.21,-l*.2,bw*.29,-l*.2,.035,ink);line(g,-bw*.38,l*.43,bw*.38,l*.43,.06,ink);marks(g,bw,l)};
 MODEL.moto=(g,w,l,col,a,o)=>{const R=AXLE.moto.r*l,F=-AXLE.moto.f*l;g.save();g.translate(0,R);tyre(g,0,0,.22,.57);g.restore();g.save();g.translate(0,F);g.rotate(a);tyre(g,0,0,.2,.57,a);g.restore();
  // scooter yếm liền thân, sàn để chân, yên và cụm tay lái tách lớp.
  g.fillStyle=shade(col,-.2);rr(g,-.34,-.18,.68,.96,.24);g.strokeStyle=ink;g.lineWidth=.065;g.stroke();g.fillStyle=paint(g,.6,col);rr(g,-.29,-.14,.58,.83,.2);g.strokeStyle=trim;g.lineWidth=.035;g.stroke();
  g.fillStyle=GLASS;rr(g,-.19,.16,.38,.46,.14);g.strokeStyle='#d9d0bd';g.lineWidth=.035;g.stroke();line(g,-.14,.24,.14,.24,.025,'#f0e9d8');
  g.fillStyle=shade(col,.2);rr(g,-.24,-.48,.48,.32,.16);g.strokeStyle=ink;g.lineWidth=.05;g.stroke();g.fillStyle=trim;rr(g,-.12,-.56,.24,.12,.05);
  g.save();g.translate(0,F);g.rotate(a);line(g,-.54,.14,.54,.14,.085,ink);for(const s of [-1,1]){rr(g,s*.42-.12,.02,.24,.18,.06);g.fillStyle=trim;g.beginPath();g.arc(s*.45,-.08,.09,0,7);g.fill()}g.restore();
  // người lái có mũ bảo hiểm, áo khoác và tay nắm ghi-đông.
  g.fillStyle='#52635b';g.beginPath();g.moveTo(-.28,.05);g.quadraticCurveTo(0,-.08,.28,.05);g.lineTo(.2,.42);g.quadraticCurveTo(0,.53,-.2,.42);g.closePath();g.fill();g.strokeStyle=ink;g.lineWidth=.045;g.stroke();line(g,-.18,.28,.18,.28,.035,trim);
  for(const s of [-1,1]){line(g,s*.19,.09,s*.4,-.08,.085,'#52635b');g.fillStyle='#dbb49a';g.beginPath();g.arc(s*.42,-.08,.075,0,7);g.fill()}
  g.fillStyle='#d9d7cc';g.beginPath();g.arc(0,.02,.19,0,7);g.fill();g.strokeStyle=ink;g.lineWidth=.045;g.stroke();g.fillStyle='#354448';g.beginPath();g.arc(0,-.015,.145,Math.PI,Math.PI*2);g.fill();
  g.fillStyle='#292f30';rr(g,-.21,.38,.12,.16,.045);rr(g,.09,.38,.12,.16,.045);marks(g,w,l)};
 MODEL.bike=(g,w,l,col,a,o)=>{const R=AXLE.bike.r*l,F=-AXLE.bike.f*l,ph=((o&&o.s)||0)*4,step=o&&o.sp>.08?Math.sin(ph)*.11:0;
  const wheel=(y,ang)=>{g.save();g.translate(0,y);g.rotate(ang);tyre(g,0,0,.12,.62);g.strokeStyle='#c7c2b3';g.lineWidth=.025;for(let i=0;i<8;i++){const q=i*Math.PI/4;line(g,0,0,Math.cos(q)*.045,Math.sin(q)*.25,.018,'#c7c2b3')}g.restore()};wheel(R,0);wheel(F,a);
  line(g,0,R,0,.1,.055,'#56655d');line(g,0,.1,-.22,.27,.055,'#56655d');line(g,-.22,.27,0,F+.05,.055,'#56655d');line(g,0,F+.05,.14,.25,.055,'#56655d');line(g,.14,.25,0,R,.055,'#56655d');
  g.fillStyle=ink;rr(g,-.14,.12,.28,.13,.05);g.save();g.translate(0,F);g.rotate(a);line(g,-.35,.18,.35,.18,.07,ink);line(g,0,.1,0,.25,.05,trim);g.restore();
  // áo người đi xe đạp và mũ tạo khối riêng, tránh đọc thành một chấm màu.
  g.fillStyle='#52665b';g.beginPath();g.moveTo(-.24,.02);g.lineTo(-.3,.2);g.quadraticCurveTo(-.2,.5,0,.49);g.quadraticCurveTo(.2,.5,.3,.2);g.lineTo(.24,.02);g.closePath();g.fill();g.strokeStyle=ink;g.lineWidth=.04;g.stroke();line(g,-.18,.26,.18,.26,.035,trim);
  const arms=step;line(g,-.19,.08,-.31+arms,-.12,.075,'#52665b');line(g,.19,.08,.31-arms,-.12,.075,'#52665b');g.fillStyle='#ddba9e';g.beginPath();g.arc(0,-.08,.16,0,7);g.fill();g.strokeStyle=ink;g.lineWidth=.035;g.stroke();g.fillStyle=GLASS;g.beginPath();g.arc(0,-.1,.13,Math.PI,Math.PI*2);g.fill();
  g.fillStyle='#282f30';rr(g,-.22,.4,.12,.14,.05);rr(g,.1,.4,.12,.14,.05)};
 MODEL.ped=(g,w,l,col,a,o)=>{const child=o&&o.v&&o.v.style=='child',k=child?.84:1,walk=o&&o.sp>.08?Math.sin(((o.s||0)/1.3)*Math.PI*2):0;g.save();g.scale(k,k);
  g.fillStyle='#00000035';g.beginPath();g.ellipse(.1,.1,.31,.48,0,0,7);g.fill();
  for(const s of [-1,1]){const y=.34+s*walk*.12;line(g,s*.09,.22,s*.12,y,.11,'#353b3a');g.fillStyle='#333735';rr(g,s*.12-.07,y-.04,.14,.16,.05)}
  for(const s of [-1,1]){line(g,s*.18,-.03,s*.29+s*walk*.07,.12,.09,shade(col,-.15));g.fillStyle='#d9b79f';g.beginPath();g.arc(s*.29+s*walk*.07,.12,.06,0,7);g.fill()}
  g.fillStyle=paint(g,.48,col);g.beginPath();g.moveTo(-.22,-.08);g.quadraticCurveTo(-.24,-.2,-.12,-.24);g.lineTo(.12,-.24);g.quadraticCurveTo(.24,-.2,.22,-.08);g.lineTo(.18,.25);g.quadraticCurveTo(0,.34,-.18,.25);g.closePath();g.fill();g.strokeStyle=ink;g.lineWidth=.045;g.stroke();line(g,-.16,.08,.16,.08,.04,trim);
  if(child){g.fillStyle='#aa735b';rr(g,.18,-.02,.12,.23,.05)}
  g.fillStyle=o&&o.v&&o.v.style=='nonla'?'#c8b378':'#e5c3a7';g.beginPath();g.arc(0,-.35,.16,0,7);g.fill();g.strokeStyle=ink;g.lineWidth=.035;g.stroke();
  if(o&&o.v&&o.v.style=='nonla'){g.fillStyle='#d6bd83';g.beginPath();g.ellipse(0,-.39,.28,.085,0,0,7);g.fill();g.strokeStyle='#9b8658';g.stroke()}else{g.fillStyle=o&&o.v&&o.v.style=='helmet'?GLASS:'#403a34';g.beginPath();g.arc(0,-.39,.16,Math.PI,Math.PI*2);g.fill();if(o&&o.v&&o.v.style=='helmet'){g.strokeStyle=trim;g.lineWidth=.04;g.beginPath();g.arc(0,-.39,.19,Math.PI,Math.PI*2);g.stroke()}}
  g.restore()};
 // Các xe ưu tiên dùng cùng dáng xe mới, màu và đèn nháy vẫn theo quy ước.
 MODEL.police=(g,w,l,col,a,o)=>{sedan(g,w,l,col,a,'police');const bw=w*.91;g.fillStyle='#315b9a';rr(g,-bw*.48,-l*.08,.14,l*.48,.045);rr(g,bw*.34,-l*.08,.14,l*.48,.045);g.fillStyle='#ecede5';g.beginPath();g.arc(0,l*.08,.22,0,7);g.fill();g.strokeStyle=ink;g.lineWidth=.035;g.stroke();lightbar(g,-l*.01,bw*.68,'police',o)};
 MODEL.ambulance=(g,w,l,col,a,o)=>{const bw=w*.92;wheels(g,'ambulance',bw,l,a,.32,.78,[AXLE.ambulance.r]);shell(g,bw,l,col,.35,.2);g.fillStyle=shade(col,.12);rr(g,-bw*.4,-l*.43,bw*.8,l*.82,.14);g.strokeStyle=ink;g.lineWidth=.075;g.stroke();drawGlass(g,g=>{g.moveTo(-bw*.34,-l*.22);g.lineTo(-bw*.24,-l*.36);g.lineTo(bw*.24,-l*.36);g.lineTo(bw*.34,-l*.22);g.lineTo(bw*.3,-l*.15);g.lineTo(-bw*.3,-l*.15)});g.fillStyle='#a6574e';rr(g,-.08,-l*.02,.16,.55,.05);rr(g,-.33,l*.09,.66,.14,.05);g.fillStyle='#f2ece0';rr(g,-.06,l*.02,.12,.42,.035);rr(g,-.24,l*.17,.48,.11,.035);lightbar(g,-l*.27,bw*.72,'ambulance',o);marks(g,bw,l)};
 MODEL.fire=(g,w,l,col,a,o)=>{MODEL.truck(g,w,l,col,a);const bw=w*.91;g.strokeStyle='#d4cbb7';g.lineWidth=.11;line(g,-bw*.25,-l*.1,bw*.25,-l*.1,.1,'#d4cbb7');line(g,-bw*.25,-l*.04,bw*.25,-l*.04,.1,'#d4cbb7');for(let y=-l*.03;y<l*.35;y+=.16)line(g,-bw*.24,y,bw*.24,y,.035,'#e3d8c0');lightbar(g,-l*.39,bw*.72,'fire',o)};
 MODEL.army=(g,w,l,col,a,o)=>{MODEL.truck(g,w,l,col,a);const bw=w*.91;g.fillStyle='#4c5c48';for(let i=0;i<4;i++)rr(g,-bw*.34+i*bw*.2,-l*.03,.13,.13,.04);g.fillStyle='#d8d0bb';g.beginPath();g.arc(0,l*.3,.2,0,7);g.fill();g.strokeStyle=ink;g.lineWidth=.035;g.stroke();if(o&&o.v&&o.v.prio)lightbar(g,-l*.39,bw*.62,'police',o)};
 const oldContainer=MODEL.container;
 MODEL.container=(g,w,l,col,a,o)=>{oldContainer(g,w,l,col,a,o);const D=contDim(o&&o.v),d=bendOf(o),y0=-FRONT,y1=D.len-FRONT;g.save();g.translate(0,KP);g.rotate(d);g.strokeStyle='#efe4cf';g.lineWidth=.045;line(g,-1.17,y0+.18,-1.17,y1-.18,.045,'#efe4cf');line(g,1.17,y0+.18,1.17,y1-.18,.045,'#efe4cf');g.fillStyle='#b66c58';for(const y of [y0+.28,y1-.38])for(const s of [-1,1])rr(g,s*1.12-.08,y,.16,.2,.04);g.restore()};

 // Cây đô thị kiểu tán nhiều lớp, khác rõ với chấm tròn phẳng cũ.
 const oldDrawObj=drawObj;
 drawObj=function(g,o){if(o.k!='tree'&&o.k!='house')return oldDrawObj(g,o);g.save();g.translate(o.x,o.y);g.rotate((o.r||0)*Math.PI/180);
  if(o.k=='tree'){const z=clamp(+o.size||1,.6,2),R=1.55*z;g.fillStyle='#7d8876';g.beginPath();g.arc(.35,.42,R,0,7);g.fill();g.fillStyle='#91a18a';g.beginPath();g.arc(-.12,-.12,R*.92,0,7);g.fill();g.strokeStyle='#657268';g.lineWidth=.09;g.stroke();g.fillStyle='#b0b59a';g.beginPath();g.arc(-.48,-.5,R*.55,0,7);g.fill();for(let i=0;i<5;i++){const a=i*Math.PI*.4;g.fillStyle=i%2?'#81947c':'#9ba68d';g.beginPath();g.arc(Math.cos(a)*R*.68,Math.sin(a)*R*.68,R*.31,0,7);g.fill()}g.fillStyle='#ddd3bb';g.beginPath();g.arc(-.48,-.5,.13*z,0,7);g.fill()}
  else{const c=['#bd927e','#a3afb0','#b3917e','#bdb9ae'][String(o.id||'a').charCodeAt(0)%4];g.fillStyle='#00000024';rr(g,-2.02,-2.72,4.55,5.95,.35);g.fillStyle='#77726a';rr(g,-2.3,-3,4.6,6,.32);g.fillStyle=c;rr(g,-2.17,-2.88,4.34,5.76,.28);g.strokeStyle=ink;g.lineWidth=.09;g.stroke();g.fillStyle='#d3cbb9';rr(g,-1.75,-2.4,3.5,2.95,.18);g.strokeStyle='#f0eadd';g.lineWidth=.05;g.stroke();line(g,-1.65,-2.1,1.65,-2.1,.08,'#9a9181');g.fillStyle='#60736d';rr(g,-.42,.46,.84,1.36,.12);g.fillStyle='#f4ecdc';rr(g,-1.66,.54,.62,.56,.08);rr(g,1.04,.54,.62,.56,.08);line(g,-1.5,.82,-1.2,.82,.045,'#84918a');line(g,1.2,.82,1.5,.82,.045,'#84918a');g.fillStyle='#7e9082';rr(g,-1.52,-1.62,.42,.42,.08);rr(g,1.08,-1.62,.42,.42,.08)}g.restore()};

 // Vỉa hè có gờ sáng và khe lát theo nhịp, không phủ lên giao lộ.
 const oldRoads=drawRoads;
 drawRoads=function(g){oldRoads(g);const I=inters();g.save();
  for(const r of S.roads){const hw0=hw(r),cuts=roadCuts(r,I),segs=roadSegs(r,cuts);
   for(const [a,b] of segs){for(const s of [-1,1]){
    if(r.dir=='v'){const x=r.c+s*hw0;line(g,x,a,x,b,.12,'#eee6d8');line(g,x+s*.12,a,x+s*.12,b,.035,'#aaa393');
     for(let y=a+2.8;y<b;y+=3.2)line(g,r.c+s*(hw0+.35),y,r.c+s*(hw0+2.05),y,.045,'#b8b3a6')}
    else{const y=r.c+s*hw0;line(g,a,y,b,y,.12,'#eee6d8');line(g,a,y+s*.12,b,y+s*.12,.035,'#aaa393');
     for(let x=a+2.8;x<b;x+=3.2)line(g,x,r.c+s*(hw0+.35),x,r.c+s*(hw0+2.05),.045,'#b8b3a6')}}}}
  g.restore()};

 // Vỏ đèn tín hiệu có bệ, cổ đèn và mái che mỗi cụm quang học.
 const oldHousing=housing;
 housing=function(g,x,y,w,h,r,vertical){oldHousing(g,x,y,w,h,r,vertical);g.save();g.strokeStyle='#aeb0a3';g.lineWidth=.055;rrPath(g,x+.1,y+.1,w-.2,h-.2,Math.max(.12,r-.05));g.stroke();if(vertical){for(let yy=y+.4;yy<y+h-.2;yy+=1.45){g.fillStyle='#171d1e';rr(g,x+.12,yy,w-.24,.12,.06);g.fillStyle='#7b8580';rr(g,x+.18,yy+.02,w-.36,.035,.017)}}g.restore()};
 const drawLamp=(g,o)=>{g.save();g.translate(o.x,o.y);g.rotate((o.r||0)*Math.PI/180);line(g,0,0,2.45,0,.43,ink);line(g,.04,-.045,2.32,-.045,.13,trim);g.fillStyle='#46534f';g.beginPath();g.arc(0,0,.42,0,7);g.fill();g.fillStyle='#c8c0ac';g.beginPath();g.arc(0,0,.19,0,7);g.fill();g.fillStyle='#34423f';rr(g,1.88,-.4,1,.8,.24);g.fillStyle='#ede4d0';rr(g,2.02,-.28,.76,.56,.18);g.fillStyle='#fff3d7';rr(g,2.13,-.17,.52,.34,.13);g.restore()};
 drawLampPost=function(g,o){drawLamp(g,o);if(o.arms=='two')drawLamp(g,Object.assign({},o,{r:(+o.r||0)+180}))};
})();
