const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname));

const dataDir = path.join(__dirname, 'data' );
const dataFile = path.join(dataDir, 'bookings.json');

// Create data folder on startup if it does not exist
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

function readBookings() {
    if (!fs.existsSync(dataFiile)) return [];
    const raw = fs.readFileSync(dataFile, 'utf8').trim();
    if(!raw) return [];
    try { return JSON.parse(raw); } catch (e) { return []; }
}

function writeBookings(data) {
    if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
    }
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
}

app.get('/api/bookings', function(req, res) {
    res.json(readBookings());
});

app.post('/api/bookings', function(req, res) {
    const data = readBookings();
    data.push(req.body);
    writeBooksings(data);
    res.json({ ok: true });
});

app.listen(PORT, function() {
    console.log('Server running at http://localhost' + PORT);
});