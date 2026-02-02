// server.js
const express = require('express');
const cors = require('cors');
const app = express();

// Middleware zur Aktivierung von CORS
app.use(cors({
  origin: 'http://localhost:5500', // Erlaubt nur Anfragen von dieser URL
  methods: 'GET,POST'
}));

app.get('/data', (req, res) => {
  res.json({ message: 'CORS-Anfrage erfolgreich!' });
});

app.listen(3000, () => {
  console.log('Server läuft auf http://localhost:3000');
});
