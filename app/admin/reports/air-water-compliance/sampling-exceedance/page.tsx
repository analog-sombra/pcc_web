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
} from "antd";
import {
  ArrowLeftOutlined,
  DownloadOutlined,
  ReloadOutlined,
  SearchOutlined,
  ExperimentOutlined,
  WarningOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  EyeOutlined,
  EnvironmentOutlined,
  PhoneOutlined,
  ClockCircleOutlined,
  BarChartOutlined,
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
  ComposedChart,
} from "recharts";

const { Title, Text } = Typography;
const { Option } = Select;
const { Search } = Input;

// Mock data for sampling and exceedance monitoring
const samplingExceedanceData = [
  {
    key: "1",
    industryId: "IND001",
    industryName: "ABC Chemicals Ltd.",
    category: "Red",
    location: "Industrial Area A, Plot 45",
    parametersMonitored: 12,
    exceedanceCount: 3,
    severityLevel: "Critical",
    lastSampling: "2024-11-25",
    nextDue: "2024-12-25",
    complianceRate: 75,
    parameters: [
      { name: "BOD", limit: 30, value: 45, unit: "mg/L", exceedance: true },
      { name: "COD", limit: 250, value: 380, unit: "mg/L", exceedance: true },
      { name: "TSS", limit: 100, value: 85, unit: "mg/L", exceedance: false },
      { name: "pH", limit: "6.5-8.5", value: 5.2, unit: "", exceedance: true },
    ],
    officer: "Dr. Rajesh Kumar",
    samplingFreq: "Monthly",
    consecutiveExceedances: 2,
    actionTaken: "Show Cause Notice",
    riskScore: 85,
  },
  {
    key: "2",
    industryId: "IND002",
    industryName: "Steel Processing Co.",
    category: "Red",
    location: "Industrial Area B, Plot 12",
    parametersMonitored: 10,
    exceedanceCount: 1,
    severityLevel: "Medium",
    lastSampling: "2024-11-20",
    nextDue: "2024-12-20",
    complianceRate: 90,
    parameters: [
      { name: "Iron", limit: 3, value: 4.2, unit: "mg/L", exceedance: true },
      { name: "Oil & Grease", limit: 10, value: 8.5, unit: "mg/L", exceedance: false },
      { name: "TSS", limit: 100, value: 95, unit: "mg/L", exceedance: false },
    ],
    officer: "Ms. Priya Singh",
    samplingFreq: "Monthly",
    consecutiveExceedances: 1,
    actionTaken: "Warning Letter",
    riskScore: 55,
  },
  {
    key: "3",
    industryId: "IND003",
    industryName: "Textile Dyeing Unit",
    category: "Orange",
    location: "Industrial Area C, Plot 78",
    parametersMonitored: 8,
    exceedanceCount: 2,
    severityLevel: "High",
    lastSampling: "2024-11-15",
    nextDue: "2024-12-15",
    complianceRate: 75,
    parameters: [
      { name: "Color", limit: 1, value: 2.5, unit: "Hazen", exceedance: true },
      { name: "TDS", limit: 2100, value: 2800, unit: "mg/L", exceedance: true },
      { name: "Temperature", limit: 40, value: 38, unit: "°C", exceedance: false },
    ],
    officer: "Dr. Vikram Patel",
    samplingFreq: "Bi-monthly",
    consecutiveExceedances: 1,
    actionTaken: "Improvement Plan",
    riskScore: 72,
  },
  {
    key: "4",
    industryId: "IND004",
    industryName: "Food Processing Ltd.",
    category: "Green",
    location: "Industrial Area D, Plot 23",
    parametersMonitored: 6,
    exceedanceCount: 0,
    severityLevel: "Low",
    lastSampling: "2024-11-22",
    nextDue: "2024-12-22",
    complianceRate: 100,
    parameters: [
      { name: "BOD", limit: 30, value: 18, unit: "mg/L", exceedance: false },
      { name: "COD", limit: 250, value: 120, unit: "mg/L", exceedance: false },
    ],
    officer: "Mr. Ravi Agarwal",
    samplingFreq: "Quarterly",
    consecutiveExceedances: 0,
    actionTaken: "None",
    riskScore: 15,
  },
];

// Chart data
const severityDistribution = [
  { level: "Critical", count: 8, fill: "#f5222d" },
  { level: "High", count: 15, fill: "#fa8c16" },
  { level: "Medium", count: 22, fill: "#fadb14" },
  { level: "Low", count: 35, fill: "#52c41a" },
];

const parameterExceedanceData = [
  { parameter: "BOD", total: 45, exceedances: 12, rate: 26.7 },
  { parameter: "COD", total: 45, exceedances: 18, rate: 40.0 },
  { parameter: "TSS", total: 40, exceedances: 8, rate: 20.0 },
  { parameter: "pH", total: 45, exceedances: 15, rate: 33.3 },
  { parameter: "Oil & Grease", total: 35, exceedances: 5, rate: 14.3 },
  { parameter: "Heavy Metals", total: 25, exceedances: 7, rate: 28.0 },
];

const monthlyTrendData = [
  { month: "Jul", compliant: 65, exceedances: 15, rate: 81.3 },
  { month: "Aug", compliant: 62, exceedances: 18, rate: 77.5 },
  { month: "Sep", compliant: 68, exceedances: 12, rate: 85.0 },
  { month: "Oct", compliant: 58, exceedances: 22, rate: 72.5 },
  { month: "Nov", compliant: 55, exceedances: 25, rate: 68.8 },
];

const industryComplianceData = [
  { category: "Red", total: 25, compliant: 18, rate: 72 },
  { category: "Orange", total: 35, compliant: 28, rate: 80 },
  { category: "Green", total: 20, compliant: 19, rate: 95 },
];

export default function SamplingExceedancePage() {
  const [filterSeverity, setFilterSeverity] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [searchText, setSearchText] = useState<string>("");

  const getSeverityColor = (level: string) => {
    switch (level.toLowerCase()) {
      case "critical": return "red";
      case "high": return "orange";
      case "medium": return "blue";
      case "low": return "green";
      default: return "default";
    }
  };

  const getRiskColor = (score: number) => {
    if (score >= 80) return "#f5222d";
    if (score >= 60) return "#fa8c16";
    if (score >= 40) return "#fadb14";
    return "#52c41a";
  };

  const getComplianceColor = (rate: number) => {
    if (rate >= 90) return "#52c41a";
    if (rate >= 75) return "#fadb14";
    if (rate >= 60) return "#fa8c16";
    return "#f5222d";
  };

  const filteredData = samplingExceedanceData.filter(item => {
    const matchesSeverity = filterSeverity === "all" || item.severityLevel.toLowerCase() === filterSeverity;
    const matchesCategory = filterCategory === "all" || item.category.toLowerCase() === filterCategory;
    const matchesSearch = searchText === "" || 
      item.industryName.toLowerCase().includes(searchText.toLowerCase()) ||
      item.industryId.toLowerCase().includes(searchText.toLowerCase()) ||
      item.location.toLowerCase().includes(searchText.toLowerCase());
    
    return matchesSeverity && matchesCategory && matchesSearch;
  });

  const columns: ColumnsType<typeof samplingExceedanceData[0]> = [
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
      title: "Sampling Status",
      key: "samplingStatus",
      width: 150,
      render: (_, record) => (
        <div>
          <div className="flex items-center gap-1 mb-1">
            <ExperimentOutlined className="text-blue-500" />
            <span className="text-sm font-medium">
              {record.parametersMonitored} Parameters
            </span>
          </div>
          <div className="text-xs text-gray-600 mb-1">
            Last: {dayjs(record.lastSampling).format("DD MMM YYYY")}
          </div>
          <div className="text-xs text-blue-600">
            Next: {dayjs(record.nextDue).format("DD MMM YYYY")}
          </div>
          <div className="text-xs text-gray-500 mt-1">
            Frequency: {record.samplingFreq}
          </div>
        </div>
      ),
    },
    {
      title: "Exceedance Analysis",
      key: "exceedanceAnalysis",
      width: 180,
      render: (_, record) => (
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">
              {record.exceedanceCount} / {record.parametersMonitored}
            </span>
            <Tag color={getSeverityColor(record.severityLevel)}>
              {record.severityLevel}
            </Tag>
          </div>
          <Progress 
            percent={((record.parametersMonitored - record.exceedanceCount) / record.parametersMonitored) * 100}
            size="small"
            strokeColor={getComplianceColor(record.complianceRate)}
            format={() => `${record.complianceRate}%`}
          />
          <div className="text-xs text-gray-600 mt-1">
            Consecutive: {record.consecutiveExceedances}
          </div>
          <Badge 
            count={record.riskScore}
            style={{ backgroundColor: getRiskColor(record.riskScore) }}
            className="mt-1"
          />
        </div>
      ),
    },
    {
      title: "Parameter Details",
      key: "parameterDetails",
      width: 200,
      render: (_, record) => (
        <div className="max-h-32 overflow-y-auto">
          {record.parameters.map((param, idx) => (
            <div key={idx} className="flex justify-between items-center py-1 border-b border-gray-100 last:border-0">
              <span className="text-xs font-medium">{param.name}:</span>
              <span className={`text-xs ${param.exceedance ? 'text-red-600 font-bold' : 'text-green-600'}`}>
                {param.value} {param.unit}
                {param.exceedance && <WarningOutlined className="ml-1" />}
              </span>
            </div>
          ))}
        </div>
      ),
    },
    {
      title: "Action Status",
      key: "actionStatus",
      width: 150,
      render: (_, record) => (
        <div>
          <div className="text-xs text-gray-600 mb-1">
            Officer: {record.officer}
          </div>
          <div className="text-xs font-medium text-blue-600 mb-2">
            Action: {record.actionTaken}
          </div>
          <div className="flex items-center gap-1">
            {record.exceedanceCount === 0 ? (
              <CheckCircleOutlined className="text-green-500" />
            ) : (
              <CloseCircleOutlined className="text-red-500" />
            )}
            <span className={`text-xs ${record.exceedanceCount === 0 ? 'text-green-600' : 'text-red-600'}`}>
              {record.exceedanceCount === 0 ? 'Compliant' : 'Non-compliant'}
            </span>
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
          <Tooltip title="View Detailed Report">
            <Button size="small" icon={<EyeOutlined />} />
          </Tooltip>
          <Tooltip title="Schedule Sampling">
            <Button size="small" icon={<ClockCircleOutlined />} type="primary" />
          </Tooltip>
          <Tooltip title="Issue Notice">
            <Button size="small" icon={<WarningOutlined />} danger />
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
                Sampling & Exceedance Report
              </Title>
              <Text className="text-gray-600">
                Monitor pollution parameters and track exceedances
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
            <Card className="text-center bg-gradient-to-br from-red-50 to-pink-50 border border-red-200">
              <Statistic
                title="Critical Exceedances"
                value={8}
                valueStyle={{ color: '#f5222d', fontSize: '28px' }}
                prefix={<WarningOutlined />}
              />
              <div className="text-xs text-red-600 mt-2">Immediate action required</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200">
              <Statistic
                title="Total Industries"
                value={80}
                valueStyle={{ color: '#1890ff', fontSize: '28px' }}
                prefix={<ExperimentOutlined />}
              />
              <div className="text-xs text-blue-600 mt-2">Under monitoring</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <Statistic
                title="Compliance Rate"
                value={73.8}
                valueStyle={{ color: '#52c41a', fontSize: '28px' }}
                suffix="%"
                prefix={<CheckCircleOutlined />}
              />
              <div className="text-xs text-green-600 mt-2">Overall performance</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200">
              <Statistic
                title="Parameters Tracked"
                value={468}
                valueStyle={{ color: '#fa8c16', fontSize: '28px' }}
                prefix={<BarChartOutlined />}
              />
              <div className="text-xs text-orange-600 mt-2">Across all industries</div>
            </Card>
          </Col>
        </Row>

        {/* Charts Row 1 */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} md={12}>
            <Card className="h-full bg-gradient-to-br from-red-50 to-pink-50 border border-red-200">
              <Title level={5} className="text-center mb-4 text-red-700">
                Severity Level Distribution
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={severityDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="count"
                  >
                    {severityDistribution.map((entry, index) => (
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
            <Card className="h-full bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
              <Title level={5} className="text-center mb-4 text-blue-700">
                Parameter-wise Exceedance Rates
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={parameterExceedanceData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="parameter" fontSize={10} angle={-45} textAnchor="end" height={60} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      name === 'rate' ? `${value}%` : value,
                      name === 'rate' ? 'Exceedance Rate' : 
                      name === 'exceedances' ? 'Exceedances' : 'Total Tests'
                    ]}
                  />
                  <Legend />
                  <Bar dataKey="rate" fill="#1890ff" radius={[4, 4, 0, 0]} name="Exceedance Rate %" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        {/* Charts Row 2 */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} md={12}>
            <Card className="h-full bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <Title level={5} className="text-center mb-4 text-green-700">
                Monthly Compliance Trend
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <ComposedChart data={monthlyTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" fontSize={12} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      name === 'rate' ? `${value}%` : value,
                      name === 'rate' ? 'Compliance Rate' : 
                      name === 'exceedances' ? 'Exceedances' : 'Compliant'
                    ]}
                  />
                  <Legend />
                  <Bar dataKey="compliant" fill="#52c41a" name="Compliant" />
                  <Bar dataKey="exceedances" fill="#f5222d" name="Exceedances" />
                  <Line type="monotone" dataKey="rate" stroke="#1890ff" strokeWidth={3} name="Compliance Rate %" />
                </ComposedChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={12}>
            <Card className="h-full bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200">
              <Title level={5} className="text-center mb-4 text-purple-700">
                Category-wise Compliance
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={industryComplianceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="category" fontSize={12} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      name === 'rate' ? `${value}%` : value,
                      name === 'rate' ? 'Compliance Rate' : 
                      name === 'compliant' ? 'Compliant Industries' : 'Total Industries'
                    ]}
                  />
                  <Bar dataKey="rate" fill="#722ed1" radius={[4, 4, 0, 0]} name="Compliance Rate %" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        {/* Filters and Search */}
        <Card className="mb-6">
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={8}>
              <Search
                placeholder="Search industries..."
                allowClear
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                prefix={<SearchOutlined />}
              />
            </Col>
            <Col xs={24} sm={8}>
              <Select
                style={{ width: "100%" }}
                placeholder="Filter by Severity"
                value={filterSeverity}
                onChange={setFilterSeverity}
              >
                <Option value="all">All Severity Levels</Option>
                <Option value="critical">Critical</Option>
                <Option value="high">High</Option>
                <Option value="medium">Medium</Option>
                <Option value="low">Low</Option>
              </Select>
            </Col>
            <Col xs={24} sm={8}>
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
          </Row>
        </Card>

        {/* Results Summary */}
        <Alert
          message={`Showing ${filteredData.length} of ${samplingExceedanceData.length} industries with sampling and exceedance data`}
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
                `${range[0]}-${range[1]} of ${total} monitored industries`,
            }}
            scroll={{ x: 1400 }}
            className="sampling-exceedance-table"
          />
        </Card>
      </div>
    </div>
  );
}