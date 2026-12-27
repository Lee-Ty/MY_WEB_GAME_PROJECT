# chup3.sh <script chụp> canh.json "g1" "g2" "g3": ba tiến trình song song, mỗi hàng một nhóm giây
c=$1; f=$2; shift 2; i=0; for g in "$@"; do i=$((i+1)); TW=${TW:-360} timeout 55 python $c $f p$i.png $g ${COT:-6} > p$i.txt 2>&1 & done; wait; cat p?.txt | sort | uniq -c | cut -c1-250
python - $i <<'P'
import sys; from PIL import Image
I=[Image.open(f'p{k+1}.png').convert('RGB') for k in range(int(sys.argv[1]))]; o=Image.new('RGB',(max(i.width for i in I),sum(i.height for i in I))); y=0
for i in I: o.paste(i,(0,y)); y+=i.height
o.save('a.png')
P
