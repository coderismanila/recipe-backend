const express = require("express");
const fs = require("fs");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

const recipesFile = "recipes.json";

// Load recipes from file
function loadRecipes() {
    if (!fs.existsSync(recipesFile)) {
        fs.writeFileSync(recipesFile, JSON.stringify([]));
    }
    return JSON.parse(fs.readFileSync(recipesFile));
}

// Save recipes to file
function saveRecipes(data) {
    fs.writeFileSync(recipesFile, JSON.stringify(data, null, 2));
}

// Get all recipes
app.get("/recipes", (req, res) => {
    res.json(loadRecipes());
});

// Get single recipe
app.get("/recipes/:id", (req, res) => {
    const recipes = loadRecipes();
    const recipe = recipes.find(r => r.id === req.params.id);
    recipe ? res.json(recipe) : res.status(404).json({ error: "Recipe not found" });
});

// Add new recipe
app.post("/recipes", (req, res) => {
    const recipes = loadRecipes();
    const newRecipe = { id: Date.now().toString(), ...req.body };
    recipes.push(newRecipe);
    saveRecipes(recipes);
    res.json({ success: true, recipe: newRecipe });
});

// Delete recipe (optional)
app.delete("/recipes/:id", (req, res) => {
    let recipes = loadRecipes();
    recipes = recipes.filter(r => r.id !== req.params.id);
    saveRecipes(recipes);
    res.json({ success: true });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
