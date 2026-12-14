src=open('do.py',encoding='utf8').read().split('fig,ax')[0];exec(src)
a,sr=rd('ra.wav');c,_=rd('canh.wav');m,_=rd('may_3.wav');r=lambda y:np.sqrt((y**2).mean())
for t0,t1 in ((13.2,15.4),(21.5,23.4),(28.8,31),(40.5,43),(48.2,51),(62.5,65),(67,70),(75,79.5)):
    f=lambda x:r(x[int(t0*sr):int(t1*sr)]);print(t0,t1,'video %.4f  cu %.4f  mau da chon %.4f'%(f(a),f(c),f(m)))
print('dinh',abs(a).max())
