import React from 'react';
import ProgramList from '../components/ProgramList';
import { PageHeader } from '../components/PageHeader';

const ProgramsPage: React.FC = () => {
  return (
    <div style={{ padding: '24px' }}>
      <h1>Training Programs</h1>
      <p>Manage your training programs and their details.</p>
      <ProgramList />
    </div>
  );
};

export default ProgramsPage;
