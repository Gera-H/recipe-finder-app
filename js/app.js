// DOM
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const errorMsg = document.getElementById('errorMsg');
const loadingIndicator = document.getElementById('loadingIndicator');
const resultsGrid = document.getElementById('resultsGrid');
const noResults = document.getElementById('noResults');
const resultsSection = document.getElementById('resultsSection');
const detailSection = document.getElementById('detailSection');

// Storing the last results to prevent loading API again
let lastResults = [];

// Event listeners
searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

// Search
async function handleSearch() {
    const query = searchInput.value.trim();
// Checking if there is a valid query
    if (!query) {
        errorMsg.textContent = 'Sorry, please enter a search term ;D';
        return;
    }
    errorMsg.textContent = '';
    // Hiding previos search while loading
    loadingIndicator.style.display = 'block';
    resultsGrid.innerHTML = '';
    noResults.style.display = 'none';
    try {
        const meals = await searchMeals(query);
        if (!meals) {
            // If API returns null — no results
            noResults.style.display = 'block';
            lastResults = [];
        } else {
            lastResults = meals;
            displayResults(meals);
        }
    } catch (error) {
        console.error('Error fetching meals:', error);
        noResults.textContent = 'Sorry, something went wrong. Please try again. :D';
        noResults.style.display = 'block';
    } finally {
        // Hiding the loading indicator
        loadingIndicator.style.display = 'none';
    }
}

// API Calls

// Meal search by name.
async function searchMeals(query) {
    const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`
    );
    const data = await response.json();
    return data.meals;
}

// Meal search by ID
async function lookupMeal(mealId) {
    const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`
    );
    const data = await response.json();
    return data.meals ? data.meals[0] : null;
}

// Search results display
function displayResults(meals) {
    resultsGrid.innerHTML = '';
    meals.forEach(function (meal) {
        // Card where meal will be put on
	const card = document.createElement('div');
        card.className = 'meal-card';
	// Image of card
        const img = document.createElement('img');
        img.src = meal.strMealThumb;
        img.alt = meal.strMeal;
	// Name of card
        const name = document.createElement('h3');
        name.textContent = meal.strMeal;
	// Categories of card
        const category = document.createElement('span');
        category.className = 'meal-category';
        category.textContent = meal.strCategory;
	// Adding content to card const
        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(category);

        // Click handler to show detail view
        card.addEventListener('click', function () {
            showDetail(meal.idMeal);
        });
        resultsGrid.appendChild(card);
    });
}

// View details
async function showDetail(mealId) {
    // Hide results, show detail section
    resultsSection.style.display = 'none';
    detailSection.style.display = 'block';
    detailSection.innerHTML = '<div class="loading"><div class="spinner"></div><p>Loading recipe details... Please wait :D</p></div>';
    try {
        const meal = await lookupMeal(mealId);
        if (!meal) {
            detailSection.innerHTML = '<p>Sorry, recipe was not found :(</p>';
            return;
        }
        // Ingredients list
        const ingredients = getIngredients(meal);

        // YouTube link if available
        let youtubeLink = '';
        if (meal.strYoutube) {
            youtubeLink = `
                <a href="${meal.strYoutube}" target="_blank" class="youtube-link">
                    → Watch on YouTube
                </a>
            `;
        }
	// Section to be able to show previous results when clicking the back button.
        detailSection.innerHTML = `
            <button id="backBtn" class="back-btn">← Back to Results</button>
            <div class="detail-top">
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class="detail-img">
                <div class="detail-right">
                    <h2 class="detail-title">${meal.strMeal}</h2>
                    <p class="detail-meta">
                        <span class="detail-category">${meal.strCategory}</span>
                        <span class="detail-area">${meal.strArea}</span>
                    </p>
                    <h3>Ingredients</h3>
                    <div class="ingredients-grid">
                        ${ingredients.map(function (ing) {
                            return `<div class="ingredient-item">${ing.measure} ${ing.ingredient}</div>`;
                        }).join('')}
                    </div>
                    <h3>Instructions</h3>
                    <div class="instructions">
                        ${meal.strInstructions
                            .split('\n')
                            .filter(function (line) { return line.trim() !== ''; })
                            .map(function (para) { return '<p>' + para.trim() + '</p>'; })
                            .join('')}
                    </div>
                    ${youtubeLink}
                </div>
            </div>
        `;

        // Back button listener
        document.getElementById('backBtn').addEventListener('click', goBackToResults);

    } catch (error) {
        console.error('Error fetching meal details:', error);
        detailSection.innerHTML = '<p>Sorry, something went wrong. Please try again. :D</p>';
    }
}

// Extracting Ingredients
// Doing some research, the API stores ingredients in strIngredient1..20 and strMeasure1..20
function getIngredients(meal) {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
        const ingredient = meal['strIngredient' + i];
        const measure = meal['strMeasure' + i];

        // Only add if ingredient is not empty
        if (ingredient && ingredient.trim()) {
            ingredients.push({
                ingredient: ingredient.trim(),
                measure: measure ? measure.trim() : ''
            });
        }
    }
    return ingredients;
}

// Back to results section
// Results are still in the DOM, meaning nothing else is needed
function goBackToResults() {
    detailSection.style.display = 'none';
    detailSection.innerHTML = '';
    resultsSection.style.display = 'block';
}
