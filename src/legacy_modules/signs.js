/* ---------- biển báo (danh mục theo QCVN 41:2024/BGTVT) ---------- */
const SIGN_GROUPS={P:'Biển cấm',W:'Nguy hiểm, cảnh báo',R:'Hiệu lệnh',I:'Chỉ dẫn',S:'Biển phụ',IE:'Chỉ dẫn cao tốc',X:'Biển tự tạo'};
const CATALOG={
P:`P.101||Đường cấm
P.102||Cấm đi ngược chiều
P.103|abc|Cấm xe ô tô, Cấm xe ô tô rẽ trái, Cấm xe ô tô rẽ phải
P.104||Cấm xe máy
P.105||Cấm xe ô tô và xe máy
P.106|abc|Cấm xe ô tô tải, Cấm các xe chở hàng nguy hiểm
P.107||Cấm xe ô tô khách và xe ô tô tải
P.107a||Cấm xe ô tô khách
P.107b||Cấm xe ô tô taxi
P.108||Cấm xe kéo rơ-moóc
P.108a||Cấm xe sơ-mi rơ-moóc
P.109||Cấm máy kéo
P.110|ab|Cấm xe đạp, Cấm xe đạp thồ
P.111|abcd|Cấm xe gắn máy, Cấm xe ba bánh loại có động cơ, Cấm xe ba bánh loại không có động cơ
P.112||Cấm người đi bộ
P.113||Cấm xe người kéo, đẩy
P.114||Cấm xe vật nuôi kéo
P.115||Hạn chế trọng tải toàn bộ xe
P.116||Hạn chế tải trọng trên trục xe
P.117||Hạn chế chiều cao
P.118||Hạn chế chiều ngang xe
P.119||Hạn chế chiều dài xe
P.120||Hạn chế chiều dài xe cơ giới kéo theo rơ-moóc hoặc sơ-mi rơ-moóc
P.121||Cự ly tối thiểu giữa hai xe
P.123|ab|Cấm rẽ trái, Cấm rẽ phải
P.124|abcdef|Cấm quay đầu xe
P.125||Cấm vượt
P.126||Cấm xe ô tô tải vượt
P.127||Tốc độ tối đa cho phép
P.127a||Tốc độ tối đa cho phép về ban đêm
P.127b||Biển ghép tốc độ tối đa cho phép trên từng làn đường
P.127c||Biển ghép tốc độ tối đa cho phép theo phương tiện, trên từng làn đường
DP.127||Hết tốc độ tối đa cho phép theo biển ghép
P.128||Cấm sử dụng còi
P.129||Kiểm tra
P.130||Cấm dừng xe và đỗ xe
P.131|abc|Cấm đỗ xe
P.132||Nhường đường cho xe cơ giới đi ngược chiều qua đường hẹp
DP.133||Hết cấm vượt
DP.134||Hết tốc độ tối đa cho phép
DP.135||Hết tất cả các lệnh cấm
P.136||Cấm đi thẳng
P.137||Cấm rẽ trái, rẽ phải
P.138||Cấm đi thẳng, rẽ trái
P.139||Cấm đi thẳng, rẽ phải
P.140||Cấm xe công nông và các loại xe tương tự`,
W:`W.201|ab|Chỗ ngoặt nguy hiểm
W.201|cd|Chỗ ngoặt nguy hiểm có nguy cơ lật xe
W.202|ab|Nhiều chỗ ngoặt nguy hiểm liên tiếp
W.203|abc|Đường bị thu hẹp
W.204||Đường hai chiều
W.205|abcde|Đường giao nhau
W.206||Giao nhau chạy theo vòng xuyến
W.207|abcdefghikl|Giao nhau với đường không ưu tiên
W.208||Giao nhau với đường ưu tiên
W.209||Giao nhau có tín hiệu đèn
W.210||Giao nhau với đường sắt có rào chắn
W.211||Giao nhau với đường sắt không có rào chắn
W.212||Cầu hẹp
W.213||Cầu tạm
W.214||Cầu quay - cầu cất
W.215|abc|Kè, vực sâu phía trước hoặc bên đường
W.216|ab|Đường ngầm, Đường ngầm có nguy cơ lũ quét
W.217||Bến phà
W.218||Cửa chui
W.219||Dốc xuống nguy hiểm
W.220||Dốc lên nguy hiểm
W.221|ab|Đường lồi lõm, Đường có gồ giảm tốc
W.222|ab|Đường trơn, Lề đường nguy hiểm
W.223|ab|Vách núi nguy hiểm
W.224||Đường người đi bộ cắt ngang
W.225||Trẻ em
W.226||Đường người đi xe đạp cắt ngang
W.227||Công trường
W.228|abcd|Đá lở, Sỏi đá bắn lên, Nền đường yếu
W.229||Dải máy bay lên xuống
W.230||Gia súc
W.231||Thú rừng vượt qua đường
W.232||Gió ngang
W.233||Nguy hiểm khác
W.234||Giao nhau với đường hai chiều
W.235||Đường đôi
W.236||Kết thúc đường đôi
W.237||Cầu vồng
W.238||Đường cao tốc phía trước
W.239|ab|Đường cáp điện ở phía trên, Chiều cao tĩnh không thực tế
W.240||Đường hầm
W.241||Ùn tắc giao thông
W.242|ab|Nơi đường sắt giao vuông góc với đường bộ
W.243|abc|Nơi đường sắt giao không vuông góc với đường bộ
W.244||Đoạn đường hay xảy ra tai nạn
W.245|ab|Đi chậm, Đi chậm có chỉ dẫn tiếng Anh
W.246|abc|Chú ý chướng ngại vật
W.247||Chú ý xe đỗ`,
R:`R.E,9|abcd|Cấm đỗ xe trong khu vực
R.E,10|abcd|Hết cấm đỗ xe trong khu vực
R.E,11|ab|Đường hầm, Kết thúc đường hầm
R.122||Dừng lại
R.301|abcdefgh|Hướng đi phải theo
R.302|abc|Hướng phải đi vòng chướng ngại vật
R.303||Nơi giao nhau chạy theo vòng xuyến
R.304||Đường dành cho xe thô sơ
R.305||Đường dành cho người đi bộ
R.306||Tốc độ tối thiểu cho phép
R.307||Hết tốc độ tối thiểu
R.308|ab|Tuyến đường cầu vượt cắt qua
R.309||Ấn còi
R.310|abc|Hướng đi phải theo cho các xe chở hàng nguy hiểm
R.403|abcdefghk|Đường dành cho xe ô tô
R.404|abcdefghk|Hết đoạn đường dành cho xe ô tô
R.411||Hướng đi trên mỗi làn đường phải theo
R.412|abcdefgh|Làn đường dành riêng cho từng loại xe hoặc nhóm xe
R.412|ijklmnop|Kết thúc làn đường dành riêng cho từng loại xe hoặc nhóm xe
R.415||Biển gộp làn đường theo phương tiện
R.420||Bắt đầu khu đông dân cư
R.421||Hết khu đông dân cư`,
I:`I.401||Bắt đầu đường ưu tiên
I.402||Hết đoạn đường ưu tiên
I.405|abc|Đường cụt
I.406||Được ưu tiên qua đường hẹp
I.407|abc|Đường một chiều
I.408||Nơi đỗ xe
I.408a||Nơi đỗ xe một phần trên hè phố
I.409||Chỗ quay xe
I.410||Khu vực quay xe
I.413|abc|Làn đường dành cho ô tô khách
I.414|abcd|Chỉ hướng đường
I.415||Mũi tên chỉ hướng đi
I.416||Đường tránh
I.417|abc|Chỉ hướng đường phải đi cho từng loại xe
I.418||Lối đi ở những vị trí cấm rẽ
I.419|ab|Chỉ dẫn địa giới
I.422|ab|Di tích lịch sử
I.423|ab|Vị trí người đi bộ sang ngang
I.423c||Điểm bắt đầu đường đi bộ
I.424|ab|Cầu vượt qua đường cho người đi bộ
I.424|cd|Hầm chui qua đường cho người đi bộ
I.425||Bệnh viện
I.426||Trạm cấp cứu
I.427a||Trạm sửa chữa
I.427b||Công trình kiểm soát tải trọng xe
I.428|abc|Cửa hàng xăng dầu
I.429||Nơi rửa xe
I.430||Điện thoại
I.431||Trạm dừng nghỉ
I.432||Khách sạn
I.433a||Nơi nghỉ mát
I.433|bcd|Nơi cắm trại, nhà nghỉ lưu động
I.433e||Nhà trọ
I.434a||Bến xe buýt
I.434b||Bến xe tải
I.435||Bến xe điện
I.436||Trạm cảnh sát giao thông
I.437||Đường cao tốc
I.439||Tên cầu
I.440||Đoạn đường thi công
I.441|abc|Phía trước có công trường thi công
I.442||Chợ
I.443||Xe kéo rơ-moóc
I.444|abcdefghijklm|Chỉ dẫn địa điểm
I.445|abcdefgh|Mô tả tình trạng đường
I.446||Nơi đỗ xe dành cho người khuyết tật
I.447|abcd|Cầu vượt liên thông
I.448||Làn đường cứu nạn hay làn dừng xe khẩn cấp
I.449||Biển tên đường`,
S:`S.H,6||Ngoại lệ
S.G,7||Địa điểm cắm trại, địa điểm nhà trọ
S.G,9b||Chỉ dẫn tới điểm đỗ xe để sử dụng phương tiện công cộng
S.G,11a||Chỉ dẫn số lượng làn và hướng đi cho từng làn
S.G,12|ab|Chỉ dẫn làn đường không lưu thông
S.501||Phạm vi tác dụng của biển
S.502||Khoảng cách đến đối tượng báo hiệu
S.503|abcdef|Hướng tác dụng của biển
S.504||Làn đường
S.505a||Loại xe
S.505b||Loại xe hạn chế qua cầu
S.505c||Tải trọng trục hạn chế qua cầu
S.506|ab|Hướng đường ưu tiên
S.507||Hướng rẽ
S.508|ab|Biểu thị thời gian
S.509|ab|Thuyết minh biển chính
S.510|ab|Chú ý đường trơn có băng tuyết, Chú ý đường sắt`,
IE:`IE.450|ab|Sơ đồ, khoảng cách đến nút giao với đường dẫn vào cao tốc
IE.451|ab|Lối vào và khoảng cách đến lối vào cao tốc
IE.452||Bắt đầu đường cao tốc
IE.453|abc|Kết thúc đường cao tốc
IE.454|b|Khoảng cách đến lối ra phía trước
IE.455||Khoảng cách đến các lối ra tiếp theo
IE.456|abc|Trạm dừng nghỉ
IE.457|ab|Nơi đỗ xe trong trạm dừng nghỉ
IE.458||Khoảng cách đến các trạm dừng nghỉ tiếp theo
IE.459|ab|Khu tham quan, du lịch
IE.460||Cột kilômét
IE.461||Khu dịch vụ công cộng, giải trí
IE.462||Tần số trên sóng radio
IE.463|abc|Công trình kiểm soát tải trọng xe
IE.464|b|Địa điểm và phương hướng
IE.465||Địa điểm và khoảng cách
IE.466||Sơ đồ lối ra một chiều
IE.467|ab|Nhập làn
IE.468|abc|Chướng ngại vật phía trước
IE.469||Tiêu phản quang
IE.470||Số điện thoại khẩn cấp
IE.471||Giữ khoảng cách lái xe an toàn
IE.472|ab|Trạm thu phí
IE.473||Giảm tốc độ
IE.474||Lối ra đường cao tốc`};
const SIGNS=[];for(const [g,t] of Object.entries(CATALOG))for(const row of t.split('\n')){const [code,vs,name]=row.split('|');SIGNS.push({id:code+(vs?':'+vs:''),g,code,vars:vs.split('').filter(Boolean),name})}
const norm=s=>String(s).toLowerCase().replace(/[^a-z0-9]/g,'');

/* các hình vẽ sẵn, hệ tọa độ -50..50 */
const RED='#d71920',BLUE='#0b57a4',YEL='#ffd100',INK='#111';
function poly(g,pts,fill,stroke,lw){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.lineJoin='round';g.stroke()}}
function disc(g,x,y,r,fill){g.fillStyle=fill;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function stroke(g,pts,w,c){g.strokeStyle=c;g.lineWidth=w;g.lineCap='butt';g.lineJoin='round';g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()}
function arr(g,pts,w,c){stroke(g,pts,w,c);const a=pts[pts.length-2],b=pts[pts.length-1],t=Math.atan2(b[1]-a[1],b[0]-a[0]),k=w*1.15;g.save();g.translate(...b);g.rotate(t);poly(g,[[k*1.3,0],[-1,-k],[-1,k]],c);g.restore()}
function txt(g,t,x,y,size,c,maxW){g.fillStyle=c;g.font=`bold ${size}px system-ui,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y,maxW||80)}
const ring=g=>{disc(g,0,0,48,RED);disc(g,0,0,39,'#fff')};
const slash=g=>stroke(g,[[-29,-29],[29,29]],8,RED);
const blue=g=>{disc(g,0,0,48,'#fff');disc(g,0,0,46,BLUE)};
const tri=g=>poly(g,[[0,-44],[46,36],[-46,36]],YEL,RED,7);
const square=g=>{g.fillStyle='#fff';rr(g,-47,-47,94,94,5);g.fillStyle=BLUE;rr(g,-44,-44,88,88,4)};
function car(g,x,y,s,c){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=c;rr(g,-26,-2,52,20,6);poly(g,[[-19,0],[-13,-17],[13,-17],[19,0]],c);poly(g,[[-13,-3],[-9,-13],[9,-13],[13,-3]],'#fff');g.fillStyle=c;rr(g,-22,14,10,10,2);rr(g,12,14,10,10,2);disc(g,-17,7,4,'#fff');disc(g,17,7,4,'#fff');g.restore()}
function truck(g,c){g.fillStyle=c;rr(g,-29,-17,38,28,2);rr(g,12,-7,18,18,3);g.fillStyle='#fff';g.fillRect(19,-4,8,7);for(const x of [-18,19]){disc(g,x,14,7,c);disc(g,x,14,2.5,'#fff')}}
function bus(g,c){g.fillStyle=c;rr(g,-30,-18,60,31,6);g.fillStyle='#fff';for(let x=-24;x<20;x+=12)g.fillRect(x,-11,9,11);for(const x of [-17,17]){disc(g,x,14,7,c);disc(g,x,14,2.5,'#fff')}}
function bike(g,c,motor){for(const x of [-19,19]){g.strokeStyle=c;g.lineWidth=motor?6:3.5;g.beginPath();g.arc(x,11,11,0,7);g.stroke()}
 if(motor){poly(g,[[-22,1],[-4,-4],[3,3],[12,-8],[18,-6],[10,12],[-12,12]],c);stroke(g,[[19,11],[10,-17],[3,-17]],4,c)}
 else{stroke(g,[[-19,11],[-7,-8],[10,-8],[1,11],[-19,11]],3.5,c);stroke(g,[[19,11],[8,-16],[15,-17]],3.5,c);stroke(g,[[1,11],[-10,-14],[-4,-14]],3.5,c)}}
function man(g,x,y,s,c){g.save();g.translate(x,y);g.scale(s,s);disc(g,2,-21,6,c);g.lineCap='round';for(const p of [[[1,-13],[-2,5]],[[-2,5],[-11,22]],[[-2,5],[8,12],[10,23]],[[0,-10],[-11,2]],[[0,-10],[11,-1]]]){g.strokeStyle=c;g.lineWidth=6;g.lineJoin='round';g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()}g.restore()}
const A={S:g=>arr(g,[[0,24],[0,-14]],10,INK),L:g=>arr(g,[[14,24],[14,-6],[-10,-6]],9,INK),R:g=>arr(g,[[-14,24],[-14,-6],[10,-6]],9,INK),U:g=>arr(g,[[15,24],[15,-4],[13,-14],[2,-18],[-10,-14],[-13,-4],[-13,6]],8,INK)};
const banned=(g,list)=>{ring(g);for(const k of list){g.save();if(list.length>1){g.translate(k=='L'?-8:k=='R'?8:0,0);g.scale(.75,.9)}A[k](g);g.restore()}slash(g)};
const limit=(g,v)=>{ring(g);txt(g,v,0,2,String(v).length>2?30:42,INK,62)};
const endSign=g=>{disc(g,0,0,48,INK);disc(g,0,0,45,'#fff')};
const endBars=g=>{for(const d of [-8,0,8])stroke(g,[[-29+d,29+d],[29+d,-29+d]],3.2,INK)};
const twoCars=(g,heavy)=>{ring(g);car(g,17,0,.55,INK);if(heavy){g.save();g.translate(-17,0);g.scale(.52,.52);truck(g,RED);g.restore()}else car(g,-17,0,.55,RED)};
const warn=(g,f)=>{tri(g);g.save();g.translate(0,10);g.scale(.72,.72);f(g);g.restore()};
const arrowW=(g,pts)=>arr(g,pts,9,INK);
// khóa = mã + hậu tố; chỉ biển có trong bảng này mới có hình vẽ sẵn
const DRAW={
 p101:ring, p102:g=>{disc(g,0,0,48,RED);g.fillStyle='#fff';g.fillRect(-31,-8,62,16)},
 p103a:g=>{ring(g);car(g,0,-2,1,INK)}, p104:g=>{ring(g);bike(g,INK,true)}, p106a:g=>{ring(g);truck(g,INK)}, p107a:g=>{ring(g);bus(g,INK)},
 p110a:g=>{ring(g);bike(g,INK,false)}, p112:g=>{ring(g);man(g,0,0,1.15,INK)},
 p115:(g,v)=>limit(g,v), p121:(g,v)=>{ring(g);car(g,-17,-9,.5,INK);car(g,17,-9,.5,INK);txt(g,v,0,18,22,INK)},
 p117:(g,v)=>{ring(g);poly(g,[[-10,-38],[10,-38],[0,-25]],INK);poly(g,[[-10,38],[10,38],[0,25]],INK);txt(g,v,0,1,26,INK,64)},
 p118:(g,v)=>{ring(g);poly(g,[[-38,-10],[-38,10],[-25,0]],INK);poly(g,[[38,-10],[38,10],[25,0]],INK);txt(g,v,0,1,22,INK,46)},
 p123a:g=>banned(g,['L']), p123b:g=>banned(g,['R']), p124a:g=>banned(g,['U']), p136:g=>banned(g,['S']), p137:g=>banned(g,['L','R']), p138:g=>banned(g,['S','L']), p139:g=>banned(g,['S','R']),
 p125:g=>twoCars(g,false), p126:g=>twoCars(g,true), p127:(g,v)=>limit(g,v),
 p130:g=>{blue(g);disc(g,0,0,47,RED);disc(g,0,0,39,BLUE);stroke(g,[[-29,-29],[29,29]],8,RED);stroke(g,[[29,-29],[-29,29]],8,RED)},
 p131a:g=>{disc(g,0,0,48,RED);disc(g,0,0,39,BLUE);slash(g)},
 dp133:g=>{endSign(g);car(g,17,0,.55,'#999');car(g,-17,0,.55,'#999');endBars(g)}, dp134:(g,v)=>{endSign(g);txt(g,v,0,2,40,'#999',64);endBars(g)}, dp135:g=>{endSign(g);endBars(g)},
 r122:g=>{const p=[];for(let i=0;i<8;i++){const a=Math.PI/8+i*Math.PI/4;p.push([49*Math.cos(a),49*Math.sin(a)])}poly(g,p,RED,'#fff',3);txt(g,'STOP',0,2,29,'#fff',76)},
 r301a:g=>{blue(g);arr(g,[[0,30],[0,-14]],13,'#fff')},
 r303:g=>{blue(g);for(let i=0;i<3;i++){g.save();g.rotate(-i*2*Math.PI/3);const p=[];for(let a=1.55;a>=.05;a-=.25)p.push([24*Math.cos(a),24*Math.sin(a)]);arr(g,p,8,'#fff');g.restore()}},
 r306:(g,v)=>{blue(g);txt(g,v,0,2,42,'#fff',68)}, r307:(g,v)=>{blue(g);txt(g,v,0,2,42,'#fff',68);slash(g)},
 w201a:g=>warn(g,g=>arrowW(g,[[10,32],[10,6],[-14,-14]])), w201b:g=>warn(g,g=>arrowW(g,[[-10,32],[-10,6],[14,-14]])),
 w204:g=>warn(g,g=>{arr(g,[[-12,-16],[-12,20]],8,INK);arr(g,[[12,30],[12,-6]],8,INK)}),
 w205a:g=>warn(g,g=>{stroke(g,[[0,-26],[0,32]],10,INK);stroke(g,[[-27,10],[27,10]],10,INK)}),
 w207a:g=>warn(g,g=>{arr(g,[[0,32],[0,-16]],12,INK);stroke(g,[[-27,10],[27,10]],6,INK)}),
 w208:g=>poly(g,[[-46,-36],[46,-36],[0,44]],YEL,RED,8),
 w209:g=>warn(g,g=>{g.fillStyle=INK;rr(g,-11,-26,22,60,6);disc(g,0,-14,7,RED);disc(g,0,4,7,YEL);disc(g,0,22,7,'#13a552')}),
 w219:(g,v)=>{tri(g);poly(g,[[-27,0],[-27,29],[29,29]],INK);txt(g,v,12,6,15,INK,30)}, w220:(g,v)=>{tri(g);poly(g,[[27,0],[27,29],[-29,29]],INK);txt(g,v,-12,6,15,INK,30)},
 w221b:g=>warn(g,g=>{g.fillStyle=INK;g.beginPath();g.ellipse(0,24,24,17,0,Math.PI,2*Math.PI);g.fill();g.fillRect(-34,23,68,7)}),
 w224:g=>warn(g,g=>man(g,0,5,1.25,INK)), w225:g=>warn(g,g=>{man(g,-14,5,1.1,INK);man(g,17,13,.82,INK)}), w226:g=>warn(g,g=>{g.translate(0,8);bike(g,INK,false)}),
 w233:g=>warn(g,g=>{poly(g,[[-6,-24],[6,-24],[3,16],[-3,16]],INK);disc(g,0,28,6,INK)}),
 w245a:g=>{tri(g);txt(g,'ĐI CHẬM',0,19,13,INK,56)},
 i401:g=>{poly(g,[[0,-48],[48,0],[0,48],[-48,0]],'#fff',INK,2);poly(g,[[0,-33],[33,0],[0,33],[-33,0]],YEL,INK,2)},
 i402:g=>{DRAW.i401(g);endBars(g)},
 i408:g=>{square(g);txt(g,'P',0,3,68,'#fff')}
};
const DEFVAL={p115:'10t',p117:'3,5m',p118:'2,5m',p121:'8m',p127:'50',dp134:'50',r306:'30',r307:'30',w219:'10%',w220:'10%'};
const signDef=o=>SIGNS.find(s=>s.id==o.sid)||(S.custom||[]).find(s=>s.id==o.sid);
const signKey=(d,v)=>d.g=='X'?d.id:norm(d.code+(v||''));
const signCode=(d,v)=>d.code+(v||'');
const imgCache={};
function userImg(k){const src=S.signImg&&S.signImg[k];if(!src)return null;let i=imgCache[k];if(!i||i.dataset.src!==src){i=imgCache[k]=new Image();i.dataset.src=src;i.onload=()=>{thumbCache.clear();if(tab=='map')ui()};i.src=src}return i.complete&&i.naturalWidth?i:null}
const hasArt=k=>!!((S.signImg&&S.signImg[k])||DRAW[k]);
function paintSign(g,d,variant,value){const k=signKey(d,variant);
 if(S.signImg&&S.signImg[k]){const i=userImg(k);if(i){const s=96/Math.max(i.naturalWidth,i.naturalHeight);g.drawImage(i,-i.naturalWidth*s/2,-i.naturalHeight*s/2,i.naturalWidth*s,i.naturalHeight*s)}return}
 if(DRAW[k]){DRAW[k](g,value||DEFVAL[k]||'');return}
 // ô giữ chỗ: cố ý không giống biển thật
 g.fillStyle='#e4e6ea';rr(g,-47,-36,94,72,8);g.setLineDash([6,4]);g.strokeStyle='#666';g.lineWidth=2.5;g.strokeRect(-42,-31,84,62);g.setLineDash([]);txt(g,signCode(d,variant),0,-7,19,INK,78);txt(g,'chưa có hình',0,16,11,'#555',78)}
const thumbCache=new Map();
function thumb(d,v){const k=signKey(d,v);let u=thumbCache.get(k);if(u)return u;const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');g.translate(48,48);g.scale(.94,.94);paintSign(g,d,v,'');u=c.toDataURL();if(!(S.signImg&&S.signImg[k])||userImg(k))thumbCache.set(k,u);return u}
function drawSign(g,o){const d=signDef(o);if(!d)return;const s=+o.size||3.2;g.save();g.translate(o.x,o.y);g.fillStyle='#0004';g.beginPath();g.ellipse(.25,s*.72,s*.28,s*.1,0,0,7);g.fill();g.fillStyle='#777';g.fillRect(-.1,0,.2,s*.72);g.scale(s/100,s/100);paintSign(g,d,o.variant,o.value);
 if(o.plate){g.fillStyle=INK;rr(g,-50,76,100,30,3);g.fillStyle='#fff';rr(g,-48,78,96,26,2);txt(g,o.plate,0,92,17,INK,90)}g.restore()}

/* thư viện trong tab Map */
let signUI={g:'P',q:'',pick:null,variant:''};
const plain=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
function signList(){const q=plain(signUI.q.trim()),all=[...SIGNS,...(S.custom||[])];return all.filter(d=>q?plain(d.code+' '+d.name).includes(q)||(norm(q)&&norm(d.code).includes(norm(q))):d.g==signUI.g)}
function signGrid(){const L=signList();return L.map(d=>{const v=d.vars[0]||'';return`<button data-act="pick" data-v="${esc(d.id)}" class="sg ${signUI.pick==d.id?'on':''}" title="${esc(d.code+' '+d.name)}"><img src="${thumb(d,v)}" alt=""><b>${esc(d.code)}${d.vars.length?' ('+d.vars[0]+(d.vars.length>1?'–'+d.vars[d.vars.length-1]:'')+')':''}</b><span>${esc(d.name)}</span></button>`}).join('')||'<small>Không tìm thấy biển phù hợp.</small>'}
function signPanel(){let h=`<h4>Biển báo giao thông</h4><input type="search" id="sq" placeholder="Tìm theo mã hoặc tên, ví dụ: cam re trai" value="${esc(signUI.q)}" style="width:100%"><div class="row"><select id="sgrp" style="flex:1">${Object.entries(SIGN_GROUPS).map(([k,n])=>`<option value="${k}" ${signUI.g==k?'selected':''}>${n}</option>`).join('')}</select></div>`;
 const d=signDef({sid:signUI.pick});
 if(d){const k=signKey(d,signUI.variant);h+=`<div class="pick"><img src="${thumb(d,signUI.variant)}" alt=""><div><b>${esc(signCode(d,signUI.variant))}</b><br>${esc(d.name)}</div></div>`;
  if(d.vars.length)h+=`<label>Biến thể<select id="svar">${d.vars.map(v=>`<option ${v==signUI.variant?'selected':''}>${v}</option>`).join('')}</select></label>`;
  h+=`<small>${hasArt(k)?(S.signImg&&S.signImg[k]?'Đang dùng ảnh bạn nạp.':'Hình vẽ minh họa rút gọn.'):'Biển này chưa có hình. Hãy nạp ảnh chuẩn.'} ${tool=='sign'?'<b>Bấm lên map để đặt.</b>':''}</small><div class="row"><button data-act="signtool" class="${tool=='sign'?'on':''}">${tool=='sign'?'✓ Xong đặt biển':'📍 Đặt lên map'}</button><button data-act="img1">🖼 Nạp ảnh biển này</button>${S.signImg&&S.signImg[k]?'<button data-act="noimg">Bỏ ảnh</button>':''}${d.g=='X'?'<button data-act="delc" class="red">Xóa biển tự tạo</button>':''}</div>`}
 h+=`<div id="sgrid">${signGrid()}</div><div class="row"><button data-act="imgmany">📁 Nạp nhiều ảnh</button><button data-act="newsign">+ Tự tạo biển từ ảnh</button></div><small>Nạp nhiều ảnh: đặt tên file theo mã, ví dụ p103b.png, W.227.svg. Với biển có biến thể, tên file phải có chữ biến thể.</small><input type="file" id="simg" accept="image/*" hidden><input type="file" id="simgs" accept="image/*" multiple hidden><input type="file" id="snew" accept="image/*" hidden>`;return h}
function readImg(file){return new Promise((ok,no)=>{const fr=new FileReader();fr.onerror=no;fr.onload=()=>{const i=new Image();i.onerror=no;i.onload=()=>{const w=i.naturalWidth||256,h=i.naturalHeight||256,s=256/Math.max(w,h),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*s));c.height=Math.max(1,Math.round(h*s));c.getContext('2d').drawImage(i,0,0,c.width,c.height);ok(c.toDataURL('image/png'))};i.src=fr.result};fr.readAsDataURL(file)})}
function allKeys(){const set=new Set();for(const d of SIGNS)for(const v of d.vars.length?d.vars:[''])set.add(signKey(d,v));return set}
async function signFiles(id,files){const d=signDef({sid:signUI.pick});S.signImg=S.signImg||{};
 try{if(id=='simg'&&d&&files[0])S.signImg[signKey(d,signUI.variant)]=await readImg(files[0]);
  if(id=='simgs'){const K=allKeys();let ok=0;const miss=[];for(const f of files){const k=norm(f.name.replace(/\.[^.]*$/,''));if(!K.has(k)){miss.push(f.name);continue}try{S.signImg[k]=await readImg(f);ok++}catch(e){miss.push(f.name)}}say(`Đã nạp ${ok} ảnh`+(miss.length?`, bỏ qua ${miss.length}: ${miss.slice(0,3).join(', ')}`:''))}
  if(id=='snew'&&files[0]){const code=prompt('Mã biển (tùy chọn)','BIỂN');if(code===null)return;const name=prompt('Tên biển',files[0].name.replace(/\.[^.]*$/,''));if(name===null)return;const data=await readImg(files[0]),n={id:'x'+uid(),g:'X',code:code||'BIỂN',name,vars:[]};S.custom=S.custom||[];S.custom.push(n);S.signImg[n.id]=data;signUI={g:'X',q:'',pick:n.id,variant:''}}
 }catch(e){say('Không đọc được ảnh')}thumbCache.clear();save();ui()}
