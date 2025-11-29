'use client';

import React from 'react';
import { Card, Row, Col, Button, Typography, Space, Statistic, List } from 'antd';
import { 
  FileTextOutlined, 
  BarChartOutlined, 
  ExclamationCircleOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  DatabaseOutlined,
  BellOutlined
} from '@ant-design/icons';
import Link from 'next/link';

const { Title, Text, Paragraph } = Typography;

const AdminPage = () => {
  const quickActions = [
    {
      title: 'View All Reports',
      description: 'Access comprehensive compliance monitoring reports',
      icon: <FileTextOutlined className="text-blue-500" />,
      href: '/admin/reports',
      color: 'blue'
    },
    {
      title: 'Expiring Consents',
      description: 'Check consents expiring in next 30 days',
      icon: <ClockCircleOutlined className="text-orange-500" />,
      href: '/admin/reports/consent-management/expiring-consent',
      color: 'orange'
    },
    {
      title: 'Invalid Consents',
      description: 'Industries operating without valid permissions',
      icon: <ExclamationCircleOutlined className="text-red-500" />,
      href: '/admin/reports/consent-management/invalid-consent',
      color: 'red'
    },
    {
      title: 'Non-Submitters',
      description: 'Industries missing mandatory return filings',
      icon: <DatabaseOutlined className="text-purple-500" />,
      href: '/admin/reports/return-filing/non-submitter',
      color: 'purple'
    }
  ];

  const recentAlerts = [
    {
      type: 'critical',
      message: '23 industries operating without valid consent',
      time: '2 hours ago'
    },
    {
      type: 'warning', 
      message: '47 consents expiring within 30 days',
      time: '4 hours ago'
    },
    {
      type: 'info',
      message: '31 industries pending return submission',
      time: '6 hours ago'
    }
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Title level={1} className="text-gray-800 mb-2">
            PCC Admin Dashboard
          </Title>
          <Paragraph className="text-gray-600 text-lg">
            Pollution Control Committee compliance monitoring and enforcement system
          </Paragraph>
        </div>

        {/* Key Statistics */}
        <Row gutter={[24, 24]} className="mb-8">
          <Col xs={12} sm={6}>
            <Card>
              <Statistic
                title="Active Consents"
                value={1234}
                valueStyle={{ color: '#3f8600' }}
                prefix={<CheckCircleOutlined />}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card>
              <Statistic
                title="Critical Issues"
                value={38}
                valueStyle={{ color: '#cf1322' }}
                prefix={<ExclamationCircleOutlined />}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card>
              <Statistic
                title="Pending Returns"
                value={73}
                valueStyle={{ color: '#faad14' }}
                prefix={<ClockCircleOutlined />}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card>
              <Statistic
                title="Compliance Rate"
                value={87.5}
                precision={1}
                suffix="%"
                valueStyle={{ color: '#1890ff' }}
                prefix={<BarChartOutlined />}
              />
            </Card>
          </Col>
        </Row>

        <Row gutter={[24, 24]}>
          {/* Quick Actions */}
          <Col xs={24} lg={16}>
            <Card title="Quick Actions" className="h-full">
              <Row gutter={[16, 16]}>
                {quickActions.map((action, index) => (
                  <Col xs={12} sm={12} md={6} key={index}>
                    <Link href={action.href}>
                      <Card 
                        hoverable 
                        className="text-center h-full"
                        bodyStyle={{ padding: '20px 16px' }}
                      >
                        <div className="text-3xl mb-3">
                          {action.icon}
                        </div>
                        <Title level={5} className="mb-2">
                          {action.title}
                        </Title>
                        <Text className="text-gray-600 text-sm">
                          {action.description}
                        </Text>
                      </Card>
                    </Link>
                  </Col>
                ))}
              </Row>
            </Card>
          </Col>

          {/* Recent Alerts */}
          <Col xs={24} lg={8}>
            <Card 
              title={
                <div className="flex items-center">
                  <BellOutlined className="mr-2" />
                  Recent Alerts
                </div>
              } 
              className="h-full"
            >
              <List
                dataSource={recentAlerts}
                renderItem={(item) => (
                  <List.Item>
                    <List.Item.Meta
                      avatar={
                        <ExclamationCircleOutlined 
                          style={{ 
                            color: item.type === 'critical' ? '#ff4d4f' : 
                                   item.type === 'warning' ? '#faad14' : '#1890ff' 
                          }} 
                        />
                      }
                      title={<Text className="text-sm">{item.message}</Text>}
                      description={<Text className="text-xs text-gray-500">{item.time}</Text>}
                    />
                  </List.Item>
                )}
              />
              <div className="text-center mt-4">
                <Button type="link">View All Alerts</Button>
              </div>
            </Card>
          </Col>
        </Row>

        {/* Report Categories */}
        <Row gutter={[24, 24]} className="mt-8">
          <Col xs={24} sm={12}>
            <Card 
              title="Consent Management Reports"
              className="h-full"
              extra={
                <Link href="/admin/reports">
                  <Button type="text">View All</Button>
                </Link>
              }
            >
              <Space direction="vertical" className="w-full">
                <div className="flex justify-between items-center">
                  <Text>Expiring Consent Report</Text>
                  <Button type="link" size="small">View</Button>
                </div>
                <div className="flex justify-between items-center">
                  <Text>Invalid Consent Industries</Text>
                  <Button type="link" size="small">View</Button>
                </div>
                <div className="flex justify-between items-center">
                  <Text>Renewal Pending</Text>
                  <Button type="link" size="small">View</Button>
                </div>
                <div className="flex justify-between items-center">
                  <Text>Compliance Scores</Text>
                  <Button type="link" size="small">View</Button>
                </div>
              </Space>
            </Card>
          </Col>

          <Col xs={24} sm={12}>
            <Card 
              title="Return Filing Reports"
              className="h-full"
              extra={
                <Link href="/admin/reports">
                  <Button type="text">View All</Button>
                </Link>
              }
            >
              <Space direction="vertical" className="w-full">
                <div className="flex justify-between items-center">
                  <Text>Submission Summary</Text>
                  <Button type="link" size="small">View</Button>
                </div>
                <div className="flex justify-between items-center">
                  <Text>Non-Submitter Report</Text>
                  <Button type="link" size="small">View</Button>
                </div>
                <div className="flex justify-between items-center">
                  <Text>Delayed Submissions</Text>
                  <Button type="link" size="small">View</Button>
                </div>
                <div className="flex justify-between items-center">
                  <Text>Anomalous Data</Text>
                  <Button type="link" size="small">View</Button>
                </div>
              </Space>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default AdminPage;