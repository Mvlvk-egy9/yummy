import { showMainLoading, hideMainLoading } from "./loading.js";
showMainLoading();
export async function getCategories() {
    let resp = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php");
    let data = await resp.json();
    displayCategories(data.categories);
    hideMainLoading();
}
function displayCategories(categories) {
    let box = "";
    for (let i = 0; i < categories.length; i++) {
        let desc = categories[i].strCategoryDescription;
        if (desc.split(" ").length > 20) {
            desc = desc.split(" ").slice(0, 20).join(" ");
        }
        box += `
        <div class="col-md-3 mb-5">
            <div class=" meal-card position-relative rounded-3 cursor-pointer"
              onclick="getMealsByCategory('${categories[i].strCategory}')">
                <img src="${categories[i].strCategoryThumb}" class="img-fluid" alt="${categories[i].strCategory}">
                <div class="overlay text-black text-center p-3 d-flex flex-column justify-content-center">
                    <h3 class=" position-absolute w-100 h-100">${categories[i].strCategory}</h3>
                    <p class="pt-3">${desc}</p>
                </div>
            </div>
        </div>
        `;
    }
    document.getElementById("categoryMeals").innerHTML = box;
}
export async function getMealsByCategory(catName) {
    let resp = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${catName}`);
    let data = await resp.json();
    displayMeals(data.meals);
}
function displayMeals(meals) {
    let box = "";

    for (let i = 0; i < meals.length; i++) {
        box += `
        <div class="col-md-3">
                <div class="meal-card position-relative rounded-2 cursor-pointer" onclick="getMealDetails(${meals[i].idMeal})">
                    <img src="${meals[i].strMealThumb}" class="img-fluid rounded-3" alt="${meals[i].strMeal}">
                    <div class="meal-layer overlay position-absolute d-flex align-items-center text-black p-3">
                        <h3 class="text-black position-absolute w-100 h-100 top-50 start-5">${meals[i].strMeal}</h3>
                    </div>
                </div>
            </div>
        `;
    }
    document.getElementById("categoryMeals").innerHTML = box;
}
async function getMealDetails(id) {
    document.getElementById("categoryMeals").innerHTML = `
        <div class="col-12 text-center text-white py-5">
            <i class="fas fa-spinner fa-spin fa-4x"></i>
        </div>`;
    let resp = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    let data = await resp.json();
    let meal = data.meals[0];
    document.getElementById("categoryMeals").innerHTML = `
            <div class="col-md-4">
  <img src="${meal.strMealThumb}" class="img-fluid rounded-3" alt="">
    <h2 class="text-white">${meal.strMeal}</h2>
  </div>
  <div class="col-md-8">
  <h2 class="text-white">Instructions</h2>
    <p class="text-white">${meal.strInstructions}</p>
    <h3 class="text-white">
    <span> Area : </span> ${meal.strArea}
    </h3>
    <h3 class="text-white">
    <span> Category : </span> ${meal.strCategory}
    </h3>
    <h3 class="text-white">Racpies : </h3>
    <ul class="list-unstyled d-flex g-3 flex-wrap text-white recipesList"></ul>
    <h3 class="text-white ">Tags : </h3>
    <a href="${meal.strSource}" class="btn btn-success">Source</a>
    <a href="${meal.strYoutube}" class="btn btn-danger">YouTube</a>
  </div>
    `;
    let recipesList = document.querySelector('.recipesList');
for (let i = 1; i <= 20; i++) {
  let ingredient = meal[`strIngredient${i}`];
  let measure = meal[`strMeasure${i}`];
  if (ingredient && ingredient.trim() !== "") {
    let li = document.createElement("li");
    li.className = "alert alert-info m-2 p-1";
    li.innerText = `${ingredient} : ${measure}`;
    recipesList.appendChild(li);
  }
}
}
window.getCategories = getCategories;
window.getMealsByCategory = getMealsByCategory;
window.getMealDetails = getMealDetails;