import React from 'react';
import { Table, Card } from 'antd';

const SessionList: React.FC = () => {
  const [sessions] = React.useState<any[]>([
    { id: '1', topic: 'HTML Basics', program: 'Web Development', trainer: 'John Doe', date: '2026-04-28', time: '10:00 AM', venue: 'Room 101' },
    { id: '2', topic: 'CSS Advanced', program: 'Web Development', trainer: 'John Doe', date: '2026-04-29', time: '2:00 PM', venue: 'Room 102' },
  ]);

  const columns = [
    { title: 'Topic', dataIndex: 'topic', key: 'topic' },
    { title: 'Program', dataIndex: 'program', key: 'program' },
    { title: 'Trainer', dataIndex: 'trainer', key: 'trainer' },
    { title: 'Date', dataIndex: 'date', key: 'date' },
    { title: 'Time', dataIndex: 'time', key: 'time' },
    { title: 'Venue', dataIndex: 'venue', key: 'venue' },
  ];

  return (
    <Card title="Training Sessions">
      <Table columns={columns} dataSource={sessions} rowKey="id" />
    </Card>
  );
};

export default SessionList;
