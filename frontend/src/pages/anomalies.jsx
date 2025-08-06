import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function AnomaliesPage() {
  const [flags, setFlags] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3001/anomalies')
      .then(res => setFlags(res.data));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Anomaly Flags</h2>
      <ul>
        {flags.map(f => (
          <li key={f.id}>
            Employee #{f.employee_id} - Software #{f.software_id}: {f.reason}
          </li>
        ))}
      </ul>
    </div>
  );
}
