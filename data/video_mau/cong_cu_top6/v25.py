"""Video 25 — Làn đường kết thúc: nhập làn theo tín hiệu và khoảng trống."""
from gen_common import *
from ky_thuat import *

L1, L2 = 1.75, 5.25
ROADS = [road('v1', 'v', 0, -240, 260, lanes=2, solid=0, lane='dash', center='none', median='large', medW=2, medStyle='concrete')]
OBJS = [obj('rail', -2.85, 10, 0, w=.5, len=500, post=2), obj('rail', 9.7, 100, 0, w=.5, len=320, post=2),
        obj('chevron', L2, -56, 0, w=3.0, w2=.35, len=76, style='slash'),
        obj('rail', L2, -108, 0, w=.65, len=22, post=2),
        obj('roadtext', L2, 18, 0, w=3.1, len=4, text='LÀN SẮP KẾT THÚC', size=.62),
        obj('roadtext', L2, -35, 0, w=3.1, len=4, text='NHẬP LÀN', size=.7)]
COL = ['#f2f3f5', '#7d8590', '#2f5fa8', '#22252b', '#c9a227', '#9aa3ad']
V=[]; T2=12.4; T3=25.7

def traffic(n,t0):
    return [veh(f'{n}_d', 'xe chiều ngược lại', 'truck', COL[1], t0, [P(-L1,-90,68),P(-L1,220,68)], keep=False),
            veh(f'{n}_f', 'xe chạy phía trước', 'car', COL[4], t0, [P(L2,210,70),P(L2,-210,70)], keep=False)]

# TH1: đánh lái cắt vào làn liền kề sát đầu xe khác.
V += traffic('l1',0)
V.append(veh('r1','TRƯỜNG HỢP 1: cắt ngang không xi nhan','car','#e8503a',0,
             [P(L2,145,72),P(L2,34,72),P(4.1,17,66),P(L1,-5,64),P(L1,-180,64)],main=True,keep=False,
             fx=[fx('talk',4.2,1.8,text='Làn sắp hết!',style='say',side='tr'),fx('horn',6.1,.9),fx('x',7.0,3.0)]))
V.append(veh('l1_side','xe đang đi đúng làn trong','car','#b3261e',0,[P(L1,118,70),P(L1,-180,70)],keep=False,
             skid='on',skidFrom=0,skidTo=0,brakeAt=6.2,brakeTo=0,fx=[fx('horn',6.1,.9)]))
P1=8.5

# TH2: có xi nhan nhưng ép vào khi khoảng cách chưa an toàn.
V += traffic('l2',T2)
V.append(veh('r2','TRƯỜNG HỢP 2: bật xi nhan rồi ép vào','car','#e8503a',T2,
             [P(L2,150,72),P(L2,35,72),P(L2,12,62,sig='L'),P(4.3,-4,56,sig='L'),P(L1,-180,56)],main=True,keep=False,
             fx=[fx('talk',T2+4.9,1.9,text='Tôi xi nhan rồi!',style='say',side='tr'),fx('horn',T2+6.1,.8),fx('x',T2+7.1,3.0)]))
V.append(veh('l2_side','xe bị ép phải phanh','car','#b3261e',T2,[P(L1,126,70),P(L1,-180,70)],keep=False,
             skid='on',skidFrom=0,skidTo=0,brakeAt=T2+6.1,brakeTo=0,fx=[fx('horn',T2+6.2,.8)]))
P2=T2+8.8

# TH3: báo sớm, chờ xe liền kề qua rồi chuyển làn từ từ.
V += traffic('l3',T3)
V.append(veh('l3_fast','xe làn trong đi qua trước','car','#2f5fa8',T3,[P(L1,158,76),P(L1,-190,76)],keep=False))
V.append(veh('r3','TRƯỜNG HỢP 3: xi nhan sớm, nhập làn khi an toàn','car','#e8503a',T3,
             [P(L2,175,65),P(L2,108,60,sig='L'),P(L2,76,48,sig='L'),P(L2,58,0,wait=1.0,sig='L'),
              P(4.3,42,34,sig='L'),P(L1,24,38,sig='L'),P(L1,-155,55)],main=True,keep=False,
             fx=[fx('look',T3+2.3,1.5,side='left'),fx('talk',T3+5.7,1.8,text='Đợi xe qua đã',style='think',side='tr'),fx('v',T3+10.0,3.0)]))
P3=T3+11.2; T4=P3+3.8; END=round(T4+6.2,1)
POPS=[pop('p1',P1,3.3,'chSai','✗ TRƯỜNG HỢP 1 SAI','Cắt ngang khi làn sắp hết','Xe ở làn liền kề phải phanh gấp để tránh va chạm.'),
      pop('p2',P2,3.3,'chSai','✗ TRƯỜNG HỢP 2 SAI','Có xi nhan vẫn chưa đủ','Báo hiệu không tạo quyền ép xe khác nhường; cần chờ khoảng cách an toàn.'),
      pop('p3',P3,3.5,'chDung','✓ TRƯỜNG HỢP 3 ĐÚNG','Báo sớm, chờ khe trống','Quan sát, giảm tốc và chỉ chuyển sang làn liền kề khi an toàn.'),
      pop('p4',T4+.4,5.5,'dark','LUẬT NÓI GÌ?','Chuyển làn an toàn','• Chỉ chuyển từng làn liền kề.\n• Báo hiệu trước và quan sát gương.\n• Chờ khoảng cách an toàn trước khi nhập làn.',law='Luật TTATGTĐB 2024 · Điều 13'+LAWNOTE)]
CUTS=[cut('c1',.35,'TRƯỜNG HỢP 1',clear=False),cut('c2',T2,'TRƯỜNG HỢP 2'),cut('c3',T3,'TRƯỜNG HỢP 3'),cut('c4',T4,'LUẬT NÓI GÌ?',clear=False)]
CUES=[cue(0,0,0,42,mode='follow',vid='r1'),cue(T2,0,0,42,mode='follow',vid='r2'),cue(T3,0,0,42,mode='follow',vid='r3')]
ZOOMS=[zoom('z1',1.0,2.0,L2,18,mag=1.6,caption='LÀN ĐƯỜNG ĐANG KẾT THÚC',color='#ffd21f',px=27,py=30,size=34),
       zoom('z2',T2+5.2,2.0,0,0,mag=1.8,caption='XI NHAN NHƯNG ÉP SÁT',color='#ff4d4f',px=73,py=34,size=32,target='r2'),
       zoom('z3',T3+4.0,2.0,0,0,mag=1.7,caption='CHỜ KHE TRỐNG',color='#2fd17a',px=73,py=34,size=34,target='r3')]
S=scene('LÀN SẮP HẾT, NHẬP LÀN SAO?', 'r1',ROADS,{},OBJS,V,POPS,CUTS,(T4+.6,[('TH 1',False),('TH 2',False),('TH 3',True)]),CUES,ZOOMS,END)
S['camera']['offY']=3;S['caseBar']={'on':True}
save(S,ROOT+'/data/video_mau/video25_lan_sap_ket_thuc.json')
print('video25',len(V),'xe; mốc',T2,T3,T4,END)
