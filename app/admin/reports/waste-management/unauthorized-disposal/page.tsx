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
  Tooltip,
  Badge,
} from "antd";
import {
  ArrowLeftOutlined,
  DownloadOutlined,
  ReloadOutlined,
  SearchOutlined,
  ExclamationCircleOutlined,
  AlertOutlined,
  DeleteOutlined,
  WarningOutlined,
  EyeOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  ClockCircleOutlined,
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
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  ScatterChart,
  Scatter,
} from "recharts";

const { Title, Text } = Typography;
const { Option } = Select;
const { Search } = Input;

// Mock data for unauthorized disposal suspicion
const unauthorizedDisposalData = [
  {
    key: "1",
    industryId: "IND001",
    industryName: "ABC Chemicals Ltd.",
    category: "Red",
    wasteGenerated: 125.5,
    recyclerLinkage: 0,
    lastManifest: null,
    reportingPeriod: "2024-11",
    suspicionLevel: "Critical",
    daysWithoutDisposal: 45,
    estimatedAccumulation: 125.5,
    wasteTypes: ["Chemical Sludge", "Heavy Metals", "Acid Waste"],
    location: "Industrial Area A, Plot 45",
    officer: "Dr. Rajesh Kumar",
    lastInspection: "2024-09-15",
    investigationStatus: "Initiated",
    riskScore: 95,
    possibleViolations: ["Illegal dumping", "False reporting", "Storage violations"],
  },
  {
    key: "2",
    industryId: "IND002",
    industryName: "Steel Processing Co.",
    category: "Red",
    wasteGenerated: 89.2,
    recyclerLinkage: 1,
    lastManifest: "2024-10-15",
    reportingPeriod: "2024-11",
    suspicionLevel: "High",
    daysWithoutDisposal: 30,
    estimatedAccumulation: 89.2,
    wasteTypes: ["Metal Slag", "Oil Contaminated Waste"],
    location: "Industrial Area B, Plot 12",
    officer: "Ms. Priya Singh",
    lastInspection: "2024-10-20",
    investigationStatus: "Pending",
    riskScore: 82,
    possibleViolations: ["Inadequate recycler engagement", "Accumulation"],
  },
  {
    key: "3",
    industryId: "IND003",
    industryName: "Textile Dyeing Unit",
    category: "Orange",
    wasteGenerated: 56.8,
    recyclerLinkage: 0,
    lastManifest: null,
    reportingPeriod: "2024-11",
    suspicionLevel: "Medium",
    daysWithoutDisposal: 25,
    estimatedAccumulation: 56.8,
    wasteTypes: ["Dye Sludge", "Chemical Containers"],
    location: "Industrial Area C, Plot 78",
    officer: "Dr. Vikram Patel",
    lastInspection: "2024-11-01",
    investigationStatus: "Under Review",
    riskScore: 68,
    possibleViolations: ["Unauthorized disposal", "Poor waste management"],
  },
  {
    key: "4",
    industryId: "IND004",
    industryName: "Pharmaceutical Mfg",
    category: "Orange",
    wasteGenerated: 28.5,
    recyclerLinkage: 2,
    lastManifest: "2024-11-20",
    reportingPeriod: "2024-11",
    suspicionLevel: "Low",
    daysWithoutDisposal: 8,
    estimatedAccumulation: 5.2,
    wasteTypes: ["Expired Medicines", "Chemical Waste"],
    location: "Industrial Area D, Plot 23",
    officer: "Mr. Ravi Agarwal",
    lastInspection: "2024-11-15",
    investigationStatus: "Monitoring",
    riskScore: 35,
    possibleViolations: ["Timing delays only"],
  },
];

// Chart data
const suspicionLevelData = [
  { level: "Critical", count: 8, fill: "#f5222d" },
  { level: "High", count: 15, fill: "#fa8c16" },
  { level: "Medium", count: 22, fill: "#fadb14" },
  { level: "Low", count: 18, fill: "#52c41a" },
];

const wasteTypeRiskData = [
  { type: "Chemical Sludge", industries: 12, avgRisk: 85 },
  { type: "Heavy Metals", industries: 8, avgRisk: 92 },
  { type: "Oil Contaminated", industries: 15, avgRisk: 78 },
  { type: "Pharmaceutical", industries: 6, avgRisk: 45 },
  { type: "Dye Sludge", industries: 10, avgRisk: 68 },
  { type: "Electronic Waste", industries: 5, avgRisk: 55 },
];

const monthlyTrendData = [
  { month: "Jul", cases: 45, avgRisk: 72 },
  { month: "Aug", cases: 52, avgRisk: 75 },
  { month: "Sep", cases: 48, avgRisk: 78 },
  { month: "Oct", cases: 58, avgRisk: 82 },
  { month: "Nov", cases: 63, avgRisk: 85 },
];

const regionAnalysisData = [
  { region: "Area A", industries: 15, suspiciousCases: 8, riskLevel: 88 },
  { region: "Area B", industries: 22, suspiciousCases: 12, riskLevel: 75 },
  { region: "Area C", industries: 18, suspiciousCases: 6, riskLevel: 62 },
  { region: "Area D", industries: 12, suspiciousCases: 4, riskLevel: 58 },
  { region: "Area E", industries: 8, suspiciousCases: 3, riskLevel: 65 },
];

export default function UnauthorizedDisposalPage() {
  const [filterSuspicion, setFilterSuspicion] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [searchText, setSearchText] = useState<string>("");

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Initiated": return "red";
      case "Pending": return "orange";
      case "Under Review": return "blue";
      case "Monitoring": return "green";
      default: return "default";
    }
  };

  const filteredData = unauthorizedDisposalData.filter(item => {
    const matchesSuspicion = filterSuspicion === "all" || item.suspicionLevel.toLowerCase() === filterSuspicion;
    const matchesCategory = filterCategory === "all" || item.category.toLowerCase() === filterCategory;
    const matchesSearch = searchText === "" || 
      item.industryName.toLowerCase().includes(searchText.toLowerCase()) ||
      item.industryId.toLowerCase().includes(searchText.toLowerCase()) ||
      item.location.toLowerCase().includes(searchText.toLowerCase());
    
    return matchesSuspicion && matchesCategory && matchesSearch;
  });

  const columns: ColumnsType<typeof unauthorizedDisposalData[0]> = [
    {
      title: "Industry Details",
      key: "industryDetails",
      width: 220,
      render: (_, record) => (
        <div>
          <div className="font-medium text-gray-900">{record.industryName}</div>
          <div className="text-sm text-gray-500">{record.industryId}</div>
          <div className="text-xs text-gray-400">{record.location}</div>
          <div className="mt-1">
            <Tag color={record.category.toLowerCase() === 'red' ? 'red' : 'orange'}>
              {record.category}
            </Tag>
          </div>
        </div>
      ),
    },
    {
      title: "Waste Generation",
      key: "wasteGeneration",
      width: 150,
      render: (_, record) => (
        <div>
          <div className="text-lg font-bold text-blue-600 mb-1">
            {record.wasteGenerated} MT
          </div>
          <div className="text-xs text-gray-600 mb-1">
            Generated this period
          </div>
          <div className="text-xs text-red-600 font-medium">
            Accumulated: {record.estimatedAccumulation} MT
          </div>
          <div className="text-xs text-gray-500 mt-1">
            Types: {record.wasteTypes.length} categories
          </div>
        </div>
      ),
    },
    {
      title: "Disposal Status",
      key: "disposalStatus",
      width: 150,
      render: (_, record) => (
        <div>
          <div className="flex items-center gap-1 mb-1">
            <DeleteOutlined className="text-gray-400" />
            <span className="text-sm">
              {record.recyclerLinkage} Recyclers linked
            </span>
          </div>
          {record.lastManifest ? (
            <div className="text-xs text-green-600">
              Last: {dayjs(record.lastManifest).format("DD MMM YYYY")}
            </div>
          ) : (
            <div className="text-xs text-red-600 font-medium">
              No manifests found
            </div>
          )}
          <div className="mt-2">
            <Badge 
              count={`${record.daysWithoutDisposal}d`}
              style={{ backgroundColor: '#f5222d' }}
            />
            <span className="text-xs text-gray-500 ml-1">without disposal</span>
          </div>
        </div>
      ),
    },
    {
      title: "Risk Assessment",
      key: "riskAssessment",
      width: 180,
      render: (_, record) => (
        <div>
          <div className="flex justify-between items-center mb-2">
            <Tag color={getSuspicionColor(record.suspicionLevel)}>
              {record.suspicionLevel}
            </Tag>
            <Badge 
              count={record.riskScore}
              style={{ backgroundColor: getRiskColor(record.riskScore) }}
            />
          </div>
          <div className="text-xs text-gray-600 mb-1">Possible violations:</div>
          {record.possibleViolations.slice(0, 2).map((violation, idx) => (
            <div key={idx} className="text-xs text-red-600">
              • {violation}
            </div>
          ))}
          {record.possibleViolations.length > 2 && (
            <div className="text-xs text-gray-500">
              +{record.possibleViolations.length - 2} more
            </div>
          )}
        </div>
      ),
    },
    {
      title: "Investigation",
      key: "investigation",
      width: 150,
      render: (_, record) => (
        <div>
          <Tag color={getStatusColor(record.investigationStatus)}>
            {record.investigationStatus}
          </Tag>
          <div className="text-xs text-gray-600 mt-2">
            Officer: {record.officer}
          </div>
          <div className="text-xs text-gray-500">
            Last inspection: {dayjs(record.lastInspection).format("DD MMM")}
          </div>
          <div className="text-xs text-gray-500">
            ({dayjs(record.lastInspection).fromNow()})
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
          <Tooltip title="View Details">
            <Button size="small" icon={<EyeOutlined />} />
          </Tooltip>
          <Tooltip title="Contact Industry">
            <Button size="small" icon={<PhoneOutlined />} type="primary" />
          </Tooltip>
          <Tooltip title="Site Visit">
            <Button size="small" icon={<EnvironmentOutlined />} danger />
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
                Unauthorized Disposal Suspicion Report
              </Title>
              <Text className="text-gray-600">
                Flag industries with waste generation but no recycler linkage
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
                title="Critical Cases"
                value={8}
                valueStyle={{ color: '#f5222d', fontSize: '28px' }}
                prefix={<ExclamationCircleOutlined />}
              />
              <div className="text-xs text-red-600 mt-2">Immediate investigation required</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200">
              <Statistic
                title="Total Suspicious"
                value={63}
                valueStyle={{ color: '#fa8c16', fontSize: '28px' }}
                prefix={<AlertOutlined />}
              />
              <div className="text-xs text-orange-600 mt-2">Industries under suspicion</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200">
              <Statistic
                title="Waste Unaccounted"
                value={1847}
                valueStyle={{ color: '#1890ff', fontSize: '28px' }}
                suffix=" MT"
                prefix={<DeleteOutlined />}
              />
              <div className="text-xs text-blue-600 mt-2">Potentially illegally disposed</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200">
              <Statistic
                title="Avg Risk Score"
                value={85}
                valueStyle={{ color: '#722ed1', fontSize: '28px' }}
                prefix={<WarningOutlined />}
              />
              <div className="text-xs text-purple-600 mt-2">High risk industries</div>
            </Card>
          </Col>
        </Row>

        {/* Charts Row */}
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
            <Card className="h-full bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200">
              <Title level={5} className="text-center mb-4 text-orange-700">
                Monthly Suspicion Trend
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={monthlyTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" fontSize={12} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      name === 'avgRisk' ? `${value}` : value,
                      name === 'avgRisk' ? 'Avg Risk Score' : 'Suspicious Cases'
                    ]} 
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="cases" 
                    stroke="#fa8c16" 
                    strokeWidth={3}
                    dot={{ fill: '#fa8c16', strokeWidth: 2, r: 6 }}
                    name="Cases"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="avgRisk" 
                    stroke="#f5222d" 
                    strokeWidth={3}
                    dot={{ fill: '#f5222d', strokeWidth: 2, r: 6 }}
                    name="Risk Score"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
              <Title level={5} className="text-center mb-4 text-blue-700">
                Regional Risk Analysis
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={regionAnalysisData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="region" fontSize={12} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      value,
                      name === 'riskLevel' ? 'Risk Level' : 
                      name === 'suspiciousCases' ? 'Suspicious Cases' : 'Total Industries'
                    ]}
                  />
                  <Bar dataKey="riskLevel" fill="#1890ff" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        {/* Waste Type Risk Analysis */}
        <Row className="mb-6">
          <Col span={24}>
            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <Title level={5} className="text-center mb-4 text-green-700">
                Waste Type Risk Analysis
              </Title>
              <ResponsiveContainer width="100%" height={300}>
                <ScatterChart data={wasteTypeRiskData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="industries" 
                    type="number" 
                    name="Industries" 
                    fontSize={12} 
                    stroke="#666" 
                  />
                  <YAxis 
                    dataKey="avgRisk" 
                    type="number" 
                    name="Avg Risk Score" 
                    fontSize={11} 
                    stroke="#666" 
                  />
                  <RechartsTooltip 
                    cursor={{ strokeDasharray: '3 3' }}
                    formatter={(value, name) => [
                      value,
                      name === 'avgRisk' ? 'Average Risk Score' : 'Industries'
                    ]}
                    labelFormatter={(label) => `Waste Type: ${label}`}
                  />
                  <Scatter dataKey="avgRisk" fill="#52c41a" />
                </ScatterChart>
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
                placeholder="Filter by Suspicion Level"
                value={filterSuspicion}
                onChange={setFilterSuspicion}
              >
                <Option value="all">All Levels</Option>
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
          message={`Showing ${filteredData.length} of ${unauthorizedDisposalData.length} industries with unauthorized disposal suspicion`}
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
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) =>
                `${range[0]}-${range[1]} of ${total} suspicious industries`,
            }}
            scroll={{ x: 1400 }}
            className="unauthorized-disposal-table"
          />
        </Card>
      </div>
    </div>
  );
}