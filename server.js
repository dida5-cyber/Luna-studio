// Import built-in Node modules and Express
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Allow server to read JSON from form submissions
app.use(express.json());

// Serve all static files (index.html, style.css, script.js, images)
app.use(express.static(__dirname));

// Path to our bookingd data file
const dataFile = path.join(__dirname, 'data', 'bookings.json');

//GET endpoint: return all saved bookings
app.get('/api/bookings', function(req, res) {
    const data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
    res.json(data);
});

// POST endpoint: save a new booking
app.post('/api/bookings',  function(req, res) {
    const data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
    data.push(req.body);
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
    res.json({ ok: true });
});

// Start the server
app.listen(PORT, function() {
    console.log('server running at http://localhost:' + PORT);
});