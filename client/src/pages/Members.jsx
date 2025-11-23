import React from 'react';
import { useEffect, useState } from 'react';
import { members } from '../api/api';

export default function Members() {
  const [membersList, setMembersList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const response = await members.getAll();
        setMembersList(response.data);
      } catch (err) {
        setError('Failed to fetch members');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMembers();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={styles.container}>
      <h1>Members</h1>
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Join Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {membersList.map((member) => (
            <tr key={member._id}>
              <td>
                {member.user?.profile?.firstName}{' '}
                {member.user?.profile?.lastName}
              </td>
              <td>{member.user?.email}</td>
              <td>{member.membershipStatus}</td>
              <td>{new Date(member.joinDate).toLocaleDateString()}</td>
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
