import json
H=json.load(open('hoso.json'));h=json.dumps([[round(x[0],2),*x[1:]] for x in H],separators=(',',':'))
s=open('nghe_thu_goc.html',encoding='utf8').read().replace('/*MAY*/',open('tieng_may.js',encoding='utf8').read()).replace('/*HOSO*/',h)
open('nghe_thu.html','w',encoding='utf8',newline='\n').write(s);print(len(s))
