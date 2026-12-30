"""Optimize pre-wedding JPEG photos in public/images/ into mobile-ready WebP files.

- Keeps og-preview.jpg and khqr-aba.* untouched.
- If a photo is named hero.jpg, converts it to hero.webp.
- Otherwise uses the first JPEG alphabetically as hero.webp.
- Converts remaining JPEGs to gallery-01.webp, gallery-02.webp, etc.
- Moves original large JPEGs safely into raw-assets/original-photos/.
"""

from pathlib import Path
import shutil
from PIL import Image, ImageOps

ROOT_DIR = Path(__file__).resolve().parent.parent
IMG_DIR = ROOT_DIR / "public" / "images"
BACKUP_DIR = ROOT_DIR / "raw-assets" / "original-photos"
MAX_SIZE = (1600, 1600)
WEBP_QUALITY = 82
SKIP_STEMS = {"og-preview", "khqr-aba", "aba-qr", "monogram", "sketch-map"}


def optimize_one(src_path: Path, dst_path: Path) -> None:
    with Image.open(src_path) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
        im.thumbnail(MAX_SIZE, Image.LANCZOS)
        im.save(dst_path, "WEBP", quality=WEBP_QUALITY, method=6)


def main() -> None:
    if not IMG_DIR.exists():
        raise FileNotFoundError(f"Image directory not found: {IMG_DIR}")

    jpg_files = sorted(
        p for p in IMG_DIR.iterdir()
        if p.is_file()
        and p.suffix.lower() in {".jpg", ".jpeg"}
        and p.stem.lower() not in SKIP_STEMS
    )

    if not jpg_files:
        print("No new .jpg photos found in public/images/ to optimize.")
        return

    BACKUP_DIR.mkdir(parents=True, exist_ok=True)

    hero_candidates = [p for p in jpg_files if p.stem.lower() == "hero"]
    hero_file = hero_candidates[0] if hero_candidates else jpg_files[0]
    gallery_files = [p for p in jpg_files if p != hero_file]

    hero_out = IMG_DIR / "hero.webp"
    optimize_one(hero_file, hero_out)
    shutil.move(str(hero_file), str(BACKUP_DIR / hero_file.name))
    print(f"Hero:    {hero_file.name} -> {hero_out.name} ({hero_out.stat().st_size // 1024} KB)")

    for idx, src in enumerate(gallery_files, start=1):
        out_path = IMG_DIR / f"gallery-{idx:02d}.webp"
        optimize_one(src, out_path)
        shutil.move(str(src), str(BACKUP_DIR / src.name))
        print(f"Gallery: {src.name} -> {out_path.name} ({out_path.stat().st_size // 1024} KB)")

    print(f"\nDone! Optimized {len(jpg_files)} photo(s). Originals moved to raw-assets/original-photos/.")


if __name__ == "__main__":
    main()
