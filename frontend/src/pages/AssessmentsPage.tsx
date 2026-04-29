import React from 'react';
import AssessmentList from '../components/AssessmentList';

const AssessmentsPage: React.FC = () => {
  return (
    <div style={{ padding: '24px' }}>
      <h1>Assessments</h1>
      <p>Manage trainee assessments and evaluations.</p>
      <AssessmentList />
    </div>
  );
};

export default AssessmentsPage;
