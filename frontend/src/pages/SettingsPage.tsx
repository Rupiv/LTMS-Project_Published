import React from 'react';
import { Card, Form, Input, Button, message, Select } from 'antd';
import { useAuth } from '../context/AuthContext';

const SettingsPage: React.FC = () => {
  const { user } = useAuth();
  const [form] = Form.useForm();

  const handleUpdate = (values: any) => {
    message.success('Settings updated successfully');
  };

  return (
    <div style={{ padding: '24px', maxWidth: '600px' }}>
      <h1>Settings</h1>

      <Card title="Application Settings" style={{ marginTop: '16px' }}>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleUpdate}
        >
          <Form.Item
            label="Notifications"
            name="notifications"
            initialValue="enabled"
          >
            <Select
              options={[
                { label: 'Enabled', value: 'enabled' },
                { label: 'Disabled', value: 'disabled' },
              ]}
            />
          </Form.Item>

          <Form.Item
            label="Theme"
            name="theme"
            initialValue="light"
          >
            <Select
              options={[
                { label: 'Light', value: 'light' },
                { label: 'Dark', value: 'dark' },
              ]}
            />
          </Form.Item>

          <Form.Item
            label="Language"
            name="language"
            initialValue="en"
          >
            <Select
              options={[
                { label: 'English', value: 'en' },
                { label: 'Hindi', value: 'hi' },
              ]}
            />
          </Form.Item>

          <Button type="primary" htmlType="submit">
            Save Settings
          </Button>
        </Form>
      </Card>

      <Card title="Account Information" style={{ marginTop: '16px' }}>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Role:</strong> {user?.role}</p>
        <p><strong>Name:</strong> {user?.firstName} {user?.lastName}</p>
      </Card>
    </div>
  );
};

export default SettingsPage;
