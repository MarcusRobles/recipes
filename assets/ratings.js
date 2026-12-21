// Shared ratings live in recipes.json. A star tapped on the page is kept on that device only.
const Ratings = {
  key: "recipe-ratings",
  all() { try { return JSON.parse(localStorage.getItem(this.key)) || {}; } catch { return {}; } },
  get(recipe) { const mine = this.all()[recipe.id]; return mine ?? recipe.rating ?? 0; },
  set(id, stars) {
    try { localStorage.setItem(this.key, JSON.stringify({ ...this.all(), [id]: stars })); return true; }
    catch { return false; }
  },
  text(n) { return "★".repeat(n) + "☆".repeat(5 - n); }
};
// The folder last open in this tab, so "All recipes" goes back to it.
const Folder = {
  get(other) { try { return sessionStorage.getItem("folder") ?? other; } catch { return other; } },
  set(id) { try { sessionStorage.setItem("folder", id); } catch {} }
};
const loadHub = path => fetch(path, { cache: "no-cache" }).then(r => { if (!r.ok) throw Error(r.status); return r.json(); });

// Fills a row with five star buttons. Call the returned function with a recipe to show its rating.
function starRow(row, note) {
  let recipe;
  const draw = () => {
    const n = Ratings.get(recipe);
    [...row.children].forEach((b, i) => { b.textContent = i < n ? "★" : "☆"; b.setAttribute("aria-pressed", i + 1 === n); });
  };
  for (let i = 1; i <= 5; i++) {
    const b = document.createElement("button");
    b.type = "button"; b.ariaLabel = i + (i > 1 ? " stars" : " star");
    b.onclick = () => {
      const n = Ratings.get(recipe) === i ? 0 : i; // tap the same star again to clear
      const ok = Ratings.set(recipe.id, n);
      draw();
      note.textContent = !ok ? "This browser would not save the rating." : n ? "Saved on this device." : "Rating cleared on this device.";
    };
    row.append(b);
  }
  return r => { recipe = r; draw(); };
}
// Our own photos: put the file in photos/ and add "photo": "photos/name.jpg" to the recipe in recipes.json.
// A placeholder also has "stock": "Pexels" (where it came from) or "stock": "drawing", which labels it.
function photo(src, name, stock) {
  const box = document.createElement("figure"), img = document.createElement("img");
  box.className = "photo"; img.src = src; img.alt = (stock === "drawing" ? "Drawing of " : stock ? "Stock photo of " : "Our ") + name;
  box.append(img);
  if (stock) {
    const label = document.createElement("figcaption");
    label.className = "note"; label.textContent = (stock === "drawing" ? "A drawing" : `Stock photo from ${stock}`) + ", until we make our own.";
    box.append(label);
  }
  return box;
}
