import React from 'react';
import { useEffect, useState } from 'react';
import { auth } from '../api/api';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await auth.getMe();
        setUser(response.data);
      } catch (error) {
        console.error('Failed to fetch user:', error);
        localStorage.removeItem('token');
        window.location.href = '/login';
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>Gym Management Dashboard</h1>
        <button onClick={handleLogout} style={styles.logoutButton}>
          Logout
        </button>
      </header>

      <div style={styles.content}>
        <div style={styles.card}>
          <h2>Welcome {user?.profile?.firstName || 'User'}</h2>
          <p>Email: {user?.email}</p>
          <p>Role: {user?.role?.name}</p>
        </div>

        <div style={styles.card}>
          <h3>Quick Links</h3>
          <ul style={styles.links}>
            <li>
              <a href="/members">View Members</a>
            </li>
            <li>
              <a href="/trainers">View Trainers</a>
            </li>
            <li>
              <a href="/schedules">View Schedules</a>
            </li>
            <li>
              <a href="/payments">View Payments</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#333',
    color: 'white',
    padding: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoutButton: {
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  content: {
    padding: '20px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  card: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '20px',
  },
  links: {
    listStyle: 'none',
    padding: 0,
  },
};
