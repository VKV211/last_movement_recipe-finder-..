const searchBox = document.getElementById('searchBox');
const suggestionsDiv = document.getElementById('suggestions');
const recipesDiv = document.getElementById('recipes');

// Auto-suggestions
searchBox?.addEventListener('input', async function () {
    const query = searchBox.value.trim();
    if (!query) {
        suggestionsDiv.innerHTML = "";
        return;
    }

    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    const data = await res.json();

    if (!data.meals) {
        suggestionsDiv.innerHTML = "";
        return;
    }

    suggestionsDiv.innerHTML = "";
    data.meals.slice(0, 5).forEach(meal => {
        const div = document.createElement('div');
        div.textContent = meal.strMeal;
        div.onclick = () => {
            window.location.href = `recipe.html?id=${meal.idMeal}`;
        };
        suggestionsDiv.appendChild(div);
    });
});

// Search recipes
async function searchRecipes() {
    const query = searchBox.value.trim();
    if (!query) return;

    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    const data = await res.json();

    recipesDiv.innerHTML = "";
    if (!data.meals) {
        recipesDiv.innerHTML = "<p>No recipes found.</p>";
        return;
    }

    data.meals.forEach(meal => {
        const recipeCard = `
            <div class="recipe">
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}" style="width:100%">
                <h3>${meal.strMeal}</h3>
                <button onclick="viewRecipe(${meal.idMeal})">View Details</button>
            </div>
        `;
        recipesDiv.innerHTML += recipeCard;
    });
}

function viewRecipe(id) {
    window.location.href = `recipe.html?id=${id}`;
}

// If a category is passed in URL, load that category
const params = new URLSearchParams(window.location.search);
if (params.has('category')) {
    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${params.get('category')}`)
        .then(res => res.json())
        .then(data => {
            recipesDiv.innerHTML = "";
            data.meals.forEach(meal => {
                recipesDiv.innerHTML += `
                    <div class="recipe">
                        <img src="${meal.strMealThumb}" alt="${meal.strMeal}" style="width:100%">
                        <h3>${meal.strMeal}</h3>
                        <button onclick="viewRecipe(${meal.idMeal})">View Details</button>
                    </div>
                `;
            });
        });
}
