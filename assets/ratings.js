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
const loadHub = path => fetch(path, { cache: "no-cache" }).then(r => { if (!r.ok) throw Error(r.status); return r.json(); });
