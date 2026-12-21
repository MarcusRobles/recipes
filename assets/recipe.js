// Draws the visible page from the recipe data in <head>, so each recipe is written once.
{
  const r = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent);
  const id = document.body.dataset.id, folder = id.split("/")[0];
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

  let recipe = { id, rating: 0 };
  const draw = () => {
    const n = Ratings.get(recipe);
    [...$(".stars").children].forEach((b, i) => { b.textContent = i < n ? "★" : "☆"; b.setAttribute("aria-pressed", i + 1 === n); });
  };
  for (let i = 1; i <= 5; i++) {
    const b = document.createElement("button");
    b.type = "button"; b.ariaLabel = i + (i > 1 ? " stars" : " star");
    b.onclick = () => {
      const n = Ratings.get(recipe) === i ? 0 : i; // tap the same star again to clear
      const ok = Ratings.set(id, n);
      draw();
      $(".note").textContent = !ok ? "This browser would not save the rating." : n ? "Saved on this device." : "Rating cleared on this device.";
    };
    $(".stars").append(b);
  }
  draw();
  loadHub("../recipes.json").then(h => { recipe = h.recipes.find(x => x.id === id) || recipe; draw(); }).catch(() => {});
}
