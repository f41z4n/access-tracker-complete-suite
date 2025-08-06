const express = require('express');
const router = express.Router();
const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.PG_URI });

router.get('/', async (req, res) => {
  const result = await pool.query('SELECT * FROM anomaly_flags');
  res.json(result.rows);
});

module.exports = router;
