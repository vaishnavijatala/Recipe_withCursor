const { init, getDb, save } = require('./db.js');

async function seed() {
  await init();
  const db = getDb();

  db.exec('DELETE FROM recipes');
  db.exec('DELETE FROM moods');

  db.transaction(() => {
    const moods = [
      { id: 1, name: 'Happy' },
      { id: 2, name: 'Cozy' },
      { id: 3, name: 'Stressed' },
      { id: 4, name: 'Adventurous' },
      { id: 5, name: 'Lazy' },
      { id: 6, name: 'Comforting' },
    ];
    const recipes = [
      { mood_id: 1, name: 'Rainbow Buddha Bowl', description: 'A colorful, nutritious bowl that brings joy with every bite.', ingredients: 'Quinoa, chickpeas, avocado, shredded cabbage, edamame, tahini, lemon', instructions: '1. Cook quinoa. 2. Arrange colorful vegetables in a bowl. 3. Top with chickpeas and avocado. 4. Drizzle with tahini dressing.' },
      { mood_id: 1, name: 'Sunshine Citrus Salad', description: 'Bright, zesty salad that matches your sunny mood.', ingredients: 'Oranges, grapefruit, arugula, feta, mint, olive oil, honey', instructions: '1. Segment citrus fruits. 2. Toss with arugula and mint. 3. Add crumbled feta. 4. Drizzle with olive oil and honey.' },
      { mood_id: 1, name: 'Berry Bliss Smoothie Bowl', description: 'A vibrant, Instagram-worthy breakfast that tastes as good as it looks.', ingredients: 'Mixed berries, banana, yogurt, granola, chia seeds', instructions: '1. Blend berries and banana with yogurt. 2. Pour into bowl. 3. Top with granola and chia seeds.' },
      { mood_id: 2, name: 'Creamy Tomato Soup', description: 'Warm, velvety soup perfect for a cozy evening.', ingredients: 'Tomatoes, onion, garlic, cream, basil, vegetable broth', instructions: '1. Sauté onion and garlic. 2. Add tomatoes and broth. 3. Simmer 20 min. 4. Blend until smooth. 5. Stir in cream and basil.' },
      { mood_id: 2, name: 'Honey Cinnamon Oatmeal', description: 'A warm bowl of comfort that feels like a hug.', ingredients: 'Oats, milk, honey, cinnamon, walnuts, dried cranberries', instructions: '1. Cook oats in milk. 2. Stir in honey and cinnamon. 3. Top with walnuts and cranberries.' },
      { mood_id: 2, name: 'Shepherd\'s Pie', description: 'Classic comfort food with a hearty meat and veggie filling.', ingredients: 'Ground beef, peas, carrots, mashed potatoes, onion, gravy', instructions: '1. Brown beef with onion. 2. Add vegetables and gravy. 3. Top with mashed potatoes. 4. Bake at 375°F for 25 min.' },
      { mood_id: 3, name: 'Mediterranean Pasta', description: 'Simple, soothing pasta that requires minimal effort.', ingredients: 'Pasta, olive oil, garlic, cherry tomatoes, olives, feta', instructions: '1. Cook pasta. 2. Sauté garlic in olive oil. 3. Add tomatoes until bursting. 4. Toss with pasta, olives, and feta.' },
      { mood_id: 3, name: 'Easy Veggie Stir-Fry', description: 'Quick, stress-free dinner in under 20 minutes.', ingredients: 'Rice, mixed vegetables, soy sauce, garlic, ginger, sesame oil', instructions: '1. Cook rice. 2. Stir-fry vegetables with garlic and ginger. 3. Add soy sauce and sesame oil. 4. Serve over rice.' },
      { mood_id: 3, name: 'Avocado Toast with Egg', description: 'Minimal prep, maximum satisfaction.', ingredients: 'Bread, avocado, egg, salt, pepper, red pepper flakes', instructions: '1. Toast bread. 2. Mash avocado on top. 3. Fry or poach egg. 4. Place egg on toast. Season.' },
      { mood_id: 4, name: 'Thai Green Curry', description: 'Bold flavors and exotic spices for the adventurous eater.', ingredients: 'Chicken, coconut milk, green curry paste, basil, lime, bamboo shoots', instructions: '1. Fry curry paste. 2. Add chicken and coconut milk. 3. Simmer with bamboo shoots. 4. Finish with basil and lime.' },
      { mood_id: 4, name: 'Miso-Glazed Salmon', description: 'Umami-rich Japanese-inspired dish to tantalize your taste buds.', ingredients: 'Salmon, miso paste, mirin, ginger, green onions', instructions: '1. Mix miso, mirin, and ginger. 2. Marinate salmon 30 min. 3. Broil 8-10 min. 4. Top with green onions.' },
      { mood_id: 4, name: 'Moroccan Tagine', description: 'Aromatic North African stew with warm spices.', ingredients: 'Chicken, chickpeas, apricots, cumin, cinnamon, olives', instructions: '1. Brown chicken. 2. Add spices, chickpeas, and apricots. 3. Simmer 45 min. 4. Serve with couscous.' },
      { mood_id: 5, name: '5-Ingredient Quesadilla', description: 'Maximum flavor with minimal effort.', ingredients: 'Tortillas, cheese, black beans, salsa, avocado', instructions: '1. Fill tortilla with cheese, beans, salsa. 2. Fold and cook in skillet 2 min per side. 3. Serve with avocado.' },
      { mood_id: 5, name: 'No-Cook Caprese', description: 'Fresh and delicious—no cooking required.', ingredients: 'Mozzarella, tomatoes, basil, balsamic, olive oil', instructions: '1. Slice tomatoes and mozzarella. 2. Layer with basil. 3. Drizzle balsamic and olive oil.' },
      { mood_id: 5, name: 'Microwave Mug Cake', description: 'Single-serving dessert in 90 seconds.', ingredients: 'Flour, sugar, cocoa, milk, oil, chocolate chips', instructions: '1. Mix dry ingredients in mug. 2. Add milk and oil. 3. Microwave 90 sec. 4. Top with chocolate chips.' },
      { mood_id: 6, name: 'Classic Mac and Cheese', description: 'Creamy, cheesy goodness that never disappoints.', ingredients: 'Macaroni, cheddar, milk, butter, flour', instructions: '1. Make roux with butter and flour. 2. Add milk and cheese for sauce. 3. Mix with cooked macaroni. 4. Bake until bubbly.' },
      { mood_id: 6, name: 'Chicken Noodle Soup', description: 'The ultimate comfort food for any day.', ingredients: 'Chicken, noodles, carrots, celery, onion, broth', instructions: '1. Simmer chicken in broth. 2. Add vegetables and noodles. 3. Shred chicken. 4. Season and serve.' },
      { mood_id: 6, name: 'Grilled Cheese & Tomato', description: 'Simple, satisfying, and always hits the spot.', ingredients: 'Bread, cheddar, butter, tomato soup', instructions: '1. Butter bread. 2. Add cheese between slices. 3. Grill until golden. 4. Serve with warm tomato soup.' },
    ];
    for (const mood of moods) {
      db.run('INSERT INTO moods (id, name) VALUES (?, ?)', mood.id, mood.name);
    }
    for (const recipe of recipes) {
      db.run(
        'INSERT INTO recipes (mood_id, name, description, ingredients, instructions) VALUES (?, ?, ?, ?, ?)',
        recipe.mood_id,
        recipe.name,
        recipe.description,
        recipe.ingredients,
        recipe.instructions
      );
    }
  });

  save();
  console.log('Database seeded successfully!');
}

seed();
