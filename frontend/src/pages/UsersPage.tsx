import React from 'react';
import UserList from '../components/UserList';

const UsersPage: React.FC = () => {
  return (
    <div style={{ padding: '24px' }}>
      <h1>User Management</h1>
      <p>Manage all system users and their roles.</p>
      <UserList />
    </div>
  );
};

export default UsersPage;
