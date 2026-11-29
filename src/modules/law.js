/* ---------- nội dung luật theo biển (tóm tắt, không phải nguyên văn QCVN 41:2024/BGTVT) ---------- */
// dòng bắt đầu bằng ~ : chỉ dựa trên tên biển, chưa tra được phần mô tả chi tiết
const LAWTEXT=`P.101|Cấm mọi phương tiện và người đi bộ đi lại cả hai chiều, trừ xe được ưu tiên.
P.102|Cấm xe cơ giới và xe thô sơ đi vào theo chiều đặt biển, trừ xe ưu tiên. Người đi bộ được đi trên vỉa hè hoặc lề đường.
P.103a|Cấm ô tô (kể cả xe ba bánh có thùng) đi vào. Không cấm xe máy hai bánh, xe gắn máy và xe ưu tiên.
P.103b|Cấm ô tô rẽ phải. Không áp dụng cho xe máy hai bánh, xe gắn máy và xe ưu tiên.
P.103c|Cấm ô tô rẽ trái. Không áp dụng cho xe máy hai bánh, xe gắn máy và xe ưu tiên.
P.104|Cấm xe máy đi vào, trừ xe ưu tiên. Không cấm người dắt xe.
P.105|Cấm ô tô và xe máy đi vào, trừ xe ưu tiên.
P.106a|Cấm ô tô tải, kể cả máy kéo và xe máy chuyên dùng, trừ xe ưu tiên.
P.106b|Cấm ô tô tải có khối lượng chuyên chở lớn hơn trị số trên biển (theo giấy kiểm định); áp dụng cả máy kéo, xe chuyên dùng.
P.106c|Cấm xe chở hàng nguy hiểm.
P.107|Cấm ô tô khách và ô tô tải, kể cả máy kéo và xe chuyên dùng, trừ xe ưu tiên.
P.107a|Cấm ô tô chở khách, không cấm xe buýt. Biển có thể ghi số chỗ để giới hạn loại xe bị cấm.
P.107b|Cấm xe taxi. Nếu chỉ cấm theo giờ thì có biển phụ ghi giờ.
P.108|Cấm xe cơ giới kéo rơ-moóc, trừ sơ-mi rơ-moóc và xe ưu tiên.
P.108a|Cấm xe sơ-mi rơ-moóc và xe kéo rơ-moóc, trừ xe ưu tiên.
P.109|Cấm máy kéo, gồm cả loại bánh hơi và bánh xích.
P.110a|Cấm xe đạp. Không cấm người dắt xe.
P.110b|Cấm xe đạp thồ. Không cấm người dắt xe.
P.111a|Cấm xe gắn máy. Không áp dụng cho xe đạp.
P.111|Cấm loại xe ba bánh thể hiện trên biển (loại có hoặc không có động cơ).
P.112|Cấm người đi bộ qua lại.
P.113|Cấm xe thô sơ do người kéo, đẩy. Không áp dụng cho xe nôi trẻ em và phương tiện chuyên dùng của người khuyết tật.
P.114|Cấm súc vật kéo xe hoặc thồ hàng, chở người đi qua.
P.115|Cấm xe có tổng trọng lượng (xe, người, hàng) vượt trị số trên biển, kể cả xe ưu tiên.
P.116|Cấm xe có tải trọng trên một trục vượt trị số trên biển, kể cả xe ưu tiên.
P.117|Cấm xe cao quá trị số trên biển (tính cả hàng), kể cả xe ưu tiên.
P.118|Cấm xe rộng quá trị số trên biển (tính cả hàng).
P.119|Cấm xe đơn chiếc dài quá trị số trên biển, kể cả xe ưu tiên.
P.120|Cấm đoàn xe kéo rơ-moóc, sơ-mi rơ-moóc (kể cả hàng) dài quá trị số trên biển.
P.121|Ô tô không được đi cách nhau ngắn hơn số mét ghi trên biển, kể cả xe ưu tiên.
P.123a|Cấm xe cơ giới và xe thô sơ rẽ trái, trừ xe ưu tiên. Biển KHÔNG cấm quay đầu.
P.123b|Cấm xe cơ giới và xe thô sơ rẽ phải, trừ xe ưu tiên. Biển không cấm quay đầu.
P.124a|Cấm mọi loại xe quay đầu (kiểu chữ U). Không cấm rẽ trái sang đường khác.
P.124b|Cấm ô tô và xe ba bánh có thùng quay đầu.
P.124c|Cấm mọi loại xe rẽ trái và quay đầu.
P.124d|Cấm mọi loại xe rẽ phải và quay đầu.
P.124e|Cấm ô tô rẽ trái và quay đầu.
P.124f|Cấm ô tô rẽ phải và quay đầu.
P.125|Cấm xe cơ giới vượt nhau, kể cả xe ưu tiên; vẫn được vượt xe máy hai bánh, xe gắn máy. Hết hiệu lực khi gặp DP.133 hoặc DP.135.
P.126|Cấm ô tô tải chở trên 3.500 kg vượt xe cơ giới khác; vẫn được vượt xe máy hai bánh, xe gắn máy. Không cấm xe khác vượt ô tô tải.
P.127|Cấm xe cơ giới chạy quá tốc độ (km/h) ghi trên biển, trừ xe ưu tiên. Người lái vẫn phải giảm tốc phù hợp thời tiết, mặt đường và giao thông thực tế.
P.127a|~Tốc độ tối đa cho phép áp dụng vào ban đêm theo trị số và khung giờ trên biển.
P.127b|~Biển ghép quy định tốc độ tối đa riêng cho từng làn đường.
P.127c|~Biển ghép quy định tốc độ tối đa theo loại phương tiện trên từng làn.
DP.127|~Hết đoạn áp dụng tốc độ tối đa theo biển ghép.
P.128|Cấm sử dụng còi. Phạm vi theo biển phụ S.501 hoặc đến biển DP.135.
P.129|Báo nơi đặt trạm kiểm tra; xe vận tải phải dừng để làm thủ tục kiểm tra.
P.130|Cấm xe cơ giới dừng và đỗ ở phía đường có biển, trừ xe ưu tiên. Hiệu lực từ vị trí biển đến nơi giao nhau hoặc vị trí quy định; cấm theo giờ thì có S.508.
P.131a|Cấm đỗ xe ở phía đường có biển. Phạm vi và thời gian áp dụng như biển P.130.
P.131b|Cấm đỗ xe vào ngày lẻ ở phía đường có biển.
P.131c|Cấm đỗ xe vào ngày chẵn ở phía đường có biển.
P.132|~Phải nhường đường cho xe cơ giới đi ngược chiều khi qua đoạn đường hẹp.
DP.133|Hết đoạn cấm vượt. Được vượt nếu đủ điều kiện vượt xe an toàn.
DP.134|Hết đoạn hạn chế tốc độ theo biển P.127; từ đây áp dụng tốc độ tối đa theo quy định chung.
DP.135|Hết tất cả lệnh cấm đặt trước đó (P.121 và P.125 đến P.131).
P.136|~Cấm đi thẳng.
P.137|~Cấm rẽ trái và rẽ phải.
P.138|~Cấm đi thẳng và rẽ trái.
P.139|~Cấm đi thẳng và rẽ phải.
P.140|~Cấm xe công nông và các loại xe tương tự.
R.122|Phải dừng trước biển hoặc vạch dừng, chỉ đi khi có tín hiệu cho phép. Không có tín hiệu thì chỉ đi khi không còn nguy cơ mất an toàn.
R.301a|Chỉ được đi thẳng.
R.301b|Chỉ được rẽ phải. Biển đặt sau nơi giao nhau, thường dùng cho đường một chiều.
R.301c|Chỉ được rẽ trái. Biển đặt sau nơi giao nhau, thường dùng cho đường một chiều.
R.301d|Chỉ được rẽ phải. Biển đặt trước nơi giao nhau.
R.301e|Chỉ được rẽ trái. Biển đặt trước nơi giao nhau.
R.301f|Chỉ được đi thẳng hoặc rẽ phải. Biển đặt trước nơi giao nhau.
R.301g|Chỉ được đi thẳng hoặc rẽ trái. Biển đặt trước nơi giao nhau.
R.301h|Chỉ được rẽ trái hoặc rẽ phải. Biển đặt sau nơi giao nhau.
R.302|Bắt buộc đi vòng chướng ngại vật theo hướng mũi tên.
R.303|Nơi giao nhau theo vòng xuyến: xe muốn đổi hướng phải chạy vòng quanh đảo theo chiều mũi tên.
R.304|~Đường dành cho xe thô sơ.
R.305|~Đường dành cho người đi bộ.
R.306|Xe cơ giới không được chạy chậm hơn trị số trên biển khi giao thông thuận lợi, an toàn. Xe không đạt được tốc độ này không được đi vào.
R.307|~Hết đoạn quy định tốc độ tối thiểu.
R.309|Xe phải bấm còi khi đến vị trí biển (đặt trước khúc ngoặt gấp, đèo dốc bị hạn chế tầm nhìn).
R.310|~Hướng đi bắt buộc đối với xe chở hàng nguy hiểm.
R.403|~Đường dành riêng cho loại phương tiện thể hiện trên biển.
R.404|~Hết đoạn đường dành cho loại phương tiện thể hiện trên biển.
R.412|Làn đường dành riêng cho loại xe thể hiện trên biển. Xe khác chỉ được chuyển vào khi đến gần nơi giao nhau theo quy định.
R.413|~Kết thúc làn đường dành riêng cho loại xe trên biển.
R.415a|Quy định số làn và loại xe được đi trên từng làn. Không áp dụng với xe chuyển làn để ra, vào hoặc dừng đỗ bên đường.
R.415b|Hết đoạn áp dụng quy định làn đường theo phương tiện.
R.420|Bắt đầu khu đông dân cư; quy định trong khu dân cư có hiệu lực đến biển R.421.
R.421|Hết khu đông dân cư.
R.E,9a|Bắt đầu khu vực cấm đỗ xe.
R.E,9b|Bắt đầu khu vực cấm đỗ xe theo giờ.
R.E,9c|Bắt đầu khu vực đỗ xe.
R.E,9d|Bắt đầu khu vực hạn chế tốc độ tối đa.
R.E,10a|Hết khu vực cấm đỗ xe.
R.E,10b|Hết khu vực cấm đỗ xe theo giờ.
R.E,10c|Hết khu vực đỗ xe.
R.E,10d|Hết khu vực hạn chế tốc độ.
R.E,11a|Đoạn đường hầm áp dụng quy tắc giao thông riêng cho hầm.
R.E,11b|Kết thúc đường hầm.
W.208|Báo sắp giao với đường ưu tiên: phải giảm tốc và nhường đường cho xe trên đường ưu tiên.
W.209|Báo trước nơi giao nhau có đèn tín hiệu. Giảm tốc, chú ý quan sát đèn.
W.224|Báo sắp đến đoạn có người đi bộ cắt ngang. Giảm tốc, sẵn sàng nhường đường.
W.225|Báo đoạn đường thường có trẻ em qua lại. Giảm tốc, chú ý quan sát.
W.233|Báo nguy hiểm khác không có biển riêng. Giảm tốc, thận trọng.
I.401|Bắt đầu đoạn đường ưu tiên.
I.402|Hết đoạn đường ưu tiên.
I.407|Đường một chiều: chỉ được đi theo chiều chỉ dẫn.
I.408|Nơi được phép đỗ xe.
I.423|Vị trí người đi bộ sang ngang. Xe phải chú ý nhường đường.
I.434a|Bến, điểm dừng xe buýt.
S.501|Nêu chiều dài đoạn đường mà biển chính có hiệu lực.
S.502|Nêu khoảng cách từ vị trí đặt biển đến đối tượng được báo phía trước.
S.503|Chỉ hướng tác dụng của biển chính (vuông góc hoặc song song với chiều đi).
S.504|Chỉ làn đường chịu hiệu lực của biển hoặc đèn tín hiệu.
S.505a|Chỉ loại xe chịu hiệu lực của biển chính.
S.505b|Chỉ loại xe tải và tổng trọng lượng cho phép khi qua cầu.
S.505c|Chỉ tải trọng trục tối đa cho phép theo từng loại trục khi qua cầu.
S.506a|Đặt dưới I.401 trên đường ưu tiên để chỉ hướng đường ưu tiên tại nút giao.
S.506b|Đặt dưới W.208 hoặc R.122 trên đường không ưu tiên để chỉ hướng đường ưu tiên.
S.507|Báo hướng rẽ tại chỗ rẽ nguy hiểm; không thay cho biển W.201, W.202.
S.508|Quy định thời gian biển chính có hiệu lực (giờ, ngày chẵn lẻ, thứ...).
S.509a|Bổ sung cho W.239: chiều cao an toàn khi đi dưới đường cáp điện.
S.509b|Thuyết minh thêm cho biển cấm đỗ, cấm dừng.
S.510|~Biển chú ý đặc biệt, theo nội dung ghi trên biển.
S.H,6|Nêu đối tượng không phải áp dụng biển cấm (ghi "Ngoại lệ").
S.G,7|Chỉ dẫn tới điểm cắm trại, nhà trọ.
S.G,9b|Chỉ dẫn tới điểm đỗ xe để chuyển sang phương tiện công cộng.
S.G,11a|Cho biết số làn và hướng đi của từng làn.
S.G,12|Chỉ làn đường không lưu thông.`;
const LAW={};for(const row of LAWTEXT.split('\n')){const i=row.indexOf('|');LAW[norm(row.slice(0,i))]=row.slice(i+1)}
// nhóm cảnh báo, chỉ dẫn: nội dung là ý nghĩa của biển, kèm cách xử lý chung
const LAW_NAMED=/^(W\.|I\.|IE\.)/;
function lawEntry(d,v){const k=signKey(d,v),mine=(S.lawEdit||{})[k];if(mine!=null&&mine!=='')return{text:mine,src:'edit'};
 if(d.g=='X')return{text:'',src:'none'};
 const hit=LAW[k]??LAW[norm(d.code)];
 if(hit!=null)return hit[0]=='~'?{text:hit.slice(1),src:'name'}:{text:hit,src:'ref'};
 const nm=vname(d,v).replace(/, (?=[A-ZĐ]).*/,'');
 if(d.g=='W')return{text:`Cảnh báo: ${nm.toLowerCase()}. Người lái cần giảm tốc, quan sát và sẵn sàng xử lý.`,src:'name'};
 if(d.g=='I'||d.g=='IE')return{text:`Biển chỉ dẫn: ${nm}.`,src:'name'};
 return{text:nm+'.',src:'name'}}
const LAWNOTE={ref:'Tóm tắt theo mô tả tra được của QCVN 41:2024 (không phải nguyên văn).',name:'⚠ Viết theo tên biển, chưa đối chiếu phần mô tả chi tiết.',edit:'Nội dung do bạn sửa.',none:'Chưa có nội dung. Hãy tự nhập.'};
