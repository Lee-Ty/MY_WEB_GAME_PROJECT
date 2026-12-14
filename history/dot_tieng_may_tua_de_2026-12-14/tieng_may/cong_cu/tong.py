src=open('do.py',encoding='utf8').read().split('fig,ax')[0];exec(src)
c,sr=rd('canh.wav')
for k in NG:
    x,_=rd(f'may_{k}.wav');n=min(len(c),len(x));y=c[:n]+x[:n]*2;z=c[:n]+x[:n];print(k,'dinh tron 100%',round(abs(z).max(),2),'200%',round(abs(y).max(),2))
    for t in ((16,17.8),(34,35.5),(65.6,66.4)): print('   nho hon tieng khac (dB):',t,round(20*np.log10(aw(x[int(t[0]*sr):int(t[1]*sr)],sr)/aw(c[int(t[0]*sr):int(t[1]*sr)],sr)),1),end='')
    print()
