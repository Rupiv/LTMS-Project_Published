import React from 'react';
import { Button, Row, Col, Card, Space } from 'antd';
import {
  BookOutlined,
  TeamOutlined,
  FileTextOutlined,
  BarChartOutlined,
  CheckCircleOutlined,
  SafetyOutlined,
  RocketOutlined,
  AimOutlined,
  MenuOutlined,
  CloseOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const features = [
    {
      icon: <BookOutlined />,
      title: 'Training Programs',
      description: 'Create and manage comprehensive training programs with detailed curriculum, schedules, and learning outcomes.',
    },
    {
      icon: <TeamOutlined />,
      title: 'Trainer & Trainee Management',
      description: 'Efficiently allocate trainers and manage trainee registrations, progress tracking, and performance evaluation.',
    },
    {
      icon: <FileTextOutlined />,
      title: 'Session Management',
      description: 'Schedule daily training sessions, manage attendance, and track session completion with automated reminders.',
    },
    {
      icon: <BarChartOutlined />,
      title: 'Assessment & Evaluation',
      description: 'Configure pre and post-assessments, record continuous evaluations, and auto-calculate trainee performance scores.',
    },
    {
      icon: <CheckCircleOutlined />,
      title: 'Digital Certification',
      description: 'Auto-generate digital completion certificates with unique IDs and QR codes for authenticity verification.',
    },
    {
      icon: <BarChartOutlined />,
      title: 'Advanced Analytics',
      description: 'Access comprehensive reports and dashboards on training effectiveness, trainer performance, and learner outcomes.',
    },
  ];

  const stats = [
    { label: 'Training Programs', value: 'Unlimited' },
    { label: 'Concurrent Users', value: '2,000+' },
    { label: 'System Uptime', value: '99.5%' },
    { label: 'Support Languages', value: '2' },
  ];

  return (
    <div className="landing-page">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-logo">
            <RocketOutlined style={{ fontSize: '24px', marginRight: '10px' }} />
            <span>LTMS</span>
          </div>
          <div className={`navbar-menu ${mobileMenuOpen ? 'active' : ''}`}>
            <a href="#features" onClick={() => setMobileMenuOpen(false)}>Features</a>
            <a href="#benefits" onClick={() => setMobileMenuOpen(false)}>Benefits</a>
            <a href="#usecases" onClick={() => setMobileMenuOpen(false)}>Use Cases</a>
            <Space size="middle" className="navbar-buttons">
              <Button type="default" onClick={() => navigate('/login')}>
                Sign In
              </Button>
              <Button type="primary" onClick={() => navigate('/register')}>
                Sign Up
              </Button>
            </Space>
          </div>
          <div className="navbar-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <CloseOutlined /> : <MenuOutlined />}
          </div>
        </div>
      </nav>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Learning & Training Management System</h1>
          <p className="hero-subtitle">
            Digitize and streamline end-to-end training program management—from planning and trainer allocation to trainee progress tracking, evaluation, and certification.
          </p>
          <Space size="large" className="hero-buttons">
            <Button
              type="primary"
              size="large"
              onClick={() => navigate('/login')}
              className="hero-btn-primary"
            >
              Get Started
            </Button>
            <Button
              type="default"
              size="large"
              onClick={() => navigate('/register')}
              className="hero-btn-secondary"
            >
              Create Account
            </Button>
          </Space>
        </div>
        <div className="hero-image">
          <RocketOutlined style={{ fontSize: '120px', color: '#1890ff' }} />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="section-container">
          <h2 className="section-title">Key Features</h2>
          <p className="section-subtitle">
            Comprehensive tools for managing every aspect of your training operations
          </p>
          <Row gutter={[24, 24]} className="features-grid">
            {features.map((feature, index) => (
              <Col key={index} xs={24} sm={12} lg={8}>
                <Card className="feature-card" bordered={false}>
                  <div className="feature-icon">{feature.icon}</div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="stats-section">
        <div className="section-container">
          <h2 className="section-title">System Capabilities</h2>
          <Row gutter={[32, 32]} className="stats-grid">
            {stats.map((stat, index) => (
              <Col key={index} xs={24} sm={12} lg={6}>
                <div className="stat-card">
                  <p className="stat-value">{stat.value}</p>
                  <p className="stat-label">{stat.label}</p>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="benefits-section">
        <div className="section-container">
          <h2 className="section-title">Why Choose LTMS?</h2>
          <Row gutter={[32, 32]}>
            <Col xs={24} lg={12}>
              <div className="benefit-item">
                <SafetyOutlined className="benefit-icon" />
                <h3>Secure & Compliant</h3>
                <p>Role-based access control, encrypted data storage, and compliance with data privacy regulations.</p>
              </div>
              <div className="benefit-item">
                <RocketOutlined className="benefit-icon" />
                <h3>Highly Scalable</h3>
                <p>Support multiple training centers, concurrent batches, and up to 2,000 concurrent users.</p>
              </div>
              <div className="benefit-item">
                <AimOutlined className="benefit-icon" />
                <h3>Performance Driven</h3>
                <p>Track key performance indicators, generate detailed analytics, and improve training effectiveness.</p>
              </div>
            </Col>
            <Col xs={24} lg={12}>
              <div className="benefit-item">
                <CheckCircleOutlined className="benefit-icon" />
                <h3>Automated Workflows</h3>
                <p>Auto-generated certificates, attendance reminders, and performance scoring based on defined criteria.</p>
              </div>
              <div className="benefit-item">
                <TeamOutlined className="benefit-icon" />
                <h3>Multi-User Friendly</h3>
                <p>Accessible interfaces for admins, trainers, and trainees with role-specific dashboards.</p>
              </div>
              <div className="benefit-item">
                <BarChartOutlined className="benefit-icon" />
                <h3>Rich Analytics</h3>
                <p>Export reports in Excel, PDF, or CSV format with visual dashboards for management insights.</p>
              </div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Use Cases Section */}
      <section id="usecases" className="usecases-section">
        <div className="section-container">
          <h2 className="section-title">Perfect For</h2>
          <Row gutter={[24, 24]}>
            <Col xs={24} sm={12} lg={6}>
              <Card className="usecase-card">
                <h3>Vocational Training</h3>
                <p>Manage skill development programs aligned with NSQF and SSC standards.</p>
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card className="usecase-card">
                <h3>Corporate Training</h3>
                <p>Deliver employee development and upskilling programs at scale.</p>
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card className="usecase-card">
                <h3>Government Programs</h3>
                <p>Support state-level skill development initiatives with compliance tracking.</p>
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card className="usecase-card">
                <h3>Educational Institutions</h3>
                <p>Streamline course management and student progress tracking.</p>
              </Card>
            </Col>
          </Row>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <div className="section-container">
          <h2>Ready to Transform Your Training Operations?</h2>
          <p>Start managing your training programs efficiently today with LTMS</p>
          <Space size="middle">
            <Button type="primary" size="large" onClick={() => navigate('/register')}>
              Sign Up Now
            </Button>
            <Button type="default" size="large" onClick={() => navigate('/login')}>
              Sign In
            </Button>
          </Space>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer-section">
        <div className="section-container">
          <Row gutter={[32, 32]}>
            <Col xs={24} sm={12} lg={6}>
              <h4>LTMS</h4>
              <p>Learning & Training Management System for vocational and corporate training programs.</p>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <h4>Features</h4>
              <ul>
                <li><a href="#programs">Training Programs</a></li>
                <li><a href="#sessions">Session Management</a></li>
                <li><a href="#assessments">Assessments</a></li>
                <li><a href="#certificates">Certificates</a></li>
              </ul>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <h4>Resources</h4>
              <ul>
                <li><a href="#docs">Documentation</a></li>
                <li><a href="#support">Support</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li><a href="#contact">Contact Us</a></li>
              </ul>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <h4>Legal</h4>
              <ul>
                <li><a href="#privacy">Privacy Policy</a></li>
                <li><a href="#terms">Terms of Service</a></li>
                <li><a href="#compliance">Compliance</a></li>
              </ul>
            </Col>
          </Row>
          <div className="footer-divider"></div>
          <div className="footer-bottom">
            <p>&copy; 2026 Learning & Training Management System. All rights reserved.</p>
            <p>Powered by Vocman India Pvt. Ltd.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
