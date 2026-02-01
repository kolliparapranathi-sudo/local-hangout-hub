const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname)));

app.get('/api/places', (req, res) => {
  const city = (req.query.city || '').toLowerCase();
  const category = (req.query.category || '').toLowerCase();

  fs.readFile(path.join(__dirname, 'data.json'), 'utf8', (err, data) => {
    if (err) return res.status(500).json({ error: 'Failed to read data' });
    let places = JSON.parse(data || '[]');
    if (city) places = places.filter(p => p.city && p.city.toLowerCase() === city);
    if (category) places = places.filter(p => p.category && p.category.toLowerCase() === category);
    res.json(places);
  });
});

// AI recommendation endpoint removed

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
