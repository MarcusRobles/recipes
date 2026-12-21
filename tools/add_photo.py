#!/usr/bin/env python3
"""Add our own photo to a recipe: python3 tools/add_photo.py PHOTO "Recipe Name"

For a licensed stock placeholder, add its source: ... PHOTO "Recipe Name" Pexels

Needs: pip install pillow pillow-heif
Turns the photo upright, shrinks it, removes location and camera details, and
saves photos/NAME.jpg plus a small copy for the list. Then it links the photo in
recipes.json and in the recipe page's data. Run it again to replace a photo.
"""
import io, json, re, sys
from pathlib import Path
from PIL import Image, ImageCms, ImageOps
from pillow_heif import register_heif_opener

SITE = "https://marcusrobles.github.io/recipes/"
ROOT = Path(__file__).resolve().parent.parent


def main(source, wanted, stock=None):
    register_heif_opener()
    plain = lambda s: s.casefold().replace("’", "'").strip()
    hub_file = ROOT / "recipes.json"
    text = hub_file.read_text()
    hits = [r for r in json.loads(text)["recipes"] if plain(wanted) in (plain(r["name"]), r["id"])]
    if len(hits) != 1:
        sys.exit(f"{len(hits)} recipes match {wanted!r}. Use the exact name or id.")
    rid = hits[0]["id"]
    photo = "photos/" + rid.replace("/", "-") + ".jpg"

    img = ImageOps.exif_transpose(Image.open(source))
    icc = img.info.get("icc_profile")
    img = img.convert("RGB")
    if icc:  # iPhone photos use a wider color range; convert so colors match everywhere
        img = ImageCms.profileToProfile(img, ImageCms.ImageCmsProfile(io.BytesIO(icc)), ImageCms.createProfile("sRGB"))
    clean = Image.new("RGB", img.size)
    clean.paste(img)  # pixels only: no location, date or camera details
    small = ImageOps.fit(clean, (240, 240))
    clean.thumbnail((1600, 1600))
    for im, path in ((clean, ROOT / photo), (small, ROOT / photo.replace("photos/", "photos/small/"))):
        path.parent.mkdir(parents=True, exist_ok=True)
        im.save(path, quality=82, progressive=True)

    lines = text.split("\n")
    n = next(i for i, l in enumerate(lines) if f'"id": "{rid}"' in l)
    line = re.sub(r'"(photo|stock)": "[^"]*", ', "", lines[n])
    label = f'"stock": {json.dumps(stock)}, ' if stock else ""  # our own photo clears the label
    lines[n] = line.replace('"rating":', f'"photo": "{photo}", {label}"rating":')
    new = "\n".join(lines)
    assert next(r for r in json.loads(new)["recipes"] if r["id"] == rid)["photo"] == photo
    hub_file.write_text(new)

    page = ROOT / (rid + ".html")
    if page.exists():
        html = page.read_text()
        def add(m):
            data = json.loads(m[2])
            data["image"] = [SITE + photo]
            return m[1] + json.dumps(data, indent=2, ensure_ascii=False) + "\n" + m[3]
        page.write_text(re.sub(r'(<script type="application/ld\+json">\n)(.*?)(</script>)', add, html, flags=re.S))
    print(f"Added {photo} to {hits[0]['name']}")


if __name__ == "__main__":
    if len(sys.argv) not in (3, 4):
        sys.exit(__doc__)
    main(*sys.argv[1:])
