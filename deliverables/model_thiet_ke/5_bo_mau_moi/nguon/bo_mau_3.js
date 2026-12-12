/* Bộ 11–15: dongho (Tranh Đông Hồ), solid (Khối 3D), chalk (Phấn bảng), jelly (Kẹo thạch), felt (Vải nỉ khâu).
   Nạp SAU bo_mau_2.js. Mở rộng RENDER/CAR/STY/SETS và bọc hàm nền, không đổi bộ 1–10. */
const NEW3=['dongho','solid','chalk','jelly','felt'];
const inset=(p,d)=>{const [a,b,e,f]=p.b,w=e-a,h=f-b,sx=Math.max(.1,(w-2*d)/w),sy=Math.max(.1,(h-2*d)/h),x=(a+e)/2,y=(b+f)/2,q=new Path2D();q.addPath(p,new DOMMatrix([sx,0,0,sy,x-x*sx,y-y*sy]));q.b=[x-w*sx/2,y-h*sy/2,x+w*sx/2,y+h*sy/2];return q};
const dashEdge=(g,p,c,w,d,off=0)=>{g.save();g.setLineDash(d);g.lineDashOffset=off;g.lineCap='round';edge(g,p,c,w);g.restore()};
const INKD='#2b211a';
Object.assign(RENDER,{
 /* in khắc gỗ: mảng phẳng lệch nhẹ khỏi nét, hạt điệp lấp lánh, nét đen dày mỏng không đều */
 dongho(g,p,c,o={}){const k=o.ink||1;fill(g,p,'#f3e7c8');g.save();g.clip(p);fill(g,moved(p,.03,.035),c);flecks(g,p,Math.min(120,22*(p.b[2]-p.b[0])*(p.b[3]-p.b[1])+4),(x,y,t,i)=>{g.globalAlpha=.5;fill(g,ell(x,y,.014+.022*t,.008+.012*t),i%3?'#fbf3da':sh(c,-.3))});g.globalAlpha=1;g.restore();edge(g,p,INKD,.06*k);dashEdge(g,moved(p,.012,.014),INKD,.085*k,[.9,.5,.4,.7],p.b[1])},
 /* khối đùn: thành bên tối, mặt trên sáng, cạnh vát trắng */
 solid(g,p,c,o={}){const k=o.k||1,H=.2*Math.min(1,k),n=12;for(let i=n;i>0;i--)fill(g,moved(p,H*.55*i/n,H*i/n),mix(sh(c,-.5),sh(c,-.28),1-i/n));const [a,b,d,e]=p.b,q=g.createLinearGradient(a,b,d,e);q.addColorStop(0,sh(c,.3));q.addColorStop(.45,sh(c,.06));q.addColorStop(1,sh(c,-.1));fill(g,p,q);crescent(g,p,.03,.035,sh(c,.62));crescent(g,p,-.02,-.025,sh(c,-.12))},
 /* phấn trên bảng: tô gạch chéo, viền phấn đứt hạt */
 chalk(g,p,c,o={}){const [a,b,d,e]=p.b,k=o.ink||1;fill(g,p,'#263c34');g.save();g.clip(p);g.globalAlpha=.26;fill(g,p,c);g.lineCap='round';const st=.115;for(let x=a-(e-b),i=0;x<d;x+=st,i++){const j=(hash(i,a,3)-.5)*.05;g.globalAlpha=.3+.35*hash(i,b,4);g.strokeStyle=c;g.lineWidth=.03+.035*hash(i,d,5);g.setLineDash([.5+hash(i,1),.03,.25+hash(i,2),.05]);g.beginPath();g.moveTo(x+j,e);g.lineTo(x+(e-b)+j,b);g.stroke()}g.restore();
  const L=sh(c,.45);g.save();g.globalAlpha=.55;dashEdge(g,moved(p,.018,-.012),L,.045*k,[.3,.06,.12,.05,.5,.07],.2);g.globalAlpha=.95;dashEdge(g,p,L,.05*k,[.7,.035,.35,.05,.16,.045]);g.restore()},
 /* thạch trong: rìa đậm, lòng sáng, vệt bóng lớn và viền hắt sáng phía dưới */
 jelly(g,p,c,o={}){const k=o.k||1,[a,b,d,e]=p.b,w=d-a,h=e-b,q=g.createLinearGradient(a,0,d,0);q.addColorStop(0,sh(c,-.2));q.addColorStop(.22,sh(c,.12));q.addColorStop(.6,sh(c,.34));q.addColorStop(1,sh(c,-.1));g.save();g.globalAlpha=.93;fill(g,p,q);g.globalAlpha=1;g.clip(p);for(const [W,A] of [[.3,.13],[.17,.18],[.08,.3]]){g.globalAlpha=A;edge(g,p,sh(c,-.4),W*k)}g.globalAlpha=.5;crescent(g,p,-.045*k,-.05*k,'#ffffff');g.globalAlpha=1;
  const G=g.createLinearGradient(0,b,0,b+h*.6);G.addColorStop(0,'#ffffffd0');G.addColorStop(1,'#ffffff00');const r=Math.min(w,h)*.09;fill(g,box(a+w*.13,b+h*.07,w*.13,h*.5,r),G);fill(g,ell(a+w*.72,b+h*.1+r*.5,r*.9,r*.55),'#ffffffb0');g.restore()},
 /* nỉ: sợi ngắn rối, mép dày, đường khâu chỉ sáng */
 felt(g,p,c,o={}){const k=o.k||1,[a,b,d,e]=p.b,A=(d-a)*(e-b);fill(g,moved(p,.03,.04),sh(c,-.45));fill(g,p,c);g.save();g.clip(p);g.lineCap='round';flecks(g,p,Math.min(520,70*A+14),(x,y,t,i)=>{const an=hash(i,a,7)*6.28;g.globalAlpha=.42;ln(g,x,y,x+Math.cos(an)*.075,y+Math.sin(an)*.075,.014,i%2?sh(c,.32):sh(c,-.28))});g.globalAlpha=1;crescent(g,p,-.03*k,-.035*k,sh(c,-.24));g.restore();if(Math.min(d-a,e-b)>.3&&!o.plain)dashEdge(g,inset(p,.075),lum(c)>.7?'#c9583f':'#fff6e2',.028,[.1,.075])}
});
Object.assign(CAR,{
 dongho:{w:.98,body:[[0,-1],[.45,-.99],[.8,-.93],[.96,-.76],[.95,-.4],[.9,0],[.95,.4],[.98,.7],[.84,.92],[.5,.99],[0,1]],can:[[0,-.42],[.46,-.4],[.74,-.31],[.8,-.1],[.8,.38],[.7,.6],[.4,.68],[0,.69]],roof:[[0,-.13],[.36,-.125],[.56,-.07],[.61,.06],[.6,.3],[.52,.42],[.34,.46],[0,.465]],A:[[.74,-.28],[.54,-.06]],C:[[.7,.56],[.53,.4]],pw:.09},
 solid:{w:.94,r:.2,body:[[0,-1],[.78,-1],[.97,-.84],[.95,0],[.97,.84],[.84,1],[0,1]],can:[[0,-.42],[.66,-.42],[.8,-.28],[.82,.5],[.7,.68],[0,.68]],roof:[[0,-.13],[.6,-.13],[.62,.1],[.6,.42],[0,.42]],A:[[.74,-.33],[.56,-.1]],C:[[.72,.6],[.55,.39]],pw:.085},
 chalk:{...CAR.gloss,w:.97,pw:.05},
 jelly:{w:1,body:[[0,-1],[.45,-.985],[.82,-.88],[.99,-.62],[.97,-.2],[.97,.2],[.99,.62],[.82,.88],[.45,.985],[0,1]],can:[[0,-.46],[.42,-.445],[.7,-.36],[.82,-.16],[.83,.14],[.8,.44],[.66,.63],[.38,.7],[0,.715]],roof:[[0,-.17],[.32,-.165],[.53,-.11],[.62,.04],[.62,.26],[.53,.42],[.32,.475],[0,.48]],A:[[.75,-.32],[.54,-.1]],C:[[.69,.6],[.52,.42]],pw:.1},
 felt:{...CAR.toy,pw:.12}
});
Object.assign(STY,{dongho:{glass:'#3d5560',ink:INKD,lampF:'#f7d977',lampR:'#c5341f'},solid:{glass:'#2a3d55',ink:'#26303c',lampF:'#fff4c9',lampR:'#e0322c'},chalk:{glass:'#9fd0e0',ink:'#dfe8e2',lampF:'#fff3b0',lampR:'#ff6a5e'},jelly:{glass:'#3a6f9e',ink:'#3c4a68',lampF:'#fffbe0',lampR:'#ff3348'},felt:{glass:'#4a6076',ink:'#3b3a42',lampF:'#ffeeb0',lampR:'#d8392f'}});
{const f=shadow;shadow=(g,s,p)=>{if(!NEW3.includes(s))return f(g,s,p);if(s=='chalk')return;if(s=='dongho'){fill(g,moved(p,.1,.13),'#2b211a3d');return}if(s=='jelly'){g.save();g.translate(.12,.16);for(const [w,a] of [[0,.2],[.14,.1],[.3,.07]]){g.globalAlpha=a;w?edge(g,p,'#27305c',w):fill(g,p,'#27305c')}g.restore();return}
 if(s=='solid'){for(let i=1;i<=10;i++)fill(g,moved(p,.11+.022*i,.2+.03*i),'#0a101a14');return}f(g,'toy',p)}}
{const f=glass;glass=(g,s,p)=>{if(!NEW3.includes(s))return f(g,s,p);const [x0,y0,x1,y1]=p.b;
 if(s=='dongho'){RENDER.dongho(g,p,STY.dongho.glass,{ink:.8});g.save();g.clip(p);for(let i=0;i<4;i++)ln(g,x0+.15+i*.13,y0+.62,x0+.4+i*.13,y0+.14,.03,'#c9d4c8');g.restore();return}
 if(s=='solid'){const q=g.createLinearGradient(x0,y0,x1,y1);q.addColorStop(0,'#86aacb');q.addColorStop(.3,'#3d5f82');q.addColorStop(1,'#1b2a3d');fill(g,p,q);crescent(g,p,.035,.045,'#16202e');return}
 if(s=='chalk')return RENDER.chalk(g,p,'#8fc6dc',{ink:.8});
 if(s=='jelly')return RENDER.jelly(g,p,'#3f78ad',{k:.8});
 RENDER.felt(g,p,STY.felt.glass,{plain:1});g.save();g.clip(p);ln(g,x0+.2,y0+.7,x0+.6,y0+.1,.06,'#8ea5b8');g.restore()}}
{const f=lampsOf,M={dongho:'toy',solid:'comic',chalk:'gloss',jelly:'toy',felt:'toy'};lampsOf=(g,s,w,l,o={})=>{if(!M[s])return f(g,s,w,l,o);const k=M[s],t=STY[k];STY[k]={...STY[s],ink:s=='solid'?'#00000055':STY[s].ink};f(g,k,w,l,o);STY[k]=t}}
{const f=tyre;tyre=(g,s,x,y,w,h,a=0)=>{if(!NEW3.includes(s))return f(g,s,x,y,w,h,a);g.save();g.translate(x,y);g.rotate(a);RENDER[s](g,box(-w/2,-h/2,w,h,s=='solid'?.06:.11),{dongho:'#3a2f28',solid:'#2c333d',chalk:'#b9c4bd',jelly:'#4a5478',felt:'#3d3c45'}[s],{k:.4,ink:.7,plain:1});g.restore()}}
{const f=head;head=(g,s,y,kind,R=.21)=>{if(!NEW3.includes(s)||kind!='nonla')return f(g,s,y,kind,R);const r=.3;part(g,s,ell(0,y,r,r),'#e8c87c',{k:.6,ink:.7,plain:1});for(let i=0;i<10;i++){const a=i*Math.PI/5;ln(g,Math.cos(a)*.07,y+Math.sin(a)*.07,Math.cos(a)*r*.86,y+Math.sin(a)*r*.86,.014,s=='chalk'?'#f7e6b4':'#9c7433')}fill(g,ell(0,y,.04,.04),'#9c7433')}}
/* bông sen cách điệu kiểu tranh khắc */
function lotus(g,x,y,R,c=INKD,f='#e9a08c'){g.save();g.translate(x,y);for(let i=0;i<8;i++){g.save();g.rotate(i*Math.PI/4);const p=shape([[0,-R*.2],[R*.26,-R*.6],[0,-R],[-R*.26,-R*.6]]);fill(g,p,f);edge(g,p,c,R*.07);g.restore()}const q=ell(0,0,R*.26,R*.26);fill(g,q,'#f0c44c');edge(g,q,c,R*.07);g.restore()}
{const f=car;car=(g,s,w,l,col,a=0,o={})=>{if(!NEW3.includes(s))return f(g,s,w,l,col,a,o);f(g,s,w,l,col,a,{...o,blink:0});const bw=w*CAR[s].w,B=(x,y,X,Y,W,c)=>{for(const k of [-1,1])ln(g,k*x*bw/2,y*l/2,k*X*bw/2,Y*l/2,W,c)};
 if(s=='dongho'){for(const k of [-1,1]){g.strokeStyle=INKD;g.lineWidth=.045;g.beginPath();g.moveTo(k*bw*.22,-l*.235);g.quadraticCurveTo(k*bw*.26,-l*.36,k*bw*.1,-l*.45);g.stroke();}lotus(g,0,l*.085,bw*.22,INKD,lum(col)>.7?'#d9694f':'#f6dfb4')}
 if(s=='solid'){B(.4,-.5,.32,-.86,.035,sh(col,-.22));B(.385,-.5,.305,-.86,.02,sh(col,.5));fill(g,box(-bw*.2,-l*.487,bw*.4,.09,.04),'#26303c');ln(g,-bw*.34,l*.4,bw*.34,l*.4,.03,sh(col,-.26))}
 if(s=='chalk'){B(.56,-.46,.4,-.9,.035,sh(col,.5));ln(g,-bw*.34,l*.4,bw*.34,l*.4,.035,sh(col,.5))}
 if(s=='jelly')fill(g,box(-bw*.15,-l*.47,bw*.3,.1,.05),sh(col,-.35));
 if(s=='felt'){for(const k of [-1,1]){g.save();g.setLineDash([.1,.075]);ln(g,k*bw*.15,-l*.28,k*bw*.12,-l*.42,.03,lum(col)>.7?'#c9583f':'#fff6e2');g.restore();const q=ell(0,0,0.001,0.001)}const b=ell(0,l*.075,.13,.13);fill(g,moved(b,.02,.03),'#00000044');fill(g,b,'#f2d9a6');for(const [x,y] of [[-.04,-.04],[.04,-.04],[-.04,.04],[.04,.04]])fill(g,ell(x,l*.075+y,.016,.016),'#6b5230')}
 if(o.blink)blink(g,bw,l,o.blink)}}
tree=(f=>(g,s,R)=>{if(!NEW3.includes(s))return f(g,s,R);const blob=(x,y,r,n,k)=>shape([...Array(n*2)].map((_,i)=>{const a=i*Math.PI/n,q=r*(i%2?1-k:1+k);return [x+Math.cos(a)*q,y+Math.sin(a)*q]})),b=blob(0,0,R*.94,8,.07);shadow(g,s,b);
 if(s=='dongho'){part(g,s,b,'#5f7d3a');for(const [n,r] of [[9,.66],[5,.3]])for(let i=0;i<n;i++){g.save();g.rotate(i*2*Math.PI/n+r);const p=shape([[0,-R*(r+.2)],[R*.12,-R*r],[0,-R*(r-.2)],[-R*.12,-R*r]]);fill(g,p,i%2?'#9db054':'#7f9a45');edge(g,p,INKD,.035);g.restore()}return}
 if(s=='solid'){part(g,s,b,'#2f8a52');part(g,s,blob(-R*.06,-R*.08,R*.62,7,.07),'#46a864');part(g,s,blob(-R*.1,-R*.14,R*.3,5,.07),'#6cc67f',{k:.7});return}
 if(s=='chalk'){part(g,s,b,'#8fd39a');for(let i=0;i<3;i++){g.strokeStyle='#d8f3d6';g.lineWidth=.04;g.beginPath();g.arc(0,0,R*(.25+i*.2),i,i+4.4);g.stroke()}return}
 if(s=='jelly'){for(const [x,y,r] of [[.34,.3,.56],[-.36,.3,.56],[.32,-.34,.56],[-.34,-.32,.58],[0,0,.6]])part(g,s,ell(x*R,y*R,r*R,r*R),'#3fbf7f');return}
 part(g,s,b,'#4f8f5c');part(g,s,blob(-R*.04,-R*.04,R*.6,6,.08),'#6cab6f');part(g,s,blob(-R*.06,-R*.06,R*.28,5,.08),'#95c487')})(tree);
SETS.push(
 {id:'dongho',n:'Tranh Đông Hồ',sub:'Như tranh khắc gỗ dân gian: nét đen dày mỏng, màu son, hòe, chàm trên giấy điệp, nóc xe có bông sen.',pal:[['Giấy điệp','#f2e6c6'],['Son','#c8452e'],['Hoa hòe','#dfa32c'],['Chàm','#3d6680'],['Lá chàm','#6f8a3c'],['Gạch non','#a8673f']],road:'#b9a98a',side:'#e6d6ae',grass:'#b9bd7c',roof:'#b8492f'},
 {id:'solid',n:'Khối 3D',sub:'Xe là khối nổi có thành bên và cạnh vát sáng, nhìn thấy độ cao. Như mô hình in 3D đặt trên sa bàn.',pal:[['Trắng','#eef1f5'],['Đỏ san hô','#ea5045'],['Vàng nắng','#f6b72c'],['Xanh dương','#3b82e0'],['Ngọc bích','#24a88a'],['Tím','#8364d6']],road:'#727d8d',side:'#d5dae1',grass:'#a5d08f',roof:'#e2835a'},
 {id:'chalk',n:'Phấn bảng',sub:'Vẽ phấn màu trên bảng xanh như thầy cô giảng bài. Rất hợp nội dung dạy luật, nền tối dịu mắt.',pal:[['Phấn trắng','#eef3ee'],['Phấn đỏ','#ff8577'],['Phấn vàng','#ffe07a'],['Phấn xanh','#86c5ff'],['Phấn lá','#9ee6a0'],['Phấn tím','#d3a8ff']],road:'#2b443a',side:'#3c5a4d',grass:'#24392f',roof:'#ffb37a'},
 {id:'jelly',n:'Kẹo thạch',sub:'Trong và bóng như kẹo dẻo, rìa đậm lòng sáng, vệt bóng lớn. Tươi vui, bắt mắt ngay từ khung hình đầu.',pal:[['Sữa','#e3edf8'],['Dâu','#ff4f6d'],['Chanh dây','#ffb41f'],['Việt quất','#4b7bff'],['Táo xanh','#35c26b'],['Nho','#a052e8']],road:'#7c86a6',side:'#dcd7ee',grass:'#b5e3b4',roof:'#ff8f5c'},
 {id:'felt',n:'Vải nỉ khâu',sub:'Cắt từ vải nỉ, mép khâu chỉ nổi, cúc áo trên nóc. Ấm áp, thủ công, hợp nội dung gia đình và trẻ em.',pal:[['Trắng kem','#efe6d6'],['Đỏ gạch','#c4513f'],['Vàng mù tạt','#dba83e'],['Xanh bò','#4a74a0'],['Xanh rêu','#6f8f57'],['Hồng đất','#c77d86']],road:'#6d6a70',side:'#cdbfa8',grass:'#a3b27f',roof:'#b9694a'});
function overview3(){const [c,g]=mk(2000,1500);tx(g,'Thêm 5 bộ mẫu thiết kế mới (bộ 11 đến 15)',48,86,52,INK,800);tx(g,'Cùng một chiếc ô tô con vẽ theo 5 phong cách. Hàng dưới cùng là cỡ xe khi thu nhỏ trong video.',50,128,24,'#4d5963',400);
 const W=368,G=16;for(let j=0;j<5;j++){const x=48+j*(W+G),m0=x+W/2,S=SETS[10+j];tile(g,x,160,W,1300,S.road);tx(g,`${j+11}. ${S.n}`,m0,210,30,j==0?INK:'#fff',700,'center');at(g,m0,500,118,g=>car(g,S.id,1.9,4.4,S.pal[0][1]));
  for(const [X,Y,m] of [[-88,915,1],[88,915,3],[-88,1175,2],[88,1175,4]])at(g,m0+X,Y,54,g=>car(g,S.id,1.9,4.4,S.pal[m][1]));[1,0,3,5].forEach((m,i)=>at(g,m0+(i-1.5)*72,1390,24,g=>car(g,S.id,1.9,4.4,S.pal[m][1])))}return c}
