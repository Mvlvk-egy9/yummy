import { showMainLoading, hideMainLoading } from "./loading.js";
document.addEventListener("DOMContentLoaded", () => {
    showMainLoading();
    getMeals("");
});
async function getMeals(mealName = "") {
    try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${mealName}`);
        const data = await res.json();
        displayMeals(data.meals);
    } catch (err) {
        console.error(err);
    }
    hideMainLoading();
}
function displayMeals(meals) {
    let cartona = "";
    meals.forEach(disMeal => {
        cartona += `
         <div class="col-md-3">
                <div class="meal-card position-relative rounded-2 cursor-pointer" onclick="showDetails('${disMeal.idMeal}')">
                    <img src="${disMeal.strMealThumb}" class="img-fluid rounded-3" alt="${disMeal.strMeal}">
                    <div class="meal-layer overlay position-absolute d-flex align-items-center text-black p-3">
                        <h3 class="text-black position-absolute w-100 h-100 top-50 start-5">${disMeal.strMeal}</h3>
                    </div>
                </div>
            </div>
            `;
    });
    document.getElementById("mealsRow").innerHTML = cartona;
};
window.showDetails = async function(id) {
    const loading = document.getElementById("mainLoading");
    if (loading) loading.classList.remove("d-none");
    try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
        const data = await res.json();
        const meal = data.meals[0];
        document.getElementById("mealsRow").innerHTML = `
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
    } catch (err) {
        console.log(err);
    }
    hideMainLoading();
};
function openPage(page){
    setTimeout(() => {
        window.location.href = page;
    }, 500);
}
let sideNav = document.querySelector(".side-nav-menu");
let openIcon = document.querySelector(".open-close-icon");
openIcon.addEventListener("click", function () {
    sideNav.classList.toggle("d-none");
});
openPage();