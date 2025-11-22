let menuItems = document.querySelectorAll(".nav-links li");
let menuIcon = document.getElementById("menuIcon");
let sideNav = document.getElementById("sideNav");
let blackSide = document.querySelector(".black-side");
menuIcon.classList.add("fa-bars");
menuIcon.addEventListener("click", () => {
    sideNav.classList.toggle("open");
    menuIcon.classList.toggle("fa-bars");
    menuIcon.classList.toggle("fa-xmark");
    blackSide.classList.toggle("show");
});

var pages = {
    "Search": document.getElementById("searchSection"),
    "Categories": document.getElementById("categoriesSection"),
    "Area": document.getElementById("areaSection"),
    "Ingredients": document.getElementById("ingredientsSection"),
    "Contact Us": document.getElementById("contactSection"),
    "Home": document.getElementById("homePage")
};


function showPage(pageName) {
    ui.detailsPage.classList.add("d-none");
    for (let p in pages) {
        if (pages[p]) pages[p].classList.add("d-none");
    }
    if (pages[pageName]) pages[pageName].classList.remove("d-none");
}


menuItems.forEach(item => {
    item.addEventListener("click", function() {
        let pageName = this.innerText.trim();
        showPage(pageName);

        if (pageName === "Categories") getCategories();
        if (pageName === "Area") getAreas();
        if (pageName === "Ingredients") getIngredients();
    });
});


async function getHomeMeals() {
    let res = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=");
    let data = await res.json();
    if (data.meals) {
        ui.displayMeals(data.meals.slice(0, 20));
    } else {
        ui.mealsContainer.innerHTML = `<p class="text-white">No meals found</p>`;
    }
}


document.getElementById("searchByName").addEventListener("input", async function() {
    let name = this.value.trim();
    if (name.length === 0) return document.getElementById("searchResults").innerHTML = "";
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`);
    let data = await res.json();
    displaySearchResults(data.meals);
});

document.getElementById("searchByLetter").addEventListener("input", async function() {
    let letter = this.value.trim();
    if (letter.length === 0) return document.getElementById("searchResults").innerHTML = "";
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);
    let data = await res.json();
    displaySearchResults(data.meals);
});

function displaySearchResults(meals) {
    let container = document.getElementById("searchResults");
    container.innerHTML = "";
    if (!meals) {
        container.innerHTML = `<p class="text-white">No meals found</p>`;
        return;
    }
    meals.forEach(meal => {
        let div = document.createElement("div");
        div.classList.add("col-md-3", "mb-3");
        div.innerHTML = `<div class="meal-card" data-id="${meal.idMeal}">
            <img src="${meal.strMealThumb}" class="meal-img">
            <div class="meal-overlay">${meal.strMeal}</div>
        </div>`;
        container.appendChild(div);
    });
}


async function getCategories() {
    let res = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php");
    let data = await res.json();
    displayCategories(data.categories);
}

function displayCategories(categories) {
    let container = document.getElementById("categoriesResults");
    container.innerHTML = "";

    categories.forEach(cat => {
        let div = document.createElement("div");
        div.classList.add("col-md-3", "mb-4", "py-2");

        div.innerHTML = `
        <div class="meal-card position-relative" data-category="${cat.strCategory}">
            <img src="${cat.strCategoryThumb}" class="w-100 rounded-3 meal-img">

            <div class="meal-overlay">
                <h5 class="m-0">${cat.strCategory}</h5>
                <p class="mt-2 small">${cat.strCategoryDescription.split(" ").slice(0, 15).join(" ")}...</p>
            </div>
        </div>
        `;

        container.appendChild(div);
    });


    container.querySelectorAll(".meal-card").forEach(card => {
        card.addEventListener("click", async function() {
            let category = this.dataset.category;

            let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
            let data = await res.json();

            ui.hideAllPages();
            ui.detailsContent.innerHTML = "";

            let cont = document.createElement("div");
            cont.classList.add("container", "py-4");

            let detailsRow = document.createElement("div");
            detailsRow.classList.add("row");

            data.meals.forEach(meal => {
                let col = document.createElement("div");
                col.classList.add("col-md-3", "mb-4", "py-2");

                col.innerHTML = `
                <div class="meal-card position-relative" data-id="${meal.idMeal}">
                    <img src="${meal.strMealThumb}" class="w-100 rounded-3">
                    <div class="meal-overlay"><h5 class="m-0">${meal.strMeal}</h5></div>
                </div>
                `;

                detailsRow.appendChild(col);
            });

            cont.appendChild(detailsRow);
            ui.detailsContent.appendChild(cont);
            ui.detailsPage.classList.remove("d-none");
        });
    });
}



async function getAreas() {
    let res = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?a=list");
    let data = await res.json();
    let container = document.getElementById("areaSection");
    container.innerHTML = "";
    let row = document.createElement("div");
    row.classList.add("row");

    data.meals.forEach(area => {
        let col = document.createElement("div");
        col.classList.add("col-md-3", "text-center", "mb-4");
        col.innerHTML = `<div class="meal-card position-relative" data-area="${area.strArea}">
            <i class="fa-solid fa-bowl-food fs-1 text-white"></i>
            <h6 class="text-white mt-2">${area.strArea}</h6>
        </div>`;
        row.appendChild(col);
    });

    container.appendChild(row);

    container.querySelectorAll(".meal-card").forEach(card => {
        card.addEventListener("click", async function() {
            let area = this.dataset.area;
            let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
            let data = await res.json();
            ui.hideAllPages();
            ui.detailsContent.innerHTML = "";
            let cont = document.createElement("div");
            cont.classList.add("container", "py-4");
            let detailsRow = document.createElement("div");
            detailsRow.classList.add("row");

            if (data.meals) {
                data.meals.forEach(meal => {
                    let col = document.createElement("div");
                    col.classList.add("col-md-3", "mb-4", "py-2");
                    col.innerHTML = `<div class="meal-card position-relative" data-id="${meal.idMeal}">
                        <img src="${meal.strMealThumb}" class="w-100 rounded-3">
                        <div class="meal-overlay"><h5 class="m-0">${meal.strMeal}</h5></div>
                    </div>`;
                    detailsRow.appendChild(col);
                });
            } else {
                detailsRow.innerHTML = `<p class="text-white">No meals found</p>`;
            }

            cont.appendChild(detailsRow);
            ui.detailsContent.appendChild(cont);
            ui.detailsPage.classList.remove("d-none");
        });
    });
}

async function getIngredients() {
    let res = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?i=list");
    let data = await res.json();
    let container = document.getElementById("ingredientsSection");
    container.innerHTML = "";
    let row = document.createElement("div");
    row.classList.add("row");

    data.meals.forEach(ing => {
        let col = document.createElement("div");
        col.classList.add("col-md-3", "text-center", "mb-4");
        col.innerHTML = `<div class="meal-card position-relative" data-ingredient="${ing.strIngredient}">
            <i class="fa-solid fa-bowl-food fs-1 text-white"></i>
            <h6 class="text-white mt-2">${ing.strIngredient}</h6>             
                 <p class="mt-2 small text-white">
  ${ing.strDescription ? ing.strDescription.split(" ").slice(0, 15).join(" ") + "..." : ""}
</p>
 
        </div>`;
        row.appendChild(col);
    });

    container.appendChild(row);

    container.querySelectorAll(".meal-card").forEach(card => {
        card.addEventListener("click", async function() {
            let ingredient = this.dataset.ingredient;
            let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`);
            let data = await res.json();

            ui.hideAllPages();
            ui.detailsContent.innerHTML = "";
            let cont = document.createElement("div");
            cont.classList.add("container", "py-4");
            let detailsRow = document.createElement("div");
            detailsRow.classList.add("row");

            if (data.meals) {
                data.meals.forEach(meal => {
                    let col = document.createElement("div");
                    col.classList.add("col-md-3", "mb-4", "py-2");
                    col.innerHTML = `<div class="meal-card position-relative" data-id="${meal.idMeal}">
                        <img src="${meal.strMealThumb}" class="w-100 rounded-3">
                        <div class="meal-overlay"><h5 class="m-0">${meal.strMeal}</h5></div>
                    </div>`;
                    detailsRow.appendChild(col);
                });
            } else {
                detailsRow.innerHTML = `<p class="text-white">No meals found</p>`;
            }

            cont.appendChild(detailsRow);
            ui.detailsContent.appendChild(cont);
            ui.detailsPage.classList.remove("d-none");
        });
    });
}

function displaySearchResults(meals) {
    let container = document.getElementById("searchResults");
    container.innerHTML = "";
    if (!meals) {
        container.innerHTML = `<p class="text-white">No meals found</p>`;
        return;
    }
    meals.forEach(meal => {
        let div = document.createElement("div");
        div.classList.add("col-md-3", "mb-3");
        div.innerHTML = `<div class="meal-card" data-id="${meal.idMeal}">
            <img src="${meal.strMealThumb}" class="w-100 rounded-3">
            <div class="meal-overlay"><h5 class="m-0">${meal.strMeal}</h5></div>
        </div>`;
        container.appendChild(div);
    });
}

document.addEventListener("DOMContentLoaded", function() {
    getHomeMeals();
});