document.getElementById("mealsRow").addEventListener("click", async function(e) {
    let card = e.target.closest(".meal-card");
    if (!card || !card.dataset.id) return;
    let id = card.dataset.id;
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    let data = await res.json();
    let meal = data.meals[0];
    ui.displayMealDetails(meal);
});

ui.detailsContent.addEventListener("click", async function(e) {
    let card = e.target.closest(".meal-card");
    if (!card || !card.dataset.id) return;
    let id = card.dataset.id;
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    let data = await res.json();
    let meal = data.meals[0];
    ui.displayMealDetails(meal);
});