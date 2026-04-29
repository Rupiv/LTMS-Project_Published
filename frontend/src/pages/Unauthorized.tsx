import React from 'react';
import { Result, Button } from 'antd';
import { HomeOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const Unauthorized: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Result
      status="403"
      title="403"
      subTitle="Sorry, you do not have permission to access this page."
      extra={
        <Button 
          type="primary" 
          icon={<HomeOutlined />}
          onClick={() => navigate('/')}
        >
          Go Home
        </Button>
      }
    />
  );
};

export default Unauthorized;
