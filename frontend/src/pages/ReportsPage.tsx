import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Statistic, Table, Button, Space } from 'antd';
import { DownloadOutlined, FileExcelOutlined, FilePdfOutlined } from '@ant-design/icons';
import { programService, batchService, assessmentService } from '../services';

interface ReportStats {
  programStats: any[];
  batchStats: any[];
  assessmentStats: any[];
}

const ReportsPage: React.FC = () => {
  const [stats, setStats] = useState<ReportStats>({
    programStats: [],
    batchStats: [],
    assessmentStats: [],
  });

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      const [programsRes, batchesRes, assessmentsRes] = await Promise.all([
        programService.getAllPrograms({ limit: 100 }),
        batchService.getAllBatches({ limit: 100 }),
        assessmentService.getAllAssessments({ limit: 100 }),
      ]);

      setStats({
        programStats: programsRes.data.programs || [],
        batchStats: batchesRes.data.batches || [],
        assessmentStats: assessmentsRes.data.assessments || [],
      });
    } catch (error) {
      console.error('Failed to load reports');
    }
  };

  const handleExportExcel = () => {
    console.log('Export to Excel functionality');
  };

  const handleExportPDF = () => {
    console.log('Export to PDF functionality');
  };

  return (
    <div style={{ padding: '24px' }}>
      <h1>Reports & Analytics</h1>

      <Space style={{ marginBottom: '24px' }}>
        <Button 
          icon={<FileExcelOutlined />}
          onClick={handleExportExcel}
        >
          Export Excel
        </Button>
        <Button 
          icon={<FilePdfOutlined />}
          onClick={handleExportPDF}
        >
          Export PDF
        </Button>
      </Space>

      <Row gutter={[16, 16]} style={{ marginTop: '24px' }}>
        <Col xs={24} sm={12} lg={8}>
          <Card>
            <Statistic
              title="Total Programs"
              value={stats.programStats.length}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={8}>
          <Card>
            <Statistic
              title="Total Batches"
              value={stats.batchStats.length}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={8}>
          <Card>
            <Statistic
              title="Total Assessments"
              value={stats.assessmentStats.length}
            />
          </Card>
        </Col>
      </Row>

      <Card style={{ marginTop: '24px' }}>
        <h2>Program Reports</h2>
        <Table 
          dataSource={stats.programStats}
          columns={[
            { title: 'Program Name', dataIndex: 'name', key: 'name' },
            { title: 'Duration', dataIndex: 'duration', key: 'duration' },
          ]}
        />
      </Card>
    </div>
  );
};

export default ReportsPage;
