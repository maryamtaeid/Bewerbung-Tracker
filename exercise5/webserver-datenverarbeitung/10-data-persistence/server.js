
const express = require('express');
// const fs = require('fs');
const fs = require('fs/promises');// Nutzung der Promise-basierten fs-API
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware zur Verarbeitung von POST-Daten
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

// Statisches Verzeichnis bereitstellen
app.use(express.static(path.join(__dirname, 'public')));

// Route zur Bearbeitung der Datenquelle
// app.post('/addCity', (req, res) => {
//     const newCity = {
//         name: req.body.cityName,
//         population: Number(req.body.population),
//     };

//     // JSON-Datenquelle einlesen
//     fs.readFile('data/cities.json', 'utf8', (err, data) => {
//         if (err) {
//             return res.status(500).send('Fehler beim Lesen der Datenquelle');
//         }

//         console.log(data);
//         const cities = JSON.parse(data);
//         cities.push(newCity);

//         // JSON-Datenquelle aktualisieren
//         fs.writeFile('data/cities.json', JSON.stringify(cities, null, 2), (err) => {
//             if (err) {
//                 return res.status(500).send('Fehler beim Schreiben der Datenquelle');
//             }
//             res.send('Stadt erfolgreich hinzugefügt');
//         });
//     });
// });
// Obige Route mit async/await umgeschrieben

app.post('/addCity', async (req, res) => {
    try {
        const data = await fs.readFile('data/cities.json', 'utf8'); 
        const cities = JSON.parse(data);
        cities.push({ name: req.body.cityName, population: Number(req.body.population) });
        
        await fs.writeFile('data/cities.json', JSON.stringify(cities, null, 2)); 
        res.send('City added successfully with async/await!');
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

app.get('/time', (req, res) => {
    const currentTime = new Date().toLocaleTimeString();
    res.send(`<h1>Aktuelle Uhrzeit</h1><p>Es ist ${currentTime}</p>`);
});

app.listen(PORT, () => {
    console.log(`Server läuft auf http://localhost:${PORT}`);
});