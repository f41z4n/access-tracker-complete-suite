const express = require('express');
const router = express.Router();
const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.PG_URI });

router.post('/start', async (req, res) => {
  const { name, start_date, end_date } = req.body;
  await pool.query('INSERT INTO review_cycles (name, start_date, end_date) VALUES ($1, $2, $3)', [name, start_date, end_date]);
  res.sendStatus(201);
});

router.get('/status', async (req, res) => {
  const result = await pool.query('SELECT * FROM review_cycles');
  res.json(result.rows);
});

module.exports = router;
