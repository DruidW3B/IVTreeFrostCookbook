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
    title: "Maple Marshmallows",
    category: "Desserts",
    color: "#B5763A",
    blurb: "Fluffy homemade marshmallows sweetened with maple syrup and boosted with collagen peptides.",
    prep: "30 min + 3–5 hr setting", cook: "10 min", serves: "one 9 × 9 in (23 × 23 cm) pan",
    ingredients: [
      ["about 56 g", "gelatin powder", "6 Tbsp"],
      ["about 20 g", "collagen peptides", "2 scoops (about 4 Tbsp)"],
      ["480 ml", "water, divided (240 ml hot, 240 ml for the syrup)", "2 cups"],
      ["about 475 g", "maple syrup (or honey)", "1½ cups (360 ml)"],
      ["15 ml", "vanilla extract", "3 tsp"],
      ["", "tapioca starch, for dusting and coating"],
      ["", "coconut oil, for greasing"],
    ],
    steps: [
      "Grease a glass or ceramic dish with coconut oil and dust it with tapioca starch. A loaf pan gives large, thick marshmallows; a 9 × 9 in (23 × 23 cm) dish gives standard ones. Set aside.",
      "In a bowl, combine the gelatin, collagen peptides and 240 ml (1 cup) hot water. Whisk, then let sit 10 minutes.",
      "Put the remaining 240 ml (1 cup) water and the maple syrup in a medium saucepan. Bring to a boil over medium heat and keep boiling, stirring regularly, until thickened, 3–5 minutes.",
      "Reduce the heat to low and whisk in the gelatin mixture until well blended. Remove from the heat.",
      "Pour into the bowl of a stand mixer with the whisk attachment (or a heat-proof bowl with a hand mixer). Whisk, gradually increasing to medium-high, for 10 minutes.",
      "Add the vanilla and keep whisking until thick and ribbony, 10–15 minutes more.",
      "Pour into the prepared dish and spread evenly.",
      "Refrigerate 3–5 hours, until fully set.",
      "Sprinkle tapioca starch on a sheet of parchment, turn the marshmallows out onto it, dust all sides with more starch and cut into shapes.",
    ],
    notes: [
      "Keeps 2–3 days in an airtight container in the fridge.",
      "Corn starch or potato starch can be used instead of tapioca starch for dusting and coating.",
      "Gram weights are approximate conversions from the spoon and cup measures; collagen scoop sizes vary by brand.",
    ],
    links: [
      { label: "Earth Echo Foods (source; exact recipe page not linked)", url: "https://earthechofoods.com" },
    ],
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
  /* ---------- Maine heritage recipes: kept as written, not adjusted for diet ---------- */
  {
    title: "Broiled State of Maine Lobster",
    category: "Mains",
    origin: "Maine",
    color: "#A8402F",
    blurb: "Split live lobsters filled with a buttery cracker-crumb dressing and broiled. One lobster for each person.",
    prep: "20 min", cook: "14–18 min", serves: 4,
    ingredients: [
      ["4", "live lobsters, about 2 lb (900 g) each"],
      ["1½ cups", "cracker crumbs or cracker meal", "about 135 g"],
      ["½ tsp", "salt"],
      ["2 Tbsp", "Worcestershire sauce", "30 ml"],
      ["4 Tbsp", "butter, melted, plus more to serve", "57 g"],
    ],
    steps: [
      "Split the lobsters with a sharp pointed knife: cross the large claws and hold them firmly with your left hand. Make a deep cut at the mouth end and draw the knife quickly through the whole length of the body and tail.",
      "Open each lobster flat. Remove the intestinal vein, stomach and liver. Crack the claws.",
      "Make the dressing: mix the cracker crumbs and salt, moistened with the Worcestershire sauce and melted butter.",
      "Spread the dressing generously in the cavity where the liver and stomach were. Cut off 4 of the small claws from each lobster and press them into the dressing.",
      "Place on a buttered broiler pan and broil 8–10 minutes flesh-side up, then turn and broil 6–8 minutes shell-side up.",
      "Serve with melted butter.",
    ],
    notes: [
      "From The State of Maine's Best Seafood Recipes (1945), page 8.",
      "Kept as written. Not adjusted for diet.",
    ],
    links: [],
  },
  {
    title: "Wartime Lobster Newburg",
    category: "Mains",
    origin: "Maine",
    color: "#B4532F",
    blurb: "Lobster simmered briefly in butter, then finished in a creamy evaporated-milk sauce with sherry. Served over toast points or in patty shells.",
    prep: "10 min", cook: "15 min", serves: 4,
    ingredients: [
      ["4 Tbsp", "butter, or part butter and margarine", "57 g"],
      ["½ cup", "boiling water", "120 ml"],
      ["2 cups", "fresh or canned lobster meat, in generous pieces", "about 300 g"],
      ["3 Tbsp", "flour", "about 25 g"],
      ["to taste", "salt and red pepper"],
      ["1 dash", "nutmeg"],
      ["1 can", "evaporated milk", "12 oz / 354 ml"],
      ["¼–½ cup", "sherry", "60–120 ml"],
      ["", "toast points or homemade patty shells, to serve"],
    ],
    steps: [
      "Use a large iron or aluminum skillet (the book calls it a spider). Put in the butter and water and bring to a boil.",
      "Add the lobster meat and simmer about 3 minutes, no longer, or it will toughen.",
      "Sprinkle the flour over and cook just enough to lose the raw taste, without letting it turn mushy.",
      "Add the seasoning, then the evaporated milk. Stir steadily until the mixture thickens.",
      "Stir in the sherry and mix well.",
      "Pour over toast points or into patty shells waiting on a hot serving dish.",
    ],
    notes: [
      "From The State of Maine's Best Seafood Recipes (1945), page 8.",
      "Wartime cans of evaporated milk were often 14½ oz (410 ml); today's standard can is 12 oz.",
      "Kept as written. Not adjusted for diet.",
    ],
    links: [],
  },
  {
    title: "Steamed Graham Pudding",
    category: "Desserts",
    origin: "Maine",
    color: "#6B4A2E",
    blurb: "An old-fashioned molasses and graham flour pudding with raisins, steamed for hours and served hot.",
    prep: "15 min", cook: "2½ hr steaming", serves: "6–8",
    ingredients: [
      ["150 g", "raisins", "1 cup"],
      ["125 g", "sifted white flour", "1 cup"],
      ["120 g", "graham flour", "1 cup"],
      ["1 tsp", "salt"],
      ["¾ tsp", "baking soda"],
      ["340 g", "molasses", "1 cup"],
      ["240 ml", "sour milk (or 240 ml milk plus 15 ml vinegar)", "1 cup (or 1 cup milk + 1 Tbsp vinegar)"],
      ["1", "egg, beaten"],
    ],
    steps: [
      "Toss the raisins with half the white flour.",
      "Mix the remaining white flour with the other dry ingredients.",
      "Add the molasses, milk and egg and beat thoroughly. Stir in the raisins.",
      "Fill a greased pudding mold two-thirds full and steam 2½ hours.",
      "Serve hot with any pudding sauce or whipped cream.",
    ],
    notes: [
      "Ruth A. Gilbert, in Cooking Favorites of Pleasant Valley Grange, West Bethel, Maine (mid-1900s).",
      "Dates, currants, nuts or coconut can replace the raisins.",
      "The Blueberry Pudding Sauces in this cookbook were made for puddings like this one.",
      "Kept as written. Not adjusted for diet.",
    ],
    links: [],
  },
  {
    title: "Soft Gingerbread",
    category: "Baking",
    origin: "Maine",
    color: "#8A5A2B",
    blurb: "A dark, moist molasses gingerbread from a Grange cookbook, finished with a cup of hot water.",
    prep: "15 min", cook: "about 1 hr", serves: "one 23 cm (9 in) square cake",
    check: "The original gives no pan size and just says “Spice.” Claude suggested a 23 cm (9 in) square pan and typical gingerbread spices; adjust to taste.",
    ingredients: [
      ["340 g", "molasses", "1 cup"],
      ["100 g", "sugar", "½ cup"],
      ["95 g", "shortening", "½ cup"],
      ["1", "egg"],
      ["1 tsp", "baking soda"],
      ["", "spice (for example 2 tsp ground ginger and 1 tsp cinnamon)"],
      ["315 g", "flour", "2½ cups"],
      ["240 ml", "hot water", "1 cup"],
    ],
    steps: [
      "Heat the oven to 175°C (350°F) and grease the pan.",
      "Beat the molasses, sugar, shortening, egg, soda, spice and flour together until smooth.",
      "Pour the hot water over the batter and stir it in.",
      "Pour into the pan and bake about 1 hour, until a skewer comes out clean.",
    ],
    notes: [
      "Lena Gilbert, in Cooking Favorites of Pleasant Valley Grange, West Bethel, Maine (mid-1900s).",
      "Kept as written. Not adjusted for diet.",
    ],
    links: [],
  },
  {
    title: "Whoopie Pies",
    category: "Baking",
    origin: "Maine",
    color: "#4A2E24",
    blurb: "Maine's official state treat: soft chocolate cakes sandwiched around an easy no-cook filling.",
    prep: "30 min", cook: "12–15 min", serves: "12–18 whoopie pies",
    ingredients: [
      ["95 g", "soft shortening (cakes)", "½ cup"],
      ["200 g", "sugar (cakes)", "1 cup"],
      ["about 35 g", "cocoa (cakes)", "5 heaping Tbsp"],
      ["2", "eggs, separated (cakes; save the whites for the filling)"],
      ["180 ml", "milk (cakes)", "¾ cup"],
      ["1 tsp", "vanilla (cakes)"],
      ["250 g", "flour (cakes)", "2 cups"],
      ["1 tsp", "baking powder (cakes)"],
      ["½ tsp", "salt (cakes)"],
      ["½ tsp", "baking soda (cakes)"],
      ["95 g", "shortening (filling)", "½ cup"],
      ["240 g", "confectioners' sugar (filling)", "2 cups"],
      ["2", "egg whites (filling)"],
      ["1 tsp", "vanilla (filling)"],
    ],
    steps: [
      "Heat the oven to 190°C (375°F) and grease baking sheets.",
      "Mix the shortening, sugar, egg yolks and cocoa thoroughly.",
      "Blend the flour, baking powder, salt and soda.",
      "Stir the dry ingredients into the cocoa mixture, alternating with the milk and vanilla.",
      "Drop by spoonfuls onto the sheets and bake 12–15 minutes. Cool.",
      "Make the filling: beat all the filling ingredients together until fluffy, about 5 minutes.",
      "Spread filling on the flat side of half the cakes and top with the rest.",
    ],
    notes: [
      "Lynwood “Pete” Wheeler, in Cooking Favorites of Pleasant Valley Grange, West Bethel, Maine (mid-1900s).",
      "The filling uses raw egg whites. Pasteurized egg whites are a safer swap.",
      "Kept as written. Not adjusted for diet.",
    ],
    links: [],
  },
  {
    title: "Oatmeal Rolls",
    category: "Breakfast",
    origin: "Maine",
    color: "#9C7A4A",
    blurb: "Oats soaked overnight in sour milk, then baked in a hot gem (muffin) pan for breakfast or dinner.",
    prep: "10 min + overnight soak", cook: "20–25 min", serves: "about 12",
    check: "The original says only “bake in hot gem pan.” Claude suggested 200°C (400°F) for 20–25 minutes in a heated, greased muffin tin.",
    ingredients: [
      ["180 g", "oatmeal (rolled oats)", "2 cups"],
      ["480 ml", "sour milk", "2 cups"],
      ["1", "egg"],
      ["1 tsp", "baking soda"],
      ["½ tsp", "salt"],
      ["1 Tbsp", "sugar"],
      ["125 g", "flour", "1 cup"],
    ],
    steps: [
      "Soak the oats in the sour milk: overnight if the rolls are for breakfast, or from morning if they're for dinner.",
      "Before baking, beat in the egg well.",
      "Add the soda, salt, sugar and flour.",
      "Spoon into a hot, greased gem (muffin) pan and bake at 200°C (400°F) for 20–25 minutes.",
    ],
    notes: [
      "Mellie Fernald, Purity No. 56, in the Maine Rebekahs Cook Book (mid-1900s), page 17.",
      "Kept as written. Not adjusted for diet.",
    ],
    links: [],
  },
  {
    title: "Parker House Rolls",
    category: "Baking",
    origin: "Maine",
    color: "#C08A4A",
    blurb: "Classic buttery yeast rolls, cut small and dipped in butter. A past cook wrote “Very good results” in the margin.",
    prep: "30 min + 2 rises", cook: "about 30 min", serves: "about 2 dozen",
    ingredients: [
      ["240 ml", "warm water", "1 cup"],
      ["1 cake", "yeast (17 g fresh, or 7 g / 2¼ tsp active dry)"],
      ["50 g", "sugar", "¼ cup"],
      ["57 g", "butter, plus more for greasing and dipping", "¼ cup"],
      ["1 tsp", "salt"],
      ["1", "egg, well beaten"],
      ["445 g", "bread flour", "3½ cups"],
    ],
    steps: [
      "Mix the warm water, yeast and sugar and let sit until the yeast dissolves.",
      "Add the butter, salt and beaten egg.",
      "Sift in the bread flour, kneading in the last 60 g (½ cup).",
      "Grease with butter and let rise until doubled.",
      "Knead it down once and let rise again.",
      "Turn onto a floured board, roll about 2.5 cm (1 in) thick and cut with a small cutter. Dip in butter and place in the pan.",
      "Let rise until doubled and bake about 30 minutes at 220°C (425°F).",
    ],
    notes: [
      "Leona Moulton, Sterling No. 95, in the Maine Rebekahs Cook Book (mid-1900s), page 17. The original names Pillsbury's Best bread flour.",
      "Handwritten in the margin: “Very good results.”",
      "Kept as written. Not adjusted for diet.",
    ],
    links: [],
  },
  {
    title: "Quick Parker House Rolls",
    category: "Baking",
    origin: "Maine",
    color: "#B8803F",
    blurb: "A faster Parker House roll: one short rise, rolled thick, brushed with butter and folded.",
    prep: "20 min + 45 min rising", cook: "15–20 min", serves: "about 18",
    check: "Only ½ cup milk for 3–4 cups flour looks too dry and may be a misprint. Add warm water a little at a time until the dough is soft. The oven says only “moderate”; Claude suggested 190°C (375°F) for 15–20 minutes.",
    ingredients: [
      ["120 ml", "sweet (regular) milk, scalded", "½ cup"],
      ["2 tsp", "shortening, melted"],
      ["1 tsp", "salt"],
      ["3 tsp", "sugar"],
      ["2 cakes", "yeast (34 g fresh, or 14 g / 4½ tsp active dry)"],
      ["375–500 g", "sifted flour", "3–4 cups"],
      ["", "melted butter, for brushing"],
    ],
    steps: [
      "Scald the milk, then let it cool to lukewarm.",
      "Add the shortening, salt, sugar and yeast, then the flour.",
      "Let rise 15 minutes.",
      "Roll out 2.5 cm (1 in) thick and cut like biscuits.",
      "Brush with melted butter and fold one half over the other.",
      "Place in a buttered baking tin, not crowded. Let rise 30 minutes.",
      "Bake in a moderate oven, about 190°C (375°F), for 15–20 minutes.",
    ],
    notes: [
      "Bernice Spearrin, Sunset No. 64, in the Maine Rebekahs Cook Book (mid-1900s), page 17.",
      "Kept as written. Not adjusted for diet.",
    ],
    links: [],
  },
  {
    title: "Quick Yeast Rolls",
    category: "Baking",
    origin: "Maine",
    color: "#A9773C",
    blurb: "Soft milk-and-lard dinner rolls with two short rises, cut out like Parker House rolls.",
    prep: "20 min + 50 min rising", cook: "10–15 min", serves: "about 2 dozen",
    check: "The original gives no oven temperature. Claude suggested 200°C (400°F). It also doesn't say when the yeast goes in; Claude added it with the milk.",
    ingredients: [
      ["300 ml", "milk", "1¼ cups"],
      ["2 tsp", "lard"],
      ["1 tsp", "salt (level)"],
      ["2 heaping Tbsp", "sugar", "about 30 g"],
      ["2 cakes", "yeast (34 g fresh, or 14 g / 4½ tsp active dry)"],
      ["60 ml", "lukewarm water, for the yeast", "¼ cup"],
      ["500 g", "flour", "4 cups"],
    ],
    steps: [
      "Dissolve the yeast in the lukewarm water.",
      "Heat the milk and lard until the lard melts, then let cool to lukewarm.",
      "Sift the salt and sugar into the flour. Mix in the milk and yeast to make a soft dough.",
      "Let rise 15 minutes.",
      "Roll out on a board and cut as for Parker House rolls.",
      "Let rise 35 minutes, then bake at 200°C (400°F) for 10–15 minutes.",
    ],
    notes: [
      "Rena J. Harriman, Norombega No. 135, in the Maine Rebekahs Cook Book (mid-1900s), page 17.",
      "Kept as written. Not adjusted for diet.",
    ],
    links: [],
  },
  {
    title: "Raised Rolls",
    category: "Baking",
    origin: "Maine",
    color: "#B98B55",
    blurb: "A simple, soft roll dough made with boiling water and scalded milk.",
    prep: "20 min + 2 rises", cook: "15–20 min", serves: "about 2 dozen",
    check: "The original says only “add flour” and “bake.” Claude suggested about 625–750 g (5–6 cups) flour, enough for a soft dough, and 190°C (375°F) for 15–20 minutes.",
    ingredients: [
      ["240 ml", "boiling water", "1 cup"],
      ["240 ml", "milk, scalded", "1 cup"],
      ["113 g", "butter or Crisco", "½ cup"],
      ["100 g", "sugar", "½ cup"],
      ["1 tsp", "salt"],
      ["1 cake", "yeast (17 g fresh, or 7 g / 2¼ tsp active dry)"],
      ["1", "egg, slightly beaten"],
      ["about 625–750 g", "flour", "about 5–6 cups"],
    ],
    steps: [
      "Pour the boiling water and scalded milk over the butter, sugar and salt.",
      "Cool to lukewarm, then add the yeast and the egg.",
      "Add flour to make a soft dough.",
      "Let rise, then cut down and shape into rolls.",
      "Let rise again and bake at 190°C (375°F) for 15–20 minutes.",
    ],
    notes: [
      "Mary Clark, Sunset No. 64, in the Maine Rebekahs Cook Book (mid-1900s), page 17.",
      "Kept as written. Not adjusted for diet.",
    ],
    links: [],
  },
  {
    title: "Popovers (Two-Egg)",
    category: "Baking",
    origin: "Maine",
    color: "#D2A055",
    blurb: "A small batch of puffy popovers from a few pantry staples.",
    prep: "10 min", cook: "30–35 min", serves: "about 6",
    check: "The original has no baking directions. Claude used the same method as the five-egg popovers: hot, well-greased pans at 220°C (425°F) for 30–35 minutes.",
    ingredients: [
      ["2", "eggs"],
      ["240 ml", "milk", "1 cup"],
      ["to taste", "salt"],
      ["115 g", "sifted flour", "1 cup"],
      ["1 Tbsp", "butter, melted"],
    ],
    steps: [
      "Heat the oven to 220°C (425°F) with a greased popover or muffin pan inside.",
      "Beat the eggs, milk, salt and flour thoroughly, then beat in the melted butter.",
      "Pour into the hot pan, filling each cup about half full.",
      "Bake 30–35 minutes, until tall and deep golden. Don't open the oven for the first 20 minutes.",
    ],
    notes: [
      "Frances C. Homer, Riverview No. 49, in the Maine Rebekahs Cook Book (mid-1900s), page 17.",
      "Kept as written. Not adjusted for diet.",
    ],
    links: [],
  },
  {
    title: "Popovers (Five-Egg)",
    category: "Baking",
    origin: "Maine",
    color: "#CC9548",
    blurb: "An eggy popover batch baked in hot cast iron for the biggest rise.",
    prep: "10 min", cook: "about 20 min", serves: "about 12",
    check: "The original says “hot oven.” Claude suggested 220°C (425°F); give them longer if they aren't set and golden at 20 minutes.",
    ingredients: [
      ["5", "eggs"],
      ["1 large pinch", "salt"],
      ["480 ml", "milk", "2 cups"],
      ["250 g", "flour", "2 cups"],
    ],
    steps: [
      "Heat the oven to 220°C (425°F) with well-greased roll pans inside. Cast iron is best.",
      "Beat the eggs and salt together.",
      "Add the milk and flour and mix thoroughly.",
      "Pour into the hot pans and bake about 20 minutes.",
    ],
    notes: [
      "George F. Coughlin, Beulah No. 23, in the Maine Rebekahs Cook Book (mid-1900s), page 17.",
      "Kept as written. Not adjusted for diet.",
    ],
    links: [],
  },
  {
    title: "Crêpes at the Beach",
    category: "Breakfast",
    origin: "Maine",
    color: "#7C8FA8",
    blurb: "A handwritten Franco-American crêpe card, part English and part French, with a bigger batch noted at the bottom.",
    prep: "10 min", cook: "15 min", serves: "6 crêpes (or 8 with the larger batch)",
    check: "Translated from the French parts of a handwritten card. The card has no cooking steps, so Claude filled them in from its notes about the pan and the fat.",
    ingredients: [
      ["3", "eggs"],
      ["1 tsp", "salt"],
      ["125 g", "flour", "1 cup"],
      ["180 ml", "milk", "¾ cup"],
      ["", "Crisco and margarine, for the pan"],
    ],
    steps: [
      "Beat the eggs with the salt.",
      "Add the flour and milk a little at a time, beating until the batter is light. Adding them bit by bit keeps lumps from forming.",
      "Heat a pan until it's hot enough, and grease it with a little Crisco and margarine.",
      "Pour in a thin layer of batter, swirl it to cover the pan, and cook until set and lightly browned. Flip briefly to finish.",
      "Repeat with the rest. Makes 6 crêpes if they aren't too big.",
    ],
    notes: [
      "Larger batch for 8 crêpes: 190 g (1½ cups) flour, 3 or 4 eggs and 240 ml (1 cup) milk.",
      "The card's French notes: “feu assez chaud” means the heat should be hot enough; “un peu de fleur et peu de lait pour ne pas faire de mottons” means add a little flour and a little milk at a time so it doesn't get lumpy.",
      "Handwritten family recipe card, Sanford, Maine, circa 1960s.",
      "Kept as written. Not adjusted for diet.",
    ],
    links: [],
  },
  {
    title: "Almond Fudge",
    category: "Desserts",
    origin: "Maine",
    color: "#7A4B35",
    blurb: "Cocoa fudge beaten creamy with almond paste. The book notes it makes an excellent filling for dates.",
    prep: "10 min", cook: "20 min + cooling", serves: "one square tin",
    ingredients: [
      ["43 g", "cocoa", "½ cup"],
      ["1 tsp", "potato flour (potato starch)"],
      ["400 g", "sugar", "2 cups"],
      ["180 ml", "milk", "¾ cup"],
      ["½ tsp", "vanilla"],
      ["about 130 g", "almond paste", "½ cup"],
      ["1 Tbsp", "butter"],
      ["¼ tsp", "salt"],
    ],
    steps: [
      "Mix the cocoa, potato flour and sugar thoroughly.",
      "Add the milk and cook until a little dropped in cold water forms a soft ball.",
      "Cool, then add the vanilla, almond paste, butter and salt and beat until creamy.",
      "Drop from a teaspoon or pour into a deep square tin.",
    ],
    notes: [
      "From the Modern Priscilla Cook Book (1924), page 107.",
      "Soft ball is 112–116°C (234–240°F) on a candy thermometer.",
      "Kept as written. Not adjusted for diet.",
    ],
    links: [],
  },
  {
    title: "Almond Marshmallow Fudge",
    category: "Desserts",
    origin: "Maine",
    color: "#6E4030",
    blurb: "Two layers of chocolate fudge around an almond paste and marshmallow cream filling.",
    prep: "20 min", cook: "20 min + chilling", serves: "one deep square tin",
    ingredients: [
      ["400 g", "sugar", "2 cups"],
      ["57 g", "chocolate (2 squares)", "2 oz"],
      ["120 ml", "rich milk", "½ cup"],
      ["1 pinch", "salt"],
      ["1 tsp", "vanilla"],
      ["about 130 g", "almond paste", "½ cup"],
      ["about 95 g", "marshmallow cream", "1 cup"],
      ["", "powdered sugar, as needed for the paste"],
    ],
    steps: [
      "Cook the sugar, chocolate and milk until a little dropped in cold water forms a soft ball.",
      "Add the salt and vanilla and let cool before beating.",
      "Beat, then pour half the fudge into a deep buttered tin.",
      "Spread with a paste of almond paste, marshmallow cream and enough powdered sugar to make it spreadable.",
      "Melt the remaining fudge a little to soften it and pour it over the marshmallow layer.",
      "Cool on ice before cutting.",
    ],
    notes: [
      "From the Modern Priscilla Cook Book (1924), page 107.",
      "“Rich milk” means whole milk or half-and-half. Soft ball is 112–116°C (234–240°F).",
      "Kept as written. Not adjusted for diet.",
    ],
    links: [],
  },
  {
    title: "Better Fudge",
    category: "Desserts",
    origin: "Maine",
    color: "#5C3A2A",
    blurb: "A water-based chocolate walnut fudge, beaten until it almost holds its shape.",
    prep: "10 min", cook: "20 min + setting", serves: "one buttered pan",
    ingredients: [
      ["210 ml", "water", "⅞ cup"],
      ["57 g", "chocolate", "2 oz"],
      ["28 g", "butter", "2 Tbsp"],
      ["400 g", "sugar", "2 cups"],
      ["½ Tbsp", "cornstarch"],
      ["¼ tsp", "salt"],
      ["60 g", "walnuts", "½ cup"],
    ],
    steps: [
      "Measure everything except the walnuts accurately into a saucepan.",
      "Boil until it reaches the soft ball stage, testing often so it doesn't overcook.",
      "Cool until lukewarm, add the nuts, and beat until it thickens.",
      "It will be quite sticky; when it almost holds its shape, pour quickly into buttered pans.",
      "When firm, cut into squares.",
    ],
    notes: [
      "From the Modern Priscilla Cook Book (1924), page 107.",
      "Soft ball is 112–116°C (234–240°F) on a candy thermometer.",
      "Kept as written. Not adjusted for diet.",
    ],
    links: [],
  },
  {
    title: "Wartime Boiled Vegetables",
    category: "Sides",
    origin: "Maine",
    color: "#6F8A3C",
    blurb: "The Wartime Cook Book's fast, thrifty way to cook vegetables, with ways to dress them up.",
    prep: "10 min", cook: "varies by vegetable", serves: null,
    check: "The page ends before the pressure-cooker time table. Send the next page if you'd like the times added.",
    ingredients: [
      ["", "vegetables, washed and prepared"],
      ["", "a very little boiling salted water"],
      ["", "butter, enriched margarine or other fat"],
      ["", "optional: chopped parsley, paprika or grated cheese"],
      ["", "optional: white sauce (made partly with the vegetable water), cream or tomato sauce"],
      ["", "optional, for au gratin: white sauce and crumbs"],
    ],
    steps: [
      "Cook the vegetables in a very little boiling salted water, very fast and only until tender. Almost no water should be left. Strong-flavored vegetables may be covered with boiling water.",
      "Save any leftover water for soups, gravies and sauces.",
      "Drain and serve with butter, margarine or other fat.",
      "Variations: sprinkle with parsley, paprika or grated cheese, or serve in white sauce, cream or tomato sauce.",
      "For vegetables au gratin, bake in white sauce covered with crumbs until the crumbs brown.",
      "Pressure cooker: add 120 ml (½ cup) water, close, and cook by the cooker's time table, counting from when the gauge reaches 10 lb or “Cook.” Don't open until it reads “Off” or “Zero.”",
    ],
    notes: [
      "From The Wartime Cook Book (1943), page 42.",
      "Its tips: prefer short cooking to long stewing, keep vegetable water for gravies and soups, cut salads just before serving, cook frozen foods from frozen, and serve raw frozen foods right after thawing.",
      "Leftovers go into soups, soufflés, hash, stews, meat pies and casseroles.",
    ],
    links: [],
  },
  {
    title: "Blueberry Pudding Sauce I",
    category: "Desserts",
    origin: "Maine",
    color: "#4A5A8C",
    blurb: "A rich, creamy blueberry sauce for steamed puddings.",
    prep: "10 min", cook: "none", serves: "about 3 cups",
    ingredients: [
      ["113 g", "butter or margarine", "½ cup"],
      ["2", "eggs"],
      ["150 g", "blueberries", "1 cup"],
      ["200 g", "sugar", "1 cup"],
      ["240 ml", "milk, boiling", "1 cup"],
    ],
    steps: ["Beat all the ingredients together.", "Serve over steamed puddings."],
    notes: [
      "From Maine Blueberry Recipes, University of Maine Cooperative Extension Service (mid-1900s), page 22.",
      "Kept as written. Not adjusted for diet.",
    ],
    links: [],
  },
  {
    title: "Blueberry Pudding Sauce II",
    category: "Desserts",
    origin: "Maine",
    color: "#46548A",
    blurb: "A creamed butter and sugar hard sauce studded with fresh blueberries.",
    prep: "10 min", cook: "none", serves: "about 2½ cups",
    ingredients: [
      ["113 g", "butter or margarine", "½ cup"],
      ["200 g", "sugar", "1 cup"],
      ["300 g", "blueberries", "2 cups"],
    ],
    steps: ["Cream the butter and sugar.", "Add the berries."],
    notes: [
      "From Maine Blueberry Recipes, University of Maine Cooperative Extension Service (mid-1900s), page 22.",
      "Kept as written. Not adjusted for diet.",
    ],
    links: [],
  },
  {
    title: "Blueberry Pudding Sauce III",
    category: "Desserts",
    origin: "Maine",
    color: "#3F4D80",
    blurb: "A clear, thickened blueberry sauce with lemon and a touch of cinnamon.",
    prep: "5 min", cook: "10 min", serves: "about 2 cups",
    ingredients: [
      ["80 ml", "water", "⅓ cup"],
      ["300 g", "blueberries", "2 cups"],
      ["2 Tbsp", "cornstarch"],
      ["100 g", "sugar", "½ cup"],
      ["¼ tsp", "salt"],
      ["1 tsp", "lemon juice"],
      ["⅛ tsp", "cinnamon"],
    ],
    steps: [
      "Add the water to the berries and heat until warm.",
      "Mix the cornstarch, sugar and salt and stir into the berries.",
      "Stir and cook until thickened and clear.",
      "Add the lemon juice and cinnamon.",
    ],
    notes: [
      "From Maine Blueberry Recipes, University of Maine Cooperative Extension Service (mid-1900s), page 22.",
      "Kept as written. Not adjusted for diet.",
    ],
    links: [],
  },
  {
    title: "Blueberry Topping",
    category: "Desserts",
    origin: "Maine",
    color: "#55639A",
    blurb: "A thick blueberry topping for cake, trimmed with whipped cream, or spooned over ice cream.",
    prep: "10 min", cook: "about 20 min", serves: "tops one cake",
    ingredients: [
      ["600 g", "blueberries", "4 cups"],
      ["100 g", "sugar", "½ cup"],
      ["240 ml", "water", "1 cup"],
      ["1 Tbsp", "cornstarch"],
      ["2 Tbsp", "water, for the cornstarch paste"],
      ["1 Tbsp", "lemon juice"],
      ["240 ml", "whipped cream", "1 cup"],
    ],
    steps: [
      "Put the berries in a saucepan with the sugar and 240 ml (1 cup) water. Heat to boiling.",
      "Make a thin paste of the cornstarch and 2 Tbsp water and add it slowly to the berries.",
      "Cook 15 minutes.",
      "Spread over the top of a cake and trim the edge with whipped cream.",
    ],
    notes: [
      "From Maine Blueberry Recipes, University of Maine Cooperative Extension Service (mid-1900s), page 22.",
      "Variation: skip the whipped cream and use the topping on ice cream.",
      "The recipe lists lemon juice but never says when to add it; stirring it in at the end is a safe bet.",
      "Kept as written. Not adjusted for diet.",
    ],
    links: [],
  },
  {
    title: "Blueberry Sauce I",
    category: "Desserts",
    origin: "Maine",
    color: "#4C5B93",
    blurb: "A bright lemony blueberry sauce for ice cream, or ice cream on cantaloupe.",
    prep: "5 min", cook: "10 min", serves: "about 1½ cups",
    ingredients: [
      ["100 g", "sugar", "½ cup"],
      ["⅛ tsp", "salt"],
      ["150 g", "blueberries", "1 cup"],
      ["1 Tbsp", "lemon juice"],
      ["120 ml", "water", "½ cup"],
      ["1 Tbsp", "cornstarch"],
      ["1 tsp", "grated lemon peel"],
    ],
    steps: [
      "Combine the sugar, water, salt and cornstarch. Cook, stirring often, until it boils and thickens.",
      "Add the berries and heat to boiling. Simmer 5 minutes.",
      "Stir in the lemon juice and peel. Let cool slightly.",
      "Serve over ice cream, or over ice cream on cantaloupe.",
    ],
    notes: [
      "From Maine Blueberry Recipes, University of Maine Cooperative Extension Service (mid-1900s), page 22.",
      "Kept as written. Not adjusted for diet.",
    ],
    links: [],
  },
];

/* Menu lists. Add or remove names here; they show in the dropdowns even before any recipe uses them. */
const CATEGORIES = ["Breakfast", "Appetizers", "Soups", "Mains", "Sides", "Baking", "Desserts", "Drinks", "Pantry"];
const ORIGINS = ["New England", "Maine", "Southern (US)", "British & Irish", "Nordic", "Western European",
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
