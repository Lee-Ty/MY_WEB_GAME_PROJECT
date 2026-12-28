# lam.sh vN "va" "le" [loc]: sinh cảnh + nhà cây + soi
python $1.py || exit 1; cp canh.json tho.json
python chup_bo_cay.py tho.json n.png 1 1 canh.json; [ -n "$4" ] && python $1.py loc canh.json; bash soi.sh canh.json "$2" "$3"
