var recipes = [
  {
    title: "Classic Beef Burger",
    subtitle: "Juicy homemade burger with all the fixings",
    tags: ["Easy", "American"],
    rating: "4.6",
    reviews: "421 reviews",
    image: "image/burger1.png.jpeg",
    prep: "15 min",
    cook: "20 min",
    servings: "4 people",
    ingredients: [
      "500g ground beef (80/20)",
      "4 burger buns",
      "4 slices cheddar cheese",
      "Lettuce leaves",
      "Tomato slices",
      "Red onion, sliced",
      "Pickles",
      "Burger sauce or condiments"
    ],
    instructions: [
      "Divide ground beef into four equal portions. Form into patties, making a small indent in the center.",
      "Season patties generously with salt and pepper on both sides.",
      "Heat a grill or skillet over high heat. Cook patties for 4–5 minutes per side for medium.",
      "Add cheese slices in the last minute of cooking and cover to melt.",
      "Toast burger buns lightly on the grill or in a pan.",
      "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce."
    ],
    nutrition: { Calories: "650 kcal", Protein: "38g", Carbohydrates: "42g", Fat: "35g", Fiber: "2g", Sodium: "920mg" },
    tips: [
      "Avoid pressing down on the patties while cooking so the juices stay inside.",
      "Let the patties rest for 2 minutes before assembling.",
      "Use 80/20 lean-to-fat ground beef for maximum flavor and juiciness."
    ]
  },
  {
    title: "Honey Garlic Salmon",
    subtitle: "Pan-seared salmon with a sweet and savory glaze",
    tags: ["Easy", "Seafood"],
    rating: "4.9",
    reviews: "187 reviews",
    image: "image/Honey Garlic Salmon.jpeg",
    prep: "10 min",
    cook: "15 min",
    servings: "2 people",
    ingredients: [
      "2 salmon fillets (about 180g each)",
      "2 tbsp honey",
      "3 cloves garlic, minced",
      "1 tbsp soy sauce",
      "1 tbsp olive oil",
      "Broccoli or asparagus to serve"
    ],
    instructions: [
      "Pat salmon fillets dry and season with salt and black pepper.",
      "Sear salmon in olive oil until golden and flaky.",
      "Stir honey, minced garlic, and soy sauce together and spoon over the salmon until glazed.",
      "Serve with steamed broccoli or asparagus."
    ],
    nutrition: { Calories: "510 kcal", Protein: "40g", Carbohydrates: "24g", Fat: "27g", Fiber: "3g", Sodium: "860mg" },
    tips: [
      "Don't overcook salmon - it should be slightly pink in the center",
      "Use wild-caught salmon for best flavor and nutrition",
      "Let the sauce caramelize slightly for deeper flavor",
      "Pair with steamed broccoli or asparagus for a complete meal"
    ]
  },
  {
    title: "Teriyaki Chicken Bowl",
    subtitle: "Sweet and savory chicken over rice with vegetables",
    tags: ["Easy", "Asian"],
    rating: "4.7",
    reviews: "418 reviews",
    image: "image/Teriyaki Chicken Bowl.jpeg",
    prep: "15 min",
    cook: "20 min",
    servings: "2 people",
    ingredients: [
      "400g chicken thighs, sliced",
      "1/2 cup teriyaki sauce",
      "2 cups cooked rice",
      "1 broccoli head, florets",
      "1 carrot, julienned",
      "Sesame seeds",
      "Green onions, sliced",
      "1 tablespoon sesame oil"
    ],
    instructions: [
      "Heat sesame oil in a pan. Cook chicken until browned on all sides.",
      "Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.",
      "Meanwhile, steam broccoli and carrots until tender-crisp.",
      "Divide rice between bowls.",
      "Top with teriyaki chicken and steamed vegetables."
    ],
    nutrition: { Calories: "540 kcal", Protein: "42g", Carbohydrates: "58g", Fat: "14g", Fiber: "4g", Sodium: "1240mg" },
    tips: [
      "Use chicken thighs for juicier meat",
      "Make homemade teriyaki sauce for better flavor control",
      "Add edamame for extra protein",
      "Meal prep by cooking rice and chicken ahead"
    ]
  },
  {
    title: "Caprese Sandwich",
    subtitle: "Fresh Italian sandwich with mozzarella, tomato, and basil",
    tags: ["Easy", "Italian"],
    rating: "4.5",
    reviews: "189 reviews",
    image: "image/Caprese Sandwich.jpeg",
    prep: "10 min",
    cook: "5 min",
    servings: "2 people",
    ingredients: [
      "1 ciabatta bread",
      "200g fresh mozzarella, sliced",
      "2 large tomatoes, sliced",
      "Fresh basil leaves",
      "3 tablespoons pesto",
      "2 tablespoons balsamic glaze",
      "Olive oil",
      "Salt and pepper"
    ],
    instructions: [
      "Slice ciabatta bread horizontally and lightly toast if desired.",
      "Spread pesto on the bread and layer sliced mozzarella, tomatoes, and fresh basil.",
      "Drizzle with olive oil and balsamic glaze, season with salt and pepper, and slice to serve."
    ],
    nutrition: { Calories: "480 kcal", Protein: "22g", Carbohydrates: "46g", Fat: "23g", Fiber: "3g", Sodium: "780mg" },
    tips: [
      "Use ripe room-temperature tomatoes for the best flavor",
      "Pat fresh mozzarella dry before slicing so the bread stays crisp"
    ]
  }
];

var nutritionStyle = {
  Calories:      { icon: '<i class="fa-solid fa-fire"></i>',        bg: "#ffedd5", color: "#ea580c" },
  Protein:       { icon: '<i class="fa-solid fa-bolt"></i>',        bg: "#dbeafe", color: "#2563eb" },
  Carbohydrates: { icon: '<i class="fa-solid fa-layer-group"></i>', bg: "#fef9c3", color: "#ca8a04" },
  Fat:           { icon: '<i class="fa-solid fa-droplet"></i>',     bg: "#fce7f3", color: "#db2777" },
  Fiber:         { icon: '<i class="fa-solid fa-leaf"></i>',        bg: "#dcfce7", color: "#16a34a" },
  Sodium:        { icon: '<i class="fa-solid fa-gem"></i>',         bg: "#cffafe", color: "#0891b2" }
};



var index = 0;              
var activeTab = "tab-ing";   


function tabButtonClass(tabId) {
  if (activeTab === tabId) {
    return "active";
  }
  return "";
}


function tabPaneClass(tabId) {
  if (activeTab === tabId) {
    return "show active";
  }
  return "";
}


function makeTags(tags) {
  var html = "";
  for (let i = 0; i < tags.length; i++) {
    html += `<span class="tag tag-${i}">${tags[i]}</span>`;
  }
  return html;
}


function makeIngredients(ingredients) {
  var html = "";
  for (let i = 0; i < ingredients.length; i++) {
    html += `
      <div class="ing-row">
        <span class="num-circle">${i + 1}</span>
        <span>${ingredients[i]}</span>
      </div>`;
  }
  return html;
}


function makeInstructions(steps) {
  var html = "";
  for (let i = 0; i < steps.length; i++) {
    html += `
      <div class="step-row">
        <span class="num-square">${i + 1}</span>
        <span>${steps[i]}</span>
      </div>`;
  }
  return html;
}


function makeNutrition(nutrition) {
  var html = "";
  for (const name in nutrition) {
    const value = nutrition[name];
    const style = nutritionStyle[name];   
    html += `
      <div class="col-lg-6 col-md-12">
        <div class="nut-card">
          <span class="nut-ic" style="background:${style.bg}; color:${style.color}">${style.icon}</span>
          <span class="k">${name}</span>
          <span class="v">${value}</span>
        </div>
      </div>`;
  }
  return html;
}


function makeTips(tips) {
  var html = "";
  for (let i = 0; i < tips.length; i++) {
    html += `
      <div class="tip">
        <i class="fa-solid fa-circle-check"></i>
        <span>${tips[i]}</span>
      </div>`;
  }
  return html;
}


function renderRecipe() {
  var r = recipes[index]; 

  document.getElementById("recipeCard").innerHTML = `
    <div class="row g-0">

     
      <div class="col-lg-5">
        <div class="recipe-img-wrap">
          <span class="rating-pill">
            <i class="fa-solid fa-star"></i> ${r.rating} <small>(${r.reviews})</small>
          </span>
          <img src="${r.image}" alt="${r.title}" />
          <div class="meta-strip">
            <div><i class="fa-solid fa-clock ic-prep"></i><div class="lbl">Prep Time</div><div class="val">${r.prep}</div></div>
            <div><i class="fa-solid fa-fire-burner ic-cook"></i><div class="lbl">Cook Time</div><div class="val">${r.cook}</div></div>
            <div><i class="fa-solid fa-people-group ic-serv"></i><div class="lbl">Servings</div><div class="val">${r.servings}</div></div>
          </div>
        </div>
      </div>


      <div class="col-lg-7 recipe-body">

        <div class="d-flex justify-content-between align-items-start gap-3">
          <div>
            <div class="d-flex gap-2 flex-wrap">${makeTags(r.tags)}</div>
            <h2 class="recipe-title">${r.title}</h2>
            <p class="recipe-sub">${r.subtitle}</p>
          </div>
          <div class="d-flex gap-2 mt-4">
            <button class="btn-action" type="button" title="Save"><i class="fa-solid fa-bookmark"></i></button>
            <button class="btn-action" type="button" title="Share"><i class="fa-solid fa-share-from-square"></i></button>
          </div>
        </div>

       
        <ul class="nav nav-tabs recipe-tabs" role="tablist">
          <li class="nav-item">
            <button class="nav-link ${tabButtonClass("tab-ing")}" data-bs-toggle="tab" data-bs-target="#tab-ing" type="button">
              <i class="fa-solid fa-list-check"></i>Ingredients
            </button>
          </li>
          <li class="nav-item">
            <button class="nav-link ${tabButtonClass("tab-ins")}" data-bs-toggle="tab" data-bs-target="#tab-ins" type="button">
              <i class="fa-solid fa-book-open"></i>Instructions
            </button>
          </li>
          <li class="nav-item">
            <button class="nav-link ${tabButtonClass("tab-nut")}" data-bs-toggle="tab" data-bs-target="#tab-nut" type="button">
              <i class="fa-solid fa-chart-pie"></i>Nutrition
            </button>
          </li>
          <li class="nav-item">
            <button class="nav-link ${tabButtonClass("tab-tip")}" data-bs-toggle="tab" data-bs-target="#tab-tip" type="button">
              <i class="fa-solid fa-lightbulb"></i>Chef's Tips
            </button>
          </li>
        </ul>

        <div class="tab-content">
          <div class="tab-pane fade ${tabPaneClass("tab-ing")}" id="tab-ing">
            <div class="ing-box">${makeIngredients(r.ingredients)}</div>
          </div>

          <div class="tab-pane fade ${tabPaneClass("tab-ins")}" id="tab-ins">
            ${makeInstructions(r.instructions)}
          </div>

          <div class="tab-pane fade ${tabPaneClass("tab-nut")}" id="tab-nut">
            <div class="row g-3">${makeNutrition(r.nutrition)}</div>
          </div>

          <div class="tab-pane fade ${tabPaneClass("tab-tip")}" id="tab-tip">
            ${makeTips(r.tips)}
          </div>
        </div>

        <div class="cta-wrap mt-auto">
          <button id="nextBtn" class="btn btn-recipe" type="button">
            <i class="fa-solid fa-rotate"></i>Try Another Recipe
          </button>
        </div>

      </div>
    </div>
  `;

  setupButtons();   
}

function setupButtons() {


  const tabButtons = document.querySelectorAll('[data-bs-toggle="tab"]');
  for (const button of tabButtons) {
    button.addEventListener("shown.bs.tab", function (event) {
      const target = event.target.getAttribute("data-bs-target");  
      activeTab = target.replace("#", "");                          
    });
  }

 document.getElementById("nextBtn").addEventListener("click", function () {
  index = index + 1;
  if (index === recipes.length) {
    index = 0;   
  }
  renderRecipe();
});
}


renderRecipe();