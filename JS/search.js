document.getElementById("NAME").addEventListener("input", function () {
    let name = this.value.trim();
    if (name === "") {
        document.getElementById("searchResult").innerHTML = "";
        return;
    }
    searchByName(name);
});
async function searchByName(name) {
    let resp = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`);
    let data = await resp.json();
    displayMeals(data.meals);
}
document.getElementById("firstLetter").addEventListener("input", function () {
    let letter = this.value.trim();
    if (letter === "" || letter.length > 1) {
        document.getElementById("searchResult").innerHTML = "";
        return;
    }
    searchByLetter(letter);
});
async function searchByLetter(letter) {
    let resp = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);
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
            </div>`;
    }
    document.getElementById("searchResult").innerHTML = box;
}
async function getMealDetails(id) {
    document.getElementById("searchResult").innerHTML = `
        <div class="col-12 text-center text-white py-5">
            <i class="fas fa-spinner fa-spin fa-4x"></i>
        </div>`;
    let resp = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    let data = await resp.json();
    let meal = data.meals[0];
    document.getElementById("searchResult").innerHTML = `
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
};
function clearSearch() {
    document.getElementById("NAME").value = "";
    document.getElementById("firstLetter").value = "";
    document.getElementById("searchResult").innerHTML = "";
}
window.getMealDetails = getMealDetails;
window.clearSearch = clearSearch;