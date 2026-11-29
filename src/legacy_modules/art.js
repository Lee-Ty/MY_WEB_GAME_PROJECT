/* ---------- hình vẽ cho toàn bộ danh mục ---------- */
const GUESS=new Set(); // hình phải suy đoán bố cục
const GREEN='#007a45',BROWN='#7a4a1e',WHITE='#fff';
function put(keys,fn,guess){for(const k of keys.split(' ')){DRAW[k]=fn;guess?GUESS.add(k):GUESS.delete(k)}}
const at2=(g,x,y,s,f)=>{g.save();g.translate(x,y);g.scale(s,s);f(g);g.restore()};
const wheel=(g,x,y,r,c)=>{g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.arc(x,y,r,0,7);g.stroke();disc(g,x,y,1.8,c)};
const ell=(g,x,y,a,b,c,r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()};
/* biểu tượng, nằm gọn trong khoảng -30..30 */
const IC={
 car:(g,c)=>car(g,0,-2,1,c), truck:(g,c)=>truck(g,c), bus:(g,c)=>bus(g,c), moto:(g,c)=>bike(g,c,true), bike:(g,c)=>bike(g,c,false), walk:(g,c)=>man(g,0,0,1.15,c),
 moped:(g,c)=>{bike(g,c,true);stroke(g,[[-24,-4],[-10,-4]],4,c)},
 taxi:(g,c)=>{car(g,0,3,.95,c);g.fillStyle=c;rr(g,-13,-25,26,9,2);txt(g,'TAXI',0,-20,7,WHITE,24)},
 trailer:(g,c)=>{g.fillStyle=c;rr(g,-24,-14,44,22,2);stroke(g,[[20,5],[32,5]],4,c);for(const x of [-12,4]){disc(g,x,12,6,c);disc(g,x,12,2,WHITE)}},
 semi:(g,c)=>{g.fillStyle=c;rr(g,-32,-14,44,20,2);rr(g,15,-8,17,20,3);g.fillStyle=WHITE;g.fillRect(22,-5,8,7);stroke(g,[[-4,8],[18,8]],4,c);for(const x of [-25,-13,23]){disc(g,x,12,5.5,c);disc(g,x,12,2,WHITE)}},
 tractor:(g,c)=>{g.fillStyle=c;rr(g,-6,-4,30,13,2);poly(g,[[-22,8],[-18,-20],[-2,-20],[0,8]],c);g.fillStyle=WHITE;g.fillRect(-15,-16,10,9);stroke(g,[[15,-4],[15,-18]],3,c);wheel(g,-14,10,13,c);wheel(g,21,15,7,c)},
 dang:(g,c)=>{truck(g,c);poly(g,[[-10,-14],[-1,-5],[-10,4],[-19,-5]],'#f58220',WHITE,1.5)},
 handcart:(g,c)=>{at2(g,-17,0,.85,g=>man(g,0,0,1,c));g.fillStyle=c;rr(g,2,-8,26,13,2);wheel(g,17,12,10,c);stroke(g,[[2,0],[-10,1]],3,c)},
 horse:(g,c)=>{ell(g,0,0,17,9,c);poly(g,[[10,-5],[18,-20],[26,-17],[17,3]],c);ell(g,25,-17,7,4,c,.5);for(const [a,b] of [[-13,-17],[-6,-4],[8,6],[14,19]])stroke(g,[[a,3],[b,22]],3.5,c);stroke(g,[[-16,-3],[-24,10]],3,c)},
 cow:(g,c)=>{ell(g,-3,-1,21,12,c);ell(g,20,-8,9,7,c,.4);stroke(g,[[18,-14],[14,-22]],2.5,c);stroke(g,[[24,-13],[29,-20]],2.5,c);for(const x of [-18,-9,5,13])stroke(g,[[x,5],[x,22]],4,c);stroke(g,[[-23,-5],[-28,12]],2.5,c)},
 cart:(g,c)=>{at2(g,14,0,.7,g=>IC.horse(g,c));g.fillStyle=c;rr(g,-30,-6,22,12,2);wheel(g,-19,12,10,c);stroke(g,[[-8,2],[6,2]],3,c)},
 trike:(g,c)=>{bike(g,c,true);g.fillStyle=c;rr(g,-31,-16,20,15,2)},
 cyclo:(g,c)=>{wheel(g,-20,14,9,c);wheel(g,19,12,11,c);stroke(g,[[-20,14],[0,6],[19,12],[8,-12],[2,-12]],3,c);g.fillStyle=c;poly(g,[[-30,-12],[-23,-12],[-20,2],[-6,2],[-6,8],[-25,8]],c)},
 cargobike:(g,c)=>{bike(g,c,false);g.fillStyle=c;rr(g,-31,-18,19,16,2)},
 farm:(g,c)=>{g.fillStyle=c;rr(g,-30,-12,34,18,2);stroke(g,[[4,3],[22,3],[27,-10]],4,c);rr(g,12,-6,12,10,2);wheel(g,-18,13,8,c);wheel(g,20,13,8,c)},
 deer:(g,c)=>{ell(g,-3,2,16,8,c,-.3);poly(g,[[7,-1],[14,-17],[21,-14],[13,5]],c);ell(g,21,-16,6,3.5,c,.3);for(const p of [[[16,-19],[13,-28],[9,-29]],[[19,-19],[22,-29],[27,-30]],[[-13,6],[-23,22]],[[-8,7],[-6,22]],[[8,4],[18,13],[27,12]],[[10,2],[22,6],[27,2]]])stroke(g,p,2.8,c)},
 worker:(g,c)=>{disc(g,-3,-19,5.5,c);for(const p of [[[-4,-12],[-12,4]],[[-12,4],[-23,22]],[[-12,4],[-6,22]],[[-5,-8],[9,3],[18,10]]])stroke(g,p,5,c);poly(g,[[3,23],[17,6],[31,23]],c)},
 plane:(g,c)=>{poly(g,[[0,-28],[4,-18],[4,-7],[28,6],[28,12],[4,5],[3,17],[11,23],[11,27],[0,24],[-11,27],[-11,23],[-3,17],[-4,5],[-28,12],[-28,6],[-4,-7],[-4,-18]],c)},
 parkcar:(g,c)=>{g.save();g.rotate(-.5);car(g,0,0,.85,c);g.restore()}
};
const icon=(g,k,x,y,s,c=INK)=>at2(g,x,y,s,g=>IC[k](g,c));
/* khung biển */
const circ=(k,o={})=>g=>{ring(g);icon(g,k,0,0,o.s||1);if(o.slash)slash(g)};
const tw=(f,guess)=>g=>warn(g,f);
const box=(g,fill=BLUE,w=94,h=94)=>{g.fillStyle=WHITE;rr(g,-w/2-2,-h/2-2,w+4,h+4,5);g.fillStyle=fill;rr(g,-w/2,-h/2,w,h,4)};
const plate=(g,h=56)=>{g.fillStyle=INK;rr(g,-49,-h/2-1,98,h+2,4);g.fillStyle=WHITE;rr(g,-47,-h/2+1,94,h-2,3)};
const lines=(g,list,y0,dy,size,c,w=84)=>list.forEach((t,i)=>txt(g,t,0,y0+i*dy,size,c,w));
const tile=(g,k,c=WHITE,y=0,s=.9)=>{g.fillStyle=c;rr(g,-31,-31+y,62,62,4);icon(g,k,0,y,s,INK)};

/* BIỂN CẤM */
put('p103b p103c',(g)=>{});
for(const [k,d] of [['p103b','L'],['p103c','R']])put(k,g=>{ring(g);icon(g,'car',0,15,.7);at2(g,0,-14,.62,A[d]);slash(g)});
put('p105',g=>{ring(g);icon(g,'car',0,-14,.7);icon(g,'moto',0,18,.68)});
put('p106a',circ('truck'));
put('p106b',(g,v)=>{ring(g);icon(g,'truck',0,-4,.95);txt(g,v,-5,-10,13,WHITE,28)});
put('p106c',circ('dang'));
put('p107',g=>{ring(g);icon(g,'bus',0,-14,.62);icon(g,'truck',0,17,.62)},true);
put('p107a',circ('bus'));put('p107b',circ('taxi'));put('p108',circ('trailer'),true);put('p108a',circ('semi'),true);put('p109',circ('tractor'));
put('p110a',circ('bike'));put('p110b',circ('cargobike'),true);put('p111a',circ('moped'),true);put('p111b p111c',circ('trike'),true);put('p111d',circ('cyclo'),true);
put('p112',circ('walk'));put('p113',circ('handcart'),true);put('p114',circ('cart'),true);
put('p116',(g,v)=>{ring(g);txt(g,v,0,-11,26,INK,58);for(const x of [-13,13]){disc(g,x,19,8,INK);disc(g,x,19,3,WHITE)}stroke(g,[[-13,19],[13,19]],3,INK)});
put('p119',(g,v)=>{ring(g);icon(g,'truck',0,-9,.8);arr(g,[[0,22],[-27,22]],3,INK);arr(g,[[0,22],[27,22]],3,INK);txt(g,v,0,12,13,INK,34)});
put('p120',(g,v)=>{ring(g);icon(g,'semi',0,-9,.85);arr(g,[[0,22],[-27,22]],3,INK);arr(g,[[0,22],[27,22]],3,INK);txt(g,v,0,12,13,INK,34)},true);
const uturn=g=>A.U(g);
const turnU=(g,dir,onlyCar)=>{ring(g);at2(g,dir=='L'?9:-9,onlyCar?-9:0,onlyCar?.68:.82,g=>{g.save();if(dir=='R')g.scale(-1,1);uturn(g);g.restore()});at2(g,dir=='L'?-13:13,onlyCar?-9:0,onlyCar?.55:.68,A[dir]);if(onlyCar)icon(g,'car',0,23,.5);slash(g)};
put('p124a',g=>banned(g,['U']));put('p124b',g=>{ring(g);at2(g,0,-10,.7,uturn);icon(g,'car',0,21,.55);slash(g)});
put('p124c',g=>turnU(g,'L'),true);put('p124d',g=>turnU(g,'R'),true);put('p124e',g=>turnU(g,'L',true),true);put('p124f',g=>turnU(g,'R',true),true);
put('p127a',(g,v)=>{plate(g,96);at2(g,0,-14,.68,g=>limit(g,v));icon(g,'car',0,23,.001);disc(g,-6,32,9,INK);disc(g,-2,29,9,WHITE);txt(g,'22h - 05h',0,43,8,INK)},true);
put('p127b',(g,v)=>{box(g,BLUE,96,58);[v,'50','40'].forEach((t,i)=>at2(g,-31+i*31,0,.31,g=>limit(g,t)))},true);
put('p127c',(g,v)=>{box(g,BLUE,96,78);['car','bus','truck'].forEach((k,i)=>{g.fillStyle=WHITE;rr(g,-46+i*31,-33,29,26,2);icon(g,k,-31.5+i*31,-20,.42);at2(g,-31.5+i*31,13,.3,g=>limit(g,[v,'50','40'][i]))})},true);
put('dp127',(g,v)=>{box(g,BLUE,96,58);for(let i=0;i<3;i++)at2(g,-31+i*31,0,.31,g=>{endSign(g);txt(g,[v,'50','40'][i],0,2,40,'#999',64);endBars(g)})},true);
put('p128',g=>{ring(g);poly(g,[[-24,-4],[2,-8],[22,-18],[22,18],[2,8],[-24,4]],INK);disc(g,-25,0,7,INK);stroke(g,[[-12,6],[-10,18],[0,14],[0,7]],4,INK);slash(g)},true);
put('p129',g=>{ring(g);txt(g,'KIỂM TRA',0,-9,17,INK,62);stroke(g,[[-38,1],[38,1]],4,INK);txt(g,'CONTROL',0,14,15,INK,58)},true);
put('p131b p131c',null);
for(const [k,n] of [['p131b',1],['p131c',2]])put(k,g=>{disc(g,0,0,48,RED);disc(g,0,0,39,BLUE);for(let i=0;i<n;i++){g.fillStyle=WHITE;g.fillRect((i-(n-1)/2)*14-3.5,-25,7,50)}slash(g)});
put('p132',g=>{ring(g);arr(g,[[-12,-26],[-12,15]],9,INK);arr(g,[[13,24],[13,-17]],9,RED)});
put('p140',circ('farm'),true);

/* NGUY HIỂM & CẢNH BÁO */
const W2=(k,f,guess)=>put(k,tw(f),guess);
const ic=(k,y=9,s=.95)=>g=>icon(g,k,0,y,s);
const L=(g,p,w=9)=>stroke(g,p,w,INK);
const flip=f=>g=>{g.save();g.scale(-1,1);f(g);g.restore()};
const tilt=g=>{g.save();g.translate(0,14);g.rotate(.45);truck(g,INK);g.restore()};
W2('w201c',g=>{at2(g,-6,2,.72,g=>arr(g,[[10,32],[10,6],[-14,-14]],11,INK));at2(g,12,18,.52,tilt)},true);
W2('w201d',flip(g=>{at2(g,-6,2,.72,g=>arr(g,[[10,32],[10,6],[-14,-14]],11,INK));at2(g,12,18,.52,tilt)}),true);
const zig=g=>arr(g,[[8,34],[8,24],[-10,12],[-10,4],[9,-8],[9,-12],[-3,-24]],7,INK);
W2('w202a',zig);W2('w202b',flip(zig));
W2('w203a',g=>{L(g,[[-18,34],[-18,18],[-7,4],[-7,-20]],6);L(g,[[18,34],[18,18],[7,4],[7,-20]],6)});
const narrowL=g=>{L(g,[[-18,34],[-18,18],[-6,4],[-6,-20]],6);L(g,[[14,34],[14,-20]],6)};
W2('w203b',narrowL);W2('w203c',flip(narrowL));
const cross=(g,list,main=10,side=8)=>{for(const p of list)L(g,p,side)};
W2('w205b',g=>{L(g,[[0,-26],[0,32]]);L(g,[[-27,0],[0,0]]);L(g,[[0,18],[27,18]])},true);
W2('w205c',g=>{L(g,[[0,-26],[0,32]]);L(g,[[-27,18],[0,18]]);L(g,[[0,0],[27,0]])},true);
W2('w205d',g=>{L(g,[[0,32],[0,2]]);L(g,[[-27,2],[27,2]])});
W2('w205e',g=>{L(g,[[0,32],[0,8],[-20,-18]]);L(g,[[0,8],[20,-18]])});
W2('w206',g=>{g.translate(0,8);for(let i=0;i<3;i++){g.save();g.rotate(-i*2*Math.PI/3);const p=[];for(let a=1.6;a>=.1;a-=.25)p.push([18*Math.cos(a),18*Math.sin(a)]);arr(g,p,7,INK);g.restore()}});
const pri=(g,main,sides)=>{arr(g,main,12,INK);for(const p of sides)L(g,p,6)};
const up=[[0,32],[0,-16]];
W2('w207b',g=>pri(g,up,[[[0,10],[27,10]]]));W2('w207c',g=>pri(g,up,[[[0,10],[-27,10]]]));
W2('w207d',g=>pri(g,up,[[[-27,18],[0,18]],[[0,0],[27,0]]]));W2('w207e',g=>pri(g,up,[[[27,18],[0,18]],[[0,0],[-27,0]]]));
W2('w207f',g=>pri(g,up,[[[0,12],[-21,-9]]]));W2('w207g',g=>pri(g,up,[[[0,12],[21,-9]]]),true);
const bend=[[0,32],[0,10],[-24,10]];
W2('w207h',g=>pri(g,bend,[[[0,10],[27,10]]]),true);W2('w207i',g=>pri(g,bend,[[[0,10],[0,-22]],[[0,10],[27,10]]]),true);W2('w207k',g=>pri(g,bend,[[[0,10],[0,-22]]]),true);
W2('w207l',g=>pri(g,[[0,32],[0,2],[18,-8],[27,-8]],[[[0,16],[-27,16]],[[0,2],[0,-24]]]),true);
const gate=g=>{for(const x of [-24,-12,0,12,24])L(g,[[x,-4],[x,24]],4);L(g,[[-29,3],[29,3]],4);L(g,[[-29,16],[29,16]],4)};
W2('w210',gate);
const train=g=>{g.fillStyle=INK;rr(g,-22,-2,34,18,2);rr(g,8,-14,18,30,2);g.fillRect(-18,-14,7,13);disc(g,-10,-19,5,INK);disc(g,-2,-23,4,INK);for(const x of [-15,0,19]){disc(g,x,20,6,INK)}g.fillStyle=WHITE;g.fillRect(12,-10,10,9);L(g,[[-30,28],[30,28]],3)};
W2('w211',train);
W2('w212',g=>{const p=[[-20,34],[-20,18],[-9,8],[-9,-4],[-18,-14]];L(g,p,6);L(g,p.map(([x,y])=>[-x,y]),6)});
W2('w213',g=>{L(g,[[-30,4],[30,4]],7);for(const x of [-18,0,18])L(g,[[x,4],[x,26]],5);L(g,[[-30,14],[-18,4],[0,24],[18,4],[30,14]],2.5)},true);
W2('w214',g=>{L(g,[[-30,22],[-10,22]],7);L(g,[[30,22],[10,22]],7);L(g,[[-10,22],[4,-2]],6);L(g,[[10,22],[22,2]],6);L(g,[[-30,31],[30,31]],3)},true);
const water=(g,y)=>{for(const d of [0,8]){const p=[];for(let x=-30;x<=30;x+=7.5)p.push([x,y+d+((x/7.5)%2?-3:3)]);L(g,p,3)}};
W2('w215a',g=>{poly(g,[[-30,6],[-4,6],[4,28],[-30,28]],INK);at2(g,-10,-6,.55,g=>{g.rotate(.35);car(g,0,0,1,INK)});water(g,20)},true);
const cliffR=g=>{poly(g,[[-30,30],[-30,2],[4,2],[14,30]],INK);at2(g,-2,-11,.55,g=>{g.rotate(.4);car(g,0,0,1,INK)});water(g,22)};
W2('w215b',cliffR,true);W2('w215c',flip(cliffR),true);
W2('w216a',g=>{L(g,[[-30,2],[-14,2],[-5,22],[10,22],[18,2],[30,2]],5);water(g,6)},true);
W2('w216b',g=>{L(g,[[-30,6],[-14,6],[-5,28],[10,28],[18,6],[30,6]],5);water(g,12);poly(g,[[3,-24],[-9,-6],[-1,-6],[-6,8],[11,-12],[2,-12],[9,-24]],INK)},true);
W2('w217',g=>{icon(g,'car',0,-2,.65);poly(g,[[-30,10],[30,10],[20,24],[-20,24]],INK);water(g,28)},true);
W2('w218',g=>{g.fillStyle=INK;g.fillRect(-28,-6,56,38);g.fillStyle=YEL;g.beginPath();g.moveTo(-17,32);g.lineTo(-17,18);g.arc(0,18,17,Math.PI,0);g.lineTo(17,32);g.fill()},true);
W2('w221a',g=>{g.fillStyle=INK;g.beginPath();g.moveTo(-32,28);g.quadraticCurveTo(-16,2,0,22);g.quadraticCurveTo(16,2,32,28);g.lineTo(32,31);g.lineTo(-32,31);g.fill()});
W2('w222a',g=>{icon(g,'car',0,-2,.75);for(const s of [-1,1]){const p=[[s*13,12],[s*19,18],[s*8,25],[s*15,33]];L(g,p,3.5)}});
W2('w222b',g=>{L(g,[[-18,-18],[-18,34]],5);g.save();g.translate(9,12);g.rotate(.4);car(g,0,0,.75,INK);g.restore();poly(g,[[-6,34],[28,22],[28,34]],INK)},true);
const rock=g=>{poly(g,[[-30,32],[-30,-20],[-18,-8],[-21,2],[-8,14],[-12,22],[-2,32]],INK);for(const [x,y,r] of [[-1,-6,5],[9,6,4],[6,18,6],[18,25,4]])disc(g,x,y,r,INK)};
W2('w223a',rock);W2('w223b',flip(rock));
W2('w227',g=>icon(g,'worker',0,9,1));
W2('w228a',rock,true);W2('w228b',flip(rock),true);
W2('w228c',g=>{icon(g,'car',-6,6,.68);for(const [x,y,r] of [[20,18,4],[24,5,3],[15,-4,2.5],[28,26,3.5],[18,29,2.5]])disc(g,x,y,r,INK);L(g,[[-30,30],[30,30]],3)},true);
W2('w228d',g=>{L(g,[[-30,18],[-12,18],[-5,28],[6,12],[13,18],[30,18]],5);at2(g,0,-5,.65,g=>truck(g,INK))},true);
W2('w229',ic('plane',9,.95));W2('w230',ic('cow'));W2('w231',ic('deer'));
W2('w232',g=>{L(g,[[-22,-14],[-22,32]],4);poly(g,[[-20,-14],[26,-3],[26,7],[-20,8]],INK);for(const x of [-6,10])poly(g,[[x,-11],[x+7,-9],[x+7,7],[x,7]],YEL)},true);
W2('w234',g=>{L(g,[[0,34],[0,-18]],9);arr(g,[[0,8],[-24,8]],6,INK);arr(g,[[0,8],[24,8]],6,INK)},true);
const dual=g=>{arr(g,[[-17,32],[-17,-14]],6,INK);arr(g,[[17,-20],[17,26]],6,INK);g.fillStyle=INK;rr(g,-4,-10,8,30,4)};
W2('w235',dual,true);W2('w236',g=>{arr(g,[[-17,32],[-17,18],[-8,0],[-8,-18]],6,INK);arr(g,[[8,-24],[8,-4],[17,14],[17,28]],6,INK);g.fillStyle=INK;rr(g,-4,14,8,20,4)},true);
W2('w237',g=>{g.strokeStyle=INK;g.lineWidth=7;g.beginPath();g.arc(0,34,32,Math.PI*1.15,Math.PI*1.85);g.stroke();for(const x of [-18,0,18])L(g,[[x,x?10:4],[x,30]],4)},true);
W2('w238',g=>{L(g,[[-16,32],[-6,-16]],5);L(g,[[16,32],[6,-16]],5);L(g,[[-30,2],[30,2]],6);L(g,[[0,32],[0,14]],3)},true);
W2('w239a',g=>{poly(g,[[3,-22],[-15,12],[-2,10],[-8,34],[18,0],[4,2],[14,-22]],INK)},true);
put('w239b',(g,v)=>{tri(g);poly(g,[[-8,-12],[8,-12],[0,-1]],INK);txt(g,v,0,13,19,INK,48);poly(g,[[-8,33],[8,33],[0,23]],INK)},true);
W2('w240',g=>{g.fillStyle=INK;g.beginPath();g.moveTo(-30,32);g.lineTo(-30,8);g.arc(0,8,30,Math.PI,0);g.lineTo(30,32);g.fill();g.fillStyle=YEL;g.beginPath();g.moveTo(-17,32);g.lineTo(-17,12);g.arc(0,12,17,Math.PI,0);g.lineTo(17,32);g.fill()},true);
W2('w241',g=>{icon(g,'car',0,-9,.48);icon(g,'car',-15,19,.5);icon(g,'car',15,19,.5)},true);
const xrail=g=>{for(const s of [-1,1]){g.save();g.rotate(s*.55);g.fillStyle=WHITE;g.fillRect(-48,-7,96,14);g.strokeStyle=RED;g.lineWidth=4;g.strokeRect(-48,-7,96,14);g.restore()}};
put('w242a',xrail);put('w242b',g=>{at2(g,0,-14,.8,xrail);at2(g,0,14,.8,xrail)},true);
[3,2,1].forEach((n,i)=>put('w243'+'abc'[i],g=>{g.fillStyle=RED;rr(g,-18,-48,36,96,3);g.fillStyle=WHITE;g.fillRect(-14,-44,28,88);for(let j=0;j<n;j++)stroke(g,[[-14,-14+j*24-(n-1)*8],[14,-32+j*24-(n-1)*8]],8,RED)},true));
W2('w244',g=>{at2(g,-10,14,.58,g=>{g.rotate(.4);car(g,0,0,1,INK)});at2(g,14,9,.55,g=>{g.rotate(-.55);car(g,0,0,1,INK)});poly(g,[[-3,-4],[1,-20],[5,-7],[15,-12],[7,0],[-9,1]],INK)},true);
put('w245b',g=>{tri(g);txt(g,'ĐI CHẬM',0,12,12,INK,52);txt(g,'SLOW',0,27,11,INK,46)},true);
const obst=(g,l,r)=>{g.fillStyle=INK;g.fillRect(-5,10,10,24);if(l)arr(g,[[0,14],[-14,0],[-14,-18]],6,INK);if(r)arr(g,[[0,14],[14,0],[14,-18]],6,INK)};
W2('w246a',g=>obst(g,1,1),true);W2('w246b',g=>obst(g,1,0),true);W2('w246c',g=>obst(g,0,1),true);
W2('w247',g=>{icon(g,'parkcar',0,5,.85);L(g,[[-28,30],[28,30]],4);txt(g,'!',20,-4,22,INK)},true);

/* HIỆU LỆNH */
const wa=(g,p,w=12)=>arr(g,p,w,WHITE);
const bs=f=>g=>{blue(g);f(g)};
const RA={a:g=>wa(g,[[0,30],[0,-14]],13),b:g=>wa(g,[[-30,0],[14,0]],13),c:g=>wa(g,[[30,0],[-14,0]],13),
 d:g=>wa(g,[[-12,30],[-12,-6],[16,-6]]),e:g=>wa(g,[[12,30],[12,-6],[-16,-6]]),
 f:g=>{wa(g,[[-10,30],[-10,-16]],10);wa(g,[[-10,14],[-10,6],[18,6]],10)},g:g=>{wa(g,[[10,30],[10,-16]],10);wa(g,[[10,14],[10,6],[-18,6]],10)},
 h:g=>{wa(g,[[0,30],[0,2],[-18,2]],10);wa(g,[[0,30],[0,2],[18,2]],10)}};
for(const k in RA)put('r301'+k,bs(RA[k]),'h'==k);
const pass=g=>wa(g,[[-18,-18],[17,17]],13);
put('r302a',bs(pass));put('r302b',bs(g=>{g.scale(-1,1);pass(g)}),true);put('r302c',bs(g=>{wa(g,[[0,-30],[0,-14],[-20,6],[-20,24]],9);wa(g,[[0,-30],[0,-14],[20,6],[20,24]],9)}),true);
put('r304',bs(g=>icon(g,'bike',0,0,1.1,WHITE)));put('r305',bs(g=>icon(g,'walk',0,0,1.2,WHITE)));
put('r308a r308b',null);
for(const k of ['r308a','r308b'])put(k,g=>{box(g);const f=k.endsWith('a')?1:-1;g.scale(f,1);stroke(g,[[-34,-6],[34,-6]],9,WHITE);wa(g,[[-8,36],[-8,-30]],9);wa(g,[[-8,24],[-8,14],[22,14]],8)},true);
put('r309',bs(g=>{poly(g,[[-24,-4],[2,-8],[24,-20],[24,20],[2,8],[-24,4]],WHITE);disc(g,-25,0,7,WHITE);stroke(g,[[-12,6],[-10,18],[0,14],[0,7]],4,WHITE)}),true);
[['a','a'],['b','e'],['c','d']].forEach(([k,d])=>put('r310'+k,g=>{box(g);at2(g,0,-19,.65,RA[d]);g.fillStyle=WHITE;rr(g,-30,4,60,38,3);icon(g,'dang',0,22,.75)},true));
const R403={a:['car','truck'],b:['car','moto'],c:['bus'],d:['car'],e:['moto'],f:['moto','bike'],g:['truck'],h:['bus'],k:['truck','bus']};
const road=list=>g=>{box(g);list.forEach((k,i)=>icon(g,k,0,list.length>1?-20+i*40:0,list.length>1?.8:1.25,WHITE))};
for(const k in R403){put('r403'+k,road(R403[k]),'gh'.includes(k)||k=='k');put('r404'+k,g=>{road(R403[k])(g);stroke(g,[[40,-40],[-40,40]],8,RED)},'gh'.includes(k)||k=='k')}
const R412={a:'bus',b:'car',c:'truck',d:'moto',e:'bus',f:'car',g:'moto',h:'bike'},R412end='ijklmnop';
const lane=(g,k,end)=>{box(g);if(k=='g'){tile(g,'moto',WHITE,-15,.55);icon(g,'bike',0,0,.55)}else{tile(g,R412[k],WHITE,-10,k=='a'?.95:.9);if(k=='a')txt(g,'KHÁCH',0,14,11,INK);if(k=='e')txt(g,'BUÝT',0,14,11,INK)}wa(g,[[0,23],[0,43]],6);if(end)stroke(g,[[40,-40],[-40,40]],8,RED)};
Object.keys(R412).forEach((k,i)=>{put('r412'+k,g=>lane(g,k),'abe'.includes(k));put('r412'+R412end[i],g=>lane(g,k,true),true)});
put('r411',g=>{box(g,BLUE,96,76);stroke(g,[[-16,-34],[-16,34]],2,WHITE);stroke(g,[[16,-34],[16,34]],2,WHITE);at2(g,-31,0,.55,RA.e);at2(g,0,0,.7,RA.a);at2(g,31,0,.55,RA.d)},true);
put('r415',g=>{box(g,BLUE,96,76);['car','bus','moto'].forEach((k,i)=>{g.fillStyle=WHITE;rr(g,-46+i*31,-32,29,30,2);icon(g,k,-31.5+i*31,-17,.42);wa(g,[[-31.5+i*31,34],[-31.5+i*31,12]],6)})},true);
const town=(g,end)=>{g.fillStyle=INK;rr(g,-49,-34,98,68,4);g.fillStyle=WHITE;rr(g,-47,-32,94,64,3);for(const [x,w,h] of [[-38,14,24],[-22,18,38],[-2,13,18],[13,12,46],[27,14,28]]){g.fillStyle=INK;g.fillRect(x,23-h,w,h);g.fillStyle=WHITE;for(let y=28-h;y<18;y+=9)g.fillRect(x+4,y,5,4)}if(end)stroke(g,[[44,-28],[-44,28]],6,RED)};
put('r420',g=>town(g),true);put('r421',g=>town(g,true),true);
const zone=(end,inner,cap)=>g=>{plate(g,96);txt(g,cap,0,-36,11,INK,86);at2(g,0,8,.7,inner);if(end)for(const d of [-6,0,6])stroke(g,[[-40+d,42+d],[40+d,-38+d]],2,INK)};
const noPark={a:DRAW.p131a,b:DRAW.p131b,c:DRAW.p131c,d:DRAW.p130};
for(const k of 'abcd'){put('re9'+k,zone(false,noPark[k],'KHU VỰC'),true);put('re10'+k,zone(true,noPark[k],'HẾT KHU VỰC'),true)}
const tunnel=g=>{box(g);g.fillStyle=WHITE;g.beginPath();g.moveTo(-32,34);g.lineTo(-32,2);g.arc(0,2,32,Math.PI,0);g.lineTo(32,34);g.fill();g.fillStyle=INK;g.beginPath();g.moveTo(-20,34);g.lineTo(-20,6);g.arc(0,6,20,Math.PI,0);g.lineTo(20,34);g.fill()};
put('re11a',tunnel,true);put('re11b',g=>{tunnel(g);stroke(g,[[42,-42],[-42,42]],8,RED)},true);

/* CHỈ DẪN */
const sq=(f,fill=BLUE)=>g=>{box(g,fill);f(g)};
const T=(g,x,y,s,c=WHITE)=>{stroke(g,[[x,y+s],[x,y-s*.4]],10,c);g.fillStyle=RED;g.fillRect(x-s*.6,y-s*.4-9,s*1.2,11)};
put('i405a',sq(g=>T(g,0,6,30)));put('i405b',sq(g=>{stroke(g,[[-10,40],[-10,-40]],11,WHITE);stroke(g,[[-10,0],[24,0]],10,WHITE);g.fillStyle=RED;g.fillRect(22,-16,10,32)}),true);put('i405c',sq(g=>{stroke(g,[[10,40],[10,-40]],11,WHITE);stroke(g,[[10,0],[-24,0]],10,WHITE);g.fillStyle=RED;g.fillRect(-32,-16,10,32)}),true);
put('i406',sq(g=>{arr(g,[[-17,24],[-17,-17]],11,WHITE);arr(g,[[18,-26],[18,17]],10,RED)}));
put('i407a',sq(g=>wa(g,[[0,34],[0,-18]],15)));
[['b',1],['c',-1]].forEach(([k,f])=>put('i407'+k,g=>{box(g,BLUE,96,48);g.scale(f,1);wa(g,[[-36,0],[18,0]],14)},true));
put('i408a',sq(g=>{txt(g,'P',-18,0,52,WHITE);at2(g,20,2,.55,g=>{g.rotate(-.35);car(g,0,0,1,WHITE)});stroke(g,[[2,22],[42,14]],4,WHITE)}),true);
const uw=g=>stroke(g,[[16,32],[16,-8],[10,-24],[-4,-28],[-18,-20],[-18,0]],11,WHITE);
put('i409',sq(g=>{uw(g);poly(g,[[-31,-2],[-5,-2],[-18,22]],WHITE)}),true);put('i410',sq(g=>{at2(g,0,-10,.8,g=>{uw(g);poly(g,[[-31,-2],[-5,-2],[-18,22]],WHITE)});txt(g,'KHU VỰC',0,32,14,WHITE)}),true);
const busLane=(d)=>g=>{box(g);if(d=='a'){wa(g,[[-20,36],[-20,-30]],9);g.fillStyle=WHITE;rr(g,2,-30,38,38,3);icon(g,'bus',21,-11,.55);wa(g,[[21,36],[21,14]],7)}else{const f=d=='b'?1:-1;at2(g,0,-20,.7,g=>{g.scale(f,1);RA.b(g)});g.fillStyle=WHITE;rr(g,-25,0,50,40,3);icon(g,'bus',0,20,.7)}};
for(const k of 'abc')put('i413'+k,busLane(k),true);
const guide=(g,list,fill=BLUE,h=64)=>{box(g,fill,96,h);list.forEach((t,i)=>txt(g,t,0,(i-(list.length-1)/2)*18,13,fill==YEL||fill==WHITE?INK:WHITE,88))};
put('i414a',(g,v)=>{box(g,BLUE,96,50);txt(g,v,-10,0,15,WHITE,62);wa(g,[[26,0],[37,0]],6)},true);
put('i414b',(g,v)=>{box(g,BLUE,96,58);txt(g,'← '+v,0,-13,13,WHITE,88);txt(g,'ĐỊA DANH 2 →',0,13,13,WHITE,88)},true);
put('i414c',(g,v)=>{g.fillStyle=BLUE;poly(g,[[-48,-18],[28,-18],[48,0],[28,18],[-48,18]],BLUE,WHITE,2);txt(g,v+'  12',-10,0,13,WHITE,68)},true);
put('i414d',(g,v)=>{box(g,BLUE,96,76);wa(g,[[0,34],[0,-10]],8);stroke(g,[[-26,10],[26,10]],7,WHITE);txt(g,v,0,-25,12,WHITE,88);txt(g,'A',-37,10,13,WHITE);txt(g,'B',37,10,13,WHITE)},true);
put('i415',(g,v)=>{box(g,BLUE,96,44);txt(g,v,12,0,14,WHITE,62);wa(g,[[-16,0],[-34,0]],7)},true);
put('i416',g=>{box(g,BLUE,96,70);wa(g,[[8,30],[8,10],[-24,10],[-24,-14],[8,-14],[8,-30]],7);stroke(g,[[8,10],[8,-14]],4,RED);txt(g,'ĐƯỜNG TRÁNH',22,22,8,WHITE,46)},true);
for(const [k,ic_] of [['a','truck'],['b','bus'],['c','car']])put('i417'+k,g=>{box(g,BLUE,96,60);g.fillStyle=WHITE;rr(g,-42,-23,46,46,3);icon(g,ic_,-19,0,.65);wa(g,[[10,0],[34,0]],9)},true);
put('i418',g=>{box(g);stroke(g,[[-14,40],[-14,-20],[24,-20],[24,14],[-6,14]],7,WHITE);poly(g,[[-24,14],[-6,3],[-6,25]],WHITE)},true);
put('i419a',(g,v)=>guide(g,['ĐỊA PHẬN',v]),true);put('i419b',(g,v)=>guide(g,[v,'PROVINCE']),true);
put('i422a',(g,v)=>guide(g,['DI TÍCH LỊCH SỬ',v],BROWN),true);put('i422b',(g,v)=>guide(g,['DI TÍCH LỊCH SỬ','HISTORIC SITE'],BROWN),true);
const whiteTri=g=>poly(g,[[0,-36],[38,31],[-38,31]],WHITE);
put('i423a',sq(g=>{whiteTri(g);icon(g,'walk',0,9,.75)}));put('i423b',sq(g=>{whiteTri(g);g.save();g.scale(-1,1);icon(g,'walk',0,9,.75);g.restore()}));
put('i423c',sq(g=>{icon(g,'walk',0,-6,1.1,WHITE);txt(g,'ĐƯỜNG ĐI BỘ',0,35,11,WHITE)}),true);
const steps=[[-34,28],[-18,28],[-18,14],[-4,14],[-4,0],[10,0],[10,-14],[36,-14]];
[['a',1,false],['b',-1,false],['c',1,true],['d',-1,true]].forEach(([k,f,down])=>put('i424'+k,sq(g=>{g.scale(f,1);if(down){g.scale(1,-1);}stroke(g,steps,6,WHITE);at2(g,-16,down?6:-10,.7,g=>{if(down)g.scale(1,-1);man(g,0,0,1,WHITE)})}),true));
const info=(f,fill=BLUE)=>g=>{box(g,fill);g.fillStyle=WHITE;rr(g,-33,-36,66,66,4);f(g)};
put('i425',info(g=>{g.fillStyle=BLUE;g.fillRect(-20,-26,40,48);txt(g,'H',0,-1,36,WHITE)}),true);
put('i426',info(g=>{g.fillStyle=RED;g.fillRect(-8,-27,16,48);g.fillRect(-24,-11,48,16)}));
const wrench=g=>{g.save();g.rotate(-.75);stroke(g,[[0,-12],[0,24]],10,INK);g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.arc(0,-18,10,-1.1,Math.PI+1.1);g.stroke();g.restore()};
put('i427a',info(g=>at2(g,0,-3,.95,wrench)));
const scale_=g=>{stroke(g,[[0,-24],[0,18]],4,INK);stroke(g,[[-23,-18],[23,-18]],4,INK);for(const x of [-19,19]){poly(g,[[x,-17],[x-9,2],[x+9,2]],null,INK,2);poly(g,[[x-10,2],[x+10,2],[x,9]],INK)}stroke(g,[[-14,19],[14,19]],5,INK)};
put('i427b',info(scale_),true);
const pump=g=>{g.fillStyle=INK;rr(g,-20,-24,26,46,3);g.fillStyle=WHITE;g.fillRect(-15,-19,16,13);stroke(g,[[6,4],[16,4],[16,-16],[9,-22]],4,INK);stroke(g,[[-24,22],[10,22]],5,INK)};
put('i428a',info(pump),true);put('i428b',info(pump),true);put('i428c',info(g=>{at2(g,-6,0,.9,pump);txt(g,'E5',20,16,14,INK)}),true);
put('i429',info(g=>{icon(g,'car',0,8,.8);for(const [x,y] of [[-16,-22],[0,-26],[16,-22],[-8,-13],[8,-13]])disc(g,x,y,3,INK)}),true);
put('i430',info(g=>{stroke(g,[[-18,-14],[-12,10],[10,20]],11,INK);g.save();g.translate(-18,-18);g.rotate(-.3);g.fillStyle=INK;rr(g,-8,-6,17,13,4);g.restore();g.fillStyle=INK;rr(g,6,13,17,13,4)}),true);
const cup=g=>{g.fillStyle=INK;rr(g,-20,-6,30,24,5);g.strokeStyle=INK;g.lineWidth=5;g.beginPath();g.arc(12,3,8,-1.5,1.5);g.stroke();stroke(g,[[-24,23],[18,23]],4,INK);for(const x of [-13,-3,5])stroke(g,[[x,-12],[x+3,-18],[x,-24]],2.5,INK)};
const cutlery=g=>{stroke(g,[[-10,-24],[-10,24]],5,INK);for(const x of [-17,-3])stroke(g,[[x,-24],[x,-8],[-10,-4]],3,INK);ell(g,14,-12,6,13,INK);stroke(g,[[14,-6],[14,24]],5,INK)};
put('i431',info(cutlery),true);
const bed=g=>{stroke(g,[[-25,-16],[-25,20]],5,INK);stroke(g,[[-25,9],[25,9],[25,20]],5,INK);disc(g,-15,-1,6,INK);g.fillStyle=INK;rr(g,-8,-4,33,11,5)};
put('i432',info(bed),true);
const umbrella=g=>{g.fillStyle=INK;g.beginPath();g.arc(0,-4,24,Math.PI,0);g.fill();stroke(g,[[0,-4],[0,22],[-6,22]],4,INK)};
put('i433a',info(umbrella),true);
const tent=g=>{poly(g,[[0,-22],[26,20],[-26,20]],INK);poly(g,[[0,-2],[9,20],[-9,20]],WHITE)},caravan=g=>{g.fillStyle=INK;rr(g,-24,-14,40,28,10);stroke(g,[[16,10],[28,10]],4,INK);g.fillStyle=WHITE;rr(g,-15,-7,13,10,2);disc(g,-3,17,7,INK)};
put('i433b',info(tent),true);put('i433c',info(caravan),true);put('i433d',info(g=>{at2(g,-12,6,.65,tent);at2(g,14,6,.6,caravan)}),true);
put('i433e',info(g=>{poly(g,[[0,-26],[28,-2],[20,-2],[20,22],[-20,22],[-20,-2],[-28,-2]],INK);at2(g,0,11,.55,bed)}),true);
put('i434a',info(g=>icon(g,'bus',0,-2,.95)));put('i434b',info(g=>icon(g,'truck',0,-2,.95)),true);
put('i435',info(g=>{icon(g,'bus',0,3,.9);stroke(g,[[0,-14],[-9,-24],[9,-28]],3,INK);stroke(g,[[-25,24],[25,24]],3,INK)}),true);
put('i436',info(g=>{txt(g,'CSGT',0,-3,22,BLUE,60)}),true);
const motorway=g=>{box(g,GREEN);stroke(g,[[-26,36],[-8,-36]],7,WHITE);stroke(g,[[26,36],[8,-36]],7,WHITE);stroke(g,[[-34,-6],[34,-6]],9,WHITE)};
put('i437',motorway,true);
put('i439',(g,v)=>guide(g,[v,'L = 120 m']),true);
put('i440',g=>{guide(g,['ĐOẠN ĐƯỜNG','THI CÔNG','Dài 500 m'],YEL,72)},true);
for(const [k,t] of [['a','500 m'],['b','100 m'],['c','← →']])put('i441'+k,g=>{box(g,YEL,96,74);icon(g,'worker',0,-9,.8);txt(g,'CÔNG TRƯỜNG '+t,0,25,10,INK,88)},true);
put('i442',info(g=>{poly(g,[[-26,-8],[0,-24],[26,-8]],INK);for(const x of [-20,0,20])stroke(g,[[x,-8],[x,18]],4,INK);stroke(g,[[-27,20],[27,20]],5,INK);txt(g,'CHỢ',0,3,12,RED,30)}),true);
put('i443',info(g=>{icon(g,'car',-14,0,.55);icon(g,'trailer',15,-1,.5)}),true);
const PLACES={a:['SÂN BAY',g=>IC.plane(g,INK)],b:['BÃI ĐỖ XE',g=>txt(g,'P',0,0,46,INK)],c:['BẾN XE KHÁCH',g=>IC.bus(g,INK)],d:['GA ĐƯỜNG SẮT',g=>at2(g,0,-2,.85,train)],e:['BẾN PHÀ',g=>{IC.car(g,INK);poly(g,[[-28,16],[28,16],[19,26],[-19,26]],INK)}],f:['GA TÀU ĐIỆN',g=>{IC.bus(g,INK);stroke(g,[[-24,25],[24,25]],3,INK)}],g:['BẾN TÀU',g=>{poly(g,[[-28,6],[28,6],[18,20],[-18,20]],INK);g.fillStyle=INK;g.fillRect(-12,-8,24,14);g.fillRect(-3,-22,6,15)}],h:['DANH LAM',g=>poly(g,[[-28,18],[-8,-18],[4,3],[13,-8],[28,18]],INK)],i:['SÂN VẬN ĐỘNG',g=>{ell(g,0,0,28,19,INK);ell(g,0,0,18,10,WHITE)}],j:['TRƯỜNG HỌC',g=>poly(g,[[-28,-8],[0,-22],[28,-8],[18,-3],[18,20],[-18,20],[-18,-3]],INK)],k:['KHÁCH SẠN',bed],l:['BỆNH VIỆN',g=>txt(g,'H',0,0,44,INK)],m:['CHỢ, MUA SẮM',g=>{poly(g,[[-18,-6],[18,-6],[22,22],[-22,22]],INK);g.strokeStyle=INK;g.lineWidth=4;g.beginPath();g.arc(0,-6,11,Math.PI,0);g.stroke()}]};
for(const k in PLACES)put('i444'+k,g=>{box(g);g.fillStyle=WHITE;rr(g,-27,-40,54,50,4);at2(g,0,-15,.78,PLACES[k][1]);txt(g,PLACES[k][0],0,23,11,WHITE,88);wa(g,[[-16,37],[14,37]],5)},true);
['LÊN DỐC','XUỐNG DỐC','ĐƯỜNG TRƠN','ĐƯỜNG XẤU','SƯƠNG MÙ','ĐƯỜNG QUANH CO','NGẬP NƯỚC','ĐANG ÙN TẮC'].forEach((t,i)=>put('i445'+'abcdefgh'[i],g=>guide(g,['TÌNH TRẠNG ĐƯỜNG',t]),true));
put('i446',sq(g=>{txt(g,'P',-18,-8,48,WHITE);disc(g,18,-16,5,WHITE);stroke(g,[[17,-9],[17,5],[29,5],[34,18]],5,WHITE);g.strokeStyle=WHITE;g.lineWidth=4;g.beginPath();g.arc(16,12,13,.2,4);g.stroke()}),true);
const inter=(g,f)=>{g.scale(f,1);wa(g,[[-8,38],[-8,-34]],8)};
const loops=[g=>{inter(g,1);wa(g,[[-8,24],[6,14],[18,0],[34,-2]],7)},g=>{inter(g,1);wa(g,[[-8,2],[12,-14],[26,-4],[16,12],[-30,8]],6)},g=>{inter(g,-1);wa(g,[[-8,24],[6,14],[18,0],[34,-2]],7)},g=>{inter(g,1);stroke(g,[[-34,0],[34,0]],7,WHITE);g.strokeStyle=WHITE;g.lineWidth=5;g.beginPath();g.arc(-8,0,19,0,7);g.stroke()}];
loops.forEach((f,i)=>put('i447'+'abcd'[i],sq(f),true));
put('i448',g=>{box(g);g.fillStyle=WHITE;rr(g,-38,-42,76,16,2);txt(g,'LÀN CỨU NẠN',0,-34,10,INK,70);wa(g,[[-24,40],[-24,-14]],8);wa(g,[[-24,22],[8,2],[22,-12]],8);for(let i=0;i<3;i++)for(let j=0;j<3;j++)if((i+j)%2){g.fillStyle=RED;g.fillRect(14+i*8,-14+j*8,8,8)}},true);
put('i449',(g,v)=>{box(g,BLUE,96,34);txt(g,v,0,0,16,WHITE,88)},true);

/* BIỂN PHỤ */
const sp=(f,h=56)=>g=>{plate(g,h);f(g)};
const pt=(list,h=56,size=14)=>sp(g=>lines(g,list,-(list.length-1)*9,18,size,INK,86),h);
put('sh6',g=>{plate(g,60);txt(g,'TRỪ',0,-17,13,INK);icon(g,'bus',0,9,.65)},true);
put('sg7',g=>{plate(g,56);at2(g,-22,0,.75,tent);at2(g,24,0,.75,bed)},true);
put('sg9b',g=>{plate(g,66);txt(g,'P',-26,-6,34,BLUE);icon(g,'bus',17,-8,.65);txt(g,'ĐỖ XE ĐI XE CÔNG CỘNG',0,22,8,INK,86)},true);
put('sg11a',g=>{plate(g,56);[-30,0,30].forEach(x=>at2(g,x,0,.65,A.S));for(const x of [-15,15])stroke(g,[[x,-22],[x,22]],2,INK)},true);
put('sg12a',g=>{plate(g,60);at2(g,-26,0,.65,A.S);at2(g,2,0,.65,A.S);stroke(g,[[30,18],[30,-12]],6,INK);stroke(g,[[20,-18],[40,-8]],5,RED);stroke(g,[[40,-18],[20,-8]],5,RED)},true);
put('sg12b',g=>{plate(g,60);at2(g,26,0,.65,A.S);at2(g,-2,0,.65,A.S);stroke(g,[[-30,18],[-30,-12]],6,INK);stroke(g,[[-20,-18],[-40,-8]],5,RED);stroke(g,[[-40,-18],[-20,-8]],5,RED)},true);
put('s501',(g,v)=>{plate(g,48);arr(g,[[-30,16],[-30,-14]],5,INK);txt(g,v,12,0,18,INK,56)},true);
put('s502',(g,v)=>{plate(g,40);txt(g,v,0,0,22,INK,86)});
const both=(g,v)=>{arr(g,[[0,18],[0,-20]],6,INK);arr(g,[[0,-1],[0,18]],6,INK)};
const SD={a:g=>arr(g,[[0,18],[0,-18]],7,INK),b:g=>both(g),c:g=>arr(g,[[0,-18],[0,18]],7,INK),d:g=>{arr(g,[[0,0],[-32,0]],7,INK);arr(g,[[0,0],[32,0]],7,INK)},e:g=>arr(g,[[-26,0],[20,0]],7,INK),f:g=>arr(g,[[26,0],[-20,0]],7,INK)};
for(const k in SD)put('s503'+k,sp(SD[k],50),true);
put('s504',sp(g=>arr(g,[[0,-20],[0,16]],11,INK),50),true);
put('s505a',sp(g=>icon(g,'truck',0,0,.95),52));
put('s505b',(g,v)=>{plate(g,56);icon(g,'truck',-14,-5,.7);txt(g,v,28,-5,15,INK,34);txt(g,'Tải trọng qua cầu',0,18,9,INK)},true);
put('s505c',(g,v)=>{plate(g,56);for(const x of [-30,-16]){disc(g,x,0,8,INK);disc(g,x,0,3,WHITE)}stroke(g,[[-30,0],[-16,0]],3,INK);txt(g,v,20,0,18,INK,46)},true);
const prio=(g,a)=>{plate(g,76);const d={N:[0,-28],S:[0,28],E:[34,0],W:[-34,0]};for(const k in d)stroke(g,[[0,0],d[k]],a.includes(k)?10:3,INK)};
put('s506a',g=>prio(g,'SE'),true);put('s506b',g=>prio(g,'SW'),true);
put('s507',g=>{g.fillStyle=RED;g.fillRect(-49,-19,98,38);g.fillStyle=WHITE;g.fillRect(-46,-16,92,32);for(const x of [-34,-9,16])poly(g,[[x,-16],[x+13,-16],[x+28,0],[x+13,16],[x,16],[x+15,0]],RED)});
put('s508a',(g,v)=>pt([v||'6h - 8h'],40,18)(g),true);put('s508b',pt(['6h - 8h','16h - 18h'],54,16),true);
put('s509a',(g,v)=>pt(['CHIỀU CAO AN TOÀN',v],56)(g));put('s509b',(g,v)=>pt([v],46,15)(g),true);
put('s510a',pt(['CHÚ Ý','ĐƯỜNG TRƠN CÓ BĂNG TUYẾT'],56,12),true);put('s510b',(g,v)=>{plate(g,56);at2(g,-24,-3,.65,train);txt(g,'CHÚ Ý',22,-9,13,INK,40);txt(g,'ĐƯỜNG SẮT',22,9,11,INK,46)},true);

/* CHỈ DẪN CAO TỐC (nền xanh lá) */
const ex=(list,h=68,fill=GREEN)=>g=>guide(g,list,fill,h);
const exV=(fn,guessed=true)=>fn;
put('ie450a',(g,v)=>{box(g,GREEN,96,72);wa(g,[[-24,30],[-24,-28]],7);wa(g,[[-24,10],[-8,-4],[4,-6]],6);txt(g,v,24,-12,12,WHITE,44);txt(g,'1000 m',24,14,13,WHITE,44)},true);
put('ie450b',ex(['LỐI VÀO CAO TỐC','CT.01','500 m →']),true);
put('ie451a',g=>{box(g,GREEN,96,72);at2(g,-26,-6,.5,g=>motorway(g));txt(g,'CT.01',20,-14,16,WHITE,48);txt(g,'500 m',20,10,16,WHITE,48)},true);put('ie451b',g=>{box(g,GREEN,96,72);at2(g,-26,0,.5,g=>motorway(g));txt(g,'CT.01',18,0,16,WHITE,50);wa(g,[[30,18],[40,28]],4)},true);
put('ie452',g=>{motorway(g)},true);
put('ie453a',g=>{motorway(g);stroke(g,[[42,-42],[-42,42]],8,RED)},true);put('ie453b',ex(['HẾT CAO TỐC','1000 m']),true);put('ie453c',ex(['HẾT CAO TỐC','500 m']),true);
put('ie454b',ex(['LỐI RA 25','1000 m ↗']),true);put('ie455',ex(['LỐI RA PHÍA TRƯỚC','Địa danh A   2 km','Địa danh B   9 km']),true);
for(const [k,t] of [['a','1000 m'],['b','500 m →'],['c','↗']])put('ie456'+k,g=>{box(g,GREEN,96,74);g.fillStyle=WHITE;rr(g,-42,-30,40,40,3);at2(g,-22,-10,.7,cutlery);at2(g,23,-10,.62,g=>{g.fillStyle=WHITE;rr(g,-31,-31,62,62,4);pump(g)});txt(g,'TRẠM DỪNG NGHỈ '+t,0,24,10,WHITE,88)},true);
put('ie457a',ex(['P','NƠI ĐỖ XE →']),true);put('ie457b',ex(['P  XE TẢI, XE KHÁCH','→']),true);
put('ie458',ex(['TRẠM DỪNG NGHỈ','Trạm A   15 km','Trạm B   60 km']),true);
put('ie459a',ex(['KHU DU LỊCH','1000 m'],64,BROWN),true);put('ie459b',ex(['KHU DU LỊCH','↗'],64,BROWN),true);
put('ie460',(g,v)=>{box(g,GREEN,48,70);txt(g,'Km',0,-15,17,WHITE,44);txt(g,v,0,12,22,WHITE,44)},true);
put('ie461',ex(['KHU DỊCH VỤ','CÔNG CỘNG, GIẢI TRÍ'],62,BLUE),true);
put('ie462',(g,v)=>guide(g,['VOV GIAO THÔNG',v],BLUE,58),true);
put('ie463a',ex(['KIỂM SOÁT TẢI TRỌNG','1000 m']),true);put('ie463b',ex(['KIỂM SOÁT TẢI TRỌNG','500 m']),true);put('ie463c',ex(['KIỂM SOÁT TẢI TRỌNG','XE TẢI VÀO →']),true);
put('ie464b',ex(['↑ Địa danh A','→ Địa danh B']),true);put('ie465',ex(['Địa danh A   12 km','Địa danh B   45 km','Địa danh C   90 km']),true);
put('ie466',g=>{box(g,GREEN,96,72);wa(g,[[-18,30],[-18,-28]],8);wa(g,[[-18,18],[4,-2],[20,-14]],8);txt(g,'LỐI RA',22,16,12,WHITE,42)},true);
const merge=(g,f)=>{box(g,YEL);g.scale(f,1);arr(g,[[-12,38],[-12,-28]],9,INK);arr(g,[[24,38],[22,16],[-6,-8]],9,INK)};
put('ie467a',g=>merge(g,1),true);put('ie467b',g=>merge(g,-1),true);
const obs=(g,l,r)=>{box(g,YEL);g.fillStyle=INK;g.fillRect(-6,12,12,26);if(l)arr(g,[[-2,24],[-26,0],[-26,-26]],8,INK);if(r)arr(g,[[2,24],[26,0],[26,-26]],8,INK)};
put('ie468a',g=>obs(g,1,1),true);put('ie468b',g=>obs(g,1,0),true);put('ie468c',g=>obs(g,0,1),true);
put('ie469',g=>{g.fillStyle=INK;rr(g,-11,-46,22,92,4);for(const y of [-28,0,28]){disc(g,0,y,7,YEL);disc(g,-2,y-2,2.5,WHITE)}},true);
put('ie470',(g,v)=>guide(g,['☎ KHẨN CẤP',v],GREEN,58),true);
put('ie471',g=>{box(g,GREEN,96,68);icon(g,'car',-25,-6,.55,WHITE);icon(g,'car',25,-6,.55,WHITE);wa(g,[[0,-6],[-9,-6]],3);wa(g,[[0,-6],[9,-6]],3);txt(g,'GIỮ KHOẢNG CÁCH AN TOÀN',0,21,9,WHITE,88)},true);
put('ie472a',ex(['TRẠM THU PHÍ','1000 m']),true);put('ie472b',ex(['TRẠM THU PHÍ','ETC']),true);
put('ie473',g=>guide(g,['GIẢM TỐC ĐỘ','REDUCE SPEED'],YEL,56),true);
put('ie474',(g,v)=>guide(g,['LỐI RA ↗','EXIT '+v],GREEN,60),true);

Object.assign(DEFVAL,{p106b:'2,5t',p116:'7t',p119:'10m',p120:'14m',p127a:'40',p127b:'60',p127c:'60',dp127:'60',w239b:'4,5m',
 i414a:'ĐỊA DANH',i414b:'ĐỊA DANH 1',i414c:'ĐỊA DANH',i414d:'ĐỊA DANH',i415:'ĐỊA DANH',i419a:'TỈNH ...',i419b:'... ',i422a:'TÊN DI TÍCH',i439:'CẦU ...',i449:'TÊN ĐƯỜNG',
 s501:'500 m',s502:'200 m',s505b:'10t',s505c:'7t',s509a:'4,5 m',s509b:'THUYẾT MINH',ie450a:'ĐỊA DANH',ie460:'125',ie462:'91 MHz',ie470:'1900 xxxx',ie474:'25'});
for(const k in DRAW)if(!DRAW[k])delete DRAW[k];
// các hình đơn giản từ bản trước nhưng chưa đối chiếu bố cục chi tiết
for(const k of ['p107a','p118'])GUESS.delete(k);
