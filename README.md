# Our recipes

A recipe site made to work with Safari's cooking view on Apple HomeView.

- `recipes.json` lists the folders, the recipes and the shared ratings (0 means not rated).
- Each recipe is one page in its folder, such as `cookies/chocolate-chip-cookies.html`.

To add a recipe, copy an existing recipe page into the right folder, change the title, the recipe data and `data-id`, then add a line for it to `recipes.json`.

Each recipe in `cookbooks` also has a `"type"` in `recipes.json`, such as `"cookies"` or `"bars"`, so it shows in that folder too. To add a folder, add a line to `folders`.

Recipes in `cookbooks` start as names only, with the book they come from. They open in `book.html`, which has the rating and our own photo. Once a cookbook recipe has its own page in `cookbooks/`, add `"page": true` to it in `recipes.json` so the list opens that page.

To add our photo, run `python3 tools/add_photo.py PHOTO "Recipe Name"` and commit the result. It takes JPEG, PNG or iPhone HEIC files, removes the location, and puts the photo on the recipe page and in the list. Do not upload original phone photos to this repo: it is public, and originals can include where they were taken. Use our own photos, not the ones in the books. For a licensed stock placeholder, add its source at the end (`... PHOTO "Recipe Name" Pexels`) and the page labels it as a stock photo. For a drawing, use `drawing` as the source. Adding our own photo later replaces it and removes the label.

When you change a file in `assets/`, raise the `?v=` number after its name in every page, so browsers do not keep using the old copy.
