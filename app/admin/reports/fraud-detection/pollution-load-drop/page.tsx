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
  AlertOutlined,
  WarningOutlined,
  FallOutlined,
  ExclamationCircleOutlined,
  BarChartOutlined,
  DeleteOutlined,
  EyeOutlined,
  PhoneOutlined,
  FileTextOutlined,
  BellOutlined,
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
  AreaChart,
  Area,
} from "recharts";

dayjs.extend(relativeTime);

const { Title, Text } = Typography;
const { Option } = Select;
const { Search } = Input;
const { RangePicker } = DatePicker;

// Mock data for pollution load drop analysis
const pollutionLoadDropData = [
  {
    key: "1",
    industryId: "IND001",
    industryName: "ABC Chemicals Ltd.",
    category: "Red",
    location: "Industrial Area A, Plot 45",
    parameter: "BOD",
    unit: "mg/L",
    historicalAverage: 28.5,
    currentValue: 12.3,
    dropPercentage: -56.8,
    dropSeverity: "Critical",
    dropDuration: 3,
    riskScore: 95,
    suspicionLevel: "High",
    possibleCauses: ["Data manipulation", "Illegal dilution", "False reporting"],
    monthlyTrend: [
      { month: "Jun", value: 29.2 },
      { month: "Jul", value: 27.8 },
      { month: "Aug", value: 28.9 },
      { month: "Sep", value: 18.5 },
      { month: "Oct", value: 14.2 },
      { month: "Nov", value: 12.3 },
    ],
    officer: "Dr. Rajesh Kumar",
    lastInspection: "2024-08-15",
    actionRequired: "Immediate Investigation",
  },
  {
    key: "2",
    industryId: "IND002",
    industryName: "Steel Processing Co.",
    category: "Red",
    location: "Industrial Area B, Plot 12",
    parameter: "TSS",
    unit: "mg/L",
    historicalAverage: 85.2,
    currentValue: 65.8,
    dropPercentage: -22.7,
    dropSeverity: "Medium",
    dropDuration: 2,
    riskScore: 55,
    suspicionLevel: "Medium",
    possibleCauses: ["Process improvement", "Reduced production"],
    monthlyTrend: [
      { month: "Jun", value: 88.1 },
      { month: "Jul", value: 82.3 },
      { month: "Aug", value: 86.7 },
      { month: "Sep", value: 84.2 },
      { month: "Oct", value: 68.5 },
      { month: "Nov", value: 65.8 },
    ],
    officer: "Ms. Priya Singh",
    lastInspection: "2024-10-20",
    actionRequired: "Monitoring",
  },
  {
    key: "3",
    industryId: "IND003",
    industryName: "Textile Dyeing Unit",
    category: "Orange",
    location: "Industrial Area C, Plot 78",
    parameter: "COD",
    unit: "mg/L",
    historicalAverage: 245.6,
    currentValue: 89.4,
    dropPercentage: -63.6,
    dropSeverity: "Critical",
    dropDuration: 4,
    riskScore: 92,
    suspicionLevel: "Critical",
    possibleCauses: ["Data falsification", "Illegal treatment bypass", "Sample tampering"],
    monthlyTrend: [
      { month: "Jun", value: 248.9 },
      { month: "Jul", value: 242.1 },
      { month: "Aug", value: 155.8 },
      { month: "Sep", value: 125.3 },
      { month: "Oct", value: 102.7 },
      { month: "Nov", value: 89.4 },
    ],
    officer: "Dr. Vikram Patel",
    lastInspection: "2024-07-10",
    actionRequired: "Urgent Investigation",
  },
  {
    key: "4",
    industryId: "IND004",
    industryName: "Food Processing Ltd.",
    category: "Green",
    location: "Industrial Area D, Plot 23",
    parameter: "Oil & Grease",
    unit: "mg/L",
    historicalAverage: 15.8,
    currentValue: 12.1,
    dropPercentage: -23.4,
    dropSeverity: "Low",
    dropDuration: 1,
    riskScore: 25,
    suspicionLevel: "Low",
    possibleCauses: ["Equipment upgrade", "Process optimization"],
    monthlyTrend: [
      { month: "Jun", value: 16.2 },
      { month: "Jul", value: 15.9 },
      { month: "Aug", value: 15.1 },
      { month: "Sep", value: 16.5 },
      { month: "Oct", value: 15.8 },
      { month: "Nov", value: 12.1 },
    ],
    officer: "Mr. Ravi Agarwal",
    lastInspection: "2024-11-01",
    actionRequired: "None",
  },
];

// Chart data
const dropSeverityData = [
  { level: "Critical", count: 15, fill: "#f5222d" },
  { level: "High", count: 22, fill: "#fa541c" },
  { level: "Medium", count: 18, fill: "#fadb14" },
  { level: "Low", count: 12, fill: "#52c41a" },
];

const parameterAnalysis = [
  { parameter: "BOD", cases: 18, avgDrop: 45.2, criticalCases: 8 },
  { parameter: "COD", cases: 22, avgDrop: 52.8, criticalCases: 12 },
  { parameter: "TSS", cases: 15, avgDrop: 28.5, criticalCases: 4 },
  { parameter: "Oil & Grease", cases: 10, avgDrop: 35.6, criticalCases: 2 },
  { parameter: "Heavy Metals", cases: 12, avgDrop: 41.2, criticalCases: 6 },
];

const monthlyDropTrend = [
  { month: "Jul", totalCases: 45, criticalDrops: 8, avgDropPercent: 32.5 },
  { month: "Aug", totalCases: 52, criticalDrops: 12, avgDropPercent: 38.2 },
  { month: "Sep", totalCases: 48, criticalDrops: 15, avgDropPercent: 41.8 },
  { month: "Oct", totalCases: 58, criticalDrops: 18, avgDropPercent: 45.3 },
  { month: "Nov", totalCases: 67, criticalDrops: 22, avgDropPercent: 48.7 },
];

const categoryRiskAnalysis = [
  { category: "Red", total: 25, suspicious: 18, riskPercent: 72 },
  { category: "Orange", total: 22, suspicious: 12, riskPercent: 55 },
  { category: "Green", total: 20, suspicious: 4, riskPercent: 20 },
];

export default function PollutionLoadDropPage() {
  const [filterSeverity, setFilterSeverity] = useState<string>("all");
  const [filterParameter, setFilterParameter] = useState<string>("all");
  const [searchText, setSearchText] = useState<string>("");

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "critical": return "red";
      case "high": return "orange";
      case "medium": return "blue";
      case "low": return "green";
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

  const getDropColor = (percentage: number) => {
    const abs = Math.abs(percentage);
    if (abs >= 50) return "#f5222d";
    if (abs >= 30) return "#fa8c16";
    if (abs >= 20) return "#fadb14";
    return "#52c41a";
  };

  const filteredData = pollutionLoadDropData.filter(item => {
    const matchesSeverity = filterSeverity === "all" || item.dropSeverity.toLowerCase() === filterSeverity;
    const matchesParameter = filterParameter === "all" || item.parameter.toLowerCase().includes(filterParameter.toLowerCase());
    const matchesSearch = searchText === "" || 
      item.industryName.toLowerCase().includes(searchText.toLowerCase()) ||
      item.industryId.toLowerCase().includes(searchText.toLowerCase()) ||
      item.parameter.toLowerCase().includes(searchText.toLowerCase());
    
    return matchesSeverity && matchesParameter && matchesSearch;
  });

  const columns: ColumnsType<typeof pollutionLoadDropData[0]> = [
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
            <Tag color={record.category.toLowerCase() === 'red' ? 'red' : record.category.toLowerCase() === 'orange' ? 'orange' : 'green'}>
              {record.category}
            </Tag>
            <Tag color="blue">{record.parameter}</Tag>
          </div>
        </div>
      ),
    },
    {
      title: "Pollution Load Analysis",
      key: "pollutionLoad",
      width: 180,
      render: (_, record) => (
        <div>
          <div className="text-xs text-gray-600 mb-1">Historical Avg:</div>
          <div className="text-sm font-medium mb-1">
            {record.historicalAverage} {record.unit}
          </div>
          <div className="text-xs text-gray-600 mb-1">Current Value:</div>
          <div className="text-sm font-medium mb-2">
            {record.currentValue} {record.unit}
          </div>
          <div className="flex items-center gap-1">
            <FallOutlined className="text-red-500" />
            <span 
              className="text-sm font-bold"
              style={{ color: getDropColor(record.dropPercentage) }}
            >
              {record.dropPercentage}%
            </span>
          </div>
        </div>
      ),
    },
    {
      title: "Drop Analysis",
      key: "dropAnalysis",
      width: 150,
      render: (_, record) => (
        <div>
          <Tag 
            color={getSeverityColor(record.dropSeverity)} 
            className="mb-2"
          >
            {record.dropSeverity} Drop
          </Tag>
          <div className="mb-2">
            <Progress 
              percent={Math.min(Math.abs(record.dropPercentage), 100)}
              size="small"
              strokeColor={getDropColor(record.dropPercentage)}
              format={() => `${Math.abs(record.dropPercentage).toFixed(1)}%`}
            />
          </div>
          <div className="text-xs text-gray-600 mb-1">
            Duration: {record.dropDuration} months
          </div>
          <Badge 
            count={record.riskScore}
            style={{ backgroundColor: getRiskColor(record.riskScore) }}
          />
        </div>
      ),
    },
    {
      title: "Suspicion Assessment",
      key: "suspicionAssessment",
      width: 180,
      render: (_, record) => (
        <div>
          <Tag 
            color={getSuspicionColor(record.suspicionLevel)} 
            className="mb-2"
          >
            {record.suspicionLevel}
          </Tag>
          <div className="text-xs text-gray-600 mb-1">Possible causes:</div>
          {record.possibleCauses.slice(0, 2).map((cause, idx) => (
            <div key={idx} className="text-xs text-red-600">
              • {cause}
            </div>
          ))}
          {record.possibleCauses.length > 2 && (
            <div className="text-xs text-gray-500">
              +{record.possibleCauses.length - 2} more
            </div>
          )}
        </div>
      ),
    },
    {
      title: "Investigation Status",
      key: "investigationStatus",
      width: 150,
      render: (_, record) => (
        <div>
          <div className="text-xs text-gray-600 mb-1">
            Officer: {record.officer.split(' ')[0]}
          </div>
          <div className="text-xs font-medium text-blue-600 mb-1">
            Action: {record.actionRequired}
          </div>
          <div className="text-xs text-gray-500 mb-1">
            Last inspection: {dayjs(record.lastInspection).format("DD MMM YYYY")}
          </div>
          <div className="text-xs text-gray-500">
            ({dayjs(record.lastInspection).fromNow()})
          </div>
        </div>
      ),
    },
    {
      title: "Trend Chart",
      key: "trendChart",
      width: 150,
      render: (_, record) => (
        <div className="h-16">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart 
              data={record.monthlyTrend}
              margin={{ top: 5, right: 5, left: 5, bottom: 5 }}
            >
              <XAxis dataKey="month" hide />
              <YAxis hide />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke={record.riskScore > 70 ? "#f5222d" : "#1890ff"} 
                fill={record.riskScore > 70 ? "#f5222d" : "#1890ff"}
                fillOpacity={0.3}
                strokeWidth={2}
              />
              <RechartsTooltip 
                formatter={(value) => [`${value} ${record.unit}`, record.parameter]}
              />
            </AreaChart>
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
          <Tooltip title="View Timeline">
            <Button size="small" icon={<EyeOutlined />} />
          </Tooltip>
          <Tooltip title="Investigation Report">
            <Button size="small" icon={<FileTextOutlined />} type="primary" />
          </Tooltip>
          <Tooltip title="Alert Authorities">
            <Button size="small" icon={<BellOutlined />} danger />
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
                Sudden Pollution Load Drop Report
              </Title>
              <Text className="text-gray-600">
                Flag abrupt drops in reported waste/emissions to catch data manipulation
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
                title="Critical Drops"
                value={22}
                valueStyle={{ color: '#f5222d', fontSize: '28px' }}
                prefix={<ExclamationCircleOutlined />}
              />
              <div className="text-xs text-red-600 mt-2">Suspicious data manipulation</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200">
              <Statistic
                title="Avg Drop Rate"
                value={48.7}
                valueStyle={{ color: '#fa8c16', fontSize: '28px' }}
                suffix="%"
                prefix={<FallOutlined />}
              />
              <div className="text-xs text-orange-600 mt-2">This month average</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200">
              <Statistic
                title="Parameters Monitored"
                value={67}
                valueStyle={{ color: '#1890ff', fontSize: '28px' }}
                prefix={<BarChartOutlined />}
              />
              <div className="text-xs text-blue-600 mt-2">Pollution load tracking</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200">
              <Statistic
                title="High Risk Cases"
                value={37}
                valueStyle={{ color: '#722ed1', fontSize: '28px' }}
                prefix={<AlertOutlined />}
              />
              <div className="text-xs text-purple-600 mt-2">Need investigation</div>
            </Card>
          </Col>
        </Row>

        {/* Charts Row 1 */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-red-50 to-pink-50 border border-red-200">
              <Title level={5} className="text-center mb-4 text-red-700">
                Drop Severity Distribution
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={dropSeverityData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="count"
                  >
                    {dropSeverityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <RechartsTooltip formatter={(value) => [`${value} Cases`, "Count"]} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
              <Title level={5} className="text-center mb-4 text-blue-700">
                Parameter-wise Drop Analysis
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={parameterAnalysis}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="parameter" fontSize={10} stroke="#666" />
                  <YAxis fontSize={10} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      name === 'avgDrop' ? `${value}%` : value,
                      name === 'avgDrop' ? 'Avg Drop %' : 
                      name === 'criticalCases' ? 'Critical Cases' : 'Total Cases'
                    ]}
                  />
                  <Bar dataKey="avgDrop" fill="#1890ff" radius={[4, 4, 0, 0]} name="Avg Drop %" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <Title level={5} className="text-center mb-4 text-green-700">
                Monthly Drop Trend
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={monthlyDropTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" fontSize={12} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      name === 'avgDropPercent' ? `${value}%` : value,
                      name === 'avgDropPercent' ? 'Avg Drop %' : 
                      name === 'criticalDrops' ? 'Critical Drops' : 'Total Cases'
                    ]}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="criticalDrops" 
                    stroke="#f5222d" 
                    strokeWidth={3}
                    dot={{ fill: '#f5222d', strokeWidth: 2, r: 6 }}
                    name="Critical Drops"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="avgDropPercent" 
                    stroke="#1890ff" 
                    strokeWidth={3}
                    dot={{ fill: '#1890ff', strokeWidth: 2, r: 6 }}
                    name="Avg Drop %"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        {/* Category Risk Analysis Chart */}
        <Row className="mb-6">
          <Col span={24}>
            <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200">
              <Title level={5} className="text-center mb-4 text-purple-700">
                Industry Category Risk Analysis
              </Title>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={categoryRiskAnalysis} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="category" fontSize={12} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      name === 'riskPercent' ? `${value}%` : value,
                      name === 'riskPercent' ? 'Risk %' : 
                      name === 'suspicious' ? 'Suspicious Cases' : 'Total Industries'
                    ]}
                  />
                  <Legend />
                  <Bar dataKey="total" fill="#722ed1" name="Total Industries" />
                  <Bar dataKey="suspicious" fill="#f5222d" name="Suspicious Cases" />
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
                placeholder="Filter by Parameter"
                value={filterParameter}
                onChange={setFilterParameter}
              >
                <Option value="all">All Parameters</Option>
                <Option value="bod">BOD</Option>
                <Option value="cod">COD</Option>
                <Option value="tss">TSS</Option>
                <Option value="oil">Oil & Grease</Option>
                <Option value="heavy">Heavy Metals</Option>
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
          message={`Showing ${filteredData.length} of ${pollutionLoadDropData.length} pollution load drops - 22 Critical drops indicate possible data manipulation`}
          type="error"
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
                `${range[0]}-${range[1]} of ${total} pollution load drops analyzed`,
            }}
            scroll={{ x: 1500 }}
            className="pollution-load-drop-table"
          />
        </Card>
      </div>
    </div>
  );
}