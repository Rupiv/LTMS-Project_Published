import React from 'react';
import BatchList from '../components/BatchList';

const BatchesPage: React.FC = () => {
  return (
    <div style={{ padding: '24px' }}>
      <h1>Batches</h1>
      <p>Manage training batches and trainee enrollments.</p>
      <BatchList />
    </div>
  );
};

export default BatchesPage;
