export function getMealDetails(id) {
  localStorage.setItem("selectedMealId", id);
  window.location.href = "meal-details.html"; 
};
window.getMealDetails = getMealDetails;
window.addEventListener("DOMContentLoaded", () => {
  const mealId = localStorage.getItem("selectedMealId");
  fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`)
    .then(res => res.json())
    .then(data => displayMealDetails(data.meals[0]));
});
export function displayMealDetails(meal) {
  document.getElementById("mealDetails").innerHTML = `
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
