/* ---------- map mẫu ---------- */
const putSign=(s,code,x,y,size=3.2)=>{const f=findSign(code);if(f)s.objs.push(Object.assign({id:uid(),k:'sign',value:'',plate:'',size,x,y,r:0},f))};
const putArea=(s,k,x,y,o={})=>{const a=Object.assign(newArea(k,x,y),o);s.objs.push(a);return a};
const putArrow=(s,k,x,y,r)=>s.objs.push({id:uid(),k,x,y,r});
const own=(g,y,r,off=0,num=true)=>lamp('own',{g,y,r,off,num});
function baseScene(title,main,roads,vehicles){return{title,tip:'',mainId:main.id,roads,lights:{},objs:[],vehicles:[main,...vehicles],popups:[],map:{tiles:true}}}
function tplCity(){
 const main=V('Xe chính','car','#de3730',0,[P(5.25,72),P(5.25,-85,30)]);
 const road=(id,dir,a,b)=>({id,dir,c:0,a,b,lanes:2,solid:20,stopStyle:'motoBox',boxLen:4.5,boxText:true});
 const s=baseScene('ĐÈN ĐỎ, Ô TÔ DỪNG Ở ĐÂU?',main,[road('v1','v',-110,110),road('h1','h',-90,90)],[
  V('Xe máy 1','moto','#f2a21c',0,[P(4.4,50),P(4.4,-85,26)]),
  V('Xe máy 2','moto','#25a95a',.8,[P(6.3,56),P(6.3,24,24),P(7,13,18,0,'R'),P(11,5.6,14,0,'R'),P(75,5.6,26)]),
  V('Xe đạp','bike','#2f7fc4',0,[P(6.6,34,14),P(6.6,-80,14)],{style:'helmet'}),
  V('Ô tô xanh','car','#3770d4',0,[P(-80,5.25),P(85,5.25,30)]),
  V('Xe tải','truck','#e7e9ee',1,[P(75,-5.25),P(-85,-5.25,28)]),
  V('Xe máy 3','moto','#8a4fd0',2,[P(-70,1.9),P(85,1.9,28)]),
  V('Người đi bộ 1','ped','#d9594c',.5,[P(-9.6,9.3,5),P(10,9.3,5),P(10,30,5)],{style:'nonla',end:'stop'}),
  V('Người đi bộ 2','ped','#3f8f6a',1.5,[P(10,10.4,4),P(-10,10.4,4),P(-10,45,4)],{style:'adult'}),
  V('Em bé đi bộ','ped','#e9b431',0,[P(-8.6,46,4),P(-8.6,13,4)],{style:'child'})]);
 const up=newHead('auto');up.R=lamp('green',{num:false});
 s.lights.v1_h1={on:true,box:true,gv:18,gh:15,y:3,ar:1,off:22,num:true,heads:{up}};
 for(const [x,y,r,k] of [[1.75,24,0,'SL'],[5.25,24,0,'SR'],[-1.75,-24,180,'SL'],[-5.25,-24,180,'SR'],[-24,1.75,90,'SL'],[-24,5.25,90,'SR'],[24,-1.75,270,'SL'],[24,-5.25,270,'SR']])putArrow(s,k,x,y,r);
 putSign(s,'P.123a',9.4,19);putSign(s,'P.130',-9.4,-24,3);
 s.popups=[newPopup({atEnd:true,dur:0,theme:'law',title:'LÀN CHỜ DÀNH CHO XE HAI BÁNH',body:'Mô hình này: ô tô dừng ở vạch phía sau, xe hai bánh dừng ở vạch phía trước. Ngoài thực tế hãy làm theo vạch và biển tại nơi đó.',law:'Khi đèn đỏ, phương tiện phải dừng trước vạch dừng xe. Không dừng đè lên vạch hoặc vượt quá vạch.',autoLaw:false})];
 return s}
function tplBoulevard(){
 const main=V('Xe chính','car','#de3730',0,[P(6.75,82),P(6.75,-108,36)]);
 const v={id:'v1',dir:'v',c:0,a:-120,b:120,lanes:3,solid:25,median:'large',medW:3,medStyle:'tree',busA:'outer',busB:'outer',busLine:'solid',busFill:true};
 const s=baseScene('ĐƯỜNG CÓ LÀN XE BUÝT, ĐI SAO CHO ĐÚNG?',main,[v,{id:'h1',dir:'h',c:-62,a:-70,b:70,lanes:1,solid:15}],[
  V('Xe buýt','bus','#1e9a6a',0,[P(10.25,74),P(10.25,3,26,5),P(10.25,-110,30)]),
  V('Xe máy 1','moto','#f2a21c',0,[P(7.9,58),P(7.9,-110,30)]),
  V('Xe tải','truck','#e7e9ee',0,[P(3.25,64),P(3.25,-110,30)]),
  V('Ô tô trắng','car','#eef0f4',0,[P(-6.75,-110),P(-6.75,110,34)]),
  V('Xe máy 2','moto','#8a4fd0',1,[P(-7.9,-95),P(-7.9,110,30)]),
  V('Ô tô xanh','car','#3770d4',2,[P(-3.25,-105),P(-3.25,110,38)])]);
 s.lights.v1_h1={on:true,gv:25,gh:12,y:3,ar:1,off:0,num:true};
 const g=newGantry(6,26,'up');g.stopBack=4;g.alpha=1;
 g.panels=[-3.5,0,3.5].map((u,i)=>{const head=newHead('own');head.main=own(22,3,15,25);head.orient='h';return newPanel(u,{w:3,icons:i==2?['bus']:i==1?['car','moto']:['car','truck'],light:'own',head})});
 g.x=1.5+5.25;g.span=3*LW+2.4;s.objs.push(g);
 putArea(s,'busstop',10.7,3,{len:17,name:'TRẠM CHỢ LỚN'});putArea(s,'busstop',-10.7,-12,{r:180,len:17,name:'TRẠM CÔNG VIÊN'});
 for(const y of [52,-30])for(const [x,k] of [[3.25,'S'],[6.75,'S']])putArrow(s,k,x,y,0);
 putSign(s,'I.434a',14.3,15,3);putSign(s,'P.127',14.3,46);
 s.popups=[newPopup({t:3,dur:7,theme:'law',title:'ĐÈN TRÊN GIÁ LONG MÔN',body:'Nhìn đèn đúng làn mình đang đi.',law:'Đèn đặt phía trên làn nào thì điều khiển xe đi trong làn đó. Đèn đỏ: dừng trước vạch dừng.',autoLaw:false,pos:'bottom'})];
 return s}
function tplParking(){
 const main=V('Xe chính','car','#de3730',0,[P(5.25,72),P(5.25,55,20,0,'R'),P(5.25,22,20,0,'R'),P(5.25,6,16,0,'R'),P(5.3,-2,10,0,'R'),P(8.6,-10,8,0,'R'),P(15,-10,8,0,'R'),P(20.4,-12,7),P(20.6,-20,7)]);
 const s=baseScene('RẼ VÀO BÃI GIỮ XE CHO ĐÚNG',main,[{id:'v1',dir:'v',c:0,a:-110,b:110,lanes:2,solid:12,center:'mixR',centerNear:false}],[
  V('Xe máy 1','moto','#f2a21c',2,[P(6.4,95),P(6.4,-100,24)]),
  V('Xe buýt','bus','#1e9a6a',0,[P(-5.25,-80),P(-5.25,17,24,5),P(-5.25,105,28)]),
  V('Ô tô trắng','car','#eef0f4',6,[P(-1.75,-100),P(-1.75,105,30)]),
  V('Người đi bộ','ped','#d9594c',6,[P(-9,35,5),P(9,35,5),P(8.8,55,5)],{style:'nonla'}),
  V('Người đi dạo','ped','#3f8f6a',0,[P(-8.6,70,4),P(-8.6,42,4)],{style:'adult'}),
  V('Xe đạp','bike','#2f7fc4',9,[P(6.7,95,13),P(6.7,-100,13)],{style:'child'})]);
 putArea(s,'parking',20.8,-12,{w:20,len:28,gate:'left',gatePos:2,fill:60});putArea(s,'driveway',9.2,-10,{w:3.8,len:6.4,label:'LỐI VÀO'});
 putArea(s,'busstop',-5.7,17,{r:180,len:16});putArea(s,'chevron',0,-52,{w:3,w2:.3,len:18,color:'yellow'});
 putArea(s,'crosswalk',0,35,{r:90,w:3.6,len:14});
 const sig=(x,y,dir,width,head,line=true)=>s.objs.push({id:uid(),k:'signal',x,y,r:0,dir,width,head,line,ctrl:true});
 const veh=()=>{const h=newHead('own');h.main=own(20,3,14,18);return h};
 sig(3.5,38.6,'up',7,veh());sig(-3.5,31.4,'down',7,veh());
 const ped=newHead('own');ped.style='ped';ped.main=own(13,0,24,-6);sig(-8,35,'right',3.6,ped,false);
 putSign(s,'P.131a',-9.6,-30,3);putSign(s,'I.408',9.5,8,3);putSign(s,'I.423b',9.5,43,3);
 s.popups=[newPopup({t:7,dur:6,theme:'tip',title:'RẼ VÀO BÃI XE',body:'1. Bật xi nhan phải sớm.\n2. Quan sát gương, nhường người đi bộ và xe hai bánh bên phải.\n3. Giảm tốc rồi mới đánh lái.'})];
 return s}
function tplPriority(){
 const main=V('Xe chính','car','#de3730',0,[P(5.25,46),P(5.25,17,25,4.5),P(5.25,-48,30)]);
 const s=baseScene('XE CỨU THƯƠNG HÚ CÒI, BẠN LÀM GÌ?',main,[{id:'v1',dir:'v',c:0,a:-110,b:110,lanes:2,solid:20},{id:'h1',dir:'h',c:0,a:-95,b:95,lanes:2,solid:20}],[
  Object.assign(V('Xe cứu thương','ambulance',PRIOCOL.ambulance,0,[P(-58,5.25),P(90,5.25,50)],{obey:false}),{beacon:'on',fx:[{type:'siren',t:0,dur:14,snd:''}]}),
  Object.assign(V('Xe máy vượt đèn','moto','#f2a21c',1.5,[P(62,-1.9),P(-90,-1.9,42)],{obey:false,keep:false}),{fx:[{type:'cam',t:7.6,dur:3.8,snd:'',loc:'NGÃ TƯ CAMERA SỐ 01',when:'29/11/2026 21:15:08',snap:1.4,label:'',verdict:'ĐÃ GHI HÌNH: VƯỢT ĐÈN ĐỎ',dots:true}]}),
  V('Xe máy 2','moto','#25a95a',0,[P(1.9,40),P(1.9,17,24,4.5),P(1.9,-90,28)]),
  V('Ô tô trắng','car','#eef0f4',0,[P(-5.25,-80),P(-5.25,-17,28,3),P(-5.25,90,30)])]);
 s.lights.v1_h1={on:true,gv:20,gh:15,y:3,ar:1,off:0,num:true};
 for(const [x,y,r,k] of [[1.75,26,0,'S'],[5.25,26,0,'SR'],[-1.75,-26,180,'S'],[-5.25,-26,180,'SR']])putArrow(s,k,x,y,r);
 s.env={time:'night',rain:'heavy',lights:true,lamps:true,slow:true,rainSound:true,thunder:true,windows:true,rainVol:.6};
 s.camera={zoom:36,offY:6,vid:'main',cues:[{t:3.2,mode:'point',x:3,y:5,zoom:30,trans:1.2},{t:11,mode:'follow',vid:'main',zoom:36,trans:1}]};
 s.popups=[newPopup({atEnd:true,dur:0,theme:'law',title:'NHƯỜNG ĐƯỜNG CHO XE ƯU TIÊN',law:'Khi có tín hiệu của xe ưu tiên, người tham gia giao thông phải nhanh chóng giảm tốc độ, tránh hoặc dừng lại sát lề đường bên phải để nhường đường, không được gây cản trở xe ưu tiên.',autoLaw:false,body:'Dù đèn đang xanh, vẫn phải dừng lại nhường xe cứu thương đi trước.',pos:'auto'})];
 return s}
const TEMPLATES={city:{n:'Ngã tư thành phố',f:tplCity,seed:'city'},boulevard:{n:'Đại lộ: làn buýt, giá long môn',f:tplBoulevard,seed:'boul'},parking:{n:'Phố có bãi giữ xe',f:tplParking,seed:'park'},priority:{n:'Xe ưu tiên, đêm mưa, phạt nguội',f:tplPriority,seed:'prio'}};
function buildTemplate(k){S=keepLib(TEMPLATES[k].f());migrate();cityFill(TEMPLATES[k].seed);sel={veh:S.mainId,road:null,obj:null,light:null,sig:null,pop:null};tool=''}
function loadTemplate(k){if(!confirm(`Thay cảnh đang mở bằng map mẫu "${TEMPLATES[k].n}"? (Hãy Lưu file trước nếu cần giữ cảnh cũ.)`))return;stop();buildTemplate(k);changed();fitStart();say('Đã mở map mẫu. Bấm ▶ Chạy để xem.')}
