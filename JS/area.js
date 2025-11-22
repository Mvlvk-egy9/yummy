import { showMainLoading, hideMainLoading } from "./loading.js";
showMainLoading();
export async function getAreas() {
    let resp = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?a=list");
    let data = await resp.json();
    displayAreas(data.meals);
    hideMainLoading();
}
function displayAreas(areas) {
    let box = "";
    for (let i = 0; i < areas.length; i++) {
        box += `
        <div class="col-md-3 text-center text-white mb-5 cursor-pointer">
            <div onclick="getMealsByArea('${areas[i].strArea}')">
                <i class="fa-solid fa-house-laptop fa-4x"></i>
                <h3>${areas[i].strArea}</h3>
            </div>
        </div>`;
    }
    document.getElementById("area_meal").innerHTML = box;
    hideMainLoading();
}
export async function getMealsByArea(areaName) {
    let resp = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${areaName}`);
    let data = await resp.json();
    displayMeals(data.meals);
}
function displayMeals(meals) {
    let box = "";
    for (let i = 0; i < meals.length; i++) {
        box += `
        <div class="col-md-3">
        <div class="meal-card position-relative" onclick="getMealDetails('${meals[i].idMeal}')">
          <img src="${meals[i].strMealThumb}" class="rounded-3 img-fluid" alt="meal">
          <div class="overlay d-flex align-items-center">
            <h3 class="text-black position-absolute w-100 h-100 top-50 start-5">${meals[i].strMeal}</h3>
          </div>
        </div>
      </div>`;
    }
    document.getElementById("area_meal").innerHTML = box;
    hideMainLoading();
}
async function getMealDetails(id) {
    document.getElementById("area_meal").innerHTML = `
        <div class="col-12 text-center text-white py-5">
            <i class="fas fa-spinner fa-spin fa-4x"></i>
        </div>`;
    let resp = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    let data = await resp.json();
    let meal = data.meals[0];
    document.getElementById("area_meal").innerHTML = `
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
hideMainLoading();
};
window.getMealsByArea = getMealsByArea;
window.getMealDetails = getMealDetails;
window.getAreas = getAreas;