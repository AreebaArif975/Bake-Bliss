const recipes = [
    { name: 'Smores Brownies', ingredients: ['eggs', 'brown sugar', 'butter', 'salt', 'chocolate bars', 'vanilla', 'flour', 'graham cracker crumbs', 'marshmallow creme', 'baking powder'] },
    { name: 'Hot Chocolate Bombs', ingredients: ['chocolate', 'marshmallows', 'chocolate milk powder'] },
    { name: 'Brownies', ingredients: ['chocolatechips', 'eggs', 'granulated sugar', 'butter', 'salt', 'vanilla', 'flour', 'cocoa powder'] },
    { name: 'Brownie Cookies', ingredients: ['chocolatechips', 'eggs', 'brown sugar', 'sugar', 'butter', 'salt', 'vanilla', 'flour', 'cocoa powder', 'bittersweet chocolate', 'baking powder'] },
];

function searchRecipes() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const ingredientsToSearch = searchInput.split(',').map(ingredient => ingredient.trim());
    const recipeResultsContainer = document.getElementById('recipeResults');
    recipeResultsContainer.innerHTML = '';

    recipes.forEach(recipe => {
        const hasAllIngredients = ingredientsToSearch.every(ingredient =>
            recipe.ingredients.some(recipeIngredient => recipeIngredient.toLowerCase().includes(ingredient))
        );

        if (hasAllIngredients) {
            const recipeCard = document.createElement('div');
            recipeCard.className = 'recipe-card';
            recipeCard.textContent = recipe.name;
            recipeResultsContainer.appendChild(recipeCard);
        }
    });

    if (recipeResultsContainer.children.length === 0) {
        const noResultsMessage = document.createElement('p');
        noResultsMessage.textContent = 'No recipes found.';
        recipeResultsContainer.appendChild(noResultsMessage);
    }
}
