# chay.sh vN "va" "le" "bocay" "giây" cột [th]: chạy trong thư mục riêng d_vN, nhiều bài song song được
D=$(pwd)/../d_$1; mkdir -p $D; cp *.py *.sh $D/; cd $D; echo "$4" > bocay.json
{ python $1.py && cp canh.json tho.json && python chup_bo_cay.py tho.json n.png 1 1 canh.json; [ -f loc_$1 ] && python $1.py loc canh.json; bash soi.sh canh.json "$2" "$3"; TW=${TW:-280} python chup.py canh.json a.png $5 $6 $7; } > log 2>&1; echo "=== $1"; cat log
