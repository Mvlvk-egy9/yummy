import { showMainLoading, hideMainLoading } from "./loading.js";
  showMainLoading();
export async function getIngredients() {
    try {
        let response = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`);
        let data = await response.json();
        displayIngredients(data.meals.slice(0, 20));
        hideMainLoading();
    } catch(err) {
        console.error(err);
    } };
function displayIngredients(arr) {
    let box = "";
    for (let i = 0; i < arr.length; i++) {
        let desc = arr[i].strDescription;
        if (desc.split(" ").length > 20) {
            desc = desc.split(" ").slice(0, 20).join(" ");
        }
        box += `
        <div class="col-md-3 text-center text-white mb-5">
            <div class="p-4" onclick="getMealsByIngredient('${arr[i].strIngredient}')">
                <i class="fa-solid fa-drumstick-bite fa-4x mb-3 cursor-pointer"></i>
                <h3 class=" cursor-pointer">${arr[i].strIngredient}</h3>
                <p class="small lh-base cursor-pointer">${desc}</p>
            </div>
        </div>
        `;
    }
    document.getElementById("mealIngredient").innerHTML = box;
    hideMainLoading();
}
export async function getMealsByIngredient(ing) {
    showMainLoading();
    try {
        let resp = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ing}`);
        let data = await resp.json();
        displayMeals(data.meals);
    } catch(err) {
        console.error(err);
    } finally {
        hideMainLoading();
    }
}

function displayMeals(meals) {
    let box = "";
    for (let i = 0; i < meals.length; i++) {
        box += `
        <div class="col-md-3 mb-4">
            <div class="meal-card position-relative rounded-2 cursor-pointer" onclick="getMealDetails(${meals[i].idMeal})">
                <img src="${meals[i].strMealThumb}" class="img-fluid rounded-3" alt="${meals[i].strMeal}">
                <div class="meal-layer overlay position-absolute d-flex align-items-center text-black p-3">
                    <h3 class="text-black position-absolute w-100 h-100 top-50 start-5">${meals[i].strMeal}</h3>
                </div>
            </div>
        </div>
        `;
    }
    document.getElementById("mealIngredient").innerHTML = box;
    hideMainLoading();
}
async function getMealDetails(id) {
    localStorage.setItem("selectedMealId", id);
    window.location.href = "meal-details.html"; 
}
window.getMealDetails = getMealDetails;
window.getMealsByIngredient = getMealsByIngredient;
