import React from 'react';
import { Table, Card, Button, Space, Modal, Form, Input, Select } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { programService } from '../services';

const ProgramList: React.FC = () => {
  const [programs, setPrograms] = React.useState<any[]>([
    { id: '1', title: 'Web Development', type: 'Online', duration: 12, level: 'Beginner', skills: 'HTML, CSS, JS' },
    { id: '2', title: 'Data Science', type: 'Blended', duration: 16, level: 'Intermediate', skills: 'Python, ML' },
  ]);

  const [isModalVisible, setIsModalVisible] = React.useState(false);
  const [form] = Form.useForm();

  const columns = [
    { title: 'Program Title', dataIndex: 'title', key: 'title' },
    { title: 'Type', dataIndex: 'type', key: 'type' },
    { title: 'Duration (weeks)', dataIndex: 'duration', key: 'duration' },
    { title: 'Level', dataIndex: 'level', key: 'level' },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: any) => (
        <Space>
          <Button type="link" icon={<EditOutlined />}>Edit</Button>
          <Button type="link" danger icon={<DeleteOutlined />}>Delete</Button>
        </Space>
      ),
    },
  ];

  return (
    <Card title="Training Programs">
      <Button
        type="primary"
        icon={<PlusOutlined />}
        onClick={() => setIsModalVisible(true)}
        style={{ marginBottom: '16px' }}
      >
        Add Program
      </Button>

      <Table columns={columns} dataSource={programs} rowKey="id" />

      <Modal
        title="Add Training Program"
        visible={isModalVisible}
        onOk={() => setIsModalVisible(false)}
        onCancel={() => setIsModalVisible(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item label="Program Title" name="title">
            <Input />
          </Form.Item>
          <Form.Item label="Type" name="type">
            <Select options={[
              { label: 'Online', value: 'Online' },
              { label: 'Offline', value: 'Offline' },
              { label: 'Blended', value: 'Blended' },
            ]} />
          </Form.Item>
          <Form.Item label="Duration (weeks)" name="duration">
            <Input type="number" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default ProgramList;
