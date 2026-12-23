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

// Middleware: only admins with correct password can continue
function requireAdmin(req, res, next) {
  const key = req.headers['x-admin-key'];
  if (!process.env.ADMIN_PASSWORD || key !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

// Public: clients create bookings
app.post('/api/bookings', async function(req, res) {
  const { error } = await supabase.from('bookings').insert([req.body]);
  if (error) return res.status(500).json({ error: error.message });
  res.json({ ok: true });
});

// Admin only: view all bookings, newest first
app.get('/api/bookings', requireAdmin, async function(req, res) {
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

app.listen(PORT, function() {
  console.log('Server running at http://localhost:' + PORT);
});