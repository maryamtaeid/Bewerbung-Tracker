const express = require('express');
const router = express.Router();

// POST-Route zur Verarbeitung der Formulardaten
router.post('/submit', (req, res) => {
    const { name, age } = req.body;
    res.send(`<h1>Empfangene Daten</h1><p>Name: ${name}</p><p>Alter: ${age}</p>`);
});

module.exports = router;


router.get('/submit-get', (req, res) => {
  
    const { name, age } = req.query; 
    res.send(`<h1>Ergebnis GET</h1><p>Name: ${name}</p><p>Alter: ${age}</p>`);
});