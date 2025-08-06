import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ReviewPage() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3001/review/status')
      .then(res => setReviews(res.data));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Access Review Campaigns</h2>
      <ul>
        {reviews.map(r => (
          <li key={r.id}>{r.name} - {r.status}</li>
        ))}
      </ul>
    </div>
  );
}
