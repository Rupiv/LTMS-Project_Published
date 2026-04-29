import React from 'react';
import SessionList from '../components/SessionList';

const SessionsPage: React.FC = () => {
  return (
    <div style={{ padding: '24px' }}>
      <h1>Training Sessions</h1>
      <p>Manage training sessions and mark attendance.</p>
      <SessionList />
    </div>
  );
};

export default SessionsPage;
