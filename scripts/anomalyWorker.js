const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.PG_URI });

async function detectAnomalies() {
  const res = await pool.query(\`
    SELECT a.employee_id, a.software_id, a.access_level, e.role
    FROM access_map a JOIN employees e ON e.id = a.employee_id
    WHERE a.access_level = 'Admin' AND e.role != 'IT'
  \`);

  for (const row of res.rows) {
    await pool.query(
      'INSERT INTO anomaly_flags (employee_id, software_id, reason) VALUES ($1, $2, $3)',
      [row.employee_id, row.software_id, 'Admin access granted to non-IT user']
    );
  }
}

setInterval(detectAnomalies, 60000);
