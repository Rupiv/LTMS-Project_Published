import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Statistic, Button } from 'antd';
import {
  UserOutlined,
  BookOutlined,
  TeamOutlined,
  FileTextOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { programService, batchService, userService } from '../services';

interface Stats {
  totalUsers: number;
  totalPrograms: number;
  totalBatches: number;
  totalTrainers: number;
}

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<Stats>({
    totalUsers: 0,
    totalPrograms: 0,
    totalBatches: 0,
    totalTrainers: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [programsRes, batchesRes, usersRes, trainersRes] = await Promise.all([
        programService.getAllPrograms({ limit: 1 }),
        batchService.getAllBatches({ limit: 1 }),
        userService.getAllUsers({ limit: 1 }),
        userService.getTrainers(),
      ]);

      setStats({
        totalPrograms: programsRes.data.programs?.length || 0,
        totalBatches: batchesRes.data.batches?.length || 0,
        totalUsers: usersRes.data.users?.length || 0,
        totalTrainers: trainersRes.data.trainers?.length || 0,
      });
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  return (
    <div style={{ padding: '24px' }}>
      <h1>Welcome, {user?.firstName}!</h1>
      <p>Here is your dashboard overview.</p>

      <Row gutter={[16, 16]} style={{ marginTop: '32px' }}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Total Users"
              value={stats.totalUsers}
              prefix={<UserOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Total Programs"
              value={stats.totalPrograms}
              prefix={<BookOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Total Batches"
              value={stats.totalBatches}
              prefix={<TeamOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Total Trainers"
              value={stats.totalTrainers}
              prefix={<FileTextOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Card style={{ marginTop: '32px' }}>
        <h2>Quick Actions</h2>
        <Button 
          type="primary" 
          icon={<PlusOutlined />}
          onClick={() => navigate('/programs')}
          style={{ marginRight: '8px' }}
        >
          Add Program
        </Button>
        <Button 
          type="primary" 
          icon={<PlusOutlined />}
          onClick={() => navigate('/batches')}
          style={{ marginRight: '8px' }}
        >
          Add Batch
        </Button>
      </Card>
    </div>
  );
};

export default DashboardPage;
