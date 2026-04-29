import React from 'react';
import { Card, Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

const PageHeader: React.FC<{ title: string; subtitle?: string; onAdd?: () => void }> = ({ title, subtitle, onAdd }) => {
  return (
    <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <h1 style={{ margin: 0 }}>{title}</h1>
        {subtitle && <p style={{ margin: '8px 0 0 0', color: '#666' }}>{subtitle}</p>}
      </div>
      {onAdd && (
        <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
          Add New
        </Button>
      )}
    </div>
  );
};

export { PageHeader };
export default PageHeader;
