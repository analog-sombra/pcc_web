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
  ExclamationCircleOutlined,
  AlertOutlined,
  WarningOutlined,
  StopOutlined,
  ThunderboltOutlined,
  ClockCircleOutlined,
  EyeOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  BellOutlined,
  FireOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import type { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  ComposedChart,

  ScatterChart,
  Scatter,
  ReferenceLine,
} from "recharts";

const { Title, Text } = Typography;
const { Option } = Select;
const { Search } = Input;
const { RangePicker } = DatePicker;

// Mock data for sampling trend violations
const trendViolationData = [
  {
    key: "1",
    industryId: "IND001",
    industryName: "ABC Chemicals Ltd.",
    category: "Red",
    location: "Industrial Area A, Plot 45",
    parameter: "BOD",
    trendDirection: "Increasing",
    violationSeverity: "Critical",
    currentValue: 45,
    limit: 30,
    exceedancePercent: 50,
    trendDuration: 6,
    projectedValue: 55,
    riskLevel: "High",
    lastAction: "Show Cause Notice",
    actionDate: "2024-11-01",
    officer: "Dr. Rajesh Kumar",
    monthlyValues: [25, 28, 32, 35, 42, 45],
    months: ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
  },
  {
    key: "2",
    industryId: "IND002",
    industryName: "Steel Processing Co.",
    category: "Red",
    location: "Industrial Area B, Plot 12",
    parameter: "Iron",
    trendDirection: "Fluctuating",
    violationSeverity: "Medium",
    currentValue: 4.2,
    limit: 3.0,
    exceedancePercent: 40,
    trendDuration: 4,
    projectedValue: 4.8,
    riskLevel: "Medium",
    lastAction: "Warning Letter",
    actionDate: "2024-11-15",
    officer: "Ms. Priya Singh",
    monthlyValues: [2.8, 4.1, 3.2, 4.2],
    months: ["Aug", "Sep", "Oct", "Nov"],
  },
  {
    key: "3",
    industryId: "IND003",
    industryName: "Textile Dyeing Unit",
    category: "Orange",
    location: "Industrial Area C, Plot 78",
    parameter: "Color",
    trendDirection: "Decreasing",
    violationSeverity: "Low",
    currentValue: 2.2,
    limit: 1.0,
    exceedancePercent: 120,
    trendDuration: 3,
    projectedValue: 1.8,
    riskLevel: "Low",
    lastAction: "Monitoring",
    actionDate: "2024-10-20",
    officer: "Dr. Vikram Patel",
    monthlyValues: [2.8, 2.5, 2.2],
    months: ["Sep", "Oct", "Nov"],
  },
  {
    key: "4",
    industryId: "IND004",
    industryName: "Chemical Processing",
    category: "Red",
    location: "Industrial Area A, Plot 89",
    parameter: "pH",
    trendDirection: "Increasing",
    violationSeverity: "Critical",
    currentValue: 4.8,
    limit: 6.5,
    exceedancePercent: 26,
    trendDuration: 5,
    projectedValue: 4.2,
    riskLevel: "Critical",
    lastAction: "Closure Notice",
    actionDate: "2024-11-20",
    officer: "Dr. Rajesh Kumar",
    monthlyValues: [5.8, 5.2, 4.9, 4.8, 4.8],
    months: ["Jul", "Aug", "Sep", "Oct", "Nov"],
  },
];

// Chart data
const violationSeverityData = [
  { level: "Critical", count: 12, fill: "#f5222d" },
  { level: "High", count: 18, fill: "#fa541c" },
  { level: "Medium", count: 25, fill: "#fadb14" },
  { level: "Low", count: 15, fill: "#52c41a" },
];

const parameterTrendData = [
  { parameter: "BOD", violations: 15, avgTrend: 2.3, riskScore: 85 },
  { parameter: "COD", violations: 22, avgTrend: 3.1, riskScore: 78 },
  { parameter: "TSS", violations: 12, avgTrend: 1.8, riskScore: 65 },
  { parameter: "pH", violations: 18, avgTrend: 2.9, riskScore: 82 },
  { parameter: "Heavy Metals", violations: 8, avgTrend: 1.5, riskScore: 72 },
  { parameter: "Oil & Grease", violations: 10, avgTrend: 1.2, riskScore: 58 },
];

const monthlyTrendAnalysis = [
  { month: "Jun", newViolations: 8, resolved: 5, ongoing: 15 },
  { month: "Jul", newViolations: 12, resolved: 7, ongoing: 20 },
  { month: "Aug", newViolations: 15, resolved: 6, ongoing: 29 },
  { month: "Sep", newViolations: 18, resolved: 12, ongoing: 35 },
  { month: "Oct", newViolations: 22, resolved: 8, ongoing: 49 },
  { month: "Nov", newViolations: 25, resolved: 14, ongoing: 60 },
];

const riskProjectionData = [
  { industry: "ABC Chemicals", currentRisk: 85, projectedRisk: 92 },
  { industry: "Steel Processing", currentRisk: 65, projectedRisk: 72 },
  { industry: "Textile Dyeing", currentRisk: 45, projectedRisk: 38 },
  { industry: "Chemical Processing", currentRisk: 95, projectedRisk: 98 },
  { industry: "Pharma Unit", currentRisk: 55, projectedRisk: 62 },
  { industry: "Food Processing", currentRisk: 25, projectedRisk: 22 },
];

export default function SamplingTrendViolationsPage() {
  const [filterSeverity, setFilterSeverity] = useState<string>("all");
  const [filterTrend, setFilterTrend] = useState<string>("all");
  const [searchText, setSearchText] = useState<string>("");

  const getSeverityColor = (level: string) => {
    switch (level.toLowerCase()) {
      case "critical": return "red";
      case "high": return "volcano";
      case "medium": return "orange";
      case "low": return "blue";
      default: return "default";
    }
  };

  const getTrendColor = (direction: string) => {
    switch (direction.toLowerCase()) {
      case "increasing": return "#f5222d";
      case "decreasing": return "#52c41a";
      case "fluctuating": return "#fa8c16";
      case "stable": return "#1890ff";
      default: return "#666";
    }
  };

  const getRiskColor = (level: string) => {
    switch (level.toLowerCase()) {
      case "critical": return "#722ed1";
      case "high": return "#f5222d";
      case "medium": return "#fa8c16";
      case "low": return "#52c41a";
      default: return "#666";
    }
  };

  const filteredData = trendViolationData.filter(item => {
    const matchesSeverity = filterSeverity === "all" || item.violationSeverity.toLowerCase() === filterSeverity;
    const matchesTrend = filterTrend === "all" || item.trendDirection.toLowerCase() === filterTrend;
    const matchesSearch = searchText === "" || 
      item.industryName.toLowerCase().includes(searchText.toLowerCase()) ||
      item.industryId.toLowerCase().includes(searchText.toLowerCase()) ||
      item.parameter.toLowerCase().includes(searchText.toLowerCase());
    
    return matchesSeverity && matchesTrend && matchesSearch;
  });

  const columns: ColumnsType<typeof trendViolationData[0]> = [
    {
      title: "Industry & Parameter",
      key: "industryParameter",
      width: 200,
      render: (_, record) => (
        <div>
          <div className="font-medium text-gray-900">{record.industryName}</div>
          <div className="text-sm text-gray-500">{record.industryId}</div>
          <div className="text-xs text-gray-400">{record.location}</div>
          <div className="mt-1">
            <Tag color="blue">{record.parameter}</Tag>
            <Tag color={record.category.toLowerCase() === 'red' ? 'red' : 'orange'}>
              {record.category}
            </Tag>
          </div>
        </div>
      ),
    },
    {
      title: "Trend Analysis",
      key: "trendAnalysis",
      width: 180,
      render: (_, record) => (
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div 
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: getTrendColor(record.trendDirection) }}
            />
            <span className="text-sm font-medium">{record.trendDirection}</span>
          </div>
          <div className="text-xs text-gray-600 mb-1">
            Duration: {record.trendDuration} months
          </div>
          <div className="text-xs">
            Current: <span className="font-bold text-red-600">{record.currentValue}</span>
          </div>
          <div className="text-xs">
            Limit: <span className="text-blue-600">{record.limit}</span>
          </div>
          <div className="text-xs">
            Projected: <span className="font-bold text-purple-600">{record.projectedValue}</span>
          </div>
        </div>
      ),
    },
    {
      title: "Violation Severity",
      key: "violationSeverity",
      width: 150,
      render: (_, record) => (
        <div>
          <Tag 
            color={getSeverityColor(record.violationSeverity)} 
            className="mb-2"
          >
            {record.violationSeverity}
          </Tag>
          <div className="mb-2">
            <Progress 
              percent={Math.min(record.exceedancePercent, 100)}
              size="small"
              strokeColor={record.exceedancePercent > 50 ? '#f5222d' : '#fa8c16'}
              format={() => `${record.exceedancePercent}%`}
            />
          </div>
          <Badge 
            count={record.riskLevel}
            style={{ backgroundColor: getRiskColor(record.riskLevel) }}
          />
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
            Officer: {record.officer.split(' ')[0]}
          </div>
          <div className="text-xs font-medium text-blue-600 mb-1">
            Action: {record.lastAction}
          </div>
          <div className="text-xs text-gray-500">
            Date: {dayjs(record.actionDate).format("DD MMM YYYY")}
          </div>
          <div className="text-xs text-gray-500">
            ({dayjs(record.actionDate).fromNow()})
          </div>
        </div>
      ),
    },
    {
      title: "Trend Chart",
      key: "trendChart",
      width: 200,
      render: (_, record) => (
        <div className="h-16">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart 
              data={record.monthlyValues.map((value, index) => ({
                month: record.months[index],
                value: value,
                limit: record.limit
              }))}
              margin={{ top: 5, right: 5, left: 5, bottom: 5 }}
            >
              <XAxis dataKey="month" hide />
              <YAxis hide />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke={getTrendColor(record.trendDirection)} 
                strokeWidth={2}
                dot={{ r: 3 }}
              />
              <ReferenceLine 
                y={record.limit} 
                stroke="#666" 
                strokeDasharray="2 2" 
              />
              <RechartsTooltip 
                formatter={(value, name) => [
                  value,
                  name === 'value' ? record.parameter : name
                ]}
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
          <Tooltip title="Detailed Analysis">
            <Button size="small" icon={<EyeOutlined />} />
          </Tooltip>
          <Tooltip title="Issue Alert">
            <Button size="small" icon={<BellOutlined />} type="primary" />
          </Tooltip>
          <Tooltip title="Emergency Action">
            <Button size="small" icon={<FireOutlined />} danger />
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
                Sampling Trend Violations Report
              </Title>
              <Text className="text-gray-600">
                Monitor deteriorating pollution trends and predict violations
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
                title="Critical Trends"
                value={12}
                valueStyle={{ color: '#f5222d', fontSize: '28px' }}
                prefix={<ExclamationCircleOutlined />}
              />
              <div className="text-xs text-red-600 mt-2">Deteriorating rapidly</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200">
              <Statistic
                title="Active Violations"
                value={70}
                valueStyle={{ color: '#fa8c16', fontSize: '28px' }}
                prefix={<AlertOutlined />}
              />
              <div className="text-xs text-orange-600 mt-2">Trending violations</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200">
              <Statistic
                title="High Risk Projections"
                value={25}
                valueStyle={{ color: '#722ed1', fontSize: '28px' }}
                prefix={<ThunderboltOutlined />}
              />
              <div className="text-xs text-purple-600 mt-2">Require intervention</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200">
              <Statistic
                title="Parameters Tracked"
                value={156}
                valueStyle={{ color: '#1890ff', fontSize: '28px' }}
                prefix={<EnvironmentOutlined />}
              />
              <div className="text-xs text-blue-600 mt-2">Under trend analysis</div>
            </Card>
          </Col>
        </Row>

        {/* Charts Row 1 */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-red-50 to-pink-50 border border-red-200">
              <Title level={5} className="text-center mb-4 text-red-700">
                Violation Severity Distribution
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={violationSeverityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="level" fontSize={11} stroke="#666" />
                  <YAxis fontSize={10} stroke="#666" />
                  <RechartsTooltip formatter={(value) => [`${value} Cases`, "Count"]} />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {violationSeverityData.map((entry, index) => (
                      <Bar key={`bar-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
              <Title level={5} className="text-center mb-4 text-blue-700">
                Parameter Risk Analysis
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <ScatterChart data={parameterTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="violations" 
                    type="number" 
                    name="Violations" 
                    fontSize={10} 
                    stroke="#666" 
                  />
                  <YAxis 
                    dataKey="riskScore" 
                    type="number" 
                    name="Risk Score" 
                    fontSize={10} 
                    stroke="#666" 
                  />
                  <RechartsTooltip 
                    cursor={{ strokeDasharray: '3 3' }}
                    formatter={(value, name) => [
                      value,
                      name === 'riskScore' ? 'Risk Score' : 'Violations'
                    ]}
                    labelFormatter={(label) => `Parameter: ${label}`}
                  />
                  <Scatter dataKey="riskScore" fill="#1890ff" />
                </ScatterChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <Title level={5} className="text-center mb-4 text-green-700">
                Monthly Trend Analysis
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <ComposedChart data={monthlyTrendAnalysis}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" fontSize={12} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      value,
                      name === 'newViolations' ? 'New Violations' : 
                      name === 'resolved' ? 'Resolved' : 'Ongoing'
                    ]}
                  />
                  <Legend />
                  <Bar dataKey="newViolations" stackId="a" fill="#f5222d" name="New Violations" />
                  <Bar dataKey="resolved" stackId="a" fill="#52c41a" name="Resolved" />
                  <Line type="monotone" dataKey="ongoing" stroke="#1890ff" strokeWidth={3} name="Ongoing" />
                </ComposedChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        {/* Risk Projection Chart */}
        <Row className="mb-6">
          <Col span={24}>
            <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200">
              <Title level={5} className="text-center mb-4 text-purple-700">
                Risk Projection Analysis - Current vs Predicted
              </Title>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={riskProjectionData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="industry" fontSize={10} angle={-45} textAnchor="end" height={80} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      value,
                      name === 'currentRisk' ? 'Current Risk Score' : 'Projected Risk Score'
                    ]}
                  />
                  <Legend />
                  <Bar dataKey="currentRisk" fill="#722ed1" name="Current Risk" />
                  <Bar dataKey="projectedRisk" fill="#f5222d" name="Projected Risk" />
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
                placeholder="Search industries/parameters..."
                allowClear
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                prefix={<SearchOutlined />}
              />
            </Col>
            <Col xs={24} sm={6}>
              <Select
                style={{ width: "100%" }}
                placeholder="Filter by Severity"
                value={filterSeverity}
                onChange={setFilterSeverity}
              >
                <Option value="all">All Severities</Option>
                <Option value="critical">Critical</Option>
                <Option value="high">High</Option>
                <Option value="medium">Medium</Option>
                <Option value="low">Low</Option>
              </Select>
            </Col>
            <Col xs={24} sm={6}>
              <Select
                style={{ width: "100%" }}
                placeholder="Filter by Trend"
                value={filterTrend}
                onChange={setFilterTrend}
              >
                <Option value="all">All Trends</Option>
                <Option value="increasing">Increasing</Option>
                <Option value="decreasing">Decreasing</Option>
                <Option value="fluctuating">Fluctuating</Option>
                <Option value="stable">Stable</Option>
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
          message={`Showing ${filteredData.length} of ${trendViolationData.length} trend violations - 12 Critical trends require immediate action`}
          type="warning"
          showIcon
          className="mb-4"
          icon={<WarningOutlined />}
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
                `${range[0]}-${range[1]} of ${total} trend violations`,
            }}
            scroll={{ x: 1400 }}
            className="sampling-trend-violations-table"
          />
        </Card>
      </div>
    </div>
  );
}