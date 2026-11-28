/* ==========================================================================
   RECIPES: to add one, copy any block below, paste it into the list, and edit.
   - category: any word; new categories appear in the Category menu automatically
   - color: optional card stripe color (any CSS color)
   - ingredients: [quantity, item] or [quantity, item, US measure]
       Baking: put the metric weight first (grams, ml) and the US cups / spoons /
       ounces as the third value, e.g. ["250 g", "plain flour", "2 cups"].
       Spoon measures like "1 tsp" need no third value.
   - steps: one string per step; give oven temps as "180°C (350°F)"
   - notes: optional list of short notes
   - check: optional; shows a "Needs a look" flag on the card (e.g. a step that was guessed)
   ========================================================================== */
const RECIPES = [
  /* Copy this template, remove the slash-star and star-slash around it, and fill it in:
  {
    title: "Recipe name",
    category: "Baking",            // a meal type from CATEGORIES below
    origin: "New England",         // a cuisine from ORIGINS below
    color: "#7C8C3A",              // optional card stripe color
    blurb: "One line about the dish.",
    prep: "20 min", cook: "1 hr", serves: 4,
    ingredients: [
      ["250 g", "plain flour", "2 cups"],
      ["113 g", "unsalted butter, softened", "½ cup (1 stick)"],
      ["240 ml", "whole milk", "1 cup"],
      ["1 tsp", "fine salt"],
    ],
    steps: [
      "First step.",
      "Second step.",
    ],
    notes: ["Optional handwritten-style note."],
    links: [
      { label: "Original recipe", url: "https://example.com/recipe" },
    ],
  },
  */
  {
    title: "Tender Whole Wheat Sandwich Bread",
    category: "Baking",
    color: "#A0703A",
    blurb: "A soft, honey-sweet whole wheat loaf made with lemon-soured milk and butter.",
    prep: "20 min active", cook: "35–40 min", serves: "1 loaf, 9 × 5 in (23 × 13 cm) pan",
    ingredients: [
      ["420 g", "whole wheat flour", "3½ cups"],
      ["240 g", "whole milk", "1 cup"],
      ["15 g", "lemon juice", "1 Tbsp"],
      ["85 g", "honey", "¼ cup"],
      ["56 g", "unsalted butter, melted", "4 Tbsp"],
      ["50 g", "egg", "1 large"],
      ["7 g", "fine salt", "1¼ tsp"],
      ["7 g", "yeast", "2¼ tsp"],
    ],
    steps: [
      "Acidify the milk: stir the lemon juice into the milk and rest 5 minutes.",
      "Activate the yeast (active dry only): warm the milk to 40–43°C (105–110°F). Stir in the yeast and 1 Tbsp of the honey. Rest 5–10 minutes until foamy.",
      "Mix the dough: combine the flour and salt. Add the milk mixture, the remaining honey, the butter and the egg. Mix until cohesive.",
      "Knead 8–10 minutes by hand (6–7 by mixer) until smooth and elastic.",
      "First rise: cover and let rise until doubled, 60–90 minutes.",
      "Shape: gently deflate, shape into a log and place seam-side down in a buttered pan.",
      "Second rise: let rise until the dough crowns 2.5–4 cm (1–1½ in) above the pan, 45–60 minutes.",
      "Bake at 175°C (350°F) for 35–40 minutes, until the inside reaches about 88°C (190°F).",
      "Finish: remove from the pan, brush with butter and cool completely before slicing.",
    ],
    notes: [
      "Total time is about 3 hours.",
      "Effective hydration is about 70–72%.",
      "Keeps 3–4 days wrapped at room temperature.",
      "Baker's %: flour 100, milk 57, lemon 3.5, honey 20, butter 13, egg 12, salt 1.7, yeast 1.7.",
    ],
    links: [],
  },
  {
    title: "Pumpkin Pie Spice",
    category: "Pantry",
    origin: "New England",
    color: "#C46A1F",
    blurb: "A homemade blend for pies, lattes, muffins and anything autumn.",
    prep: "5 min", cook: "none", serves: "about 6½ Tbsp",
    ingredients: [
      ["23 g", "ground cinnamon", "3 Tbsp"],
      ["4 g", "ground ginger", "2 tsp"],
      ["5 g", "ground nutmeg", "2 tsp"],
      ["3 g", "ground allspice", "1½ tsp"],
      ["3 g", "ground cloves", "1½ tsp"],
    ],
    steps: [
      "Whisk all the spices together until evenly mixed.",
      "Store in an airtight jar away from heat and light.",
    ],
    notes: ["Gram weights are approximate. For a small batch like this, the spoon measures are easier."],
    links: [
      { label: "Pumpkin pie spice at The Pioneer Woman", url: "https://www.thepioneerwoman.com/search/?q=pumpkin+pie+spice" },
    ],
  },
  {
    title: "Apple Cake",
    category: "Baking",
    origin: "German",
    color: "#8E9B3A",
    blurb: "A hazelnut cake layered with a cider-simmered apple filling, sweetened with monk fruit.",
    prep: "40 min", cook: "about 1 hr", serves: "one 26 cm (10 in) cake",
    check: "The handwritten card has no method, so Claude wrote the method and bake time; check them against how IVTreeFrost makes it.",
    ingredients: [
      ["1.5 kg", "apples, peeled, cored and sliced (filling)", "3⅓ lb"],
      ["245 g", "unsweetened apple sauce (filling)", "1 cup"],
      ["120 ml", "apple cider (filling)", "½ cup"],
      ["10 ml", "vanilla extract (filling)", "2 tsp"],
      ["14 g", "honey (filling)", "2 tsp"],
      ["375 g", "hazelnuts, finely ground (dough)", "about 2¾ cups whole"],
      ["250 g", "monk fruit + allulose granulated blend (dough)", "about 1¼ cups"],
      ["60 drops", "liquid monk fruit (dough)"],
      ["225 g", "butter, softened (dough)", "1 cup (2 sticks)"],
      ["2", "eggs (dough)"],
      ["2", "egg whites (dough)"],
      ["75 g", "whole wheat pastry flour (dough)", "about ¾ cup"],
    ],
    steps: [
      "Make the filling: simmer the apples with the apple sauce, cider, vanilla and honey, stirring now and then, until just tender and most of the liquid is gone, about 15 minutes. Cool.",
      "Heat the oven to 175°C (350°F). Butter and line a 26 cm (10 in) springform pan.",
      "Beat the butter with the granulated and liquid monk fruit until light. Beat in the 2 whole eggs one at a time.",
      "Stir in the ground hazelnuts and flour.",
      "Whip the 2 egg whites to soft peaks and fold them into the batter.",
      "Spread half the dough in the pan, spoon the apple filling over it, then dot and spread the rest of the dough on top.",
      "Bake 55–65 minutes, until golden and a skewer through the top layer comes out clean. Allulose browns faster than sugar, so if the top is dark by 40 minutes, lay foil loosely over it. Cool in the pan before releasing.",
    ],
    notes: [
      "Sweetened with monk fruit, honey and fruit only.",
      "Converted for diet (approved): original card had 75 g flour (type not given) and 250 g granulated monkfruit sweetener (blend not given).",
      "Use the allulose blend rather than the erythritol blend: a 2023 study linked erythritol to higher heart attack and stroke risk.",
    ],
    links: [],
  },
  {
    title: "Sweet and Tangy Glazed Salmon",
    category: "Mains",
    color: "#D0704F",
    blurb: "Salmon fillets with a quick maple, balsamic and soy glaze. A kids' cookbook favorite.",
    prep: "10 min", cook: "25 min", serves: 4,
    check: "The photo shows the ingredients and equipment but not the steps. Claude wrote the method, so check it against the book.",
    ingredients: [
      ["60 ml", "maple syrup", "¼ cup"],
      ["30 ml", "balsamic vinegar", "2 Tbsp"],
      ["30 ml", "soy sauce", "2 Tbsp"],
      ["15 ml", "lime juice, from 1 lime", "1 Tbsp"],
      ["2 cloves", "garlic, peeled and minced"],
      ["to taste", "salt and pepper"],
      ["4 × 170 g", "skin-on salmon fillets", "4 × 6 oz"],
      ["1", "lime, cut into wedges"],
    ],
    steps: [
      "In a medium saucepan, simmer the maple syrup, balsamic, soy sauce, lime juice and garlic over medium heat until thickened and reduced to about 60 ml (¼ cup), 5–7 minutes. Set aside.",
      "Pat the salmon dry and season both sides with salt and pepper.",
      "Heat a 30 cm (12 in) nonstick skillet over medium-high heat. Cook the salmon flesh-side down until browned, 4–6 minutes.",
      "Flip with tongs and a spatula, turn the heat to medium-low and cook until the center reaches 52°C (125°F) on an instant-read thermometer, 3–6 minutes.",
      "Move to a serving platter, brush or spoon the glaze over the top and tent with foil for 5 minutes.",
      "Serve with the lime wedges.",
    ],
    notes: [
      "Equipment: medium saucepan, 12-inch nonstick skillet, tongs, spatula, instant-read thermometer, serving platter, aluminum foil, rubber spatula, large spoon.",
      "“Simple to understand. Also, it was very delicious and even my picky brother liked it.” (Cohen, 10)",
    ],
    links: [],
  },
  {
    title: "Pumpkin Ravioli in Apple Sage Butter",
    category: "Mains",
    origin: "Italian",
    color: "#B8862E",
    blurb: "Homemade whole wheat ravioli with a spiced pumpkin and ricotta filling, tossed in brown butter with apple, sage and walnuts.",
    prep: "1 hr 15 min", cook: "15 min", serves: "4–6",
    check: "The method after the dough step was cut off in the photo, so Claude filled in the rest.",
    ingredients: [
      ["375 g", "whole wheat flour, finely milled (dough)", "about 3⅓ cups"],
      ["6 g", "salt (dough)", "1 tsp"],
      ["3", "large eggs (dough)"],
      ["15 ml", "olive oil (dough)", "1 Tbsp"],
      ["30–60 ml", "water (dough)", "2–4 Tbsp, as needed"],
      ["", "extra whole wheat flour for rolling"],
      ["245 g", "ricotta cheese (filling)", "1 cup"],
      ["180 g", "pumpkin puree (filling)", "¾ cup"],
      ["30 g", "Parmesan, grated (filling)", "⅓ cup"],
      ["1", "large egg (filling)"],
      ["½ tsp", "garlic powder (filling)"],
      ["½ tsp", "ground cinnamon (filling)"],
      ["½ tsp", "ground allspice (filling)"],
      ["22 ml", "maple syrup (filling)", "1½ Tbsp"],
      ["½ tsp", "cayenne (filling)"],
      ["1 tsp", "salt (filling)"],
      ["¼ tsp", "pepper (filling)"],
      ["", "non-stick cooking spray"],
      ["113 g", "butter (sauce)", "½ cup"],
      ["16–18", "fresh sage leaves, chopped or torn (sauce)"],
      ["1", "Gala or Honeycrisp apple, peeled, cored and diced (sauce)"],
      ["5 ml", "apple cider vinegar (sauce)", "1 tsp"],
      ["30 g", "walnuts, chopped (sauce)", "¼ cup"],
    ],
    steps: [
      "Make the dough: on a clean counter or large board, mix the flour and salt with a fork. Make a well in the middle, like a volcano.",
      "Add the eggs, olive oil and 2 Tbsp of the water to the well and lightly whisk the eggs, keeping them from breaking out of the walls. Gradually pull in flour until a shaggy dough forms.",
      "Knead 8–10 minutes until smooth. Whole wheat flour drinks more water, so add more a teaspoon at a time if the dough is dry or cracks. Wrap and rest at least 30 minutes; the rest softens the bran and makes rolling easier.",
      "Make the filling: stir together the ricotta, pumpkin, Parmesan, egg, spices, maple syrup, salt and pepper.",
      "Roll the dough very thin in batches. Spoon teaspoons of filling about 5 cm (2 in) apart, cover with a second sheet, press out the air around each mound and cut.",
      "Set the ravioli on a sheet sprayed with cooking spray. Cook in well-salted boiling water 4–5 minutes, until they float and the edges are tender.",
      "Make the sauce: melt the butter in a large skillet until it smells nutty. Add the sage and apple and cook 3–4 minutes. Stir in the vinegar and walnuts.",
      "Toss the drained ravioli in the sauce and serve.",
    ],
    notes: [
      "Original dough: 375 g (3 cups) all-purpose flour and 2 tsp water. Original filling: 2 Tbsp brown sugar.",
      "Whole wheat pasta dough is darker and nuttier, and tears more easily than white; roll it a touch thicker if it splits.",
      "If you prefer the original sweetener style, 2 Tbsp brown monk fruit + allulose blend can replace the maple syrup.",
    ],
    links: [],
  },
  {
    title: "Chícharos",
    category: "Soups",
    origin: "Cuban",
    color: "#6F8A3C",
    blurb: "Cuban split pea stew with beef chuck, garlic and tomato, made in the pressure cooker.",
    prep: "20 min", cook: "about 45 min", serves: "6–8",
    check: "The handwritten steps don't say when the split peas go in. Claude assumed they go in with the water.",
    ingredients: [
      ["about 2 lb", "beef chuck, cut in small cubes", "900 g"],
      ["6 cloves", "garlic, crushed"],
      ["½", "large onion, minced"],
      ["½", "bell pepper, chopped"],
      ["1 can", "tomato sauce", "8 oz / 227 g"],
      ["1 Tbsp", "salt"],
      ["to taste", "pepper"],
      ["1 lb", "chícharos (dried split peas), rinsed", "450 g"],
      ["", "cilantro, to finish"],
      ["", "oil, for sautéing"],
    ],
    steps: [
      "In the pressure cooker, heat some oil and sauté the garlic.",
      "Add the meat and brown it.",
      "Add the bell pepper and onion and sauté a little, then add the tomato sauce.",
      "Add the salt and pepper.",
      "Add the split peas, then water to about 2.5 cm (1 in) above the meat.",
      "Close the lid and bring to pressure over medium-high heat, until it whistles.",
      "Set a timer for 30 minutes. When it's done, turn off the heat and move the pot off the burner. Let the pressure come down before opening.",
      "Stir in cilantro to serve.",
    ],
    notes: ["Kept as the original recipe. Not adjusted for diet."],
    links: [],
  },
  {
    title: "Whole Wheat Conchas",
    category: "Baking",
    origin: "Mexican",
    color: "#C9973B",
    blurb: "Mexican sweet bread rolls with a crackly shell-patterned topping, made with whole wheat flour and sweetened with monk fruit.",
    prep: "40 min + 2–3 hr rising", cook: "18–20 min", serves: "17 conchas",
    check: "Translated from Spanish. The original lists only ingredients, so Claude wrote the method. The diet conversion is untested, so note how the first batch turns out.",
    ingredients: [
      ["500 g", "whole wheat flour (dough)", "about 4⅓ cups"],
      ["150 g", "monk fruit + allulose granulated blend (dough)", "¾ cup"],
      ["21 g", "honey (dough)", "1 Tbsp"],
      ["11 g", "yeast (dough)", "3½ tsp"],
      ["150–180 ml", "water, lukewarm (dough)", "⅔–¾ cup"],
      ["2", "eggs (dough)"],
      ["15 ml", "vanilla (dough)", "1 Tbsp"],
      ["½ Tbsp", "ground cinnamon (dough)", "1½ tsp"],
      ["1 pinch", "salt (dough)"],
      ["150 g", "unsalted butter, softened, or the original shortening or lard (topping)", "⅔ cup (1⅓ sticks)"],
      ["150 g", "powdered monk fruit + allulose blend (topping)", "about 1¼ cups"],
      ["150 g", "whole wheat flour (topping)", "about 1¼ cups"],
    ],
    steps: [
      "Stir the yeast and honey into 150 ml of the lukewarm water and let it foam, 5–10 minutes. Yeast can't feed on monk fruit or allulose, so the honey does that job.",
      "Mix the flour, sweetener, cinnamon and salt. Add the yeast mixture, eggs and vanilla.",
      "Knead about 10 minutes into a smooth, soft dough. Whole wheat drinks more water, so if it feels stiff, add the remaining water a tablespoon at a time.",
      "Cover and let rise until doubled, 1½–2 hours (whole wheat rises a little slower).",
      "Make the topping: mix the butter, powdered sweetener and flour into a smooth paste. If it's too soft to handle, chill it 15 minutes.",
      "Divide the dough into 17 balls (about 60 g each) and set on lined trays.",
      "Flatten a walnut-sized piece of topping into a thin disc for each roll, press it on top and score it in a shell pattern.",
      "Let rise until puffy, 45–60 minutes. Bake at 180°C (350°F) for 18–20 minutes, until the bottoms are golden. Allulose browns faster than sugar, so check at 15 minutes.",
    ],
    notes: [
      "“Al estilo chef Roger”: in Chef Roger's style.",
      "Original: 250 g all-purpose + 250 g whole wheat flour, 150 g sugar, 120 ml water; topping of 150 g shortening, lard or margarine, 150 g powdered sugar and 150 g all-purpose flour.",
      "Expect a denser roll than the original and a brown rather than white shell.",
    ],
    links: [],
  },
  {
    title: "Shortbread Cookies",
    category: "Baking",
    origin: "British & Irish",
    color: "#D8B25A",
    blurb: "Buttery, tender shortbread with cornstarch for a melt-in-your-mouth crumb.",
    prep: "15 min + 20 min chill", cook: "22 min", serves: null,
    ingredients: [
      ["227 g", "butter, salted, softened", "1 cup"],
      ["90 g", "confectioners' sugar", "¾ cup"],
      ["64 g", "cornstarch", "½ cup"],
      ["188 g", "all-purpose flour", "1½ cups"],
      ["10 ml", "vanilla extract", "2 tsp"],
    ],
    steps: [
      "Soften the butter and whip it.",
      "Add the sugar and whip until combined, then the vanilla.",
      "Add the dry ingredients.",
      "Mix until combined.",
      "Chill for 20 minutes.",
      "Shape.",
      "Bake at 150°C (300°F) for 22 minutes.",
    ],
    notes: ["IVTreeFrost's recipe as written. Not adjusted for diet."],
    links: [],
  },
];

/* Menu lists. Add or remove names here; they show in the dropdowns even before any recipe uses them. */
const CATEGORIES = ["Breakfast", "Appetizers", "Soups", "Mains", "Sides", "Baking", "Desserts", "Drinks", "Pantry"];
const ORIGINS = ["New England", "Southern (US)", "British & Irish", "Nordic", "Western European",
  "Portuguese & Spanish", "Italian", "French", "German", "Polish", "Greek", "Mexican", "Cuban",
  "Chinese", "Japanese", "Indian"];

/* ---------- page logic (no need to edit below) ---------- */
const SECTIONS = [
  { key: "ingredients", label: "Ingredients" },
  { key: "steps", label: "Method" },
  { key: "notes", label: "Notes" },
  { key: "links", label: "Links" },
];
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
let prefs = store.get("cookbook-prefs", { ingredients: true, steps: false, notes: false, links: false });
let category = "All", origin = "All";
const openRecipes = new Set(); // recipes whose title button is open; kept across searches and filters
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function sectionBody(r, key) {
  if (key === "ingredients")
    return `<ul class="ing">${r.ingredients.map(([q, i, us]) => `<li><span class="qty">${esc(q)}${us ? `<span class="us" title="US measure">${esc(us)}</span>` : ""}</span><span>${esc(i)}</span></li>`).join("")}</ul>`;
  if (key === "steps")
    return `<ol class="steps">${r.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>`;
  if (key === "links")
    return `<ul class="links">${r.links.filter(l => /^https?:\/\//i.test(l.url)).map(l =>
      `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label || l.url)} <span aria-hidden="true">↗</span></a><span class="host">${esc(host(l.url))}</span></li>`).join("")}</ul>`;
  return r.notes.map(n => `<p class="note">${esc(n)}</p>`).join('<div style="height:.5rem"></div>');
}

function card(r) {
  const drawers = SECTIONS.filter(s => (r[s.key] || []).length).map(s => `
    <details data-sec="${s.key}"${prefs[s.key] ? " open" : ""}>
      <summary><span>${s.label}<span class="n">${r[s.key].length}</span></span><span class="chev" aria-hidden="true">▾</span></summary>
      <div class="body">${sectionBody(r, s.key)}</div>
    </details>`).join("");
  const meta = [["Prep", r.prep], ["Cook", r.cook], ["Serves", r.serves]].filter(m => m[1] != null)
    .map(([k, v]) => `<span>${k} <b>${esc(v)}</b></span>`).join("");
  const id = esc(r.title);
  return `<details class="card" data-recipe="${id}" style="--c:${esc(r.color || "")}"${openRecipes.has(r.title) ? " open" : ""}>
    <summary class="title-btn"><span class="tb-text"><span class="cat">${[r.category, r.origin].filter(Boolean).map(esc).join(" · ")}</span><h2>${esc(r.title)}</h2></span>
      ${r.check ? `<span class="flag" title="Needs a look">!</span>` : ""}<span class="chev" aria-hidden="true">▾</span></summary>
    <div class="head">
      ${r.blurb ? `<p class="blurb">${esc(r.blurb)}</p>` : ""}
      ${r.check ? `<p class="check"><b>Needs a look:</b> ${esc(r.check)}</p>` : ""}<div class="meta">${meta}</div></div>
    <div class="drawers">${drawers}</div></details>`;
}

function render() {
  const q = document.getElementById("q").value.trim().toLowerCase();
  const list = RECIPES.filter(r => (category === "All" || r.category === category) &&
    (origin === "All" || r.origin === origin) &&
    (!q || [r.title, r.blurb, r.category, r.origin, ...(r.ingredients || []).map(i => i[1])].join(" ").toLowerCase().includes(q)));
  document.getElementById("grid").innerHTML = list.length ? list.map(card).join("")
    : RECIPES.length ? `<div class="empty">No recipes match. Try a different word, category or origin.</div>`
    : `<div class="empty first"><h3>The recipe box is empty</h3><p>IVTreeFrost's recipes will appear here as cards, sorted by meal and by origin. Each card gets Ingredients, Method, Notes and Links dropdowns, with Links pointing back to wherever the recipe came from.</p></div>`;
  document.getElementById("count").textContent = `${list.length} of ${RECIPES.length} recipes`;
}

function optList(all, current, attr) {
  const used = new Set(RECIPES.map(r => r[attr]));
  const extra = [...used].filter(c => c && !all.includes(c));
  return ["All", ...all, ...extra].map(c => {
    const n = c === "All" ? RECIPES.length : RECIPES.filter(r => r[attr] === c).length;
    return `<button class="opt" role="menuitemradio" type="button" data-v="${esc(c)}" aria-checked="${c === current}">${esc(c)}<span class="ct">${n}</span></button>`;
  }).join("");
}
function buildCategories() {
  document.getElementById("catMenu").innerHTML = optList(CATEGORIES, category, "category");
  document.getElementById("originMenu").innerHTML = optList(ORIGINS, origin, "origin");
}

function setupMenu(btnId, menuId) {
  const btn = document.getElementById(btnId), menu = document.getElementById(menuId);
  btn.addEventListener("click", e => {
    e.stopPropagation();
    const open = menu.hidden;
    document.querySelectorAll(".menu").forEach(m => m.hidden = true);
    document.querySelectorAll(".btn[aria-expanded]").forEach(b => b.setAttribute("aria-expanded", "false"));
    menu.hidden = !open; btn.setAttribute("aria-expanded", String(open));
  });
  menu.addEventListener("click", e => e.stopPropagation());
}
document.addEventListener("click", () => {
  document.querySelectorAll(".menu").forEach(m => m.hidden = true);
  document.querySelectorAll(".btn[aria-expanded]").forEach(b => b.setAttribute("aria-expanded", "false"));
});
document.addEventListener("keydown", e => { if (e.key === "Escape") document.body.click(); });

setupMenu("catBtn", "catMenu");
setupMenu("viewBtn", "viewMenu");
setupMenu("originBtn", "originMenu");

document.getElementById("catMenu").addEventListener("click", e => {
  const b = e.target.closest("[data-v]"); if (!b) return;
  category = b.dataset.v; document.getElementById("catLabel").textContent = category;
  buildCategories(); render(); document.body.click();
});
document.getElementById("originMenu").addEventListener("click", e => {
  const b = e.target.closest("[data-v]"); if (!b) return;
  origin = b.dataset.v; document.getElementById("originLabel").textContent = origin;
  buildCategories(); render(); document.body.click();
});

document.querySelectorAll("#viewMenu input[data-sec]").forEach(cb => {
  cb.checked = !!prefs[cb.dataset.sec];
  cb.addEventListener("change", () => {
    prefs[cb.dataset.sec] = cb.checked; store.set("cookbook-prefs", prefs);
    document.querySelectorAll(`details[data-sec="${cb.dataset.sec}"]`).forEach(d => d.open = cb.checked);
  });
});
document.getElementById("openAll").addEventListener("click", () => document.querySelectorAll("#grid details").forEach(d => d.open = true));
document.getElementById("closeAll").addEventListener("click", () => document.querySelectorAll("#grid details").forEach(d => d.open = false));
document.getElementById("q").addEventListener("input", render);
document.getElementById("grid").addEventListener("toggle", e => {
  const d = e.target; if (!d.matches || !d.matches("details.card")) return;
  d.open ? openRecipes.add(d.dataset.recipe) : openRecipes.delete(d.dataset.recipe);
}, true);

buildCategories();
render();
