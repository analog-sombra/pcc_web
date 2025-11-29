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
  WarningOutlined,
  AlertOutlined,
  BarChartOutlined,
  HistoryOutlined,
  DeleteOutlined,
  EyeOutlined,
  PhoneOutlined,
  FileTextOutlined,
  BellOutlined,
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
  ScatterChart,
  Scatter,
  ComposedChart,
} from "recharts";

const { Title, Text } = Typography;
const { Option } = Select;
const { Search } = Input;
const { RangePicker } = DatePicker;

// Mock data for production vs waste generation analysis
const productionWasteMismatchData = [
  {
    key: "1",
    industryId: "IND001",
    industryName: "ABC Chemicals Ltd.",
    category: "Red",
    location: "Industrial Area A, Plot 45",
    productionDeclared: 1250,
    productionUnit: "MT/month",
    wasteGenerated: 85,
    wasteUnit: "MT/month",
    expectedWasteRatio: 8.5,
    actualWasteRatio: 6.8,
    mismatchPercentage: -20.0,
    mismatchSeverity: "High",
    riskScore: 82,
    industryType: "Chemical Manufacturing",
    reportingPeriod: "2024-11",
    previousPeriods: [
      { period: "Jul", production: 1180, waste: 78, ratio: 6.6 },
      { period: "Aug", production: 1220, waste: 82, ratio: 6.7 },
      { period: "Sep", production: 1200, waste: 79, ratio: 6.6 },
      { period: "Oct", production: 1240, waste: 83, ratio: 6.7 },
      { period: "Nov", production: 1250, waste: 85, ratio: 6.8 },
    ],
    officer: "Dr. Rajesh Kumar",
    suspicionLevel: "High",
    possibleReasons: ["Under-reporting waste", "Production over-reporting", "Illegal disposal"],
    actionRequired: "Site Inspection",
    lastInspection: "2024-09-15",
  },
  {
    key: "2",
    industryId: "IND002",
    industryName: "Steel Processing Co.",
    category: "Red",
    location: "Industrial Area B, Plot 12",
    productionDeclared: 2800,
    productionUnit: "MT/month",
    wasteGenerated: 168,
    wasteUnit: "MT/month",
    expectedWasteRatio: 5.5,
    actualWasteRatio: 6.0,
    mismatchPercentage: 9.1,
    mismatchSeverity: "Low",
    riskScore: 35,
    industryType: "Steel Manufacturing",
    reportingPeriod: "2024-11",
    previousPeriods: [
      { period: "Jul", production: 2750, waste: 162, ratio: 5.9 },
      { period: "Aug", production: 2780, waste: 165, ratio: 5.9 },
      { period: "Sep", production: 2820, waste: 170, ratio: 6.0 },
      { period: "Oct", production: 2790, waste: 167, ratio: 6.0 },
      { period: "Nov", production: 2800, waste: 168, ratio: 6.0 },
    ],
    officer: "Ms. Priya Singh",
    suspicionLevel: "Low",
    possibleReasons: ["Process variation", "Seasonal effects"],
    actionRequired: "Monitoring",
    lastInspection: "2024-10-20",
  },
  {
    key: "3",
    industryId: "IND003",
    industryName: "Textile Dyeing Unit",
    category: "Orange",
    location: "Industrial Area C, Plot 78",
    productionDeclared: 850,
    productionUnit: "MT/month",
    wasteGenerated: 45,
    wasteUnit: "MT/month",
    expectedWasteRatio: 7.2,
    actualWasteRatio: 5.3,
    mismatchPercentage: -26.4,
    mismatchSeverity: "Critical",
    riskScore: 95,
    industryType: "Textile Processing",
    reportingPeriod: "2024-11",
    previousPeriods: [
      { period: "Jul", production: 820, waste: 58, ratio: 7.1 },
      { period: "Aug", production: 840, waste: 52, ratio: 6.2 },
      { period: "Sep", production: 830, waste: 48, ratio: 5.8 },
      { period: "Oct", production: 860, waste: 47, ratio: 5.5 },
      { period: "Nov", production: 850, waste: 45, ratio: 5.3 },
    ],
    officer: "Dr. Vikram Patel",
    suspicionLevel: "Critical",
    possibleReasons: ["Illegal waste disposal", "False production reporting", "Waste trafficking"],
    actionRequired: "Immediate Investigation",
    lastInspection: "2024-08-10",
  },
  {
    key: "4",
    industryId: "IND004",
    industryName: "Food Processing Ltd.",
    category: "Green",
    location: "Industrial Area D, Plot 23",
    productionDeclared: 450,
    productionUnit: "MT/month",
    wasteGenerated: 18,
    wasteUnit: "MT/month",
    expectedWasteRatio: 4.2,
    actualWasteRatio: 4.0,
    mismatchPercentage: -4.8,
    mismatchSeverity: "Minimal",
    riskScore: 15,
    industryType: "Food Processing",
    reportingPeriod: "2024-11",
    previousPeriods: [
      { period: "Jul", production: 430, waste: 17, ratio: 4.0 },
      { period: "Aug", production: 440, waste: 18, ratio: 4.1 },
      { period: "Sep", production: 460, waste: 19, ratio: 4.1 },
      { period: "Oct", production: 455, waste: 18, ratio: 4.0 },
      { period: "Nov", production: 450, waste: 18, ratio: 4.0 },
    ],
    officer: "Mr. Ravi Agarwal",
    suspicionLevel: "Low",
    possibleReasons: ["Normal variation"],
    actionRequired: "None",
    lastInspection: "2024-11-01",
  },
];

// Chart data
const severityDistribution = [
  { level: "Critical", count: 12, fill: "#f5222d" },
  { level: "High", count: 18, fill: "#fa541c" },
  { level: "Medium", count: 25, fill: "#fadb14" },
  { level: "Low", count: 20, fill: "#52c41a" },
  { level: "Minimal", count: 5, fill: "#87d068" },
];

const industryTypeAnalysis = [
  { type: "Chemical", total: 15, critical: 5, high: 6, riskPercentage: 73.3 },
  { type: "Steel", total: 12, critical: 2, high: 3, riskPercentage: 41.7 },
  { type: "Textile", total: 18, critical: 4, high: 8, riskPercentage: 66.7 },
  { type: "Food", total: 8, critical: 0, high: 1, riskPercentage: 12.5 },
  { type: "Pharmaceutical", total: 10, critical: 1, high: 2, riskPercentage: 30.0 },
];

const monthlyMismatchTrend = [
  { month: "Jul", avgMismatch: -15.2, criticalCases: 8 },
  { month: "Aug", avgMismatch: -18.5, criticalCases: 10 },
  { month: "Sep", avgMismatch: -22.1, criticalCases: 12 },
  { month: "Oct", avgMismatch: -19.8, criticalCases: 11 },
  { month: "Nov", avgMismatch: -23.4, criticalCases: 15 },
];

const wasteProductionCorrelation = [
  { production: 450, waste: 18, expected: 19, industry: "Food" },
  { production: 850, waste: 45, expected: 61, industry: "Textile" },
  { production: 1250, waste: 85, expected: 106, industry: "Chemical" },
  { production: 2800, waste: 168, expected: 154, industry: "Steel" },
  { production: 680, waste: 28, expected: 34, industry: "Pharma" },
];

export default function ProductionWasteMismatchPage() {
  const [filterSeverity, setFilterSeverity] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [searchText, setSearchText] = useState<string>("");

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "critical": return "red";
      case "high": return "orange";
      case "medium": return "blue";
      case "low": return "green";
      case "minimal": return "cyan";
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

  const getMismatchColor = (percentage: number) => {
    const abs = Math.abs(percentage);
    if (abs >= 20) return "#f5222d";
    if (abs >= 10) return "#fa8c16";
    if (abs >= 5) return "#fadb14";
    return "#52c41a";
  };

  const filteredData = productionWasteMismatchData.filter(item => {
    const matchesSeverity = filterSeverity === "all" || item.mismatchSeverity.toLowerCase() === filterSeverity;
    const matchesCategory = filterCategory === "all" || item.category.toLowerCase() === filterCategory;
    const matchesSearch = searchText === "" || 
      item.industryName.toLowerCase().includes(searchText.toLowerCase()) ||
      item.industryId.toLowerCase().includes(searchText.toLowerCase()) ||
      item.industryType.toLowerCase().includes(searchText.toLowerCase());
    
    return matchesSeverity && matchesCategory && matchesSearch;
  });

  const columns: ColumnsType<typeof productionWasteMismatchData[0]> = [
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
            <Tag color="blue">{record.industryType.split(' ')[0]}</Tag>
          </div>
        </div>
      ),
    },
    {
      title: "Production & Waste Data",
      key: "productionWaste",
      width: 180,
      render: (_, record) => (
        <div>
          <div className="flex items-center gap-1 mb-1">
            <HistoryOutlined className="text-blue-500" />
            <span className="text-sm font-medium">
              {record.productionDeclared} {record.productionUnit}
            </span>
          </div>
          <div className="flex items-center gap-1 mb-1">
            <DeleteOutlined className="text-orange-500" />
            <span className="text-sm">
              {record.wasteGenerated} {record.wasteUnit}
            </span>
          </div>
          <div className="text-xs text-gray-600">
            Expected ratio: {record.expectedWasteRatio}%
          </div>
          <div className="text-xs text-gray-600">
            Actual ratio: {record.actualWasteRatio}%
          </div>
        </div>
      ),
    },
    {
      title: "Mismatch Analysis",
      key: "mismatchAnalysis",
      width: 150,
      render: (_, record) => (
        <div>
          <div className="flex justify-between items-center mb-2">
            <span 
              className="text-lg font-bold"
              style={{ color: getMismatchColor(record.mismatchPercentage) }}
            >
              {record.mismatchPercentage > 0 ? '+' : ''}{record.mismatchPercentage.toFixed(1)}%
            </span>
            <Tag color={getSeverityColor(record.mismatchSeverity)}>
              {record.mismatchSeverity}
            </Tag>
          </div>
          <Progress 
            percent={Math.min(Math.abs(record.mismatchPercentage), 100)}
            size="small"
            strokeColor={getMismatchColor(record.mismatchPercentage)}
            format={() => `${Math.abs(record.mismatchPercentage).toFixed(1)}%`}
          />
          <Badge 
            count={record.riskScore}
            style={{ backgroundColor: getRiskColor(record.riskScore) }}
            className="mt-1"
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
          <div className="text-xs text-gray-600 mb-1">Possible reasons:</div>
          {record.possibleReasons.slice(0, 2).map((reason, idx) => (
            <div key={idx} className="text-xs text-red-600">
              • {reason}
            </div>
          ))}
          {record.possibleReasons.length > 2 && (
            <div className="text-xs text-gray-500">
              +{record.possibleReasons.length - 2} more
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
            Period: {record.reportingPeriod}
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
            <LineChart 
              data={record.previousPeriods}
              margin={{ top: 5, right: 5, left: 5, bottom: 5 }}
            >
              <XAxis dataKey="period" hide />
              <YAxis hide />
              <Line 
                type="monotone" 
                dataKey="ratio" 
                stroke={record.riskScore > 70 ? "#f5222d" : "#1890ff"} 
                strokeWidth={2}
                dot={{ r: 3 }}
              />
              <RechartsTooltip 
                formatter={(value) => [`${value}%`, "Waste Ratio"]}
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
          <Tooltip title="Site Inspection">
            <Button size="small" icon={<FileTextOutlined />} type="primary" />
          </Tooltip>
          <Tooltip title="Issue Notice">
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
                Production vs Waste Generation Mismatch Report
              </Title>
              <Text className="text-gray-600">
                Detect inconsistencies between declared production and waste generation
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
                title="Critical Mismatches"
                value={12}
                valueStyle={{ color: '#f5222d', fontSize: '28px' }}
                prefix={<ExclamationCircleOutlined />}
              />
              <div className="text-xs text-red-600 mt-2">Require immediate investigation</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200">
              <Statistic
                title="Avg Mismatch"
                value={23.4}
                valueStyle={{ color: '#fa8c16', fontSize: '28px' }}
                suffix="%"
                prefix={<BarChartOutlined />}
              />
              <div className="text-xs text-orange-600 mt-2">Current period average</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200">
              <Statistic
                title="Industries Analyzed"
                value={75}
                valueStyle={{ color: '#1890ff', fontSize: '28px' }}
                prefix={<HistoryOutlined />}
              />
              <div className="text-xs text-blue-600 mt-2">Production-waste correlation</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200">
              <Statistic
                title="High Risk Cases"
                value={30}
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
                Mismatch Severity Distribution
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
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
              <Title level={5} className="text-center mb-4 text-blue-700">
                Industry Type Risk Analysis
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={industryTypeAnalysis}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="type" fontSize={10} stroke="#666" />
                  <YAxis fontSize={10} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      name === 'riskPercentage' ? `${value}%` : value,
                      name === 'riskPercentage' ? 'Risk %' : 
                      name === 'critical' ? 'Critical' : 
                      name === 'high' ? 'High Risk' : 'Total'
                    ]}
                  />
                  <Bar dataKey="riskPercentage" fill="#1890ff" radius={[4, 4, 0, 0]} name="Risk %" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <Title level={5} className="text-center mb-4 text-green-700">
                Monthly Mismatch Trend
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <ComposedChart data={monthlyMismatchTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" fontSize={12} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      name === 'avgMismatch' ? `${value}%` : value,
                      name === 'avgMismatch' ? 'Avg Mismatch' : 'Critical Cases'
                    ]}
                  />
                  <Bar dataKey="criticalCases" fill="#f5222d" name="Critical Cases" />
                  <Line type="monotone" dataKey="avgMismatch" stroke="#1890ff" strokeWidth={3} name="Avg Mismatch %" />
                </ComposedChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        {/* Production-Waste Correlation Chart */}
        <Row className="mb-6">
          <Col span={24}>
            <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200">
              <Title level={5} className="text-center mb-4 text-purple-700">
                Production vs Waste Correlation Analysis
              </Title>
              <ResponsiveContainer width="100%" height={300}>
                <ScatterChart data={wasteProductionCorrelation} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    type="number" 
                    dataKey="production" 
                    name="Production" 
                    fontSize={12} 
                    stroke="#666" 
                  />
                  <YAxis 
                    type="number" 
                    dataKey="waste" 
                    name="Actual Waste" 
                    fontSize={11} 
                    stroke="#666" 
                  />
                  <RechartsTooltip 
                    cursor={{ strokeDasharray: '3 3' }}
                    formatter={(value, name) => [
                      `${value} MT`,
                      name === 'waste' ? 'Actual Waste' : 
                      name === 'expected' ? 'Expected Waste' : 'Production'
                    ]}
                    labelFormatter={(label) => `Industry Type: ${label}`}
                  />
                  <Scatter dataKey="waste" fill="#722ed1" name="Actual Waste" />
                  <Scatter dataKey="expected" fill="#52c41a" name="Expected Waste" />
                </ScatterChart>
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
                placeholder="Filter by Severity"
                value={filterSeverity}
                onChange={setFilterSeverity}
              >
                <Option value="all">All Severities</Option>
                <Option value="critical">Critical</Option>
                <Option value="high">High</Option>
                <Option value="medium">Medium</Option>
                <Option value="low">Low</Option>
                <Option value="minimal">Minimal</Option>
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
          message={`Showing ${filteredData.length} of ${productionWasteMismatchData.length} industries with production-waste mismatches - 12 Critical cases need immediate investigation`}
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
                `${range[0]}-${range[1]} of ${total} production-waste analyses`,
            }}
            scroll={{ x: 1500 }}
            className="production-waste-mismatch-table"
          />
        </Card>
      </div>
    </div>
  );
}