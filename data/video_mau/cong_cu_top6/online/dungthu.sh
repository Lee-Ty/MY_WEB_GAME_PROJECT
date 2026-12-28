# dungthu.sh <thư mục>: dựng app thử từ mã nguồn trong repo (cần SABAN_ROOT). Sau đó đặt APP=<thư mục>/app.html
R=$SABAN_ROOT; B=$1; mkdir -p "$B"; cp $R/src/base/app_v5.html $R/src/build/patch.py $R/src/modules/*.js $R/data/video_mau/CAPTION_T{ONG_HOP,HAY_HIEU}.md "$B"/; cd "$B" && python3 patch.py | tail -1 && node --check combined.js
