# bỏ cây tự sinh che xe chính: python don_cay.py canh.json x0 x1 y0 y1
import sys, json
f=sys.argv[1]; x0,x1,y0,y1=map(float,sys.argv[2:6]); S=json.load(open(f,encoding='utf8')); n=len(S['objs'])
S['objs']=[o for o in S['objs'] if not(o['k']=='tree' and x0<=o['x']<=x1 and y0<=o['y']<=y1)]
json.dump(S,open(f,'w',encoding='utf8'),ensure_ascii=False); print('bỏ',n-len(S['objs']),'cây')
