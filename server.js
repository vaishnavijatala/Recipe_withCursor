const express = require('express');
const path = require('path');
const { init, getDb, save } = require('./db.js');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let db;

// Get all moods
app.get('/api/moods', (req, res) => {
  try {
    const moods = db.prepare('SELECT * FROM moods ORDER BY name').all();
    res.json(moods);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get a random recipe for a mood (optionally exclude specific recipe IDs)
app.get('/api/recipes/:moodId', (req, res) => {
  try {
    const { moodId } = req.params;
    const excludeIds = req.query.exclude
      ? req.query.exclude.split(',').map(Number).filter(Boolean)
      : [];

    let query = 'SELECT * FROM recipes WHERE mood_id = ?';
    const params = [moodId];

    if (excludeIds.length > 0) {
      const placeholders = excludeIds.map(() => '?').join(',');
      query += ` AND id NOT IN (${placeholders})`;
      params.push(...excludeIds);
    }

    query += ' ORDER BY RANDOM() LIMIT 1';

    const recipe = db.prepare(query).get(...params);

    if (!recipe) {
      return res.status(404).json({ error: 'No recipe found for this mood' });
    }

    res.json(recipe);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

async function start() {
  await init();
  db = getDb();
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

start();
