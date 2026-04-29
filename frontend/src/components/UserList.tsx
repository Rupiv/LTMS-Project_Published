import React from 'react';
import { Table, Card } from 'antd';

const UserList: React.FC = () => {
  const [users] = React.useState<any[]>([
    { id: '1', firstName: 'John', lastName: 'Doe', email: 'john@example.com', role: 'trainer', phone: '+91-9876543210', status: 'Active' },
    { id: '2', firstName: 'Jane', lastName: 'Smith', email: 'jane@example.com', role: 'trainee', phone: '+91-9876543211', status: 'Active' },
    { id: '3', firstName: 'Mike', lastName: 'Johnson', email: 'mike@example.com', role: 'admin', phone: '+91-9876543212', status: 'Active' },
  ]);

  const columns = [
    { title: 'Name', dataIndex: 'firstName', key: 'name', render: (_: any, record: any) => `${record.firstName} ${record.lastName}` },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { title: 'Role', dataIndex: 'role', key: 'role' },
    { title: 'Phone', dataIndex: 'phone', key: 'phone' },
    { title: 'Status', dataIndex: 'status', key: 'status' },
  ];

  return (
    <Card title="Users">
      <Table columns={columns} dataSource={users} rowKey="id" />
    </Card>
  );
};

export default UserList;
