class UI {
    constructor() {
        this.mealsContainer = document.getElementById("mealsRow");
        this.detailsPage = document.getElementById("detailsPage");
        this.detailsContent = document.getElementById("detailsContent");
        this.homePage = document.getElementById("homePage");
    }
    displayMeals(meals) {
        let cartona = "";
        meals.forEach(meal => {
            cartona += `
            <div class="col-md-3 mb-4 py-2">
                <div class="meal-card position-relative" data-id="${meal.idMeal}">
                    <img src="${meal.strMealThumb}" class="w-100 rounded-3" alt="${meal.strMeal}">
                    <div class="meal-overlay">
                        <h5 class="m-0">${meal.strMeal}</h5>
                    </div>
                </div>
            </div>
            `;
        });
        this.mealsContainer.innerHTML = cartona;
    }

    displayMealDetails(meal) {
        this.hideAllPages();
        this.detailsPage.classList.remove("d-none");

        this.detailsContent.innerHTML = `
        <div class="container d-flex justify-content-center align-items-start py-4">
            <div class="row text-white w-100">
                <div class="col-md-4 d-flex justify-content-center mb-3">
                    <img src="${meal.strMealThumb}" class="rounded-3 meal-img" alt="${meal.strMeal}">
                </div>
                <div class="col-md-8">
                    <h2 class="text-center">${meal.strMeal}</h2>
                    <p>${meal.strInstructions}</p>
                    <h4 class="mt-3">Ingredients:</h4>
                    <ul>
                        ${this.getIngredients(meal)}
                    </ul>
                    <div class="mt-3 d-flex justify-content-center">
                        <a href="${meal.strSource}" target="_blank" class="btn btn-primary me-2">Source</a>
                        <a href="${meal.strYoutube}" target="_blank" class="btn btn-danger">YouTube</a>
                    </div>
                </div>
            </div>
        </div>
        `;
    }

    hideAllPages() {
        this.homePage.classList.add("d-none");
        this.detailsPage.classList.add("d-none");
        let otherPages = ["searchSection", "categoriesSection", "areaSection", "ingredientsSection", "contactSection"];
        otherPages.forEach(id => {
            let el = document.getElementById(id);
            if (el) el.classList.add("d-none");
        });
    }

    showHome() {
        this.hideAllPages();
        this.homePage.classList.remove("d-none");
    }

    getIngredients(meal) {
        let list = "";
        for (let i = 1; i <= 20; i++) {
            let ing = meal[`strIngredient${i}`];
            let measure = meal[`strMeasure${i}`];
            if (ing && ing.trim() !== "") {
                list += `<li>${ing} - ${measure}</li>`;
            }
        }
        return list;
    }
}

var ui = new UI();