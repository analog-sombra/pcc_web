'use client';

import React, { useState } from 'react';
import { 
  Card, 
  Table, 
  Button, 
  Select, 
  Input, 
  Typography, 
  Space, 
  Tag, 
  Progress,
  Row,
  Col,
  Statistic,
  Alert,
  Dropdown,
  Tooltip
} from 'antd';
import { 
  ArrowLeftOutlined, 
  DownloadOutlined, 
  ReloadOutlined,
  SearchOutlined,
  FilterOutlined,
  ExclamationCircleOutlined,
  SendOutlined,
  EyeOutlined,
  ClockCircleOutlined,
  FileTextOutlined,
  PhoneOutlined
} from '@ant-design/icons';
import Link from 'next/link';
import type { ColumnsType } from 'antd/es/table';
import dayjs from 'dayjs';

const { Title, Text } = Typography;
const { Option } = Select;

interface RenewalPendingRecord {
  id: string;
  industryName: string;
  industryId: string;
  consentType: string;
  currentExpiryDate: string;
  daysToExpiry: number;
  applicationInitiatedDate: string;
  daysSinceInitiated: number;
  completionPercentage: number;
  industryCategory: string;
  missingDocuments: string[];
  lastCommunicationDate: string;
  communicationMethod: 'Email' | 'Phone' | 'Letter' | 'SMS';
  remindersSent: number;
  contactPerson: string;
  phone: string;
  email: string;
  location: string;
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  estimatedCompletionDate: string;
}

const RenewalPendingIndustryPage = () => {
  const [loading] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [filters, setFilters] = useState({
    searchText: '',
    priority: 'all',
    industryCategory: 'all',
    daysSinceInitiated: 'all'
  });

  // Mock data
  const mockData: RenewalPendingRecord[] = [
    {
      id: '1',
      industryName: 'Slow Response Chemicals',
      industryId: 'IND201',
      consentType: 'Water Pollution',
      currentExpiryDate: '2024-02-15',
      daysToExpiry: 45,
      applicationInitiatedDate: '2023-11-01',
      daysSinceInitiated: 60,
      completionPercentage: 30,
      industryCategory: 'Chemical',
      missingDocuments: ['Environmental Impact Assessment', 'Water Test Reports', 'NOC from Local Body'],
      lastCommunicationDate: '2023-12-20',
      communicationMethod: 'Email',
      remindersSent: 5,
      contactPerson: 'Alex Johnson',
      phone: '+91 9876543216',
      email: 'alex@slowresponse.com',
      location: 'Industrial Area Phase-1',
      priority: 'Critical',
      estimatedCompletionDate: '2024-01-30'
    },
    {
      id: '2',
      industryName: 'Delayed Textiles Pvt Ltd',
      industryId: 'IND202',
      consentType: 'Air Pollution',
      currentExpiryDate: '2024-03-10',
      daysToExpiry: 68,
      applicationInitiatedDate: '2023-10-15',
      daysSinceInitiated: 76,
      completionPercentage: 65,
      industryCategory: 'Textile',
      missingDocuments: ['Stack Emission Reports', 'Pollution Control Equipment Details'],
      lastCommunicationDate: '2023-12-28',
      communicationMethod: 'Phone',
      remindersSent: 3,
      contactPerson: 'Maria Garcia',
      phone: '+91 9876543217',
      email: 'maria@delayedtextiles.com',
      location: 'Textile Hub Area',
      priority: 'High',
      estimatedCompletionDate: '2024-01-25'
    },
    {
      id: '3',
      industryName: 'Procrastination Steel Ltd',
      industryId: 'IND203',
      consentType: 'Combined Consent',
      currentExpiryDate: '2024-04-05',
      daysToExpiry: 94,
      applicationInitiatedDate: '2023-09-20',
      daysSinceInitiated: 101,
      completionPercentage: 80,
      industryCategory: 'Steel',
      missingDocuments: ['Final Clearance Certificate'],
      lastCommunicationDate: '2024-01-02',
      communicationMethod: 'Letter',
      remindersSent: 2,
      contactPerson: 'Robert Lee',
      phone: '+91 9876543218',
      email: 'robert@procrasteel.com',
      location: 'Heavy Industrial Zone',
      priority: 'Medium',
      estimatedCompletionDate: '2024-01-15'
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Critical': return 'red';
      case 'High': return 'orange';
      case 'Medium': return 'blue';
      case 'Low': return 'green';
      default: return 'default';
    }
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return '#52c41a';
    if (percentage >= 50) return '#faad14';
    return '#ff4d4f';
  };

  const getCommunicationIcon = (method: string) => {
    switch (method) {
      case 'Email': return <SendOutlined />;
      case 'Phone': return <PhoneOutlined />;
      case 'Letter': return <FileTextOutlined />;
      case 'SMS': return <SendOutlined />;
      default: return <SendOutlined />;
    }
  };

  const columns: ColumnsType<RenewalPendingRecord> = [
    {
      title: 'Industry Details',
      key: 'industry',
      render: (_, record) => (
        <div>
          <div className="font-semibold text-blue-600">{record.industryName}</div>
          <div className="text-sm text-gray-500">ID: {record.industryId}</div>
          <div className="text-sm text-gray-500">{record.location}</div>
          <Tag color={getPriorityColor(record.priority)} className="mt-1">
            {record.priority} Priority
          </Tag>
        </div>
      ),
      width: 220,
    },
    {
      title: 'Consent & Timeline',
      key: 'consentTimeline',
      render: (_, record) => (
        <div>
          <Tag color="blue" className="mb-1">{record.consentType}</Tag>
          <div className="text-sm">Expires: {dayjs(record.currentExpiryDate).format('DD MMM YYYY')}</div>
          <div className="text-xs text-orange-500">
            {record.daysToExpiry} days remaining
          </div>
          <div className="text-xs text-gray-500 mt-1">
            Initiated: {record.daysSinceInitiated} days ago
          </div>
        </div>
      ),
    },
    {
      title: 'Completion Progress',
      key: 'progress',
      render: (_, record) => (
        <div className="w-24">
          <Progress 
            percent={record.completionPercentage} 
            size="small"
            strokeColor={getProgressColor(record.completionPercentage)}
          />
          <div className="text-xs text-center mt-1">
            {record.completionPercentage}% Complete
          </div>
          <div className="text-xs text-gray-500 text-center">
            Est: {dayjs(record.estimatedCompletionDate).format('DD MMM')}
          </div>
        </div>
      ),
      sorter: (a, b) => a.completionPercentage - b.completionPercentage,
    },
    {
      title: 'Missing Documents',
      key: 'missingDocs',
      render: (_, record) => (
        <div className="max-w-48">
          <div className="text-sm font-medium mb-1">
            {record.missingDocuments.length} Documents Pending
          </div>
          <div className="text-xs text-gray-600">
            {record.missingDocuments.slice(0, 2).map((doc, index) => (
              <div key={index}>• {doc}</div>
            ))}
            {record.missingDocuments.length > 2 && (
              <div className="text-blue-500">+{record.missingDocuments.length - 2} more...</div>
            )}
          </div>
        </div>
      ),
    },
    {
      title: 'Communication',
      key: 'communication',
      render: (_, record) => (
        <div>
          <div className="flex items-center mb-1">
            {getCommunicationIcon(record.communicationMethod)}
            <span className="ml-1 text-sm">{record.communicationMethod}</span>
          </div>
          <div className="text-xs text-gray-500">
            Last: {dayjs(record.lastCommunicationDate).format('DD MMM')}
          </div>
          <div className="text-xs">
            <Tag color="orange">{record.remindersSent} Reminders</Tag>
          </div>
        </div>
      ),
    },
    {
      title: 'Contact Person',
      key: 'contact',
      render: (_, record) => (
        <div className="text-sm">
          <div className="font-medium">{record.contactPerson}</div>
          <div className="text-gray-500">{record.phone}</div>
          <div className="text-gray-500 text-xs">{record.email}</div>
        </div>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: () => (
        <Space direction="vertical" size="small">
          <div>
            <Tooltip title="View Details">
              <Button type="text" icon={<EyeOutlined />} size="small" />
            </Tooltip>
            <Tooltip title="Send Reminder">
              <Button type="text" icon={<SendOutlined />} size="small" />
            </Tooltip>
          </div>
          <div>
            <Tooltip title="Call Industry">
              <Button type="text" icon={<PhoneOutlined />} size="small" />
            </Tooltip>
            <Tooltip title="Track Progress">
              <Button type="text" icon={<ClockCircleOutlined />} size="small" />
            </Tooltip>
          </div>
        </Space>
      ),
    },
  ];

  const handleBulkAction = (action: string) => {
    console.log(`Bulk action: ${action} for records:`, selectedRowKeys);
  };

  const bulkActionItems = [
    {
      key: 'send-reminders',
      label: 'Send Bulk Reminders',
      icon: <SendOutlined />
    },
    {
      key: 'schedule-calls',
      label: 'Schedule Follow-up Calls',
      icon: <PhoneOutlined />
    },
    {
      key: 'generate-notices',
      label: 'Generate Escalation Notices',
      icon: <ExclamationCircleOutlined />
    },
    {
      key: 'export-selected',
      label: 'Export Selected',
      icon: <DownloadOutlined />
    }
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center mb-4">
            <Link href="/admin/reports">
              <Button type="text" icon={<ArrowLeftOutlined />} className="mr-3">
                Back to Reports
              </Button>
            </Link>
            <div>
              <Title level={2} className="mb-1">Consent Renewal Pending With Industry</Title>
              <Text className="text-gray-600">
                Track initiated but incomplete renewal applications and automate follow-up communications
              </Text>
            </div>
          </div>
        </div>

        {/* Alert for Pending Actions */}
        <Alert
          message="Follow-up Required"
          description="34 renewal applications are pending with industries. 12 applications have been initiated more than 60 days ago."
          type="warning"
          showIcon
          closable
          className="mb-6"
          action={
            <Button size="small" type="primary">
              Send Bulk Reminders
            </Button>
          }
        />

        {/* Statistics Overview */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={12} sm={6}>
            <Card>
              <Statistic
                title="Total Pending"
                value={34}
                valueStyle={{ color: '#faad14' }}
                prefix={<ClockCircleOutlined />}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card>
              <Statistic
                title="Critical Priority"
                value={8}
                valueStyle={{ color: '#ff4d4f' }}
                prefix={<ExclamationCircleOutlined />}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card>
              <Statistic
                title="Average Completion"
                value={58}
                suffix="%"
                valueStyle={{ color: '#1890ff' }}
                prefix={<FileTextOutlined />}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card>
              <Statistic
                title="Reminders Sent Today"
                value={23}
                valueStyle={{ color: '#52c41a' }}
                prefix={<SendOutlined />}
              />
            </Card>
          </Col>
        </Row>

        {/* Filters */}
        <Card className="mb-6">
          <Row gutter={[16, 16]} align="middle">
            <Col xs={24} sm={6}>
              <Input
                placeholder="Search industries..."
                prefix={<SearchOutlined />}
                value={filters.searchText}
                onChange={(e) => setFilters({ ...filters, searchText: e.target.value })}
              />
            </Col>
            <Col xs={12} sm={4}>
              <Select
                placeholder="Priority Level"
                value={filters.priority}
                onChange={(value) => setFilters({ ...filters, priority: value })}
                className="w-full"
              >
                <Option value="all">All Priorities</Option>
                <Option value="Critical">Critical</Option>
                <Option value="High">High</Option>
                <Option value="Medium">Medium</Option>
                <Option value="Low">Low</Option>
              </Select>
            </Col>
            <Col xs={12} sm={4}>
              <Select
                placeholder="Industry Category"
                value={filters.industryCategory}
                onChange={(value) => setFilters({ ...filters, industryCategory: value })}
                className="w-full"
              >
                <Option value="all">All Categories</Option>
                <Option value="Chemical">Chemical</Option>
                <Option value="Textile">Textile</Option>
                <Option value="Steel">Steel</Option>
                <Option value="Pharmaceutical">Pharmaceutical</Option>
              </Select>
            </Col>
            <Col xs={12} sm={4}>
              <Select
                placeholder="Days Since Initiated"
                value={filters.daysSinceInitiated}
                onChange={(value) => setFilters({ ...filters, daysSinceInitiated: value })}
                className="w-full"
              >
                <Option value="all">All Durations</Option>
                <Option value="30">More than 30 days</Option>
                <Option value="60">More than 60 days</Option>
                <Option value="90">More than 90 days</Option>
              </Select>
            </Col>
            <Col xs={12} sm={6}>
              <Space>
                <Button type="primary" icon={<SearchOutlined />}>
                  Search
                </Button>
                <Button icon={<ReloadOutlined />}>
                  Reset
                </Button>
              </Space>
            </Col>
          </Row>
        </Card>

        {/* Action Bar */}
        <Card className="mb-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <Text strong>
                {selectedRowKeys.length > 0 
                  ? `${selectedRowKeys.length} items selected` 
                  : `${mockData.length} total records`}
              </Text>
              {selectedRowKeys.length > 0 && (
                <Dropdown
                  menu={{
                    items: bulkActionItems,
                    onClick: ({ key }) => handleBulkAction(key)
                  }}
                >
                  <Button icon={<FilterOutlined />} type="primary">
                    Bulk Actions
                  </Button>
                </Dropdown>
              )}
            </div>
            <Space>
              <Button icon={<DownloadOutlined />}>
                Export Excel
              </Button>
              <Button icon={<DownloadOutlined />}>
                Export PDF
              </Button>
              <Button type="primary" icon={<ReloadOutlined />} loading={loading}>
                Refresh Data
              </Button>
            </Space>
          </div>
        </Card>

        {/* Main Table */}
        <Card>
          <Table
            columns={columns}
            dataSource={mockData}
            rowKey="id"
            loading={loading}
            rowSelection={{
              selectedRowKeys,
              onChange: setSelectedRowKeys,
              selections: [
                Table.SELECTION_ALL,
                Table.SELECTION_INVERT,
                Table.SELECTION_NONE,
              ],
            }}
            pagination={{
              total: mockData.length,
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`,
            }}
            scroll={{ x: 1400 }}
          />
        </Card>
      </div>
    </div>
  );
};

export default RenewalPendingIndustryPage;