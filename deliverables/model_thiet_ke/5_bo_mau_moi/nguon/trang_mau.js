/* Dàn trang bảng mẫu */
const SETS=[
 {id:'gloss',n:'Sứ bóng',sub:'Gần ảnh mẫu bạn gửi nhất: thân cong như xe thật, kính đen phản quang, gân ca-pô, cửa sổ trời. Không viền đen.',pal:[['Trắng sứ','#eef1f4'],['Bạc ánh','#aab4bd'],['Đỏ rượu','#b3262e'],['Xanh biển','#1f5fa8'],['Vàng cát','#d9a13b'],['Đen than','#333b44']],road:'#4a525b',side:'#b9b7b0',grass:'#7f9a76',roof:'#a65f49'},
 {id:'toy',n:'Đồ chơi gỗ',sub:'Mũm mĩm, góc tròn lớn, bánh to, đèn pha tròn. Màu pastel lì, hợp nội dung thân thiện cho người mới học.',pal:[['Kem sữa','#f7f1e5'],['San hô','#f08a78'],['Bơ vàng','#f5c869'],['Bạc hà','#86c9b0'],['Xanh mây','#82b1dc'],['Oải hương','#a99bd0']],road:'#6b7482',side:'#e6dccb',grass:'#b5d3a4',roof:'#e59a80'},
 {id:'comic',n:'Truyện tranh',sub:'Viền mực đậm, bóng đổ mảng cứng, vệt sáng trên kính. Hông xe phình, màu rực, nổi nhất khi xem trên điện thoại.',pal:[['Trắng','#f7f8fc'],['Đỏ tươi','#f0433a'],['Vàng','#ffc928'],['Xanh dương','#2f86f0'],['Xanh lá','#2fba6b'],['Tím','#8a55e0']],road:'#5a6080',side:'#d9d3ee',grass:'#7fd08a',roof:'#ff8a4c'},
 {id:'fold',n:'Giấy gấp',sub:'Thân xe là các mặt giấy gấp, sáng tối theo hướng nắng. Đường thẳng, cạnh sắc, màu đất trầm, rất riêng.',pal:[['Giấy trắng','#ece8df'],['Đất nung','#c8603f'],['Nghệ','#dba33c'],['Lam khói','#4f7f9b'],['Rêu','#6d8f5d'],['Mận','#85506a']],road:'#4b5358',side:'#d3c8b4',grass:'#a3b588',roof:'#bd7152'},
 {id:'sticker',n:'Nhãn dán',sub:'Hình phẳng tối giản, viền trắng quanh xe như nhãn dán. Thu nhỏ vẫn tách khỏi mặt đường, dễ phân biệt từng xe.',pal:[['Trắng','#dfe6ed'],['Đỏ cam','#ff5a3c'],['Vàng','#ffc21a'],['Xanh trời','#2394f2'],['Ngọc','#10b5a0'],['Hồng sen','#ee5a94']],road:'#34435a',side:'#c9d3de',grass:'#9bd7b4',roof:'#f2a65a'}];
const F='"Segoe UI",Arial,sans-serif',INK='#1d2730';
const tx=(g,t,x,y,sz,c=INK,w=600,al='left')=>{g.font=`${w} ${sz}px ${F}`;g.fillStyle=c;g.textAlign=al;g.textBaseline='alphabetic';g.fillText(t,x,y)};
const at=(g,x,y,k,f,r=0)=>{g.save();g.translate(x,y);g.scale(k,k);g.rotate(r);f(g);g.restore()};
const tile=(g,x,y,w,h,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,18);g.fill()};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.fillStyle='#f4f2ed';g.fillRect(0,0,w,h);return [c,g]};
function scene(g,S,X,Y,W,H,k){const s=S.id,c=i=>S.pal[i][1];g.save();g.beginPath();g.roundRect(X,Y,W,H,18);g.clip();g.fillStyle=S.grass;g.fillRect(X,Y,W,H);g.translate(X+W/2,Y+H/2);g.scale(k,k);const hh=H/2/k,hw=W/2/k,cy=-4;
 g.fillStyle=S.side;g.fillRect(-9.2,-hh,18.4,2*hh);g.fillRect(-hw,cy-5.7,2*hw,11.4);g.fillStyle=S.road;g.fillRect(-7,-hh,14,2*hh);g.fillRect(-hw,cy-3.5,2*hw,7);
 const sg=(x,y,X,Y,w,c,d)=>{g.setLineDash(d||[]);g.lineCap='butt';g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();g.setLineDash([])};
 for(const [a,b] of [[-hh,cy-7.6],[cy+7.6,hh]]){sg(-.13,a,-.13,b,.12,'#ffd23f');sg(.13,a,.13,b,.12,'#ffd23f');for(const x of [-3.5,3.5])sg(x,a,x,b,.13,'#fff',[1.4,1.4])}
 sg(-hw,cy,-7.3,cy,.13,'#ffd23f');sg(7.3,cy,hw,cy,.13,'#ffd23f');
 for(const y of [cy-5.5,cy+5.5])for(let x=-6.6;x<6.8;x+=1)sg(x+.2,y-1.1,x+.2,y+1.1,.48,'#fff');sg(.3,cy+7.5,7,cy+7.5,.35,'#fff');sg(-7,cy-7.5,-.3,cy-7.5,.35,'#fff');
 const p=(x,y,r,f)=>{g.save();g.translate(x,y);g.rotate(r*Math.PI/180);f();g.restore()};
 p(-10.7,9.5,0,()=>house(g,s,3.4,6,S.roof));p(10.7,-15,0,()=>house(g,s,3.4,6,c(4)));
 p(3,cy-5.4,90,()=>{g.scale(1.35,1.35);ped(g,s,c(1),{head:'nonla'})});p(-4.4,cy-5.6,-90,()=>{g.scale(1.35,1.35);ped(g,s,c(3))});
 p(1.75,cy+10.4,0,()=>car(g,s,1.9,4.4,c(0),0,{brake:1}));p(5.25,cy+10.4,0,()=>car(g,s,1.9,4.4,c(s=='gloss'?2:1),0,{brake:1}));p(5.2,cy+17.4,0,()=>truck(g,s,2.4,7,c(3)));p(2.1,cy+15.4,0,()=>moto(g,s,.8,2,c(2)));
 p(-1.8,cy-11.5,180,()=>car(g,s,1.9,4.4,c(s=='gloss'?4:2)));p(-5.2,cy+13.5,180,()=>bus(g,s,2.5,9,c(4)));p(-1.8,cy+16,180,()=>police(g,s,1.9,4.4));
 p(-1.4,cy+1.75,90,()=>car(g,s,1.9,4.4,c(3)));p(3.6,cy-1.7,-90,()=>car(g,s,1.9,4.4,c(5)));p(-5.8,cy+1.9,90,()=>moto(g,s,.8,2,c(1),0,{shirt:c(4)}));
 p(6,cy-12.5,0,()=>bike(g,s,.6,1.8,c(1)));p(1.8,cy-13,0,()=>car(g,s,1.9,4.4,c(s=='gloss'?1:4)));
 for(const [x,y,r] of [[-9,3.8,1.3],[9.6,4.8,1.5],[9.7,12,1.25],[-9.4,-14.5,1.5]])p(x,y,0,()=>tree(g,s,r));g.restore()}
function sheet(i){const S=SETS[i],s=S.id,[c,g]=mk(2000,1410),pal=j=>S.pal[j][1],hot=pal(s=='gloss'?2:1),lab=(t,x,y)=>tx(g,t,x,y,19,'#fff',600,'center');
 tx(g,`${i+1}`,46,126,104,hot,800);const tX=i>8?186:128;tx(g,S.n,tX,90,50,INK,800);tx(g,S.sub,tX+2,130,23,'#4d5963',400);
 tile(g,48,186,400,700,S.road);at(g,248,515,140,g=>car(g,s,1.9,4.4,pal(0)));lab('Ô tô con, màu trắng như ảnh mẫu',248,866);
 tile(g,468,186,900,340,S.road);S.pal.forEach(([n,q],j)=>{const x=543+j*150;at(g,x,338,60,g=>car(g,s,1.9,4.4,q));lab(n,x,508)});
 tile(g,468,546,900,340,S.road);[['Đánh lái trái',{},-.45],['Đang phanh',{brake:1},0],['Xi nhan phải',{blink:[1]},0],['Đèn khẩn cấp',{blink:[-1,1]},0]].forEach(([n,o,a],j)=>{const x=543+j*150;at(g,x,698,60,g=>car(g,s,1.9,4.4,pal(s=='gloss'?3:1),a,o));lab(n,x,868)});
 at(g,1143,698,60,g=>police(g,s,1.9,4.4));lab('Công an',1143,868);at(g,1293,698,54,g=>pickup(g,s,1.95,5,pal(4)));lab('Bán tải',1293,868);
 tile(g,48,906,880,456,S.road);[['Xe tải',g=>truck(g,s,2.4,7,pal(3))],['Xe buýt',g=>bus(g,s,2.5,9,pal(s=='gloss'?4:2))],['Cứu thương',g=>ambulance(g,s,2.1,5.4)],['Cứu hỏa',g=>truck(g,s,2.4,7.4,'#d5302b',0,{fire:1,cargo:'#d5302b'})],['Xe tải đánh lái',g=>truck(g,s,2.4,7,pal(5),.4)]].forEach(([n,f],j)=>{const x=148+j*170;at(g,x,1118,42,f);lab(n,x,1344)});
 tile(g,948,906,420,456,S.road);[['Xe máy',g=>moto(g,s,.8,2,hot),1018,1010,80],['Xe máy rẽ',g=>moto(g,s,.8,2,pal(4),.4,{helmet:pal(2),shirt:pal(5)}),1158,1010,80],['Xe đạp',g=>bike(g,s,.6,1.8,pal(3)),1298,1010,84],['Người đi bộ',g=>ped(g,s,pal(4)),1018,1236,120],['Nón lá',g=>ped(g,s,hot,{head:'nonla'}),1158,1236,120],['Cây',g=>tree(g,s,.48),1298,1236,120]].forEach(([n,f,x,y,k])=>{at(g,x,y,k,f);lab(n,x,y<1100?1124:1344)});
 scene(g,S,1392,48,560,1314,23.4);return c}
function overview(old){const [c,g]=mk(2000,1500);tx(g,'5 bộ mẫu thiết kế ô tô con',48,86,52,INK,800);tx(g,'Cột đầu là mẫu v88 hiện có. Mỗi cột còn lại là một phong cách mới.',50,128,24,'#4d5963',400);
 const W=304,G=16;for(let j=0;j<6;j++){const x=48+j*(W+G),m0=x+W/2,S=SETS[j-1];tile(g,x,160,W,1270,S?S.road:'#4b5259');tx(g,S?`${j}. ${S.n}`:'Mẫu v88',m0,208,27,'#fff',700,'center');
  if(!S){const D=(y,h)=>{const w=old.width*h/old.height;g.drawImage(old,m0-w/2,y-h/2,w,h)};D(490,500);D(1000,224);D(1335,108);continue}
  at(g,m0,490,112,g=>car(g,S.id,1.9,4.4,S.pal[0][1]));const q=j==1?[2,3,4,5]:[1,3,2,4];
  [[-72,885],[72,885],[-72,1125],[72,1125]].forEach(([X,Y],i)=>at(g,m0+X,Y,50,g=>car(g,S.id,1.9,4.4,S.pal[q[i]][1])));
  [q[0],0,q[1],q[2]].forEach((m,i)=>at(g,m0+(i-1.5)*62,1335,24,g=>car(g,S.id,1.9,4.4,S.pal[m][1])))}
 tx(g,'Hàng dưới cùng là cỡ xe khi thu nhỏ trong video',1000,1470,22,'#4d5963',400,'center');return c}
