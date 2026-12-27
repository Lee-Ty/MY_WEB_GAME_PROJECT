/* ---------- vô lăng và hai bàn tay tài xế, vẽ 2D (23/12/2026), dùng trong ghelai.js ----------
 Người dùng chọn mẫu 2 "Phẳng, không viền" (4 mẫu ở deliverables/mau_tay_lai/): mảng màu gọn, không nét viền. Dáng tay theo ảnh mẫu người dùng gửi: nắm hai bên vô lăng,
 ngón cái dựng phía trong vành, ngón trỏ ôm ngoài, ba ngón sau ló sau mu tay. Tay phải là hình lật của tay trái.
 Đơn vị nét: tâm vô lăng (1320, 480), vành bán kính 876. ve(): vẽ một lần lên tấm riêng 660 × 470 (tâm vô lăng ở 330, 250; vành bán kính 215), phóng 3 lần cho nét. */
const TAYLAI=(()=>{const DA='#d99a6c',TOI='#b97850',SANG='#ecb88e',MONG='#f7d9c8',V1='#2f343b',V2='#454c55',V3='#20242a',NHAT='#aeb7c0';
// đường cong qua các điểm; điểm có số 1 ở cuối là góc nhọn
function cong(P,kin=true){const p=new Path2D(),n=P.length,at=i=>kin?P[(i+n)%n]:P[clamp(i,0,n-1)],k=q=>q[2]?0:1/6;p.moveTo(P[0][0],P[0][1]);for(let i=0;i<(kin?n:n-1);i++){const a=at(i-1),b=at(i),c=at(i+1),d=at(i+2);p.bezierCurveTo(b[0]+(c[0]-a[0])*k(b),b[1]+(c[1]-a[1])*k(b),c[0]-(d[0]-b[0])*k(c),c[1]-(d[1]-b[1])*k(c),c[0],c[1])}if(kin)p.closePath();return p}
const BAN=[[408,118,1],[340,163],[284,214],[262,300],[248,400],[228,478],[232,560],[240,660],[258,800],[282,930],[284,1040],[262,1130],[252,1250],[240,1420,1],[538,1420,1],[544,1250],[560,1120],[572,1030],[618,920],[654,825],[668,715],[662,600],[646,505],[650,410],[656,325],[652,262],[620,216],[578,216],[545,250],[526,312],[522,385],[529,455],[520,520],[492,562],[446,552],[402,495],[375,420],[364,340],[374,235]];
const SAU=[[[150,722],[166,790],[200,868],[238,945],[290,1036],[320,940],[260,800]],[[160,632],[148,690],[158,752],[196,835],[262,920],[300,820],[240,690]],[[236,488],[196,536],[160,588],[156,634],[188,700],[256,790],[310,700],[280,540]]];
const BONG=[[[200,470],[250,500],[262,620],[284,780],[312,930],[316,1060],[296,1200],[288,1430],[200,1430],[210,900]],[[470,556],[500,566],[528,610],[532,680],[512,760],[474,836],[440,880],[466,800],[490,716],[494,640],[482,596]],[[700,250],[640,300],[628,400],[622,500],[640,600],[640,715],[622,820],[580,925],[546,1040],[530,1160],[518,1430],[600,1430],[720,900]],[[372,226],[352,270],[344,350],[352,430],[384,506],[430,560],[400,480],[376,400],[366,320]]];
const LOE=[[26,[[318,232],[300,300],[290,390],[284,450]]],[26,[[580,262],[566,330],[566,440]]],[24,[[588,520],[596,600],[606,690]]],[26,[[330,620],[356,760],[392,900],[404,1010]]],[34,[[408,1130],[392,1260],[384,1420]]]];
const NEP=[[[272,278],[302,268],[332,272]],[[277,304],[302,294],[329,298]],[[548,372],[590,382],[630,370]],[[548,396],[590,406],[630,394]],[[548,418],[590,428],[630,416]],[[252,512],[282,492],[318,508]],[[560,592],[594,574],[630,590]],[[586,716],[560,810],[524,900]],[[312,1052],[400,1078],[500,1066]],[[346,650],[356,740],[380,840]]];
const to=(g,p,c)=>{g.fillStyle=c;g.fill(p)},net=(g,p,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke(p)};
function tay(g){for(const q of SAU){const p=cong(q);to(g,p,TOI);g.save();g.clip(p);net(g,cong(q.slice(0,4).map(([x,y])=>[x+22,y+8]),false),20,DA);g.restore()}
 const M=cong(BAN);to(g,M,DA);g.save();g.clip(M);for(const P of BONG)to(g,cong(P),TOI);for(const [w,P] of LOE)net(g,cong(P,false),w,SANG);g.restore();
 g.save();g.globalAlpha=.65;for(const P of NEP)net(g,cong(P,false),6,TOI);g.restore();
 const m=cong([[592,238],[622,230],[645,254],[646,292],[622,302],[594,284],[586,258]]);to(g,m,MONG);g.save();g.clip(m);net(g,cong([[596,232],[626,226],[650,250]],false),12,'#fff8f0');g.restore()}
function voLang(g){const vong=(w,c,r)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(1320,480,r,0,7);g.stroke()},{box,ell}=STK;
 for(const P of [[[1180,700,1],[1460,700,1],[1420,1330,1],[1220,1330,1]],[[500,400,1],[1080,372,1],[1080,640,1],[500,560,1]],[[2140,400,1],[1560,372,1],[1560,640,1],[2140,560,1]]])to(g,cong(P),V1);
 for(const x of [716,900,1590,1774])for(const y of [418,498]){to(g,box(x,y,150,64,16),V3);const p=new Path2D();p.moveTo(x+55,y+32);p.lineTo(x+95,y+32);if(y<450){p.moveTo(x+75,y+14);p.lineTo(x+75,y+50)}net(g,p,11,NHAT)}
 const h=ell(1320,490,292);to(g,h,V1);g.save();g.clip(h);to(g,ell(1280,440,270),V2);g.restore();const k=ell(1320,490,172);to(g,k,V1);net(g,k,12,V3);
 vong(154,V1,876);vong(34,V2,908);vong(30,V3,816);g.save();g.lineCap='butt';g.setLineDash([26,20]);vong(6,NHAT,806);g.restore()}
/* ---- xe máy tay ga nhìn từ mắt người lái (23/12/2026, bài 49): yếm đầu, mặt đồng hồ, ghi đông, tay phanh, gương, hai bàn tay nắm tay lái. Cùng kiểu phẳng không viền.
 Đơn vị: khung cabin 1040 × 900, trục giữa x = 520. Vẽ nửa trái rồi lật. ---- */
const AO='#3a719f',AOT='#2b577c',XE='#e8ecef',XET='#c3ccd4';
function nuaGa(g){const {box,ell}=STK,ong=(A,w,c)=>net(g,cong(A,false),w,c);
 // gương: cần, vỏ, mặt kính (trời, hàng cây, đường)
 ong([[352,752],[318,700],[262,622]],13,V3);to(g,cong([[122,560],[140,506],[214,486],[292,500],[322,548],[304,606],[230,632],[150,616]]),V1);const m=cong([[136,560],[152,518],[216,500],[284,512],[308,550],[292,596],[228,618],[160,604]]);to(g,m,'#b9d5e4');g.save();g.clip(m);to(g,box(100,552,240,90),'#8b8f93');for(const [x,q] of [[140,22],[176,30],[262,28],[300,24]])to(g,ell(x,548,q,20),'#6f9a5c');to(g,cong([[196,640,1],[218,556,1],[222,556,1],[232,640,1]]),'#eef0ea');net(g,cong([[262,500],[232,540]],false),9,'#ffffff66');g.restore();
 // ghi đông, cùm công tắc, tay nắm cao su, đầu nặng
 ong([[470,772],[380,768],[300,782]],52,V1);ong([[460,758],[380,753],[310,766]],10,V2);to(g,box(296,752,48,64,14),V3);for(const [y,c] of [[764,'#d9534a'],[786,NHAT]])to(g,box(306,y,26,13,5),c);
 ong([[300,786],[210,800],[128,818]],46,V3);ong([[298,772],[210,786],[130,804]],8,V1);to(g,cong([[96,802],[122,796],[130,842],[102,846]]),NHAT);
 // tay phanh vươn phía trước tay nắm
 ong([[330,738],[262,728],[190,742],[118,768]],15,NHAT);ong([[326,734],[262,724],[192,738]],5,'#e6ebef');
 // bốn ngón vắt qua tay nắm, đầu ngón móc lên tay phanh; ngón út ngoài cùng
 for(const [x,y,X,Y,w] of [[150,806,138,762,29],[182,798,174,744,33],[217,791,212,732,34],[252,786,250,728,33]]){ong([[x,y+14],[X,Y]],w,TOI);ong([[x+3,y+12],[X+3,Y+1]],w-8,DA);ong([[x+5,y-8],[X+6,Y+22]],7,SANG);const u=(X-x)*.55+x,v=(Y-y)*.55+y;ong([[u-6,v-2],[u+3,v-5],[u+11,v-1]],3.5,TOI+'aa')}
 // ngón cái ôm phía trong, dưới tay nắm
 ong([[258,836],[292,822],[330,812]],35,TOI);ong([[258,832],[292,818],[329,808]],27,DA);ong([[276,813],[300,806]],6,SANG);to(g,cong([[317,799],[334,795],[341,803],[335,812],[320,813]]),MONG);
 // mu bàn tay thon về cổ tay, tay áo
 const mu=cong([[132,808],[150,792],[184,783],[220,776],[254,774],[276,790],[282,820],[276,852],[262,884],[262,930],[182,930],[176,892],[148,858],[132,832]]);to(g,mu,DA);g.save();g.clip(mu);to(g,cong([[120,800],[142,812],[160,846],[190,882],[196,940],[120,940]]),TOI);to(g,cong([[292,800],[272,826],[262,862],[248,890],[250,940],[300,940]]),TOI);
 for(const [x,y] of [[154,806],[186,797],[220,790],[250,787]]){to(g,STK.ell(x,y+4,10,7),SANG);net(g,cong([[x+3,y+17],[x+7,y+32],[x+9,y+45]],false),4,TOI+'66')}g.restore();
 to(g,cong([[166,884,1],[274,878,1],[300,960,1],[176,960,1]]),AO);to(g,cong([[166,884,1],[192,883,1],[208,960,1],[176,960,1]]),AOT);net(g,cong([[168,896],[222,893],[278,890]],false),5,AOT)}
function xeGa(g){const {box}=STK;to(g,cong([[352,930,1],[376,806],[420,726],[520,694],[620,726],[664,806],[688,930,1]]),XE);to(g,cong([[352,930,1],[376,806],[420,726],[446,716],[412,800],[404,930,1]]),XET);to(g,cong([[688,930,1],[664,806],[620,726],[594,716],[628,800],[636,930,1]]),XET);to(g,cong([[452,930,1],[470,866],[520,852],[570,866],[588,930,1]]),'#2f6ea3');
 for(const s of [1,-1]){g.save();if(s<0){g.translate(1040,0);g.scale(-1,1)}nuaGa(g);g.restore()}
 to(g,box(408,716,224,122,46),V2);to(g,box(417,724,206,106,40),V3)}
let cv=null,cg=null;
return{xeMay(){if(cg)return cg;cg=document.createElement('canvas');cg.width=2080;cg.height=1800;const g=cg.getContext('2d');g.scale(2,2);xeGa(g);return cg},
ve(){if(cv)return cv;cv=document.createElement('canvas');cv.width=1980;cv.height=1410;const g=cv.getContext('2d');g.scale(3,3);g.translate(330,250);g.scale(215/876,215/876);g.translate(-1320,-480);voLang(g);tay(g);g.translate(2640,0);g.scale(-1,1);tay(g);return cv}}})();
