#!/bin/bash
# SPDX-License-Identifier: GPL-3.0-only
set -euo pipefail
cd "$(dirname "$0")/.."
dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
gcc -Wall -Werror -std=c11 tests/plate-screen.c -o "$dir/screen"
(cd "$dir" && ./screen)
gcc -O2 -DBOARD_SMK37=1 -DSMKTRON_SCENES=1 -Ifirmware/firmware/hal firmware/tests/smk_flash_test.c -o "$dir/flash"
"$dir/flash"
for config in 'pro install 0 0.3.0-ml1-pro' 'elite install-elite 1 0.3.0-elite1'; do
    read -r model path num prior <<< "$config"
    old=web/$path/firmware/smktron-$prior.fwsc
    new=web/$path/firmware/smktron-0.3.1-$model.fwsc
    python3 firmware/tests/smk_pkg_test.py "$new" "SMK-37 ${model^}_463"
    gcc -O2 -DBOARD_SMK37=1 -DT_MODEL="$num" firmware/tests/ota_test.c -o "$dir/ota"
    "$dir/ota" "$new"
    gcc -O2 -DBOARD_SMK37=1 -DT_MODEL="$num" firmware/tests/ldr_test.c -o "$dir/loader"
    "$dir/loader" "$old" "$new"
    "$dir/loader" "$new" "$old"
done
