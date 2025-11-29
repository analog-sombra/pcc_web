"use client";

import { useState } from "react";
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
  Progress,
  Tooltip,
  Badge,
  DatePicker,
} from "antd";
import {
  ArrowLeftOutlined,
  DownloadOutlined,
  ReloadOutlined,
  SearchOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  WarningOutlined,
  ExperimentOutlined,
  CalendarOutlined,
  FileTextOutlined,
  TrophyOutlined,
  ClockCircleOutlined,
  EyeOutlined,
  PhoneOutlined,
  SafetyCertificateOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import type { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  RadialBarChart,
  RadialBar,
} from "recharts";

const { Title, Text } = Typography;
const { Option } = Select;
const { Search } = Input;
const { RangePicker } = DatePicker;

// Mock data for sampling compliance monitoring
const samplingComplianceData = [
  {
    key: "1",
    industryId: "IND001",
    industryName: "ABC Chemicals Ltd.",
    category: "Red",
    location: "Industrial Area A, Plot 45",
    requiredSamples: 12,
    completedSamples: 9,
    complianceRate: 75,
    status: "Non-compliant",
    lastSampling: "2024-11-15",
    nextDue: "2024-12-15",
    overdueBy: 10,
    samplingFreq: "Monthly",
    officer: "Dr. Rajesh Kumar",
    missedSamples: 3,
    consecutiveMisses: 2,
    penaltyAmount: 25000,
    remarks: "Equipment maintenance issues",
    yearToDate: {
      total: 132,
      completed: 118,
      rate: 89.4
    }
  },
  {
    key: "2",
    industryId: "IND002",
    industryName: "Steel Processing Co.",
    category: "Red",
    location: "Industrial Area B, Plot 12",
    requiredSamples: 12,
    completedSamples: 11,
    complianceRate: 92,
    status: "Compliant",
    lastSampling: "2024-11-25",
    nextDue: "2024-12-25",
    overdueBy: 0,
    samplingFreq: "Monthly",
    officer: "Ms. Priya Singh",
    missedSamples: 1,
    consecutiveMisses: 0,
    penaltyAmount: 0,
    remarks: "Good compliance record",
    yearToDate: {
      total: 132,
      completed: 128,
      rate: 97.0
    }
  },
  {
    key: "3",
    industryId: "IND003",
    industryName: "Textile Dyeing Unit",
    category: "Orange",
    location: "Industrial Area C, Plot 78",
    requiredSamples: 6,
    completedSamples: 4,
    complianceRate: 67,
    status: "Non-compliant",
    lastSampling: "2024-10-20",
    nextDue: "2024-12-20",
    overdueBy: 5,
    samplingFreq: "Bi-monthly",
    officer: "Dr. Vikram Patel",
    missedSamples: 2,
    consecutiveMisses: 1,
    penaltyAmount: 15000,
    remarks: "Financial constraints cited",
    yearToDate: {
      total: 66,
      completed: 52,
      rate: 78.8
    }
  },
  {
    key: "4",
    industryId: "IND004",
    industryName: "Food Processing Ltd.",
    category: "Green",
    location: "Industrial Area D, Plot 23",
    requiredSamples: 4,
    completedSamples: 4,
    complianceRate: 100,
    status: "Excellent",
    lastSampling: "2024-11-20",
    nextDue: "2025-02-20",
    overdueBy: 0,
    samplingFreq: "Quarterly",
    officer: "Mr. Ravi Agarwal",
    missedSamples: 0,
    consecutiveMisses: 0,
    penaltyAmount: 0,
    remarks: "Exemplary compliance",
    yearToDate: {
      total: 44,
      completed: 44,
      rate: 100
    }
  },
];

// Chart data
const complianceDistribution = [
  { status: "Excellent (95-100%)", count: 15, fill: "#52c41a" },
  { status: "Good (85-94%)", count: 25, fill: "#1890ff" },
  { status: "Fair (70-84%)", count: 22, fill: "#fadb14" },
  { status: "Poor (<70%)", count: 18, fill: "#f5222d" },
];

const monthlyComplianceData = [
  { month: "Jul", total: 320, completed: 285, rate: 89.1 },
  { month: "Aug", total: 320, completed: 292, rate: 91.3 },
  { month: "Sep", total: 320, completed: 278, rate: 86.9 },
  { month: "Oct", total: 320, completed: 298, rate: 93.1 },
  { month: "Nov", total: 320, completed: 275, rate: 85.9 },
];

const categoryComplianceData = [
  { category: "Red", total: 150, completed: 128, rate: 85.3 },
  { category: "Orange", total: 120, completed: 95, rate: 79.2 },
  { category: "Green", total: 50, completed: 49, rate: 98.0 },
];

const penaltyData = [
  { month: "Jul", amount: 125000, cases: 8 },
  { month: "Aug", amount: 95000, cases: 6 },
  { month: "Sep", amount: 185000, cases: 12 },
  { month: "Oct", amount: 155000, cases: 10 },
  { month: "Nov", amount: 235000, cases: 15 },
];

export default function SamplingCompliancePage() {
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [searchText, setSearchText] = useState<string>("");

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "excellent": return "green";
      case "compliant": return "blue";
      case "non-compliant": return "orange";
      case "defaulter": return "red";
      default: return "default";
    }
  };

  const getComplianceColor = (rate: number) => {
    if (rate >= 95) return "#52c41a";
    if (rate >= 85) return "#1890ff";
    if (rate >= 70) return "#fadb14";
    return "#f5222d";
  };

  const filteredData = samplingComplianceData.filter(item => {
    const matchesStatus = filterStatus === "all" || item.status.toLowerCase() === filterStatus;
    const matchesCategory = filterCategory === "all" || item.category.toLowerCase() === filterCategory;
    const matchesSearch = searchText === "" || 
      item.industryName.toLowerCase().includes(searchText.toLowerCase()) ||
      item.industryId.toLowerCase().includes(searchText.toLowerCase()) ||
      item.location.toLowerCase().includes(searchText.toLowerCase());
    
    return matchesStatus && matchesCategory && matchesSearch;
  });

  const columns: ColumnsType<typeof samplingComplianceData[0]> = [
    {
      title: "Industry Details",
      key: "industryDetails",
      width: 200,
      render: (_, record) => (
        <div>
          <div className="font-medium text-gray-900">{record.industryName}</div>
          <div className="text-sm text-gray-500">{record.industryId}</div>
          <div className="text-xs text-gray-400">{record.location}</div>
          <div className="mt-1">
            <Tag color={record.category.toLowerCase() === 'red' ? 'red' : record.category.toLowerCase() === 'orange' ? 'orange' : 'green'}>
              {record.category}
            </Tag>
          </div>
        </div>
      ),
    },
    {
      title: "Sampling Requirements",
      key: "samplingReq",
      width: 150,
      render: (_, record) => (
        <div>
          <div className="flex items-center gap-1 mb-1">
            <ExperimentOutlined className="text-blue-500" />
            <span className="text-sm font-medium">
              {record.requiredSamples} Required
            </span>
          </div>
          <div className="text-xs text-gray-600 mb-1">
            Frequency: {record.samplingFreq}
          </div>
          <div className="text-xs text-blue-600">
            YTD: {record.yearToDate.total} required
          </div>
          <div className="text-xs text-gray-500 mt-1">
            Officer: {record.officer.split(' ')[0]}
          </div>
        </div>
      ),
    },
    {
      title: "Compliance Status",
      key: "complianceStatus",
      width: 180,
      render: (_, record) => (
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">
              {record.completedSamples} / {record.requiredSamples}
            </span>
            <Tag color={getStatusColor(record.status)}>
              {record.status}
            </Tag>
          </div>
          <Progress 
            percent={record.complianceRate}
            size="small"
            strokeColor={getComplianceColor(record.complianceRate)}
            format={() => `${record.complianceRate}%`}
          />
          <div className="flex justify-between text-xs text-gray-600 mt-1">
            <span>YTD: {record.yearToDate.rate.toFixed(1)}%</span>
            <span>Missed: {record.missedSamples}</span>
          </div>
        </div>
      ),
    },
    {
      title: "Schedule Status",
      key: "scheduleStatus",
      width: 150,
      render: (_, record) => (
        <div>
          <div className="text-xs text-gray-600 mb-1">
            Last: {dayjs(record.lastSampling).format("DD MMM YYYY")}
          </div>
          <div className="text-xs text-blue-600 mb-1">
            Next: {dayjs(record.nextDue).format("DD MMM YYYY")}
          </div>
          {record.overdueBy > 0 ? (
            <div className="text-xs text-red-600 font-bold">
              <WarningOutlined className="mr-1" />
              Overdue by {record.overdueBy} days
            </div>
          ) : (
            <div className="text-xs text-green-600">
              <CheckCircleOutlined className="mr-1" />
              On schedule
            </div>
          )}
          <div className="text-xs text-orange-600 mt-1">
            Consecutive misses: {record.consecutiveMisses}
          </div>
        </div>
      ),
    },
    {
      title: "Penalties & Actions",
      key: "penalties",
      width: 150,
      render: (_, record) => (
        <div>
          {record.penaltyAmount > 0 ? (
            <div className="text-sm font-bold text-red-600 mb-1">
              ₹{record.penaltyAmount.toLocaleString()}
            </div>
          ) : (
            <div className="text-sm text-green-600 mb-1">
              <TrophyOutlined className="mr-1" />
              No penalties
            </div>
          )}
          <div className="text-xs text-gray-600 mb-1">
            {record.remarks}
          </div>
          <div className="flex gap-1 mt-1">
            {record.complianceRate >= 95 && (
              <Badge count="★" style={{ backgroundColor: '#52c41a' }} />
            )}
            {record.overdueBy > 0 && (
              <Badge count="⚠" style={{ backgroundColor: '#f5222d' }} />
            )}
          </div>
        </div>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 120,
      render: () => (
        <Space direction="vertical" size="small">
          <Tooltip title="View Schedule">
            <Button size="small" icon={<CalendarOutlined />} />
          </Tooltip>
          <Tooltip title="Generate Notice">
            <Button size="small" icon={<FileTextOutlined />} type="primary" />
          </Tooltip>
          <Tooltip title="Contact Industry">
            <Button size="small" icon={<PhoneOutlined />} danger />
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/admin/reports">
              <Button icon={<ArrowLeftOutlined />} type="text">
                Back to Reports
              </Button>
            </Link>
            <div>
              <Title level={3} className="mb-0 text-gray-800">
                Sampling Compliance Report
              </Title>
              <Text className="text-gray-600">
                Monitor industry compliance with sampling schedules
              </Text>
            </div>
          </div>
          <Space>
            <Button icon={<ReloadOutlined />}>Refresh</Button>
            <Button type="primary" icon={<DownloadOutlined />}>
              Export Report
            </Button>
          </Space>
        </div>
      </div>

      <div className="p-6">
        {/* Key Metrics */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200">
              <Statistic
                title="Overall Compliance"
                value={87.3}
                valueStyle={{ color: '#1890ff', fontSize: '28px' }}
                suffix="%"
                prefix={<SafetyCertificateOutlined />}
              />
              <div className="text-xs text-blue-600 mt-2">Industry average</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <Statistic
                title="Compliant Industries"
                value={40}
                valueStyle={{ color: '#52c41a', fontSize: '28px' }}
                prefix={<CheckCircleOutlined />}
              />
              <div className="text-xs text-green-600 mt-2">Out of 80 total</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-red-50 to-pink-50 border border-red-200">
              <Statistic
                title="Overdue Samplings"
                value={18}
                valueStyle={{ color: '#f5222d', fontSize: '28px' }}
                prefix={<ClockCircleOutlined />}
              />
              <div className="text-xs text-red-600 mt-2">Immediate attention needed</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200">
              <Statistic
                title="Penalties Imposed"
                value={795000}
                valueStyle={{ color: '#fa8c16', fontSize: '28px' }}
                prefix={<WarningOutlined />}
              />
              <div className="text-xs text-orange-600 mt-2">This year total</div>
            </Card>
          </Col>
        </Row>

        {/* Charts Row 1 */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} md={12}>
            <Card className="h-full bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200">
              <Title level={5} className="text-center mb-4 text-blue-700">
                Compliance Distribution
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={complianceDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="count"
                  >
                    {complianceDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <RechartsTooltip formatter={(value) => [`${value} Industries`, "Count"]} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={12}>
            <Card className="h-full bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <Title level={5} className="text-center mb-4 text-green-700">
                Monthly Compliance Trend
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={monthlyComplianceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" fontSize={12} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      name === 'rate' ? `${value}%` : value,
                      name === 'rate' ? 'Compliance Rate' : 
                      name === 'completed' ? 'Completed Samples' : 'Total Required'
                    ]}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="rate" 
                    stroke="#52c41a" 
                    strokeWidth={3}
                    dot={{ fill: '#52c41a', strokeWidth: 2, r: 6 }}
                    name="Compliance Rate %"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        {/* Charts Row 2 */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} md={12}>
            <Card className="h-full bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200">
              <Title level={5} className="text-center mb-4 text-purple-700">
                Category-wise Performance
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={categoryComplianceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="category" fontSize={12} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      name === 'rate' ? `${value}%` : value,
                      name === 'rate' ? 'Compliance Rate' : 
                      name === 'completed' ? 'Completed' : 'Total Required'
                    ]}
                  />
                  <Bar dataKey="rate" fill="#722ed1" radius={[4, 4, 0, 0]} name="Compliance Rate %" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={12}>
            <Card className="h-full bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200">
              <Title level={5} className="text-center mb-4 text-orange-700">
                Monthly Penalties Trend
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={penaltyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" fontSize={12} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      name === 'amount' ? `₹${value.toLocaleString()}` : value,
                      name === 'amount' ? 'Penalty Amount' : 'Cases'
                    ]}
                  />
                  <Bar dataKey="amount" fill="#fa8c16" radius={[4, 4, 0, 0]} name="Penalty Amount (₹)" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        {/* Filters and Search */}
        <Card className="mb-6">
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={6}>
              <Search
                placeholder="Search industries..."
                allowClear
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                prefix={<SearchOutlined />}
              />
            </Col>
            <Col xs={24} sm={6}>
              <Select
                style={{ width: "100%" }}
                placeholder="Filter by Status"
                value={filterStatus}
                onChange={setFilterStatus}
              >
                <Option value="all">All Status</Option>
                <Option value="excellent">Excellent</Option>
                <Option value="compliant">Compliant</Option>
                <Option value="non-compliant">Non-compliant</Option>
              </Select>
            </Col>
            <Col xs={24} sm={6}>
              <Select
                style={{ width: "100%" }}
                placeholder="Filter by Category"
                value={filterCategory}
                onChange={setFilterCategory}
              >
                <Option value="all">All Categories</Option>
                <Option value="red">Red Category</Option>
                <Option value="orange">Orange Category</Option>
                <Option value="green">Green Category</Option>
              </Select>
            </Col>
            <Col xs={24} sm={6}>
              <RangePicker 
                style={{ width: "100%" }}
                placeholder={["Start Date", "End Date"]}
              />
            </Col>
          </Row>
        </Card>

        {/* Results Summary */}
        <Alert
          message={`Showing ${filteredData.length} of ${samplingComplianceData.length} industries - Overall compliance rate: 87.3%`}
          type="info"
          showIcon
          className="mb-4"
        />

        {/* Data Table */}
        <Card>
          <Table
            columns={columns}
            dataSource={filteredData}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) =>
                `${range[0]}-${range[1]} of ${total} industries monitored`,
            }}
            scroll={{ x: 1400 }}
            className="sampling-compliance-table"
          />
        </Card>
      </div>
    </div>
  );
}