import React from 'react';
import { Layout, Menu } from 'antd';
import {
  DashboardOutlined,
  BookOutlined,
  TeamOutlined,
  CalendarOutlined,
  FileTextOutlined,
  BarChartOutlined,
  UserOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Sidebar.css';

interface SidebarProps {
  collapsed: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const getMenuItems = () => {
    const items: any[] = [
      {
        key: '/',
        icon: <DashboardOutlined />,
        label: 'Dashboard',
      },
    ];

    // Admin items
    if (user?.role === 'admin') {
      items.push(
        {
          key: '/programs',
          icon: <BookOutlined />,
          label: 'Programs',
        },
        {
          key: '/batches',
          icon: <TeamOutlined />,
          label: 'Batches',
        },
        {
          key: '/users',
          icon: <UserOutlined />,
          label: 'Users',
        },
        {
          key: '/reports',
          icon: <BarChartOutlined />,
          label: 'Reports',
        }
      );
    }

    // Common items
    items.push(
      {
        key: '/sessions',
        icon: <CalendarOutlined />,
        label: 'Sessions',
      },
      {
        key: '/assessments',
        icon: <FileTextOutlined />,
        label: 'Assessments',
      }
    );

    return items;
  };

  return (
    <Layout.Sider
      collapsed={collapsed}
      style={{
        backgroundColor: '#001529',
        minHeight: '100vh',
      }}
    >
      <div style={{ padding: '16px', color: '#fff', fontSize: '18px', fontWeight: 'bold' }}>
        {!collapsed && 'LTMS'}
      </div>
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[location.pathname]}
        items={getMenuItems()}
        onClick={(info) => navigate(info.key)}
      />
    </Layout.Sider>
  );
};

export default Sidebar;
