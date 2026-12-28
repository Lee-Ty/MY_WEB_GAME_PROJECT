# soi.sh canh.json "va" "le" [APPSUF]: mọi phép kiểm chạy song song
f=$1
(python kiem_tra.py $f --va "$2" > k1 2>&1) & (python soat_le.py $f ${3:+--le "$3"} > k2 2>&1) & (python soat_dau.py $f > k3 2>&1) & (python nghe_canh.py $f | grep -v '^ ' > k4 2>&1) &
wait; cat k1 k2 k3 k4
