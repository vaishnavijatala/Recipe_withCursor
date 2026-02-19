const moodButtons = document.getElementById('mood-buttons');
const moodSection = document.getElementById('mood-section');
const recipeSection = document.getElementById('recipe-section');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const errorMessage = document.getElementById('error-message');

const recipeName = document.getElementById('recipe-name');
const recipeDescription = document.getElementById('recipe-description');
const recipeIngredients = document.getElementById('recipe-ingredients');
const recipeInstructions = document.getElementById('recipe-instructions');
const moodBadge = document.getElementById('mood-badge');
const newRecipeBtn = document.getElementById('new-recipe-btn');

let currentMoodId = null;
let currentMoodName = null;
let excludedRecipeIds = [];

function showSection(section) {
  moodSection.classList.add('hidden');
  recipeSection.classList.add('hidden');
  loading.classList.add('hidden');
  error.classList.add('hidden');

  if (section === 'mood') moodSection.classList.remove('hidden');
  if (section === 'recipe') recipeSection.classList.remove('hidden');
  if (section === 'loading') loading.classList.remove('hidden');
  if (section === 'error') error.classList.remove('hidden');
}

function showError(message) {
  errorMessage.textContent = message;
  showSection('error');
}

async function fetchMoods() {
  const res = await fetch('/api/moods');
  if (!res.ok) throw new Error('Failed to load moods');
  return res.json();
}

async function fetchRecipe(moodId, exclude = []) {
  const params = new URLSearchParams();
  if (exclude.length) params.set('exclude', exclude.join(','));
  const url = `/api/recipes/${moodId}${params.toString() ? '?' + params : ''}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to load recipe');
  return res.json();
}

function renderRecipe(recipe) {
  recipeName.textContent = recipe.name;
  recipeDescription.textContent = recipe.description;
  recipeIngredients.textContent = recipe.ingredients;
  recipeInstructions.textContent = recipe.instructions;
  moodBadge.textContent = currentMoodName;
}

async function loadRecipe() {
  if (!currentMoodId) return;
  showSection('loading');
  try {
    const recipe = await fetchRecipe(currentMoodId, excludedRecipeIds);
    excludedRecipeIds.push(recipe.id);
    renderRecipe(recipe);
    showSection('recipe');
  } catch (err) {
    showError(err.message || 'Could not load a recipe. Try another mood!');
  }
}

async function init() {
  try {
    const moods = await fetchMoods();
    moodButtons.innerHTML = moods
      .map(
        (m) =>
          `<button class="mood-btn px-6 py-3 rounded-xl bg-sage/20 hover:bg-sage/30 text-charcoal font-medium transition-all" data-mood-id="${m.id}" data-mood-name="${m.name}">${m.name}</button>`
      )
      .join('');

    moodButtons.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentMoodId = Number(btn.dataset.moodId);
        currentMoodName = btn.dataset.moodName;
        excludedRecipeIds = [];
        loadRecipe();
      });
    });

    newRecipeBtn.addEventListener('click', loadRecipe);

    showSection('mood');
  } catch (err) {
    showError('Failed to load moods. Is the server running?');
  }
}

init();
