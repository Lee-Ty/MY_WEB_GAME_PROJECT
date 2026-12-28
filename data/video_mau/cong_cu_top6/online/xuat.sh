# xuat.sh vN [th]: xuất trọn MP4 trong d_vN rồi đo âm
cd ../d_$1 && python $([ -n "$2" ] && echo xuat_th.py || echo xuat_thu.py) canh.json ra.mp4 > x.log 2>&1; python do_am.py ra.mp4 >> x.log 2>&1; echo "== $1"; cat x.log
