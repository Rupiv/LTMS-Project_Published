import React from 'react';
import { Table, Card } from 'antd';

const AssessmentList: React.FC = () => {
  const [assessments] = React.useState<any[]>([
    { id: '1', title: 'HTML Assessment', type: 'Pre-Assessment', program: 'Web Development', questions: 10, status: 'Active' },
    { id: '2', title: 'CSS Assessment', type: 'Post-Assessment', program: 'Web Development', questions: 15, status: 'Active' },
  ]);

  const columns = [
    { title: 'Assessment Title', dataIndex: 'title', key: 'title' },
    { title: 'Type', dataIndex: 'type', key: 'type' },
    { title: 'Program', dataIndex: 'program', key: 'program' },
    { title: 'Questions', dataIndex: 'questions', key: 'questions' },
    { title: 'Status', dataIndex: 'status', key: 'status' },
  ];

  return (
    <Card title="Assessments">
      <Table columns={columns} dataSource={assessments} rowKey="id" />
    </Card>
  );
};

export default AssessmentList;
