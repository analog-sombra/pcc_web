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
  Tooltip,
  Progress
} from 'antd';
import { 
  ArrowLeftOutlined, 
  DownloadOutlined, 
  ReloadOutlined,
  SearchOutlined,
  FileTextOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined,
  BarChartOutlined,
  CalendarOutlined
} from '@ant-design/icons';
import Link from 'next/link';
import type { ColumnsType } from 'antd/es/table';
import dayjs from 'dayjs';
import { Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const { Title, Text } = Typography;
const { Option } = Select;

interface SubmissionSummaryRecord {
  id: string;
  industryName: string;
  industryId: string;
  industryCategory: string;
  region: string;
  returnType: 'Monthly' | 'Quarterly' | 'Annual';
  submissionPeriod: string;
  dueDate: string;
  submissionDate: string | null;
  submissionStatus: 'On Time' | 'Late' | 'Not Submitted';
  daysLate: number;
  returnFormat: 'Online' | 'Physical';
  contactPerson: string;
  complianceHistory: number; // percentage of on-time submissions in last 12 months
  location: string;
}

const SubmissionSummaryReportPage = () => {
  const [loading] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [filters, setFilters] = useState({
    searchText: '',
    returnType: 'all',
    submissionStatus: 'all',
    region: 'all',
    industryCategory: 'all',
    period: 'current'
  });

  // Chart data for visualizations
  const submissionTrendData = [
    { month: 'Jul', onTime: 85, late: 12, notSubmitted: 8 },
    { month: 'Aug', onTime: 82, late: 15, notSubmitted: 12 },
    { month: 'Sep', onTime: 88, late: 10, notSubmitted: 7 },
    { month: 'Oct', onTime: 86, late: 11, notSubmitted: 9 },
    { month: 'Nov', onTime: 89, late: 8, notSubmitted: 6 },
    { month: 'Dec', onTime: 87, late: 10, notSubmitted: 8 }
  ];

  const regionComplianceData = [
    { region: 'North', onTime: 92, late: 5, notSubmitted: 3 },
    { region: 'South', onTime: 85, late: 10, notSubmitted: 5 },
    { region: 'East', onTime: 88, late: 8, notSubmitted: 4 },
    { region: 'West', onTime: 83, late: 12, notSubmitted: 5 }
  ];

  const categoryData = [
    { name: 'Chemical', onTime: 78, fill: '#52c41a' },
    { name: 'Textile', onTime: 85, fill: '#1890ff' },
    { name: 'Steel', onTime: 72, fill: '#faad14' },
    { name: 'Pharma', onTime: 91, fill: '#722ed1' }
  ];

  // Mock data
  const mockData: SubmissionSummaryRecord[] = [
    {
      id: '1',
      industryName: 'Reliable Manufacturing Ltd',
      industryId: 'IND301',
      industryCategory: 'Chemical',
      region: 'North Zone',
      returnType: 'Monthly',
      submissionPeriod: 'December 2023',
      dueDate: '2024-01-15',
      submissionDate: '2024-01-12',
      submissionStatus: 'On Time',
      daysLate: 0,
      returnFormat: 'Online',
      contactPerson: 'Sarah Wilson',
      complianceHistory: 95,
      location: 'Industrial Area Phase-1'
    },
    {
      id: '2',
      industryName: 'Late Submitters Pvt Ltd',
      industryId: 'IND302',
      industryCategory: 'Textile',
      region: 'South Zone',
      returnType: 'Quarterly',
      submissionPeriod: 'Q4 2023',
      dueDate: '2024-01-31',
      submissionDate: '2024-02-05',
      submissionStatus: 'Late',
      daysLate: 5,
      returnFormat: 'Physical',
      contactPerson: 'John Davis',
      complianceHistory: 67,
      location: 'Textile Hub'
    },
    {
      id: '3',
      industryName: 'Non-Responsive Steel Works',
      industryId: 'IND303',
      industryCategory: 'Steel',
      region: 'West Zone',
      returnType: 'Monthly',
      submissionPeriod: 'December 2023',
      dueDate: '2024-01-15',
      submissionDate: null,
      submissionStatus: 'Not Submitted',
      daysLate: 15,
      returnFormat: 'Online',
      contactPerson: 'Mike Brown',
      complianceHistory: 34,
      location: 'Heavy Industrial Zone'
    }
  ];

  // Summary statistics
  const summaryStats = {
    totalIndustries: 156,
    onTimeSubmissions: 89,
    lateSubmissions: 42,
    notSubmitted: 25,
    averageComplianceRate: 78,
    criticalDelays: 8
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'On Time': return 'green';
      case 'Late': return 'orange';
      case 'Not Submitted': return 'red';
      default: return 'default';
    }
  };

  const getComplianceColor = (rate: number) => {
    if (rate >= 90) return '#52c41a';
    if (rate >= 70) return '#faad14';
    return '#ff4d4f';
  };

  const columns: ColumnsType<SubmissionSummaryRecord> = [
    {
      title: 'Industry Details',
      key: 'industry',
      render: (_, record) => (
        <div>
          <div className="font-semibold text-blue-600">{record.industryName}</div>
          <div className="text-sm text-gray-500">ID: {record.industryId}</div>
          <div className="text-sm text-gray-500">{record.location}</div>
          <Tag color="blue" className="mt-1">{record.region}</Tag>
        </div>
      ),
      width: 220,
    },
    {
      title: 'Return Details',
      key: 'returnDetails',
      render: (_, record) => (
        <div>
          <Tag color="purple">{record.returnType}</Tag>
          <div className="text-sm mt-1">Period: {record.submissionPeriod}</div>
          <div className="text-sm text-gray-500">
            Due: {dayjs(record.dueDate).format('DD MMM YYYY')}
          </div>
          <div className="text-xs text-gray-500 mt-1">
            Format: {record.returnFormat}
          </div>
        </div>
      ),
    },
    {
      title: 'Submission Status',
      key: 'submissionStatus',
      render: (_, record) => (
        <div>
          <Tag color={getStatusColor(record.submissionStatus)} className="mb-1">
            {record.submissionStatus}
          </Tag>
          {record.submissionDate && (
            <div className="text-sm">
              Submitted: {dayjs(record.submissionDate).format('DD MMM YYYY')}
            </div>
          )}
          {record.daysLate > 0 && (
            <div className="text-sm text-red-500">
              {record.submissionStatus === 'Not Submitted' ? `${record.daysLate} days overdue` : `${record.daysLate} days late`}
            </div>
          )}
        </div>
      ),
      filters: [
        { text: 'On Time', value: 'On Time' },
        { text: 'Late', value: 'Late' },
        { text: 'Not Submitted', value: 'Not Submitted' },
      ],
      onFilter: (value, record) => record.submissionStatus === value,
    },
    {
      title: 'Industry Category',
      dataIndex: 'industryCategory',
      key: 'industryCategory',
      filters: [
        { text: 'Chemical', value: 'Chemical' },
        { text: 'Textile', value: 'Textile' },
        { text: 'Steel', value: 'Steel' },
        { text: 'Pharmaceutical', value: 'Pharmaceutical' },
      ],
      onFilter: (value, record) => record.industryCategory === value,
    },
    {
      title: 'Compliance History',
      key: 'complianceHistory',
      render: (_, record) => (
        <div className="w-20">
          <Progress 
            percent={record.complianceHistory} 
            size="small"
            strokeColor={getComplianceColor(record.complianceHistory)}
          />
          <div className="text-xs text-center mt-1">{record.complianceHistory}%</div>
        </div>
      ),
      sorter: (a, b) => a.complianceHistory - b.complianceHistory,
    },
    {
      title: 'Contact Person',
      dataIndex: 'contactPerson',
      key: 'contactPerson',
    },
    {
      title: 'Actions',
      key: 'actions',
      render: () => (
        <Space>
          <Tooltip title="View Return Details">
            <Button type="text" icon={<FileTextOutlined />} size="small" />
          </Tooltip>
          <Tooltip title="Contact Industry">
            <Button type="text" icon={<ExclamationCircleOutlined />} size="small" />
          </Tooltip>
        </Space>
      ),
    },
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
              <Title level={2} className="mb-1">Monthly/Quarterly Return Submission Summary</Title>
              <Text className="text-gray-600">
                Monitor return submission patterns and compliance rates across all industries
              </Text>
            </div>
          </div>
        </div>

        {/* Alert for Late Submissions */}
        <Alert
          message="Compliance Alert"
          description="25 industries have not submitted their returns for the current period. 8 submissions are critically delayed (>30 days)."
          type="warning"
          showIcon
          closable
          className="mb-6"
          action={
            <Button size="small" type="primary">
              Send Reminders
            </Button>
          }
        />

        {/* Analytics Dashboard */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} lg={12}>
            <Card className="h-full bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <Title level={5} className="text-center mb-4 text-green-700">6-Month Submission Trend</Title>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={submissionTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" fontSize={12} stroke="#666" />
                  <YAxis fontSize={12} stroke="#666" />
                  <RechartsTooltip 
                    labelStyle={{ color: '#666' }}
                    formatter={(value, name) => {
                      const labels = { onTime: 'On Time', late: 'Late', notSubmitted: 'Not Submitted' };
                      return [`${value}%`, labels[name as keyof typeof labels] || name];
                    }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="onTime" 
                    stroke="#52c41a" 
                    strokeWidth={3}
                    dot={{ fill: '#52c41a', strokeWidth: 2, r: 5 }}
                    name="On Time"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="late" 
                    stroke="#faad14" 
                    strokeWidth={3}
                    dot={{ fill: '#faad14', strokeWidth: 2, r: 5 }}
                    name="Late"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="notSubmitted" 
                    stroke="#ff4d4f" 
                    strokeWidth={3}
                    dot={{ fill: '#ff4d4f', strokeWidth: 2, r: 5 }}
                    name="Not Submitted"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} lg={12}>
            <Card className="h-full bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
              <Title level={5} className="text-center mb-4 text-blue-700">Regional Compliance Comparison</Title>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={regionComplianceData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="region" fontSize={12} stroke="#666" />
                  <YAxis fontSize={12} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => {
                      const labels = { onTime: 'On Time', late: 'Late', notSubmitted: 'Not Submitted' };
                      return [`${value}%`, labels[name as keyof typeof labels] || name];
                    }}
                    labelStyle={{ color: '#666' }}
                  />
                  <Legend />
                  <Bar dataKey="onTime" stackId="a" fill="#52c41a" name="On Time" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="late" stackId="a" fill="#faad14" name="Late" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="notSubmitted" stackId="a" fill="#ff4d4f" name="Not Submitted" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        {/* Category Performance */}
        <Card className="mb-6">
          <Row gutter={[16, 16]}>
            <Col xs={24} md={12}>
              <Title level={5} className="text-center mb-4">Category-wise On-Time Performance</Title>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" fontSize={12} stroke="#666" />
                  <YAxis fontSize={12} stroke="#666" domain={[0, 100]} />
                  <RechartsTooltip formatter={(value) => [`${value}%`, 'On-Time Rate']} />
                  <Bar dataKey="onTime" radius={[4, 4, 0, 0]}>
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </Col>
            <Col xs={24} md={12}>
              <div className="h-full flex flex-col justify-center">
                <Title level={5} className="mb-4">Performance Insights</Title>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                    <span className="text-green-700 font-medium">Best Performer</span>
                    <span className="text-green-600 font-bold">Pharmaceutical (91%)</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                    <span className="text-red-700 font-medium">Needs Attention</span>
                    <span className="text-red-600 font-bold">Steel (72%)</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <span className="text-blue-700 font-medium">Overall Average</span>
                    <span className="text-blue-600 font-bold">82%</span>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Card>

        {/* Summary Statistics */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={12} sm={6} md={4}>
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200">
              <Statistic
                title={<span className="text-blue-700 font-medium">Total Industries</span>}
                value={summaryStats.totalIndustries}
                prefix={<FileTextOutlined />}
                valueStyle={{ fontSize: '20px', color: '#1890ff', fontWeight: 'bold' }}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6} md={4}>
            <Card className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200">
              <Statistic
                title={<span className="text-green-700 font-medium">On Time</span>}
                value={summaryStats.onTimeSubmissions}
                valueStyle={{ color: '#52c41a', fontSize: '20px', fontWeight: 'bold' }}
                prefix={<CheckCircleOutlined />}
              />
              <div className="text-xs text-gray-500 mt-1">
                {Math.round((summaryStats.onTimeSubmissions / summaryStats.totalIndustries) * 100)}% of total
              </div>
            </Card>
          </Col>
          <Col xs={12} sm={6} md={4}>
            <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200">
              <Statistic
                title={<span className="text-orange-700 font-medium">Late Submissions</span>}
                value={summaryStats.lateSubmissions}
                valueStyle={{ color: '#faad14', fontSize: '20px', fontWeight: 'bold' }}
                prefix={<ClockCircleOutlined />}
              />
              <div className="text-xs text-gray-500 mt-1">
                {Math.round((summaryStats.lateSubmissions / summaryStats.totalIndustries) * 100)}% of total
              </div>
            </Card>
          </Col>
          <Col xs={12} sm={6} md={4}>
            <Card className="bg-gradient-to-br from-red-50 to-red-100 border border-red-200">
              <Statistic
                title={<span className="text-red-700 font-medium">Not Submitted</span>}
                value={summaryStats.notSubmitted}
                valueStyle={{ color: '#ff4d4f', fontSize: '20px', fontWeight: 'bold' }}
                prefix={<ExclamationCircleOutlined />}
              />
              <div className="text-xs text-gray-500 mt-1">
                {Math.round((summaryStats.notSubmitted / summaryStats.totalIndustries) * 100)}% of total
              </div>
            </Card>
          </Col>
          <Col xs={12} sm={6} md={4}>
            <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200">
              <Statistic
                title={<span className="text-purple-700 font-medium">Avg Compliance</span>}
                value={summaryStats.averageComplianceRate}
                suffix="%"
                valueStyle={{ color: '#722ed1', fontSize: '20px', fontWeight: 'bold' }}
                prefix={<BarChartOutlined />}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6} md={4}>
            <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border border-yellow-200">
              <Statistic
                title={<span className="text-yellow-700 font-medium">Critical Delays</span>}
                value={summaryStats.criticalDelays}
                valueStyle={{ color: '#fadb14', fontSize: '20px', fontWeight: 'bold' }}
                prefix={<ExclamationCircleOutlined />}
              />
              <div className="text-xs text-gray-500 mt-1">
                {'>'} 30 days late
              </div>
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
                placeholder="Return Type"
                value={filters.returnType}
                onChange={(value) => setFilters({ ...filters, returnType: value })}
                className="w-full"
              >
                <Option value="all">All Types</Option>
                <Option value="Monthly">Monthly</Option>
                <Option value="Quarterly">Quarterly</Option>
                <Option value="Annual">Annual</Option>
              </Select>
            </Col>
            <Col xs={12} sm={4}>
              <Select
                placeholder="Status"
                value={filters.submissionStatus}
                onChange={(value) => setFilters({ ...filters, submissionStatus: value })}
                className="w-full"
              >
                <Option value="all">All Status</Option>
                <Option value="On Time">On Time</Option>
                <Option value="Late">Late</Option>
                <Option value="Not Submitted">Not Submitted</Option>
              </Select>
            </Col>
            <Col xs={12} sm={4}>
              <Select
                placeholder="Region"
                value={filters.region}
                onChange={(value) => setFilters({ ...filters, region: value })}
                className="w-full"
              >
                <Option value="all">All Regions</Option>
                <Option value="North Zone">North Zone</Option>
                <Option value="South Zone">South Zone</Option>
                <Option value="East Zone">East Zone</Option>
                <Option value="West Zone">West Zone</Option>
              </Select>
            </Col>
            <Col xs={12} sm={4}>
              <Select
                placeholder="Category"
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
            </div>
            <Space>
              <Button icon={<CalendarOutlined />}>
                Select Period
              </Button>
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
            scroll={{ x: 1200 }}
          />
        </Card>
      </div>
    </div>
  );
};

export default SubmissionSummaryReportPage;