// Tay 2D nắm vô lăng 9 giờ – 3 giờ. Đơn vị nét: khung tay cao 1400, tâm vô lăng (1320,480), vành bán kính 876.
const KIEU={
 1:{ten:'Nét mực',da:'#e0a87c',toi:'#c4855c',sang:'#f0c6a0',vien:'#2b211a',w:15,trong:9,mong:'#f6dccb',vl:['#3a3f46','#565d66','#23272c'],but:'#e9dcc0'},
 2:{ten:'Phẳng, không viền',da:'#d99a6c',toi:'#b97850',sang:'#ecb88e',vien:null,w:0,trong:0,mong:'#f7d9c8',vl:['#2f343b','#454c55','#20242a'],but:'#aeb7c0'},
 3:{ten:'Tô bóng mềm',da:'#d59a70',toi:'#9c5f3e',sang:'#f6cfae',vien:'#7a4a30',w:6,trong:5,mong:'#f3cdbd',vl:['#33373d','#5d646d','#17191d'],but:'#c9d0d6',mem:true},
 4:{ten:'Găng trắng, tay áo xanh',da:'#f4f1e8',toi:'#cdc8ba',sang:'#ffffff',vien:'#2b211a',w:15,trong:9,vl:['#3a3f46','#565d66','#23272c'],but:'#e9dcc0',gang:true}};
function cong(P,kin=true){const p=new Path2D(),n=P.length,at=i=>kin?P[(i+n)%n]:P[Math.max(0,Math.min(n-1,i))];p.moveTo(P[0][0],P[0][1]);for(let i=0;i<(kin?n:n-1);i++){const a=at(i-1),b=at(i),c=at(i+1),d=at(i+2),k=(q,r)=>q[2]?0:1/6;p.bezierCurveTo(b[0]+(c[0]-a[0])*k(b),b[1]+(c[1]-a[1])*k(b),c[0]-(d[0]-b[0])*k(c),c[1]-(d[1]-b[1])*k(c),c[0],c[1])}if(kin)p.closePath();return p}
const TAY=[[408,118,1],[340,163],[284,214],[262,300],[248,400],[228,478],[232,560],[240,660],[258,800],[282,930],[284,1040],[262,1130],[252,1250],[240,1420,1],[538,1420,1],[544,1250],[560,1120],[572,1030],[618,920],[654,825],[668,715],[662,600],[646,505],[650,410],[656,325],[652,262],[620,216],[578,216],[545,250],[526,312],[522,385],[529,455],[520,520],[492,562],[446,552],[402,495],[375,420],[364,340],[374,235]];
const SAU=[[[150,722],[166,790],[200,868],[238,945],[290,1036],[320,940],[260,800]],[[160,632],[148,690],[158,752],[196,835],[262,920],[300,820],[240,690]],[[236,488],[196,536],[160,588],[156,634],[188,700],[256,790],[310,700],[280,540]]];
function tay(g,s){const fill=(p,c)=>{g.fillStyle=c;g.fill(p)},net=(p,w,c)=>{if(!w)return;g.strokeStyle=c||s.vien;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke(p)},M=cong(TAY),mo=(b,f)=>{g.save();if(s.mem)g.filter=`blur(${b}px)`;f();g.restore()};
 // ba ngón sau, xếp lớp ra sau mu tay
 SAU.forEach((q,i)=>{const p=cong(q);fill(p,s.gang?s.toi:s.mem?s.da:s.toi);if(s.mem){g.save();g.clip(p);mo(9,()=>{net(cong(q.slice(0,5).map(([x,y])=>[x+46,y+16]),false),52,'rgba(110,62,38,.55)')});g.restore()}else{g.save();g.clip(p);net(cong(q.slice(0,4).map(([x,y])=>[x+22,y+8]),false),20,s.da);g.restore()}net(p,s.w)});
 if(s.mem){g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=14;g.shadowOffsetX=5;g.shadowOffsetY=6;fill(M,s.da);g.restore()}else fill(M,s.da);
 g.save();g.clip(M);
 const T=(P,a=1,b=10)=>{g.save();g.globalAlpha*=a;mo(b,()=>fill(cong(P),s.toi));g.restore()},H=(P,w,a=1,b=8)=>{g.save();g.globalAlpha*=a;mo(b,()=>net(cong(P,false),w,s.sang));g.restore()};
 // mảng tối: rìa ngoài mu tay và cẳng tay, hõm giữa ngón cái và ngón trỏ, rìa trong ngón cái
 T([[200,470],[250,500],[262,620],[284,780],[312,930],[316,1060],[296,1200],[288,1430],[200,1430],[210,900]],s.mem?.6:1,14);
 if(!s.mem)T([[470,556],[500,566],[528,610],[532,680],[512,760],[474,836],[440,880],[466,800],[490,716],[494,640],[482,596]]);else T([[452,552],[502,566],[548,612],[566,676],[548,752],[500,812],[446,812],[398,752],[372,684],[396,610]],.5,22);
 T([[700,250],[640,300],[628,400],[622,500],[640,600],[640,715],[622,820],[580,925],[546,1040],[530,1160],[518,1430],[600,1430],[720,900]],s.mem?.62:1,13);
 T([[372,226],[352,270],[344,350],[352,430],[384,506],[430,560],[400,480],[376,400],[366,320]],s.mem?.6:1,8);
 // mảng sáng dọc ngón và mu tay
 H([[318,232],[300,300],[290,390],[284,450]],s.mem?34:26,s.mem?.85:1);H([[580,262],[566,330],[566,440]],s.mem?34:26,s.mem?.85:1);H([[588,520],[596,600],[606,690]],s.mem?44:24,s.mem?.6:1);H([[330,620],[356,760],[392,900],[404,1010]],s.mem?52:26,s.mem?.55:1);H([[408,1130],[392,1260],[384,1420]],s.mem?80:34,s.mem?.5:1,14);
 g.restore();
 const L=(P,w=s.trong,a=1)=>{const c=s.vien||s.toi;g.save();g.globalAlpha*=a;net(cong(P,false),w||(s.gang?0:7),c);g.restore()};
 const nn=s.vien?s.trong:7;
 if(!s.gang){// nếp khớp, gân tay
  for(const d of [0,26])L([[272+d*.2,278+d],[302,268+d],[332-d*.1,272+d]],nn*.8,.75);for(const d of [0,24,46])L([[548,372+d],[590,382+d],[630,370+d]],nn*.8,.75);
  L([[252,512],[282,492],[318,508]],nn*.8,.6);L([[560,592],[594,574],[630,590]],nn*.8,.6);L([[586,716],[560,810],[524,900]],nn*.9,.55);L([[312,1052],[400,1078],[500,1066]],nn*.8,.5);L([[346,650],[356,740],[380,840]],nn*.8,.4)
 }else{for(const d of [0,1,2])L([[330+d*52,700+d*10],[352+d*48,790+d*8],[372+d*42,850+d*4]],10,.8);L([[272,290],[302,280],[334,286]],8,.6);L([[548,384],[590,394],[632,382]],8,.6)}
 if(s.vien)L([[492,562],[484,600],[462,634]],s.trong,.9);
 if(!s.gang){const m=cong([[592,238],[622,230],[645,254],[646,292],[622,302],[594,284],[586,258]]);fill(m,s.mong);g.save();g.clip(m);net(cong([[596,232],[626,226],[650,250]],false),12,'#fff8f0');if(s.mem)net(cong([[604,262],[606,282]],false),7,'rgba(255,255,255,.8)');g.restore();net(m,s.vien?s.trong*.8:0)}
 net(M,s.w);
 if(s.gang){// cổ găng, tay áo sơ mi xanh
  const c=cong([[272,880,1],[640,880,1],[590,972,1],[266,972,1]]);fill(c,'#e2ddcf');net(c,s.w);const a=cong([[238,962,1],[612,962,1],[626,1430,1],[196,1430,1]]);fill(a,'#3f6b96');g.save();g.clip(a);fill(cong([[238,962,1],[306,962,1],[270,1430,1],[196,1430,1]]),'#2f5478');net(cong([[556,1050],[556,1430]],false),40,'#5a87b2');g.restore();net(a,s.w);L([[232,1030],[410,1044],[616,1030]],9);const n=new Path2D();n.arc(540,1000,14,0,7);fill(n,'#f4ecd8');net(n,6)}}
function voLang(g,s){const [a,b,d]=s.vl,V=s.vien?'#1b1511':null,v=(w,c,r=876)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(1320,480,r,0,7);g.stroke()},net=(p,w=s.mem?5:14)=>{if(!V)return;g.strokeStyle=V;g.lineWidth=w;g.lineJoin='round';g.stroke(p)},f=(p,c)=>{g.fillStyle=c;g.fill(p)};
 const hop=(x,y,w,h,r)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return p};
 for(const p of [cong([[1180,700,1],[1460,700,1],[1420,1330,1],[1220,1330,1]]),cong([[500,400,1],[1080,372,1],[1080,640,1],[500,560,1]]),cong([[2140,400,1],[1560,372,1],[1560,640,1],[2140,560,1]])]){f(p,a);net(p)}
 for(const x of [716,900,1590,1774])for(const y of [418,498]){const p=hop(x,y,150,64,16);f(p,d);net(p,s.mem?4:8);g.strokeStyle=s.but;g.lineWidth=11;g.lineCap='round';g.beginPath();g.moveTo(x+55,y+32);g.lineTo(x+95,y+32);if(y<450){g.moveTo(x+75,y+14);g.lineTo(x+75,y+50)}g.stroke()}
 const h=new Path2D();h.arc(1320,490,292,0,7);if(s.mem){const q=g.createRadialGradient(1240,380,30,1320,490,300);q.addColorStop(0,b);q.addColorStop(1,d);f(h,q)}else{f(h,a);g.save();g.clip(h);const q=new Path2D();q.arc(1280,440,270,0,7);f(q,b);g.restore()}net(h);const k=new Path2D();k.arc(1320,490,172,0,7);if(!s.mem)f(k,a);g.strokeStyle=d;g.lineWidth=12;g.stroke(k);
 if(V)v(s.mem?164:180,V);v(154,a);if(s.mem){g.save();g.filter='blur(9px)';v(40,b,892);v(30,d,824);g.restore()}else{v(34,b,908);v(30,d,816)}
 g.save();g.setLineDash([26,20]);v(6,s.mem?'#8b939b':s.but,806);g.restore()}
function anh(i){const s=KIEU[i],c=document.createElement('canvas');c.width=1980;c.height=1410;const g=c.getContext('2d');g.scale(3,3);g.translate(330,250);g.scale(215/876,215/876);g.translate(-1320,-480);voLang(g,s);tay(g,s);g.translate(2640,0);g.scale(-1,1);tay(g,s);return c.toDataURL()}
