"use client";

import React, { useState } from "react";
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
  Progress,
  Alert,
  Tooltip,
  Badge,
  Divider,
} from "antd";
import {
  ArrowLeftOutlined,
  DownloadOutlined,
  ReloadOutlined,
  SearchOutlined,
  FilterOutlined,
  TrophyOutlined,
  StarOutlined,
  AlertOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  FireOutlined,
  ThunderboltOutlined,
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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";

const { Title, Text } = Typography;
const { Option } = Select;
const { Search } = Input;

// Mock data for compliance scores
const complianceData = [
  {
    key: "1",
    industryId: "IND001",
    industryName: "ABC Chemicals Ltd.",
    category: "Red",
    location: "Industrial Area A",
    overallScore: 85,
    environmentalScore: 88,
    waterScore: 82,
    airScore: 87,
    wasteScore: 84,
    consentCompliance: 90,
    returnFiling: 85,
    inspectionScore: 80,
    lastAssessment: "2024-11-15",
    trend: "improving",
    grade: "A",
    violations: 2,
    achievements: 5,
  },
  {
    key: "2",
    industryId: "IND002",
    industryName: "XYZ Manufacturing Co.",
    category: "Orange",
    location: "Industrial Area B",
    overallScore: 72,
    environmentalScore: 70,
    waterScore: 75,
    airScore: 68,
    wasteScore: 74,
    consentCompliance: 78,
    returnFiling: 72,
    inspectionScore: 65,
    lastAssessment: "2024-11-20",
    trend: "stable",
    grade: "B",
    violations: 5,
    achievements: 3,
  },
  {
    key: "3",
    industryId: "IND003",
    industryName: "Green Energy Solutions",
    category: "Green",
    location: "Industrial Area C",
    overallScore: 92,
    environmentalScore: 95,
    waterScore: 90,
    airScore: 94,
    wasteScore: 89,
    consentCompliance: 95,
    returnFiling: 90,
    inspectionScore: 88,
    lastAssessment: "2024-11-25",
    trend: "improving",
    grade: "A+",
    violations: 0,
    achievements: 8,
  },
  {
    key: "4",
    industryId: "IND004",
    industryName: "Steel Works Pvt Ltd",
    category: "Red",
    location: "Industrial Area D",
    overallScore: 58,
    environmentalScore: 55,
    waterScore: 60,
    airScore: 52,
    wasteScore: 65,
    consentCompliance: 62,
    returnFiling: 58,
    inspectionScore: 50,
    lastAssessment: "2024-11-10",
    trend: "declining",
    grade: "C",
    violations: 8,
    achievements: 1,
  },
  {
    key: "5",
    industryId: "IND005",
    industryName: "Pharma Corp Ltd",
    category: "Orange",
    location: "Industrial Area E",
    overallScore: 78,
    environmentalScore: 80,
    waterScore: 76,
    airScore: 79,
    wasteScore: 77,
    consentCompliance: 82,
    returnFiling: 75,
    inspectionScore: 74,
    lastAssessment: "2024-11-22",
    trend: "improving",
    grade: "B+",
    violations: 3,
    achievements: 4,
  },
];

// Chart data
const scoreDistributionData = [
  { range: "90-100 (A+)", count: 12, fill: "#52c41a" },
  { range: "80-89 (A)", count: 28, fill: "#73d13d" },
  { range: "70-79 (B)", count: 35, fill: "#fadb14" },
  { range: "60-69 (C)", count: 18, fill: "#fa8c16" },
  { range: "Below 60 (D)", count: 7, fill: "#f5222d" },
];

const categoryPerformanceData = [
  { category: "Red", average: 68, industries: 45, fill: "#ff4d4f" },
  { category: "Orange", average: 75, industries: 32, fill: "#fa8c16" },
  { category: "Green", average: 88, industries: 23, fill: "#52c41a" },
];

const trendData = [
  { month: "Jul", score: 72 },
  { month: "Aug", score: 74 },
  { month: "Sep", score: 76 },
  { month: "Oct", score: 78 },
  { month: "Nov", score: 81 },
];

const radarData = [
  {
    subject: "Environmental",
    A: 88,
    B: 75,
    fullMark: 100,
  },
  {
    subject: "Water",
    A: 82,
    B: 70,
    fullMark: 100,
  },
  {
    subject: "Air",
    A: 87,
    B: 68,
    fullMark: 100,
  },
  {
    subject: "Waste",
    A: 84,
    B: 74,
    fullMark: 100,
  },
  {
    subject: "Consent",
    A: 90,
    B: 78,
    fullMark: 100,
  },
  {
    subject: "Filing",
    A: 85,
    B: 72,
    fullMark: 100,
  },
];

export default function ComplianceScorePage() {
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterGrade, setFilterGrade] = useState<string>("all");
  const [searchText, setSearchText] = useState<string>("");

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "A+": return "green";
      case "A": return "green";
      case "B+": return "blue";
      case "B": return "blue";
      case "C": return "orange";
      case "D": return "red";
      default: return "default";
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "improving": return <ThunderboltOutlined className="text-green-500" />;
      case "declining": return <FireOutlined className="text-red-500" />;
      case "stable": return <ExclamationCircleOutlined className="text-blue-500" />;
      default: return null;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case "red": return "red";
      case "orange": return "orange";
      case "green": return "green";
      default: return "default";
    }
  };

  const filteredData = complianceData.filter(item => {
    const matchesCategory = filterCategory === "all" || item.category.toLowerCase() === filterCategory;
    const matchesGrade = filterGrade === "all" || item.grade === filterGrade;
    const matchesSearch = searchText === "" || 
      item.industryName.toLowerCase().includes(searchText.toLowerCase()) ||
      item.industryId.toLowerCase().includes(searchText.toLowerCase());
    
    return matchesCategory && matchesGrade && matchesSearch;
  });

  const columns: ColumnsType<typeof complianceData[0]> = [
    {
      title: "Industry Details",
      dataIndex: "industryName",
      key: "industryDetails",
      width: 250,
      render: (_, record) => (
        <div>
          <div className="font-medium text-gray-900">{record.industryName}</div>
          <div className="text-sm text-gray-500">{record.industryId}</div>
          <div className="text-xs text-gray-400">{record.location}</div>
          <div className="mt-1">
            <Tag color={getCategoryColor(record.category)}>{record.category}</Tag>
          </div>
        </div>
      ),
    },
    {
      title: "Overall Score",
      dataIndex: "overallScore",
      key: "overallScore",
      width: 150,
      render: (score, record) => (
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">{score}</div>
          <div className="flex justify-center items-center gap-1 mt-1">
            <Tag color={getGradeColor(record.grade)}>{record.grade}</Tag>
            {getTrendIcon(record.trend)}
          </div>
          <Progress 
            percent={score} 
            showInfo={false} 
            strokeColor={{
              '0%': score >= 80 ? '#52c41a' : score >= 60 ? '#fadb14' : '#f5222d',
              '100%': score >= 80 ? '#73d13d' : score >= 60 ? '#fadb14' : '#ff4d4f',
            }}
            size="small"
            className="mt-1"
          />
        </div>
      ),
      sorter: (a, b) => a.overallScore - b.overallScore,
    },
    {
      title: "Score Breakdown",
      key: "breakdown",
      width: 200,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-600">Environmental:</span>
            <span className="font-medium">{record.environmentalScore}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-600">Water:</span>
            <span className="font-medium">{record.waterScore}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-600">Air:</span>
            <span className="font-medium">{record.airScore}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-600">Waste:</span>
            <span className="font-medium">{record.wasteScore}</span>
          </div>
        </div>
      ),
    },
    {
      title: "Compliance",
      key: "compliance",
      width: 150,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-600">Consent:</span>
            <span className="font-medium">{record.consentCompliance}%</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-600">Filing:</span>
            <span className="font-medium">{record.returnFiling}%</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-600">Inspection:</span>
            <span className="font-medium">{record.inspectionScore}%</span>
          </div>
        </div>
      ),
    },
    {
      title: "Performance",
      key: "performance",
      width: 150,
      render: (_, record) => (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <CheckCircleOutlined className="text-green-500" />
            <span className="text-sm">{record.achievements} Achievements</span>
          </div>
          <div className="flex items-center gap-2">
            <CloseCircleOutlined className="text-red-500" />
            <span className="text-sm">{record.violations} Violations</span>
          </div>
          <div className="text-xs text-gray-500">
            Last: {dayjs(record.lastAssessment).format("DD MMM YYYY")}
          </div>
        </div>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 120,
      render: () => (
        <Space>
          <Tooltip title="View Details">
            <Button size="small" icon={<SearchOutlined />} />
          </Tooltip>
          <Tooltip title="Download Report">
            <Button size="small" icon={<DownloadOutlined />} />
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
                Compliance Score Analysis
              </Title>
              <Text className="text-gray-600">
                Comprehensive industry compliance assessment and scoring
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
            <Card className="text-center bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <Statistic
                title="Average Score"
                value={77.2}
                precision={1}
                valueStyle={{ color: '#52c41a', fontSize: '28px' }}
                prefix={<TrophyOutlined />}
              />
              <div className="text-xs text-green-600 mt-2">↗ +3.2% from last month</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200">
              <Statistic
                title="Top Performers"
                value={40}
                valueStyle={{ color: '#1890ff', fontSize: '28px' }}
                prefix={<StarOutlined />}
              />
              <div className="text-xs text-blue-600 mt-2">Industries with A/A+ grade</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200">
              <Statistic
                title="Needs Attention"
                value={25}
                valueStyle={{ color: '#fa8c16', fontSize: '28px' }}
                prefix={<AlertOutlined />}
              />
              <div className="text-xs text-orange-600 mt-2">Industries below 70 score</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200">
              <Statistic
                title="Total Assessed"
                value={100}
                valueStyle={{ color: '#722ed1', fontSize: '28px' }}
                prefix={<CheckCircleOutlined />}
              />
              <div className="text-xs text-purple-600 mt-2">Industries evaluated this month</div>
            </Card>
          </Col>
        </Row>

        {/* Charts Row */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
              <Title level={5} className="text-center mb-4 text-blue-700">
                Score Distribution
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={scoreDistributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={3}
                    dataKey="count"
                  >
                    {scoreDistributionData.map((entry, index) => (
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
            <Card className="h-full bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <Title level={5} className="text-center mb-4 text-green-700">
                Category Performance
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={categoryPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="category" fontSize={12} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      name === "average" ? `${value} Average Score` : `${value} Industries`,
                      name === "average" ? "Score" : "Count"
                    ]}
                  />
                  <Bar dataKey="average" fill="#52c41a" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200">
              <Title level={5} className="text-center mb-4 text-purple-700">
                Monthly Trend
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" fontSize={12} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip formatter={(value) => [`${value}`, "Average Score"]} />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#722ed1" 
                    strokeWidth={3}
                    dot={{ fill: '#722ed1', strokeWidth: 2, r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        {/* Radar Chart */}
        <Row className="mb-6">
          <Col span={24}>
            <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border border-yellow-200">
              <Title level={5} className="text-center mb-4 text-orange-700">
                Performance Comparison: Top vs Bottom Categories
              </Title>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" fontSize={12} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} fontSize={10} />
                  <Radar
                    name="Top Performers"
                    dataKey="A"
                    stroke="#52c41a"
                    fill="#52c41a"
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                  <Radar
                    name="Bottom Performers"
                    dataKey="B"
                    stroke="#f5222d"
                    fill="#f5222d"
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                  <Legend />
                  <RechartsTooltip formatter={(value) => [`${value}`, "Score"]} />
                </RadarChart>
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
            <Col xs={24} sm={8}>
              <Select
                style={{ width: "100%" }}
                placeholder="Filter by Grade"
                value={filterGrade}
                onChange={setFilterGrade}
              >
                <Option value="all">All Grades</Option>
                <Option value="A+">A+ Grade</Option>
                <Option value="A">A Grade</Option>
                <Option value="B+">B+ Grade</Option>
                <Option value="B">B Grade</Option>
                <Option value="C">C Grade</Option>
                <Option value="D">D Grade</Option>
              </Select>
            </Col>
          </Row>
        </Card>

        {/* Results Summary */}
        <Alert
          message={`Showing ${filteredData.length} of ${complianceData.length} industries`}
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
                `${range[0]}-${range[1]} of ${total} industries`,
            }}
            scroll={{ x: 1200 }}
            className="compliance-score-table"
          />
        </Card>
      </div>
    </div>
  );
}