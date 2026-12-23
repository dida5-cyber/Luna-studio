require('dotenv').config();

const { Resend } = require('resend');
const resend = new Resend(process.env.RESEND_API_KEY);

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

  try {
    await resend.emails.send({
      from: process.env.FROM_EMAIL,
      to: req.body.email,
      subject: 'Booking Confirmed - Luna Studio',
      html: '<h2>Thank you, ' + req.body.name + '!</h2>' +
            '<p>Your booking is confirmed.</p>' +
            '<p><strong>Service:</strong> ' + req.body.service + '</p>' +
            '<p><strong>Date:</strong> ' + req.body.date + '</p>' +
            '<p><strong>Time:</strong> ' + req.body.time + '</p>' +
            '<p><strong>Reference:</strong> ' + req.body.ref + '</p>' +
            '<p>Please send a $25 deposit via Venmo to @LunaStudio within 24 hours.</p>'
    });
  } catch (e) {
    console.log('Email failed:', e.message);
  }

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