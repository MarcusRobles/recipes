// Draws the visible page from the recipe data in <head>, so each recipe is written once.
{
  const r = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent);
  const id = document.body.dataset.id, folder = Folder.get(id.split("/")[0]);
  document.body.innerHTML = `<main>
    <a class="btn back" href="../#${folder}">‹ All recipes</a>
    <article><h1></h1><p class="about"></p><p class="meta"></p>
    <h2>Ingredients</h2><ul></ul><h2>Instructions</h2><ol></ol>
    <h2>Made it? Rate it</h2><div class="stars" role="group" aria-label="Rating"></div>
    <p class="note" role="status"></p></article></main>`;
  const $ = s => document.querySelector(s);
  const time = iso => {
    const m = /^PT(?:(\d+)H)?(?:(\d+)M)?$/.exec(iso || "");
    return m ? [m[1] && m[1] + " hr", m[2] && m[2] + " min"].filter(Boolean).join(" ") : "";
  };
  const fill = (el, items) => items.forEach(t => { const li = document.createElement("li"); li.textContent = t; el.append(li); });
  $("h1").textContent = r.name;
  $(".about").textContent = r.description || "";
  $(".meta").textContent = [r.recipeYield, ...[["Prep", r.prepTime], ["Cook", r.cookTime], ["Total", r.totalTime]]
    .map(([k, v]) => time(v) && `${k} ${time(v)}`)].filter(Boolean).join(" · ");
  fill($("article ul"), r.recipeIngredient);
  fill($("article ol"), r.recipeInstructions.map(s => s.text));

  const rate = starRow($(".stars"), $(".note"));
  rate({ id, rating: 0 });
  loadHub("../recipes.json").then(h => {
    const recipe = h.recipes.find(x => x.id === id);
    if (!recipe) return;
    rate(recipe);
    if (recipe.photo) $("h1").before(photo("../" + recipe.photo, r.name, recipe.stock));
  }).catch(() => {});
}
