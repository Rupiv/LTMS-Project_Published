import React from 'react';
import { Table, Card } from 'antd';

const BatchList: React.FC = () => {
  const [batches] = React.useState<any[]>([
    { id: '1', name: 'Batch 01-2026', program: 'Web Development', trainer: 'John Doe', startDate: '2026-01-15', capacity: 30, enrolled: 28 },
    { id: '2', name: 'Batch 02-2026', program: 'Data Science', trainer: 'Jane Smith', startDate: '2026-02-01', capacity: 25, enrolled: 22 },
  ]);

  const columns = [
    { title: 'Batch Name', dataIndex: 'name', key: 'name' },
    { title: 'Program', dataIndex: 'program', key: 'program' },
    { title: 'Trainer', dataIndex: 'trainer', key: 'trainer' },
    { title: 'Start Date', dataIndex: 'startDate', key: 'startDate' },
    { title: 'Enrollment', dataIndex: 'enrolled', key: 'enrolled', render: (_: any, record: any) => `${record.enrolled}/${record.capacity}` },
  ];

  return (
    <Card title="Training Batches">
      <Table columns={columns} dataSource={batches} rowKey="id" />
    </Card>
  );
};

export default BatchList;
