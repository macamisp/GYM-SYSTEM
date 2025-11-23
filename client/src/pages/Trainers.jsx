import React from 'react';
import { useEffect, useState } from 'react';
import { trainers } from '../api/api';

export default function Trainers() {
  const [trainersList, setTrainersList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTrainers = async () => {
      try {
        const response = await trainers.getAll();
        setTrainersList(response.data);
      } catch (err) {
        setError('Failed to fetch trainers');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTrainers();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={styles.container}>
      <h1>Trainers</h1>
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Hourly Rate</th>
            <th>Rating</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {trainersList.map((trainer) => (
            <tr key={trainer._id}>
              <td>
                {trainer.user?.profile?.firstName}{' '}
                {trainer.user?.profile?.lastName}
              </td>
              <td>{trainer.user?.email}</td>
              <td>${trainer.hourlyRate}</td>
              <td>{trainer.rating} ★</td>
              <td>{trainer.isActive ? 'Active' : 'Inactive'}</td>
              <td>
                <button>View</button>
                <button>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: {
    padding: '20px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '20px',
    backgroundColor: 'white',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
};
