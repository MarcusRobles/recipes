# Our recipes

A recipe site made to work with Safari's cooking view on Apple HomeView.

- `recipes.json` lists the folders, the recipes and the shared ratings (0 means not rated).
- Each recipe is one page in its folder, such as `cookies/chocolate-chip-cookies.html`.

To add a recipe, copy an existing recipe page into the right folder, change the title, the recipe data and `data-id`, then add a line for it to `recipes.json`.

Recipes in `cookbooks` start as names only, with the book they come from. They open in `book.html`, which has the rating and our own photo. Once a cookbook recipe has its own page in `cookbooks/`, add `"page": true` to it in `recipes.json` so the list opens that page.

To add our photo, put it in `photos/` and add `"photo": "photos/name.jpg"` to that recipe in `recipes.json`.
