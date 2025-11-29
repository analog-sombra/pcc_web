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
  ClockCircleOutlined,
  WarningOutlined,
  ExclamationCircleOutlined,
  CalendarOutlined,
  FileTextOutlined,
  BellOutlined,
  EyeOutlined,
  PhoneOutlined,
  MailOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import type { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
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
  ScatterChart,
  Scatter,
} from "recharts";

dayjs.extend(relativeTime);

const { Title, Text } = Typography;
const { Option } = Select;
const { Search } = Input;
const { RangePicker } = DatePicker;

// Mock data for last-minute filing patterns
const lastMinuteFilingData = [
  {
    key: "1",
    industryId: "IND001",
    industryName: "ABC Chemicals Ltd.",
    category: "Red",
    location: "Industrial Area A, Plot 45",
    totalSubmissions: 24,
    lastMinuteFilings: 18,
    lastMinutePercentage: 75,
    averageDelay: 2.3,
    pattern: "Consistent",
    riskScore: 85,
    lastSubmission: "2024-11-28",
    deadline: "2024-11-30",
    hoursBeforeDeadline: 48,
    filingHistory: [
      { month: "Jul", daysBeforeDeadline: 2, submissions: 2 },
      { month: "Aug", daysBeforeDeadline: 1, submissions: 2 },
      { month: "Sep", daysBeforeDeadline: 3, submissions: 2 },
      { month: "Oct", daysBeforeDeadline: 1, submissions: 2 },
      { month: "Nov", daysBeforeDeadline: 2, submissions: 2 },
    ],
    officer: "Dr. Rajesh Kumar",
    suspicionLevel: "High",
    actionRequired: "Investigation",
  },
  {
    key: "2",
    industryId: "IND002",
    industryName: "Steel Processing Co.",
    category: "Red",
    location: "Industrial Area B, Plot 12",
    totalSubmissions: 20,
    lastMinuteFilings: 12,
    lastMinutePercentage: 60,
    averageDelay: 1.8,
    pattern: "Intermittent",
    riskScore: 65,
    lastSubmission: "2024-11-27",
    deadline: "2024-11-30",
    hoursBeforeDeadline: 72,
    filingHistory: [
      { month: "Jul", daysBeforeDeadline: 5, submissions: 2 },
      { month: "Aug", daysBeforeDeadline: 2, submissions: 2 },
      { month: "Sep", daysBeforeDeadline: 1, submissions: 2 },
      { month: "Oct", daysBeforeDeadline: 3, submissions: 2 },
      { month: "Nov", daysBeforeDeadline: 1, submissions: 2 },
    ],
    officer: "Ms. Priya Singh",
    suspicionLevel: "Medium",
    actionRequired: "Monitoring",
  },
  {
    key: "3",
    industryId: "IND003",
    industryName: "Textile Dyeing Unit",
    category: "Orange",
    location: "Industrial Area C, Plot 78",
    totalSubmissions: 16,
    lastMinuteFilings: 14,
    lastMinutePercentage: 88,
    averageDelay: 1.2,
    pattern: "Very Consistent",
    riskScore: 92,
    lastSubmission: "2024-11-29",
    deadline: "2024-11-30",
    hoursBeforeDeadline: 24,
    filingHistory: [
      { month: "Jul", daysBeforeDeadline: 1, submissions: 2 },
      { month: "Aug", daysBeforeDeadline: 1, submissions: 2 },
      { month: "Sep", daysBeforeDeadline: 2, submissions: 2 },
      { month: "Oct", daysBeforeDeadline: 1, submissions: 2 },
      { month: "Nov", daysBeforeDeadline: 1, submissions: 2 },
    ],
    officer: "Dr. Vikram Patel",
    suspicionLevel: "Critical",
    actionRequired: "Immediate Investigation",
  },
  {
    key: "4",
    industryId: "IND004",
    industryName: "Food Processing Ltd.",
    category: "Green",
    location: "Industrial Area D, Plot 23",
    totalSubmissions: 12,
    lastMinuteFilings: 3,
    lastMinutePercentage: 25,
    averageDelay: 8.5,
    pattern: "Good",
    riskScore: 25,
    lastSubmission: "2024-11-15",
    deadline: "2024-11-30",
    hoursBeforeDeadline: 360,
    filingHistory: [
      { month: "Jul", daysBeforeDeadline: 10, submissions: 2 },
      { month: "Aug", daysBeforeDeadline: 8, submissions: 2 },
      { month: "Sep", daysBeforeDeadline: 12, submissions: 2 },
      { month: "Oct", daysBeforeDeadline: 7, submissions: 2 },
      { month: "Nov", daysBeforeDeadline: 15, submissions: 2 },
    ],
    officer: "Mr. Ravi Agarwal",
    suspicionLevel: "Low",
    actionRequired: "None",
  },
];

// Chart data
const suspicionLevelData = [
  { level: "Critical", count: 8, fill: "#f5222d" },
  { level: "High", count: 23, fill: "#fa541c" },
  { level: "Medium", count: 35, fill: "#fadb14" },
  { level: "Low", count: 14, fill: "#52c41a" },
];

const filingPatternData = [
  { hours: "0-6", count: 45, percentage: 28.1 },
  { hours: "6-12", count: 38, percentage: 23.8 },
  { hours: "12-24", count: 32, percentage: 20.0 },
  { hours: "24-48", count: 28, percentage: 17.5 },
  { hours: "48+", count: 17, percentage: 10.6 },
];

const monthlyTrendData = [
  { month: "Jul", lastMinute: 52, total: 80, percentage: 65.0 },
  { month: "Aug", lastMinute: 58, total: 80, percentage: 72.5 },
  { month: "Sep", lastMinute: 61, total: 80, percentage: 76.3 },
  { month: "Oct", lastMinute: 65, total: 80, percentage: 81.3 },
  { month: "Nov", lastMinute: 68, total: 80, percentage: 85.0 },
];

const categoryAnalysisData = [
  { category: "Red", total: 30, lastMinute: 24, percentage: 80 },
  { category: "Orange", total: 25, lastMinute: 18, percentage: 72 },
  { category: "Green", total: 25, lastMinute: 8, percentage: 32 },
];

export default function LastMinuteFilingPage() {
  const [filterPattern, setFilterPattern] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [searchText, setSearchText] = useState<string>("");

  const getPatternColor = (pattern: string) => {
    switch (pattern.toLowerCase()) {
      case "very consistent": return "red";
      case "consistent": return "orange";
      case "intermittent": return "blue";
      case "good": return "green";
      default: return "default";
    }
  };

  const getSuspicionColor = (level: string) => {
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

  const filteredData = lastMinuteFilingData.filter(item => {
    const matchesPattern = filterPattern === "all" || item.pattern.toLowerCase().includes(filterPattern);
    const matchesCategory = filterCategory === "all" || item.category.toLowerCase() === filterCategory;
    const matchesSearch = searchText === "" || 
      item.industryName.toLowerCase().includes(searchText.toLowerCase()) ||
      item.industryId.toLowerCase().includes(searchText.toLowerCase()) ||
      item.location.toLowerCase().includes(searchText.toLowerCase());
    
    return matchesPattern && matchesCategory && matchesSearch;
  });

  const columns: ColumnsType<typeof lastMinuteFilingData[0]> = [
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
      title: "Filing Pattern Analysis",
      key: "filingPattern",
      width: 180,
      render: (_, record) => (
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">
              {record.lastMinuteFilings}/{record.totalSubmissions}
            </span>
            <Tag color={getPatternColor(record.pattern)}>
              {record.pattern}
            </Tag>
          </div>
          <Progress 
            percent={record.lastMinutePercentage}
            size="small"
            strokeColor={record.lastMinutePercentage > 70 ? '#f5222d' : record.lastMinutePercentage > 50 ? '#fa8c16' : '#52c41a'}
            format={() => `${record.lastMinutePercentage}%`}
          />
          <div className="text-xs text-gray-600 mt-1">
            Avg delay: {record.averageDelay} days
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
      title: "Current Deadline Status",
      key: "deadlineStatus",
      width: 150,
      render: (_, record) => (
        <div>
          <div className="text-xs text-gray-600 mb-1">
            Last: {dayjs(record.lastSubmission).format("DD MMM YYYY")}
          </div>
          <div className="text-xs text-blue-600 mb-1">
            Deadline: {dayjs(record.deadline).format("DD MMM YYYY")}
          </div>
          <div className="flex items-center gap-1 mb-1">
            <ClockCircleOutlined className={record.hoursBeforeDeadline < 48 ? "text-red-500" : "text-green-500"} />
            <span className={`text-xs ${record.hoursBeforeDeadline < 48 ? 'text-red-600 font-bold' : 'text-green-600'}`}>
              {record.hoursBeforeDeadline}h remaining
            </span>
          </div>
          <div className="text-xs text-gray-500">
            Officer: {record.officer.split(' ')[0]}
          </div>
        </div>
      ),
    },
    {
      title: "Suspicion Level",
      key: "suspicionLevel",
      width: 120,
      render: (_, record) => (
        <div>
          <Tag 
            color={getSuspicionColor(record.suspicionLevel)} 
            className="mb-2"
          >
            {record.suspicionLevel}
          </Tag>
          <div className="text-xs font-medium text-blue-600 mb-1">
            {record.actionRequired}
          </div>
          {record.suspicionLevel === "Critical" && (
            <div className="flex items-center gap-1">
              <WarningOutlined className="text-red-500" />
              <span className="text-xs text-red-600">Urgent</span>
            </div>
          )}
        </div>
      ),
    },
    {
      title: "Filing Trend",
      key: "filingTrend",
      width: 150,
      render: (_, record) => (
        <div className="h-16">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart 
              data={record.filingHistory}
              margin={{ top: 5, right: 5, left: 5, bottom: 5 }}
            >
              <XAxis dataKey="month" hide />
              <YAxis hide />
              <Line 
                type="monotone" 
                dataKey="daysBeforeDeadline" 
                stroke={record.riskScore > 70 ? "#f5222d" : "#1890ff"} 
                strokeWidth={2}
                dot={{ r: 3 }}
              />
              <RechartsTooltip 
                formatter={(value) => [`${value} days before deadline`, "Submission Timing"]}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 120,
      render: () => (
        <Space direction="vertical" size="small">
          <Tooltip title="View Details">
            <Button size="small" icon={<EyeOutlined />} />
          </Tooltip>
          <Tooltip title="Send Reminder">
            <Button size="small" icon={<BellOutlined />} type="primary" />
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
                Last-Minute Filing Pattern Report
              </Title>
              <Text className="text-gray-600">
                Identify industries that consistently submit returns just before deadlines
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
                title="Critical Patterns"
                value={8}
                valueStyle={{ color: '#f5222d', fontSize: '28px' }}
                prefix={<ExclamationCircleOutlined />}
              />
              <div className="text-xs text-red-600 mt-2">Need immediate investigation</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200">
              <Statistic
                title="Last-Minute Filings"
                value={68}
                valueStyle={{ color: '#fa8c16', fontSize: '28px' }}
                suffix="%"
                prefix={<ClockCircleOutlined />}
              />
              <div className="text-xs text-orange-600 mt-2">Overall average this month</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200">
              <Statistic
                title="Industries Monitored"
                value={80}
                valueStyle={{ color: '#1890ff', fontSize: '28px' }}
                prefix={<FileTextOutlined />}
              />
              <div className="text-xs text-blue-600 mt-2">Active filing patterns</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200">
              <Statistic
                title="Average Risk Score"
                value={67}
                valueStyle={{ color: '#722ed1', fontSize: '28px' }}
                prefix={<WarningOutlined />}
              />
              <div className="text-xs text-purple-600 mt-2">Suspicion level indicator</div>
            </Card>
          </Col>
        </Row>

        {/* Charts Row 1 */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-red-50 to-pink-50 border border-red-200">
              <Title level={5} className="text-center mb-4 text-red-700">
                Suspicion Level Distribution
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={suspicionLevelData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="count"
                  >
                    {suspicionLevelData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <RechartsTooltip formatter={(value) => [`${value} Industries`, "Count"]} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
              <Title level={5} className="text-center mb-4 text-blue-700">
                Filing Time Distribution
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={filingPatternData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="hours" fontSize={11} stroke="#666" />
                  <YAxis fontSize={10} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      name === 'percentage' ? `${value}%` : value,
                      name === 'percentage' ? 'Percentage' : 'Count'
                    ]}
                  />
                  <Bar dataKey="count" fill="#1890ff" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <Title level={5} className="text-center mb-4 text-green-700">
                Monthly Trend Analysis
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={monthlyTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" fontSize={12} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      name === 'percentage' ? `${value}%` : value,
                      name === 'percentage' ? 'Last-Minute %' : 
                      name === 'lastMinute' ? 'Last-Minute Filings' : 'Total Filings'
                    ]}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="percentage" 
                    stroke="#f5222d" 
                    strokeWidth={3}
                    dot={{ fill: '#f5222d', strokeWidth: 2, r: 6 }}
                    name="Last-Minute %"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        {/* Category Analysis Chart */}
        <Row className="mb-6">
          <Col span={24}>
            <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200">
              <Title level={5} className="text-center mb-4 text-purple-700">
                Category-wise Filing Pattern Analysis
              </Title>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={categoryAnalysisData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="category" fontSize={12} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      name === 'percentage' ? `${value}%` : value,
                      name === 'percentage' ? 'Last-Minute %' : 
                      name === 'lastMinute' ? 'Last-Minute Filings' : 'Total Filings'
                    ]}
                  />
                  <Legend />
                  <Bar dataKey="total" fill="#722ed1" name="Total Filings" />
                  <Bar dataKey="lastMinute" fill="#f5222d" name="Last-Minute Filings" />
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
                placeholder="Filter by Pattern"
                value={filterPattern}
                onChange={setFilterPattern}
              >
                <Option value="all">All Patterns</Option>
                <Option value="very">Very Consistent</Option>
                <Option value="consistent">Consistent</Option>
                <Option value="intermittent">Intermittent</Option>
                <Option value="good">Good</Option>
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
          message={`Showing ${filteredData.length} of ${lastMinuteFilingData.length} industries with filing pattern analysis - 8 Critical patterns require investigation`}
          type="warning"
          showIcon
          className="mb-4"
        />

        {/* Data Table */}
        <Card>
          <Table
            columns={columns}
            dataSource={filteredData}
            pagination={{
              pageSize: 8,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) =>
                `${range[0]}-${range[1]} of ${total} filing patterns analyzed`,
            }}
            scroll={{ x: 1400 }}
            className="last-minute-filing-table"
          />
        </Card>
      </div>
    </div>
  );
}