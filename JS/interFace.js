document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("mainLoading").classList.remove("d-none");
    loadMeals();
});
async function loadMeals() {
    try {
        const res = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=");
        const data = await res.json();
        let html = "";
        data.meals.slice(0, 24).forEach(m => {
            html += `
                <div class="col-md-3 mb-4">
                    <div class="position-relative overflow-hidden rounded-3 cursor-pointer" onclick="showDetails('${m.idMeal}')">
                        <img src="${m.strMealThumb}" class="w-100 rounded-3" alt="${m.strMeal}">
                        <div class="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-white bg-opacity-90 text-black rounded-3">
                            <h3 class="text-center px-2">${m.strMeal}</h3>
                        </div>
                    </div>
                </div>`;
        });
        document.getElementById("mealsRow").innerHTML = html;
        document.getElementById("mainLoading").classList.add("d-none");

    } catch (err) {
        console.log(err);
    }
}
window.showDetails = async function(id) {
    document.getElementById("mainLoading").classList.remove("d-none");
    document.getElementById("mealsRow").innerHTML = "<div class='text-center py-5'><i class='fas fa-spinner fa-spin fa-5x text-warning'></i></div>";
    try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
        const data = await res.json();
        const m = data.meals[0];
        document.getElementById("mealsRow").innerHTML = `
            <div class="row g-5 text-white py-5">
                <div class="col-md-4">
                    <img src="${m.strMealThumb}" class="w-100 rounded-3">
                    <h2 class="my-4">${m.strMeal}</h2>
                </div>
                <div class="col-md-8">
                    <h2 class="mb-3">Instructions</h2>
                    <p class="bg-light text-black p-4 rounded-3 mb-4">${m.strInstructions}</p>
                    <h4>Area: <strong>${m.strArea}</strong></h4>
                    <h4>Category: <strong>${m.strCategory}</strong></h4>
                    <div class="mt-4">
                        <a href="${m.strSource || '#'}" target="_blank" class="btn btn-success me-2">Source</a>
                        <a href="${m.strYoutube || '#'}" target="_blank" class="btn btn-danger">YouTube</a>
                        <button onclick="loadMeals()" class="btn btn-outline-light ms-3">← Back</button>
                    </div>
                </div>
            </div>`;
    } catch (err) {
        console.log(err);
    }
    document.getElementById("mainLoading").classList.add("d-none");
};