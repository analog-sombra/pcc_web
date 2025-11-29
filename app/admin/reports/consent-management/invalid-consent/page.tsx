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
  Row,
  Col,
  Statistic,
  Alert,
  Dropdown,
  Tooltip,
  Badge
} from 'antd';
import { 
  ArrowLeftOutlined, 
  DownloadOutlined, 
  ReloadOutlined,
  SearchOutlined,
  FilterOutlined,
  ExclamationCircleOutlined,
  StopOutlined,
  SendOutlined,
  EyeOutlined,
  WarningOutlined
} from '@ant-design/icons';
import Link from 'next/link';
import type { ColumnsType } from 'antd/es/table';
import dayjs from 'dayjs';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer } from 'recharts';

const { Title, Text } = Typography;
const { Option } = Select;

interface InvalidConsentRecord {
  id: string;
  industryName: string;
  industryId: string;
  consentType: string;
  status: 'Expired' | 'Missing' | 'Cancelled';
  expiryDate: string;
  gapDuration: number; // days without valid consent
  industryCategory: string;
  riskCategory: 'Critical' | 'High' | 'Medium' | 'Low';
  lastInspectionDate: string;
  contactPerson: string;
  phone: string;
  email: string;
  location: string;
  operationalStatus: 'Operating' | 'Shutdown' | 'Unknown';
  pastViolations: number;
  enforcementActions: number;
  estimatedPollutionLevel: 'High' | 'Medium' | 'Low';
}

const InvalidConsentReportPage = () => {
  const [loading] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [filters, setFilters] = useState({
    searchText: '',
    status: 'all',
    industryCategory: 'all',
    riskCategory: 'all',
    operationalStatus: 'all'
  });

  // Chart data for visualizations
  const statusData = [
    { name: 'Expired', count: 14, fill: '#faad14' },
    { name: 'Missing', count: 7, fill: '#ff4d4f' },
    { name: 'Cancelled', count: 2, fill: '#722ed1' }
  ];

  const riskData = [
    { level: 'Critical', count: 8, fill: '#ff4d4f' },
    { level: 'High', count: 9, fill: '#fa8c16' },
    { level: 'Medium', count: 4, fill: '#faad14' },
    { level: 'Low', count: 2, fill: '#52c41a' }
  ];

  const operationalData = [
    { status: 'Operating', count: 18, fill: '#ff4d4f' },
    { status: 'Shutdown', count: 3, fill: '#52c41a' },
    { status: 'Unknown', count: 2, fill: '#8c8c8c' }
  ];

  // Mock data
  const mockData: InvalidConsentRecord[] = [
    {
      id: '1',
      industryName: 'Blacklisted Industries Ltd',
      industryId: 'IND101',
      consentType: 'Water Pollution',
      status: 'Expired',
      expiryDate: '2023-11-15',
      gapDuration: 45,
      industryCategory: 'Chemical',
      riskCategory: 'Critical',
      lastInspectionDate: '2023-10-20',
      contactPerson: 'Mike Wilson',
      phone: '+91 9876543213',
      email: 'mike@blacklisted.com',
      location: 'Industrial Area Phase-1',
      operationalStatus: 'Operating',
      pastViolations: 12,
      enforcementActions: 3,
      estimatedPollutionLevel: 'High'
    },
    {
      id: '2',
      industryName: 'Unauthorized Steel Works',
      industryId: 'IND102',
      consentType: 'Air Pollution',
      status: 'Missing',
      expiryDate: 'Never Obtained',
      gapDuration: 365,
      industryCategory: 'Steel',
      riskCategory: 'Critical',
      lastInspectionDate: '2023-08-15',
      contactPerson: 'Sarah Davis',
      phone: '+91 9876543214',
      email: 'sarah@unauthorized.com',
      location: 'Heavy Industrial Zone',
      operationalStatus: 'Operating',
      pastViolations: 8,
      enforcementActions: 5,
      estimatedPollutionLevel: 'High'
    },
    {
      id: '3',
      industryName: 'Old Pharma Manufacturing',
      industryId: 'IND103',
      consentType: 'Combined Consent',
      status: 'Cancelled',
      expiryDate: '2023-09-30',
      gapDuration: 60,
      industryCategory: 'Pharmaceutical',
      riskCategory: 'High',
      lastInspectionDate: '2023-12-01',
      contactPerson: 'David Brown',
      phone: '+91 9876543215',
      email: 'david@oldpharma.com',
      location: 'Medical Industrial Park',
      operationalStatus: 'Shutdown',
      pastViolations: 5,
      enforcementActions: 2,
      estimatedPollutionLevel: 'Medium'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Expired': return 'orange';
      case 'Missing': return 'red';
      case 'Cancelled': return 'purple';
      default: return 'default';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Critical': return 'red';
      case 'High': return 'orange';
      case 'Medium': return 'yellow';
      case 'Low': return 'green';
      default: return 'default';
    }
  };



  const getPollutionLevelColor = (level: string) => {
    switch (level) {
      case 'High': return 'red';
      case 'Medium': return 'orange';
      case 'Low': return 'green';
      default: return 'default';
    }
  };

  const columns: ColumnsType<InvalidConsentRecord> = [
    {
      title: 'Industry Details',
      key: 'industry',
      render: (record) => (
        <div>
          <div className="font-semibold text-blue-600">{record.industryName}</div>
          <div className="text-sm text-gray-500">ID: {record.industryId}</div>
          <div className="text-sm text-gray-500">{record.location}</div>
          <div className="flex items-center mt-1">
            <Badge 
              status={record.operationalStatus === 'Operating' ? 'error' : 'success'} 
              text={record.operationalStatus}
              className="text-xs"
            />
          </div>
        </div>
      ),
      width: 220,
    },
    {
      title: 'Consent Status',
      key: 'consentStatus',
      render: (_, record) => (
        <div>
          <Tag color={getStatusColor(record.status)} className="mb-1">
            {record.status}
          </Tag>
          <div className="text-sm text-gray-600">{record.consentType}</div>
          <div className="text-xs text-gray-500">
            {record.status === 'Expired' 
              ? `Expired: ${dayjs(record.expiryDate).format('DD MMM YYYY')}`
              : record.status === 'Missing'
              ? 'Never Obtained'
              : `Cancelled: ${dayjs(record.expiryDate).format('DD MMM YYYY')}`
            }
          </div>
        </div>
      ),
    },
    {
      title: 'Gap Duration',
      key: 'gapDuration',
      render: (_, record) => (
        <div>
          <div className="font-semibold text-red-500">{record.gapDuration} days</div>
          <div className="text-xs text-gray-500">without consent</div>
        </div>
      ),
      sorter: (a, b) => a.gapDuration - b.gapDuration,
    },
    {
      title: 'Risk Level',
      key: 'riskLevel',
      render: (_, record) => (
        <div>
          <Tag color={getRiskColor(record.riskCategory)} className="mb-1">
            {record.riskCategory}
          </Tag>
          <div className="text-xs">
            <Tag color={getPollutionLevelColor(record.estimatedPollutionLevel)}>
              {record.estimatedPollutionLevel} Pollution
            </Tag>
          </div>
        </div>
      ),
      filters: [
        { text: 'Critical', value: 'Critical' },
        { text: 'High', value: 'High' },
        { text: 'Medium', value: 'Medium' },
        { text: 'Low', value: 'Low' },
      ],
      onFilter: (value, record) => record.riskCategory === value,
    },
    {
      title: 'Industry Category',
      dataIndex: 'industryCategory',
      key: 'industryCategory',
      filters: [
        { text: 'Chemical', value: 'Chemical' },
        { text: 'Steel', value: 'Steel' },
        { text: 'Pharmaceutical', value: 'Pharmaceutical' },
        { text: 'Textile', value: 'Textile' },
      ],
      onFilter: (value, record) => record.industryCategory === value,
    },
    {
      title: 'Violations & Actions',
      key: 'violations',
      render: (_, record) => (
        <div className="text-center">
          <div className="text-sm">
            <span className="text-red-500 font-semibold">{record.pastViolations}</span>
            <span className="text-gray-500 text-xs"> violations</span>
          </div>
          <div className="text-sm">
            <span className="text-orange-500 font-semibold">{record.enforcementActions}</span>
            <span className="text-gray-500 text-xs"> actions</span>
          </div>
        </div>
      ),
      sorter: (a, b) => a.pastViolations - b.pastViolations,
    },
    {
      title: 'Last Inspection',
      key: 'lastInspection',
      render: (_, record) => (
        <div>
          <div className="text-sm">{dayjs(record.lastInspectionDate).format('DD MMM YYYY')}</div>
          <div className="text-xs text-gray-500">
            {dayjs().diff(dayjs(record.lastInspectionDate), 'days')} days ago
          </div>
        </div>
      ),
    },
    {
      title: 'Contact',
      key: 'contact',
      render: (_, record) => (
        <div className="text-sm">
          <div>{record.contactPerson}</div>
          <div className="text-gray-500">{record.phone}</div>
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
            <Tooltip title="Issue Notice">
              <Button type="text" icon={<WarningOutlined />} size="small" danger />
            </Tooltip>
          </div>
          <div>
            <Tooltip title="Enforcement Action">
              <Button type="text" icon={<StopOutlined />} size="small" danger />
            </Tooltip>
            <Tooltip title="Send Notice">
              <Button type="text" icon={<SendOutlined />} size="small" />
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
      key: 'issue-notices',
      label: 'Issue Legal Notices',
      icon: <WarningOutlined />
    },
    {
      key: 'enforcement-action',
      label: 'Initiate Enforcement',
      icon: <StopOutlined />
    },
    {
      key: 'schedule-inspection',
      label: 'Schedule Inspections',
      icon: <EyeOutlined />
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
              <Title level={2} className="mb-1">Industries Operating Without Valid Consent</Title>
              <Text className="text-gray-600">
                Identify and track industries with expired, missing, or cancelled consents for immediate enforcement
              </Text>
            </div>
          </div>
        </div>

        {/* Critical Alert */}
        <Alert
          message="Critical Compliance Issue"
          description="23 industries are currently operating without valid consents. Immediate enforcement action required to prevent environmental damage."
          type="error"
          showIcon
          closable
          className="mb-6"
          action={
            <Button size="small" danger>
              View Priority List
            </Button>
          }
        />

        {/* Analytics Dashboard */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-red-50 to-pink-50 border border-red-200">
              <Title level={5} className="text-center mb-4 text-red-700">Consent Status Breakdown</Title>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={30}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="count"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <RechartsTooltip formatter={(value) => [`${value} Industries`, 'Count']} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200">
              <Title level={5} className="text-center mb-4 text-orange-700">Risk Level Distribution</Title>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={riskData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="level" fontSize={11} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value) => [`${value} Industries`, 'Count']}
                    labelStyle={{ color: '#666' }}
                  />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {riskData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-gray-50 to-slate-50 border border-gray-200">
              <Title level={5} className="text-center mb-4 text-gray-700">Operational Status</Title>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={operationalData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="count"
                  >
                    {operationalData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <RechartsTooltip formatter={(value) => [`${value} Industries`, 'Count']} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        {/* Statistics Overview */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={12} sm={6}>
            <Card className="bg-gradient-to-br from-red-50 to-red-100 border border-red-200">
              <Statistic
                title={<span className="text-red-700 font-medium">Operating Without Consent</span>}
                value={23}
                valueStyle={{ color: '#dc3545', fontSize: '24px', fontWeight: 'bold' }}
                prefix={<ExclamationCircleOutlined />}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200">
              <Statistic
                title={<span className="text-orange-700 font-medium">Critical Risk Level</span>}
                value={8}
                valueStyle={{ color: '#fd7e14', fontSize: '24px', fontWeight: 'bold' }}
                prefix={<WarningOutlined />}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border border-yellow-200">
              <Statistic
                title={<span className="text-yellow-700 font-medium">Average Gap Duration</span>}
                value={127}
                suffix="days"
                valueStyle={{ color: '#ffc107', fontSize: '24px', fontWeight: 'bold' }}
                prefix={<StopOutlined />}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200">
              <Statistic
                title={<span className="text-purple-700 font-medium">Enforcement Actions Due</span>}
                value={15}
                valueStyle={{ color: '#6f42c1', fontSize: '24px', fontWeight: 'bold' }}
                prefix={<StopOutlined />}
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
                placeholder="Consent Status"
                value={filters.status}
                onChange={(value) => setFilters({ ...filters, status: value })}
                className="w-full"
              >
                <Option value="all">All Status</Option>
                <Option value="Expired">Expired</Option>
                <Option value="Missing">Missing</Option>
                <Option value="Cancelled">Cancelled</Option>
              </Select>
            </Col>
            <Col xs={12} sm={4}>
              <Select
                placeholder="Risk Category"
                value={filters.riskCategory}
                onChange={(value) => setFilters({ ...filters, riskCategory: value })}
                className="w-full"
              >
                <Option value="all">All Risk Levels</Option>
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
                <Option value="Steel">Steel</Option>
                <Option value="Pharmaceutical">Pharmaceutical</Option>
                <Option value="Textile">Textile</Option>
              </Select>
            </Col>
            <Col xs={12} sm={3}>
              <Select
                placeholder="Operational Status"
                value={filters.operationalStatus}
                onChange={(value) => setFilters({ ...filters, operationalStatus: value })}
                className="w-full"
              >
                <Option value="all">All Status</Option>
                <Option value="Operating">Operating</Option>
                <Option value="Shutdown">Shutdown</Option>
                <Option value="Unknown">Unknown</Option>
              </Select>
            </Col>
            <Col xs={12} sm={3}>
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
                  <Button icon={<FilterOutlined />} danger>
                    Enforcement Actions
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

export default InvalidConsentReportPage;