const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const passport = require('passport');
require('dotenv').config();
require('./auth/azure');

const app = express();
const port = process.env.PORT || 3001;
const pool = new Pool({ connectionString: process.env.PG_URI });

app.use(cors());
app.use(express.json());
app.use(passport.initialize());

app.get('/employees', async (req, res) => {
  const result = await pool.query('SELECT * FROM employees');
  res.json(result.rows);
});

app.get('/software', async (req, res) => {
  const result = await pool.query('SELECT * FROM software');
  res.json(result.rows);
});

app.get('/access-map/:employeeId', async (req, res) => {
  const result = await pool.query(
    'SELECT s.name AS software, a.access_level FROM access_map a JOIN software s ON a.software_id = s.id WHERE a.employee_id = $1',
    [req.params.employeeId]
  );
  res.json(result.rows);
});

app.use('/review', require('./routes/review'));
app.use('/anomalies', require('./routes/anomaly'));

app.get('/auth/azure', passport.authenticate('azuread-openidconnect'));
app.post('/auth/azure/callback', passport.authenticate('azuread-openidconnect', { failureRedirect: '/' }),
  (req, res) => res.redirect('/')
);

app.listen(port, () => console.log(`Backend running on port ${port}`));
