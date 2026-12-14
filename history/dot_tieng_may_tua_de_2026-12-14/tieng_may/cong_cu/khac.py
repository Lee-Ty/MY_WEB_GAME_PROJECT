src=open('do.py',encoding='utf8').read().split('fig,ax')[0];exec(src)
B=[(60,120),(120,250),(250,500),(500,1000),(1000,2000),(2000,5000)]
def ph(y,sr):
    X=abs(np.fft.rfft(y*np.hanning(len(y))))**2*A(np.fft.rfftfreq(len(y),1/sr))**2;f=np.fft.rfftfreq(len(y),1/sr);t=X.sum();return [round(float(10*np.log10(X[(f>=a)&(f<b)].sum()/t+1e-9)),1) for a,b in B]
for k in range(1,6):
    x,sr=rd(f'may_{k}.wav');print(k,'deu100',ph(x[4*sr:14*sr],sr),'tang toc',ph(x[62*sr:65*sr],sr),'khong tai',ph(x[57*sr:61*sr],sr) if k<5 else '')
    e=np.array([np.sqrt((x[i:i+4800]**2).mean()) for i in range(sr*3,sr*15,4800)]);e=e/e.mean();ac=np.correlate(e-1,e-1,'full')[len(e)-1:];ac/=ac[0]
    print('   do to moi .1s: +-%.1f%%'%(e.std()*100),'lap manh nhat %.2f o %.1fs'%(ac[8:60].max(),(8+ac[8:60].argmax())*.1))
