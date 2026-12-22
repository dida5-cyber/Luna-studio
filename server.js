require('dotenv').config();

const express = require('express');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname));

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_KEY
);

app.get('/api/bookings', async function(req, res) {
    const { data, error } = await supabase.from('bookings').select('**');
    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
});

app.post('/api/bookings', async function(req, res) {
    const { error } = await supabase.from('bookings').insert([req.body]);
    if ( error ) return res.status(500).json({ ok: true });
});

app.listen(PORT, function() {
    console.log('Server running at http://localhost:' + PORT);
});