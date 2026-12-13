/* 5 bộ mẫu thiết kế model (bản thử, CHƯA gắn vào app). Đơn vị mét, đầu xe hướng lên (y âm).
   Hàm vẽ nhận (g, s, w, l, col, a, o), gần giống MODEL[...] của app để dễ chuyển sang khi chọn xong. */
const rgb=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16));
const mix=(a,b,t)=>{a=rgb(a);b=rgb(b);return '#'+a.map((v,i)=>Math.max(0,Math.min(255,Math.round(v+(b[i]-v)*t))).toString(16).padStart(2,'0')).join('')};
const sh=(c,k)=>k>=0?mix(c,'#ffffff',k):mix(c,'#0d1420',-k);
const lum=c=>{const [r,g,b]=rgb(c);return (r*.3+g*.59+b*.11)/255};

/* ---- đường nét ---- */
function shape(pts,r){ // r==null: cong mượt; r là số: đa giác bo góc r
 const p=new Path2D(),n=pts.length,xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]);
 if(r==null){p.moveTo(...pts[0]);for(let i=0;i<n;i++){const a=pts[(i+n-1)%n],b=pts[i],c=pts[(i+1)%n],d=pts[(i+2)%n];p.bezierCurveTo(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,c[0],c[1])}}
 else{p.moveTo((pts[0][0]+pts[n-1][0])/2,(pts[0][1]+pts[n-1][1])/2);for(let i=0;i<n;i++){const b=pts[i],c=pts[(i+1)%n];p.arcTo(b[0],b[1],c[0],c[1],r)}}
 p.closePath();p.b=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];return p}
const sym=(half,w,l,r)=>{const R=half.map(([x,y])=>[x*w/2,y*l/2]),L=half.filter(q=>q[0]>0).map(([x,y])=>[-x*w/2,y*l/2]).reverse();return shape(R.concat(L),r)};
const box=(x,y,w,h,r)=>{const p=new Path2D();p.roundRect(x,y,w,h,Math.min(r,w/2,h/2));p.b=[x,y,x+w,y+h];return p};
const ell=(x,y,a,b)=>{const p=new Path2D();p.ellipse(x,y,a,b,0,0,7);p.b=[x-a,y-b,x+a,y+b];return p};
const moved=(p,x,y)=>{const q=new Path2D();q.addPath(p,new DOMMatrix([1,0,0,1,x,y]));return q};
function crescent(g,p,dx,dy,c){g.save();g.clip(p);const q=new Path2D();q.rect(-40,-40,80,80);q.addPath(moved(p,dx,dy));g.fillStyle=c;g.fill(q,'evenodd');g.restore()}
const ln=(g,x,y,X,Y,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()};
const fill=(g,p,c)=>{g.fillStyle=c;g.fill(p)};
const edge=(g,p,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round';g.stroke(p)};

/* ---- cách "lên màu" một khối: đây là thứ tạo ra phong cách ---- */
const RENDER={
 gloss(g,p,c){const [x0,,x1]=p.b,q=g.createLinearGradient(x0,0,x1,0);
  q.addColorStop(0,sh(c,-.24));q.addColorStop(.13,sh(c,.1));q.addColorStop(.34,sh(c,.22));q.addColorStop(.6,c);q.addColorStop(.87,sh(c,-.07));q.addColorStop(1,sh(c,-.34));g.fillStyle=q;g.fill(p);
  g.save();g.clip(p);for(const [w,a] of [[.26,.07],[.16,.1],[.08,.14]]){g.globalAlpha=a;edge(g,p,sh(c,-.5),w)}g.restore();edge(g,p,sh(c,-.55),.022)},
 toy(g,p,c,o={}){const k=o.k||1;fill(g,p,c);crescent(g,p,-.075*k,-.09*k,sh(c,-.17));crescent(g,p,.05*k,.06*k,sh(c,.34))},
 comic(g,p,c,o={}){const k=o.k||1;fill(g,p,c);crescent(g,p,-.17*k,-.06*k,mix(c,'#2b2a6b',.3));crescent(g,p,.055*k,.055*k,sh(c,.5));edge(g,p,'#161a2e',.085*(o.ink||1))},
 fold(g,p,c,o={}){const [a,b,d,e]=p.b,w=d-a,h=e-b,k=Math.min(w,h)/2*(o.ridge||.62),cx=(a+d)/2,cy=(b+e)/2,m=.02,T=h>=w?[[cx,b+k],[cx,e-k]]:[[a+k,cy],[d-k,cy]];
  const F=(P,t)=>{g.fillStyle=g.strokeStyle=sh(c,t);g.lineWidth=.015;g.beginPath();P.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fill();g.stroke()};
  g.save();g.clip(p);const A=[a-m,b-m],B=[d+m,b-m],C=[d+m,e+m],D=[a-m,e+m];
  if(h>=w){F([A,D,T[1],T[0]],.16);F([B,C,T[1],T[0]],-.13);F([A,B,T[0]],.36);F([D,C,T[1]],-.27)}
  else{F([A,B,T[1],T[0]],.26);F([D,C,T[1],T[0]],-.18);F([A,D,T[0]],.1);F([B,C,T[1]],-.1)}
  g.restore()},
 sticker(g,p,c){fill(g,p,c)}
};
const CAR={
 gloss:{w:.95,body:[[0,-1],[.4,-.992],[.7,-.95],[.89,-.84],[.965,-.64],[.955,-.36],[.94,0],[.955,.36],[.97,.62],[.92,.84],[.76,.955],[.42,.993],[0,1]],can:[[0,-.43],[.42,-.415],[.7,-.35],[.83,-.22],[.845,.1],[.835,.4],[.74,.58],[.42,.675],[0,.69]],roof:[[0,-.125],[.36,-.118],[.58,-.085],[.655,.02],[.665,.24],[.62,.41],[.36,.465],[0,.475]],A:[[.78,-.295],[.6,-.08]],C:[[.76,.56],[.6,.41]],pw:.075},
 toy:{w:1,body:[[0,-.98],[.42,-.975],[.78,-.91],[.97,-.7],[1,-.35],[1,0],[1,.36],[.97,.72],[.78,.92],[.42,.98],[0,.985]],can:[[0,-.5],[.44,-.485],[.74,-.4],[.86,-.2],[.87,.1],[.86,.45],[.72,.66],[.42,.73],[0,.74]],roof:[[0,-.2],[.36,-.195],[.58,-.14],[.66,.02],[.66,.28],[.58,.45],[.36,.505],[0,.51]],A:[[.79,-.35],[.58,-.13]],C:[[.74,.63],[.56,.45]],pw:.13},
 comic:{w:1,body:[[0,-1],[.5,-.985],[.82,-.9],[.97,-.7],[.97,-.47],[.885,-.22],[.88,.14],[.97,.4],[1,.64],[.93,.88],[.62,.985],[0,1]],can:[[0,-.36],[.44,-.345],[.72,-.27],[.79,-.1],[.8,.2],[.8,.42],[.68,.62],[.4,.72],[0,.735]],roof:[[0,-.05],[.36,-.045],[.54,-.01],[.6,.1],[.6,.28],[.55,.4],[.34,.45],[0,.455]],A:[[.74,-.24],[.52,0]],C:[[.7,.59],[.54,.4]],pw:.1},
 fold:{w:.97,r:.07,body:[[0,-1],[.52,-1],[.86,-.87],[.96,-.55],[.93,0],[.97,.55],[.88,.9],[.62,1],[0,1]],can:[[0,-.45],[.5,-.45],[.8,-.3],[.82,.1],[.8,.48],[.58,.7],[0,.7]],roof:[[0,-.13],[.46,-.13],[.63,-.03],[.63,.36],[.46,.46],[0,.46]],A:[[.78,-.31],[.52,-.1]],C:[[.68,.59],[.52,.42]],pw:.07},
 sticker:{w:.93,r:.42,body:[[0,-1],[.95,-1],[.97,0],[.95,1],[0,1]],can:[[0,-.46],[.78,-.42],[.8,.1],[.76,.68],[0,.72]],roof:[[0,-.13],[.62,-.12],[.63,.15],[.6,.43],[0,.45]],canR:.3,roofR:.2,A:[[.74,-.38],[.56,-.09]],C:[[.7,.62],[.54,.4]],pw:.12}
};
const STY={
 gloss:{glass:'#18222d',ink:'#111a22',lampF:'#f4f9ff',lampR:'#b3131f'},
 toy:{glass:'#42586b',ink:'#37404d',lampF:'#fff3c9',lampR:'#e2483f'},
 comic:{glass:'#27396b',ink:'#161a2e',lampF:'#fff6b8',lampR:'#ff3b3b'},
 fold:{glass:'#2c4856',ink:'#26343d',lampF:'#fff2cf',lampR:'#c5392f'},
 sticker:{glass:'#1f2d3d',ink:'#1f2d3d',lampF:'#ffffff',lampR:'#e5322d'}
};
const part=(g,s,p,c,o)=>RENDER[s](g,p,c,o);
function shadow(g,s,p){g.save();
 if(s=='gloss'||s=='toy'){const k=s=='toy'?1.3:1;g.translate(.1*k,.13*k);g.globalAlpha=s=='toy'?.16:.2;fill(g,p,'#050a12');for(const w of [.1,.22,.36]){g.globalAlpha=.075;edge(g,p,'#050a12',w)}}
 else if(s=='comic'){g.translate(.16,.2);fill(g,p,'#0b0e2066')}
 else if(s=='fold'){for(let i=1;i<=14;i++){g.translate(.024,.026);fill(g,p,'#08101812')}}
 g.restore();if(s=='sticker')edge(g,p,'#ffffff',.24)}
function glass(g,s,p){const c=STY[s].glass,[x0,y0,x1,y1]=p.b;
 if(s=='gloss'){const q=g.createLinearGradient(x0,y0,x1,y1);q.addColorStop(0,'#4a5d70');q.addColorStop(.22,'#222f3c');q.addColorStop(.6,'#0f161e');q.addColorStop(1,'#2b3947');g.fillStyle=q;g.fill(p);edge(g,p,'#070b10',.03)}
 else if(s=='toy'){fill(g,p,c);crescent(g,p,.06,.08,'#7d98ab')}
 else if(s=='comic'){fill(g,p,c);g.save();g.clip(p);ln(g,x0+.1,y0+.75,x0+.95,y0-.1,.2,'#8fb7f2');ln(g,x0+.5,y0+.75,x0+1.35,y0-.1,.08,'#8fb7f2');g.restore();edge(g,p,STY.comic.ink,.07)}
 else if(s=='fold')RENDER.fold(g,p,c,{ridge:.9});
 else{fill(g,p,c);g.save();g.clip(p);g.fillStyle='#4d6a85';g.beginPath();g.moveTo(x0,y0);g.lineTo(0,y0);g.lineTo(x0,y0+1.1);g.fill();g.restore()}}
function tyre(g,s,x,y,w,h,a=0){g.save();g.translate(x,y);g.rotate(a);const p=box(-w/2,-h/2,w,h,s=='fold'?.04:s=='toy'?.15:.08);
 if(s=='sticker')edge(g,p,'#fff',.24);fill(g,p,s=='toy'?'#3a414c':s=='sticker'?'#1f2d3d':'#14181d');if(s=='comic')edge(g,p,'#161a2e',.08);if(s=='toy')crescent(g,p,.04,.04,'#697382');
 if(s=='gloss')for(let i=-2;i<=2;i++)ln(g,-w*.3,i*h*.17,w*.3,i*h*.17,.02,'#39424c');g.restore()}
function wheels4(g,s,w,l,a,ys,tw=.3,th=.7){ys.forEach((y,i)=>{for(const k of [-1,1])tyre(g,s,k*(w/2-tw*(s=='toy'?.28:.42)),y*l/2,tw,th,i==0?a:0)})}
function mirrors(g,s,w,y,col,d=.17){for(const k of [-1,1]){g.save();g.translate(k*(w/2+d*.35),y);g.scale(k,1);
 const p=s=='fold'?shape([[-.08,-.06],[.17,-.02],[.17,.1],[-.08,.1]],.01):s=='gloss'?shape([[-.1,-.02],[.08,-.09],[.19,-.01],[.16,.1],[-.06,.09]]):box(-.1,-.09,.29,.19,.09);
 if(s=='sticker')edge(g,p,'#fff',.2);part(g,s,p,col,{k:.4,ink:.8});g.restore()}}
function lampsOf(g,s,w,l,o={}){const L=STY[s],br=o.brake,X=w/2,Y=l/2;for(const k of [-1,1]){g.save();g.scale(k,1);let f,r;
  if(s=='gloss'){f=shape([[X*.5,-Y*.955],[X*.72,-Y*.925],[X*.88,-Y*.83],[X*.885,-Y*.76],[X*.76,-Y*.83],[X*.56,-Y*.895]]);r=shape([[X*.46,Y*.965],[X*.74,Y*.935],[X*.9,Y*.84],[X*.88,Y*.79],[X*.72,Y*.875],[X*.46,Y*.915]])}
  else if(s=='toy'){f=ell(X*.62,-Y*.83,.17,.17);r=ell(X*.66,Y*.87,.16,.1)}
  else if(s=='comic'){f=shape([[X*.4,-Y*.93],[X*.82,-Y*.85],[X*.86,-Y*.72],[X*.5,-Y*.83]],.03);r=shape([[X*.36,Y*.95],[X*.82,Y*.9],[X*.9,Y*.76],[X*.74,Y*.8],[X*.36,Y*.87]],.03)}
  else if(s=='fold'){f=shape([[X*.5,-Y*.985],[X*.84,-Y*.86],[X*.8,-Y*.8],[X*.46,-Y*.92]],.005);r=shape([[X*.4,Y*.975],[X*.62,Y*.975],[X*.86,Y*.87],[X*.86,Y*.78]],.005)}
  else{f=box(X*.3,-Y*.95,X*.46,.15,.075);r=box(X*.3,Y*.95-.15,X*.46,.15,.075)}
  if(br){for(const [q,a] of [[.5,.14],[.32,.2],[.17,.3]]){g.globalAlpha=a;edge(g,r,'#ff2a1f',q)}g.globalAlpha=1}
  fill(g,f,L.lampF);fill(g,r,br?'#ff4034':L.lampR);
  if(s=='comic'){edge(g,f,L.ink,.05);edge(g,r,L.ink,.05)}if(s=='gloss')edge(g,f,'#5d6873',.018);if(s=='toy')edge(g,f,'#ffffff',.045);
  if(br)ln(g,r.b[0]+.1,(r.b[1]+r.b[3])/2+.02,r.b[2]-.16,(r.b[1]+r.b[3])/2+.01,.045,'#ffe3dc');g.restore()}}
function blink(g,w,l,sides){for(const k of sides)for(const y of [-l*.46,l*.46]){for(const [r,a] of [[.5,.22],[.34,.35]]){g.globalAlpha=a;fill(g,ell(k*w*.45,y,r,r),'#ffb000')}g.globalAlpha=1;fill(g,ell(k*w*.45,y,.17,.17),'#ffd04a')}}

/* ---- ô tô con ---- */
function car(g,s,w,l,col,a=0,o={}){const C=CAR[s],Q=STY[s],bw=w*C.w,B=sym(C.body,bw,l,C.r),light=lum(col)>.75;
 const L2=(p,q,wd,c)=>{for(const k of [-1,1])ln(g,k*p[0]*bw/2,p[1]*l/2,k*q[0]*bw/2,q[1]*l/2,wd,c)};
 shadow(g,s,B);wheels4(g,s,bw,l,a,[-.61,.61],s=='toy'?.36:.3,s=='toy'?.82:.72);mirrors(g,s,bw,-l*(s=='comic'?.1:.15),col);if(s=='sticker')edge(g,B,'#fff',.1);
 part(g,s,B,col);
 if(s=='gloss'){ // gân ca-pô cong, khe nắp cốp như xe thật
  g.save();g.lineCap='round';for(const k of [-1,1])for(const [dx,c] of [[0,sh(col,-.3)],[-.022,sh(col,.5)]]){g.strokeStyle=c;g.lineWidth=.026;g.beginPath();g.moveTo(k*bw*(.3+dx),-l*.215);g.quadraticCurveTo(k*bw*(.3+dx),-l*.36,k*bw*(.2+dx),-l*.462);g.stroke()}
  g.strokeStyle=sh(col,-.34);g.lineWidth=.024;g.beginPath();g.moveTo(-bw*.37,l*.385);g.quadraticCurveTo(0,l*.44,bw*.37,l*.385);g.stroke();g.restore();fill(g,box(-bw*.2,-l*.488,bw*.4,.07,.035),'#1a222b')}
 if(s=='toy'){fill(g,box(-bw*.16,-l*.465,bw*.32,.11,.055),sh(col,-.3));L2([.3,-.6],[.22,-.84],.05,sh(col,-.16))}
 if(s=='comic'){L2([.42,-.4],[.3,-.8],.05,Q.ink);fill(g,box(-bw*.17,-l*.478,bw*.34,.11,.04),Q.ink);L2([.55,.82],[0,.86],.045,Q.ink)}
 if(s=='fold'){RENDER.fold(g,sym([[0,-.96],[.4,-.94],[.62,-.45],[0,-.45]],bw,l,.01),sh(col,.06),{ridge:.5});ln(g,-bw*.2,-l*.485,bw*.2,-l*.485,.06,Q.ink)}
 if(s=='sticker')fill(g,sym([[0,-.86],[.52,-.84],[.6,-.5],[0,-.5]],bw,l,.12),sh(col,light?-.09:.17));
 lampsOf(g,s,bw,l,o);
 glass(g,s,sym(C.can,bw,l,C.canR??C.r));
 const pc=s=='gloss'?sh(col,-.06):col,bx=s=='comic'?.78:.83;
 if(s=='comic'){L2(...C.A,.17,Q.ink);L2(...C.C,.17,Q.ink);L2([bx,.17],[.58,.17],.13,Q.ink)}
 L2(...C.A,C.pw,pc);L2(...C.C,C.pw,pc);L2([bx,.17],[.6,.17],C.pw*.7,pc);
 part(g,s,sym(C.roof,bw,l,C.roofR??C.r),s=='sticker'?sh(col,light?0:.1):s=='gloss'?sh(col,.05):col,{k:.75,ink:.8});
 if(s=='gloss'){fill(g,sym([[0,-.03],[.36,-.02],[.38,.14],[0,.15]],bw,l,.05),'#17202a');fill(g,shape([[-bw*.17,-.04],[-bw*.04,-.04],[-bw*.12,.3],[-bw*.18,.3]],.02),'#4b5f72');fill(g,ell(0,l*.205,.04,.1),sh(col,-.5))}
 if(s=='toy')for(const k of [-1,1])ln(g,k*bw*.17,.02,k*bw*.17,l*.17,.07,sh(col,-.13));
 if(s=='comic')fill(g,shape([[-bw*.2,.14],[-bw*.1,.06],[-bw*.1,.62],[-bw*.2,.7]],.04),sh(col,.55));
 if(o.blink)blink(g,bw,l,o.blink)}

function lightbar(g,s,y,w,c2='#2f63f0'){const p=box(-w/2,y-.13,w,.26,s=='fold'?.02:.12);fill(g,p,'#1a2028');
 for(const k of [-1,1]){const c=k<0?'#f0312f':c2;for(const [r,a] of [[.5,.13],[.33,.2]]){g.globalAlpha=a;fill(g,ell(k*w*.25,y,r,r),c)}g.globalAlpha=1;fill(g,box(k<0?-w/2+.05:.03,y-.08,w/2-.08,.16,s=='fold'?.01:.07),c)}
 if(s=='comic')edge(g,p,'#161a2e',.06)}
function police(g,s,w,l){car(g,s,w,l,'#f2f4f6');const bw=w*CAR[s].w,c='#1f53b5';for(const k of [-1,1])fill(g,box(k*bw*.452-.06,-l*.1,.12,l*.4,.04),c);fill(g,box(-bw*.26,-l*.37,bw*.52,.2,s=='fold'?.01:.08),c);lightbar(g,s,l*.04,bw*.62)}

/* ---- xe thùng ---- */
function windscreen(g,s,w,y){glass(g,s,s=='fold'?shape([[-w*.36,y],[w*.36,y],[w*.42,y+.48],[-w*.42,y+.48]],.02):shape([[-w*.43,y+.18],[-w*.28,y+.04],[0,y],[w*.28,y+.04],[w*.43,y+.18],[w*.38,y+.56],[0,y+.5],[-w*.38,y+.56]],s=='gloss'?null:.07))}
function cab(g,s,w,y0,h,col){const r=s=='toy'?.42:s=='sticker'?.34:.3;
 part(g,s,s=='fold'?shape([[-w*.4,y0],[w*.4,y0],[w/2,y0+.35],[w/2,y0+h],[-w/2,y0+h],[-w/2,y0+.35]],.04):box(-w/2,y0,w,h,r),col);windscreen(g,s,w,y0+.2);
 part(g,s,box(-w*.38,y0+.82,w*.76,h-.98,s=='fold'?.05:r*.6),sh(col,s=='fold'?0:.1),{k:.6,ink:.7});
 for(const k of [-1,1]){const f=box(k*w*.32-.18,y0+.04,.36,.12,.06);fill(g,f,STY[s].lampF);if(s=='comic')edge(g,f,STY[s].ink,.04)}}
function rearL(g,s,w,l){for(const k of [-1,1])fill(g,box(k*w*.36-.2,l/2-.15,.4,.11,s=='fold'?.01:.05),STY[s].lampR)}
function truck(g,s,w,l,col,a=0,o={}){const bw=w*.94,y=-l/2,hc=1.75;shadow(g,s,box(-bw/2,y,bw,l,.2));wheels4(g,s,bw,l,a,[-.68,.42,.7],.36,.86);mirrors(g,s,bw,y+.62,s=='gloss'?'#2a323a':STY[s].ink,.3);
 fill(g,box(-bw*.3,y+hc-.1,bw*.6,.5,.05),'#20262d');cab(g,s,bw,y,hc,col);
 const cg=o.cargo||'#eceff1',yb=y+hc+.18,hb=l-hc-.18;part(g,s,box(-bw/2,yb,bw,hb,s=='toy'?.22:s=='sticker'?.16:s=='fold'?.02:.07),cg,{ridge:.5});
 if(o.fire){for(const k of [-1,1])fill(g,box(k*bw*.43-.05,yb+.2,.1,hb-.4,.03),'#f4d35e');
  const x=bw*.2;if(s=='comic')for(const k of [-1,1])ln(g,k*x,yb+.25,k*x,l/2-.5,.2,'#161a2e');
  for(let q=yb+.4;q<l/2-.5;q+=.36)ln(g,-x,q,x,q,.07,'#e9edf0');for(const k of [-1,1])ln(g,k*x,yb+.25,k*x,l/2-.5,.1,'#f5f7f8');lightbar(g,s,y+1.15,bw*.66,'#f0312f')}
 else for(let i=1;i<6;i++){const q=yb+hb*i/6;ln(g,-bw*.42,q,bw*.42,q,s=='toy'?.07:.04,s=='fold'?'#00000018':sh(cg,-.16))}
 rearL(g,s,bw,l)}
function bus(g,s,w,l,col,a=0){const bw=w*.96,y=-l/2,r={gloss:.36,toy:.6,comic:.32,fold:.08,sticker:.46}[s]??.3,B=box(-bw/2,y,bw,l,r);shadow(g,s,B);wheels4(g,s,bw,l,a,[-.62,.56],.36,.95);mirrors(g,s,bw,y+.4,STY[s].ink,.32);if(s=='sticker')edge(g,B,'#fff',.12);
 part(g,s,B,col,{ridge:.6});windscreen(g,s,bw,y+.14);
 for(const k of [-1,1])for(let i=0;i<6;i++)fill(g,box(k*bw*.455-.055,y+1.05+i*1.15,.11,.98,s=='fold'?.01:.05),STY[s].glass);
 part(g,s,box(-bw*.37,y+.95,bw*.74,l-1.6,r*.55),sh(col,s=='fold'?.25:.5),{k:.7,ink:.6});
 for(const q of [-l*.17,l*.2]){part(g,s,box(-.46,q-.55,.92,1.1,s=='fold'?.02:.16),s=='sticker'?col:'#e6eaec',{k:.6,ink:.6});for(let i=-1;i<=1;i++)ln(g,-.26,q+i*.22,.26,q+i*.22,.05,s=='sticker'?'#ffffff':'#7d8890')}
 fill(g,box(-bw*.36,l/2-.42,bw*.72,.2,.05),STY[s].glass);rearL(g,s,bw,l)}
function ambulance(g,s,w,l,a=0){const bw=w*.95,y=-l/2,B=s=='fold'?shape([[-bw*.36,y],[bw*.36,y],[bw/2,y+.7],[bw/2,l/2],[-bw/2,l/2],[-bw/2,y+.7]],.04):shape([[-bw*.3,y],[bw*.3,y],[bw*.46,y+.25],[bw*.5,y+.9],[bw*.5,l/2],[-bw*.5,l/2],[-bw*.5,y+.9],[-bw*.46,y+.25]],s=='gloss'?.16:s=='comic'?.14:.22);
 shadow(g,s,B);wheels4(g,s,bw,l,a,[-.62,.58],.32,.76);mirrors(g,s,bw,y+1.15,'#f4f5f6');part(g,s,B,'#f4f5f6');windscreen(g,s,bw,y+.62);
 part(g,s,box(-bw*.41,y+1.45,bw*.82,l-1.75,s=='fold'?.02:.16),'#ffffff',{k:.7,ink:.7});for(const k of [-1,1])fill(g,box(k*bw*.455-.05,y+1.5,.1,l-2,.03),'#e0322c');
 fill(g,box(-.14,.15,.28,1.1,.03),'#e0322c');fill(g,box(-.55,.56,1.1,.28,.03),'#e0322c');lightbar(g,s,y+1.72,bw*.66);rearL(g,s,bw,l);for(const k of [-1,1])fill(g,box(k*bw*.25-.15,y+.07,.3,.13,.05),STY[s].lampF)}
function pickup(g,s,w,l,col,a=0){const bw=w*.96,C=CAR[s],B=sym(C.body,bw,l,C.r),r=s=='gloss'||s=='toy'?null:.07;shadow(g,s,B);wheels4(g,s,bw,l,a,[-.62,.62],.34,.8);mirrors(g,s,bw,-l*.17,col);if(s=='sticker')edge(g,B,'#fff',.1);part(g,s,B,col);lampsOf(g,s,bw,l);
 glass(g,s,sym([[0,-.47],[.44,-.455],[.76,-.36],[.82,-.2],[.8,.06],[.6,.15],[0,.16]],bw,l,r));part(g,s,sym([[0,-.21],[.5,-.2],[.62,-.12],[.6,.04],[.4,.07],[0,.07]],bw,l,r),col,{k:.7,ink:.8});
 const T=box(-bw*.39,l*.11,bw*.78,l*.345,s=='fold'?.02:.1);fill(g,T,'#2b333b');if(s=='comic')edge(g,T,STY[s].ink,.07);for(let i=-3;i<=3;i++)ln(g,i*bw*.1,l*.135,i*bw*.1,l*.43,.045,'#4d5862')}

/* ---- hai bánh và người ---- */
function limb(g,s,P,w,c){const D=(W,C)=>{g.strokeStyle=C;g.lineWidth=W;g.lineCap=s=='fold'?'butt':'round';g.lineJoin='round';g.beginPath();P.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()};
 if(s=='comic')D(w+.07,STY[s].ink);if(s=='sticker')D(w+.14,'#fff');if(s=='gloss')D(w+.02,sh(c,-.45));D(w,c)}
const SKIN='#f0c19b';
const octo=(x,y,r,t=.39)=>shape([...Array(8)].map((_,i)=>[x+Math.cos(i*Math.PI/4+t)*r,y+Math.sin(i*Math.PI/4+t)*r]),.01);
function head(g,s,y,kind,R=.21){
 if(kind=='nonla'){part(g,s,s=='fold'?octo(0,y,.4):ell(0,y,.38,.38),'#ecd08a',{k:.7,ink:.7});for(let i=0;i<8;i++){const a=i*Math.PI/4+.39;ln(g,Math.cos(a)*.08,y+Math.sin(a)*.08,Math.cos(a)*.33,y+Math.sin(a)*.33,.018,'#b08a45')}fill(g,ell(0,y,.05,.05),'#b08a45');return}
 if(kind=='hair'){fill(g,ell(0,y-.07,R*.86,R*.86),SKIN);part(g,s,ell(0,y+.015,R,R*.96),'#2d2a33',{k:.5,ink:.6});return}
 part(g,s,ell(0,y,R,R*1.1),kind,{k:.6,ink:.7});g.save();g.clip(ell(0,y,R*.9,R));g.fillStyle=STY[s].glass;g.fillRect(-R,y-R*1.2,R*2,R*.62);g.restore()}
function torso(g,s,y,w,h,c){part(g,s,s=='fold'?shape([[-w*.36,y-h/2],[w*.36,y-h/2],[w/2,y],[w*.34,y+h/2],[-w*.34,y+h/2],[-w/2,y]],.02):ell(0,y,w/2,h/2),c,{k:.6,ink:.75})}
function moto(g,s,w,l,col,a=0,o={}){g.save();if(s!='sticker')shadow(g,s,box(-.28,-l/2,.56,l,.25));tyre(g,s,0,l*.36,.2,.56);g.save();g.translate(0,-l*.34);g.rotate(a);tyre(g,s,0,0,.18,.56);g.restore();
 const hb=-l*.2;g.save();g.translate(0,hb);g.rotate(a*.8);limb(g,s,[[-.42,.06],[0,-.04],[.42,.06]],.085,STY[s].ink);for(const k of [-1,1]){limb(g,s,[[k*.3,0],[k*.42,-.16]],.035,STY[s].ink);fill(g,ell(k*.44,-.19,.1,.065),s=='comic'?'#161a2e':'#3d4954')}
 const F=s=='fold'?shape([[-.1,-.42],[.1,-.42],[.21,-.08],[0,.1],[-.21,-.08]],.02):shape([[0,-.44],[.15,-.36],[.22,-.1],[0,.1],[-.22,-.1],[-.15,-.36]]);if(s=='sticker')edge(g,F,'#fff',.18);part(g,s,F,col,{k:.5,ink:.7});fill(g,ell(0,-.32,.085,.05),STY[s].lampF);g.restore();
 const B=s=='fold'?shape([[-.15,-.2],[.15,-.2],[.27,.35],[.13,.93],[-.13,.93],[-.27,.35]],.02):shape([[0,-.25],[.17,-.15],[.27,.3],[.22,.7],[.1,.93],[-.1,.93],[-.22,.7],[-.27,.3],[-.17,-.15]]);if(s=='sticker')edge(g,B,'#fff',.2);
 part(g,s,B,col,{k:.6,ink:.75});fill(g,box(-.15,.34,.3,.42,s=='fold'?.01:.13),'#2c333b');fill(g,box(-.1,.82,.2,.08,.03),STY[s].lampR);
 const sc=o.shirt||'#3f6ea8',c=Math.cos(a*.8),n=Math.sin(a*.8),H=k=>[k*.38*c-.04*n,hb+k*.38*n+.04*c];
 for(const k of [-1,1])limb(g,s,[[k*.15,.38],[k*.31,.2],[k*.25,.02]],.15,'#39445a');
 for(const k of [-1,1]){limb(g,s,[[k*.24,.26],[k*.39,.05],H(k)],.125,sc);fill(g,ell(...H(k),.07,.07),SKIN)}
 if(s=='sticker')edge(g,ell(0,.3,.31,.19),'#fff',.16);torso(g,s,.3,.62,.38,sc);head(g,s,.16,o.helmet||'#f4f5f6');g.restore()}
function bike(g,s,w,l,col,a=0,o={}){tyre(g,s,0,l*.3,.09,.62);tyre(g,s,0,-l*.32,.09,.62,a);limb(g,s,[[0,-l*.22],[0,l*.28]],.075,col);limb(g,s,[[-.31,-.3],[0,-.36],[.31,-.3]],.065,STY[s].ink);const sc=o.shirt||'#4c9a76';
 for(const k of [-1,1]){limb(g,s,[[k*.1,.36],[k*.16,.12+k*.06]],.13,'#39445a');limb(g,s,[[k*.2,.2],[k*.31,0],[k*.29,-.28]],.1,sc);fill(g,ell(k*.29,-.29,.06,.06),SKIN)}torso(g,s,.24,.52,.32,sc);head(g,s,.1,o.head||'nonla',.18)}
function ped(g,s,col,o={}){for(const k of [-1,1]){limb(g,s,[[k*.1,0],[k*.1,k*.22]],.14,'#39445a');fill(g,s=='fold'?box(k*.1-.07,k*.28-.12,.14,.24,.02):ell(k*.1,k*.28,.08,.13),'#222a33')}
 for(const k of [-1,1]){limb(g,s,[[k*.24,0],[k*.34,-k*.17]],.11,col);fill(g,ell(k*.35,-k*.21,.065,.065),SKIN)}torso(g,s,0,.62,.34,col);head(g,s,-.03,o.head||'hair',.18)}

/* ---- cảnh quan ---- */
function tree(g,s,R){const P={gloss:['#2f6b40','#458a50','#6fae68'],toy:['#6fb58a','#8ccba0','#b4e0bb'],comic:['#1f8f5a','#35b56c','#8fe08a'],fold:['#4f8a6a','#67a37e','#a3cfa8'],sticker:['#2aa775','#3cbf8a','#7fdcb3']}[s];
 const blob=(x,y,r,n,k=.09)=>shape([...Array(n*2)].map((_,i)=>{const a=i*Math.PI/n,q=r*(i%2?1-k:1+k);return [x+Math.cos(a)*q,y+Math.sin(a)*q]}),s=='fold'?.02:null),b=blob(0,0,R,s=='fold'?5:8,s=='toy'||s=='sticker'?0:.07);
 shadow(g,s,b);
 if(s=='fold'){for(let i=0;i<10;i++){const a=i*Math.PI/5,c=a+Math.PI/5,q=i%2?.93:1.07,u=i%2?1.07:.93;g.fillStyle=g.strokeStyle=mix(P[0],P[2],.5+.5*Math.cos((a+c)/2+2.3));g.lineWidth=.01;g.beginPath();g.moveTo(-R*.1,-R*.1);g.lineTo(Math.cos(a)*R*q,Math.sin(a)*R*q);g.lineTo(Math.cos(c)*R*u,Math.sin(c)*R*u);g.closePath();g.fill();g.stroke()}return}
 if(s=='gloss'){fill(g,b,P[0]);for(let i=0;i<26;i++){const a=i*2.4,r=R*.82*Math.sqrt(i/26),t=.45+.45*Math.cos(a+2.3)*r/R;fill(g,blob(Math.cos(a)*r-.05*R,Math.sin(a)*r-.05*R,R*.24,5,.12),mix(P[i%2],P[2],Math.max(0,t)))}return}
 if(s=='sticker'){fill(g,b,P[0]);fill(g,ell(-R*.12,-R*.12,R*.72,R*.72),P[1]);fill(g,ell(-R*.3,-R*.3,R*.3,R*.3),P[2]);return}
 part(g,s,b,P[0],{k:R});part(g,s,blob(-R*.14,-R*.14,R*.62,7,s=='toy'?0:.08),P[1],{k:R*.7,ink:.5});fill(g,ell(-R*.34,-R*.34,R*.17,R*.17),P[2])}
function house(g,s,w,h,c){const p=box(-w/2,-h/2,w,h,s=='fold'?.02:s=='toy'?.5:s=='sticker'?.35:.08);g.save();g.translate(.25,.3);fill(g,p,'#0a102030');g.restore();if(s=='sticker')edge(g,p,'#fff',.24);
 if(s=='gloss'||s=='fold'){RENDER.fold(g,p,c,{ridge:1});for(let y=-h/2+.35;y<h/2;y+=.35)ln(g,-w/2+.05,y,w/2-.05,y,.025,'#00000018')}
 else{part(g,s,p,c,{k:1.6});part(g,s,box(-w/2+.5,-h/2+.5,w-1,h-1,s=='toy'?.35:.15),sh(c,.28),{k:1,ink:.6});part(g,s,box(-w*.2,-h*.25,1,.8,.15),'#e9edf0',{k:.7,ink:.6})}}
