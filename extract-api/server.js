const express = require('express');
require('dotenv').config();

const app = express();
const PORT = 4000;

// Sécurité : Vérification du token
app.use((req, res, next) => {
  const token = req.headers['x-api-key'] || req.query.token;
  if (token !== process.env.API_TOKEN) {
    return res.status(403).json({ error: 'Accès interdit - Token invalide' });
  }
  next();
});

// Charger les routes
const tasksRoutes = require('./routes/tasks');
app.use('/', tasksRoutes);

app.listen(PORT, () => {
  console.log(`✅ API running on http://localhost:${PORT}`);
});
