#!/bin/sh
# 比對重建映像裡的檔案和線上版本的 SHA-256。用法：scripts/verify.sh <映像名稱>
set -eu
cd "$(dirname "$0")/.."
docker run --rm -i --entrypoint sh "$1" -c 'cd / && sha256sum -c -' < SHA256SUMS.zhtw8
