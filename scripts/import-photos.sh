#!/bin/sh
# Copy vehicle photos into src/images, resized to 2048px with metadata (including GPS) removed.
# Usage: scripts/import-photos.sh [uploads-folder]   (macOS only: uses sips)
# Put new photos in the matching vehicle folder under the uploads folder, then run this again.
set -e
SRC="${1:-$HOME/Sites/vansspeedshop/public/wp-content/uploads/2026/12}"
DEST="$(cd "$(dirname "$0")/.." && pwd)/src/images"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

for dir in "$SRC"/*/; do
  name="$(basename "$dir")"
  mkdir -p "$DEST/$name"
  for file in "$dir"*.[Jj][Pp][Gg] "$dir"*.[Jj][Pp][Ee][Gg] "$dir"*.[Pp][Nn][Gg] "$dir"*.[Hh][Ee][Ii][Cc]; do
    [ -f "$file" ] || continue
    base="$(basename "$file")"
    out="$DEST/$name/${base%.*}.jpg"
    [ -f "$out" ] && continue
    # Apply any rotation flag before it is stripped
    case "$(sips -g orientation "$file" | awk '/orientation/{print $2}')" in
      3) turn=180 ;; 6) turn=90 ;; 8) turn=270 ;; *) turn=0 ;;
    esac
    # Going through BMP drops EXIF data
    sips -s format bmp -Z 2048 "$file" --out "$TMP/photo.bmp" >/dev/null
    [ "$turn" = 0 ] || sips -r "$turn" "$TMP/photo.bmp" >/dev/null
    sips -s format jpeg -s formatOptions 80 "$TMP/photo.bmp" --out "$out" >/dev/null
    echo "added $name/$(basename "$out")"
  done
done
