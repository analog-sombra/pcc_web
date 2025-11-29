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
  Progress,
  Badge,
} from "antd";
import {
  ArrowLeftOutlined,
  DownloadOutlined,
  ReloadOutlined,
  SearchOutlined,
  WarningOutlined,
  ExclamationCircleOutlined,
  AlertOutlined,
  DeleteOutlined,
  EnvironmentOutlined,
  EyeOutlined,
  PhoneOutlined,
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
} from "recharts";

const { Title, Text } = Typography;
const { Option } = Select;
const { Search } = Input;

// Mock data for waste generation vs disposal
const wasteGenerationDisposalData = [
  {
    key: "1",
    industryId: "IND001",
    industryName: "ABC Chemicals Ltd.",
    category: "Red",
    reportingPeriod: "2024-11",
    wasteGenerated: 85.5,
    wasteDisposed: 78.2,
    mismatch: 7.3,
    mismatchPercentage: 8.5,
    severity: "Medium",
    authorizedRecyclers: 3,
    manifestsCount: 12,
    wasteTypes: ["Acid Sludge", "Chemical Containers", "Contaminated PPE"],
    lastInspection: "2024-10-15",
    officer: "Dr. Rajesh Kumar",
    status: "Under Review",
    possibleCause: "Storage accumulation or measurement variance",
  },
  {
    key: "2",
    industryId: "IND002",
    industryName: "Steel Works Pvt Ltd",
    category: "Red",
    reportingPeriod: "2024-11",
    wasteGenerated: 145.0,
    wasteDisposed: 95.5,
    mismatch: 49.5,
    mismatchPercentage: 34.1,
    severity: "High",
    authorizedRecyclers: 2,
    manifestsCount: 8,
    wasteTypes: ["Heavy Metal Sludge", "Oil Contaminated Waste", "Slag"],
    lastInspection: "2024-09-20",
    officer: "Ms. Priya Singh",
    status: "Investigation Required",
    possibleCause: "Possible unauthorized disposal or under-reporting",
  },
  {
    key: "3",
    industryId: "IND003",
    industryName: "Pharma Corp Ltd",
    category: "Orange",
    reportingPeriod: "2024-11",
    wasteGenerated: 32.8,
    wasteDisposed: 35.2,
    mismatch: -2.4,
    mismatchPercentage: -7.3,
    severity: "Low",
    authorizedRecyclers: 4,
    manifestsCount: 18,
    wasteTypes: ["Expired Medicines", "Chemical Waste", "Packaging"],
    lastInspection: "2024-11-05",
    officer: "Dr. Vikram Patel",
    status: "Acceptable Variance",
    possibleCause: "Previous period waste disposal or measurement timing",
  },
  {
    key: "4",
    industryId: "IND004",
    industryName: "Textile Manufacturing",
    category: "Orange",
    reportingPeriod: "2024-11",
    wasteGenerated: 68.9,
    wasteDisposed: 42.1,
    mismatch: 26.8,
    mismatchPercentage: 38.9,
    severity: "Critical",
    authorizedRecyclers: 1,
    manifestsCount: 4,
    wasteTypes: ["Dye Sludge", "Chemical Containers", "Fabric Waste"],
    lastInspection: "2024-08-12",
    officer: "Mr. Ravi Agarwal",
    status: "Critical Alert",
    possibleCause: "Suspected illegal dumping or falsified records",
  },
];

// Chart data
const mismatchDistributionData = [
  { range: "0-10%", count: 45, fill: "#52c41a" },
  { range: "11-20%", count: 28, fill: "#fadb14" },
  { range: "21-35%", count: 18, fill: "#fa8c16" },
  { range: "35%+", count: 12, fill: "#f5222d" },
];

const severityDistributionData = [
  { severity: "Low", count: 38, fill: "#52c41a" },
  { severity: "Medium", count: 32, fill: "#fadb14" },
  { severity: "High", count: 22, fill: "#fa8c16" },
  { severity: "Critical", count: 15, fill: "#f5222d" },
];

const trendData = [
  { month: "Jul", avgMismatch: 12.5, cases: 95 },
  { month: "Aug", avgMismatch: 14.2, cases: 102 },
  { month: "Sep", avgMismatch: 16.8, cases: 108 },
  { month: "Oct", avgMismatch: 18.3, cases: 115 },
  { month: "Nov", avgMismatch: 19.7, cases: 122 },
];

const wasteTypeAnalysisData = [
  { type: "Chemical Sludge", avgMismatch: 25.5, industries: 45 },
  { type: "Heavy Metals", avgMismatch: 32.1, industries: 28 },
  { type: "Oil Contaminated", avgMismatch: 18.7, industries: 35 },
  { type: "Pharmaceutical", avgMismatch: 8.9, industries: 22 },
  { type: "Textile Dyes", avgMismatch: 28.3, industries: 18 },
];

export default function WasteGenerationDisposalPage() {
  const [filterSeverity, setFilterSeverity] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Critical Alert": return "red";
      case "Investigation Required": return "orange";
      case "Under Review": return "blue";
      case "Acceptable Variance": return "green";
      default: return "default";
    }
  };

  const getMismatchColor = (percentage: number) => {
    const abs = Math.abs(percentage);
    if (abs <= 10) return "green";
    if (abs <= 20) return "orange";
    return "red";
  };

  const filteredData = wasteGenerationDisposalData.filter(item => {
    const matchesSeverity = filterSeverity === "all" || item.severity.toLowerCase() === filterSeverity;
    const matchesCategory = filterCategory === "all" || item.category.toLowerCase() === filterCategory;
    const matchesSearch = searchText === "" || 
      item.industryName.toLowerCase().includes(searchText.toLowerCase()) ||
      item.industryId.toLowerCase().includes(searchText.toLowerCase());
    
    return matchesSeverity && matchesCategory && matchesSearch;
  });

  const columns: ColumnsType<typeof wasteGenerationDisposalData[0]> = [
    {
      title: "Industry Details",
      key: "industryDetails",
      width: 220,
      render: (_, record) => (
        <div>
          <div className="font-medium text-gray-900">{record.industryName}</div>
          <div className="text-sm text-gray-500">{record.industryId}</div>
          <div className="text-xs text-gray-400">Period: {record.reportingPeriod}</div>
          <div className="mt-1">
            <Tag color={record.category.toLowerCase() === 'red' ? 'red' : 'orange'}>
              {record.category}
            </Tag>
          </div>
        </div>
      ),
    },
    {
      title: "Waste Data (MT)",
      key: "wasteData",
      width: 180,
      render: (_, record) => (
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs text-gray-600">Generated:</span>
            <span className="font-medium text-blue-600">{record.wasteGenerated}</span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-gray-600">Disposed:</span>
            <span className="font-medium text-green-600">{record.wasteDisposed}</span>
          </div>
          <div className="border-t pt-1">
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-600">Mismatch:</span>
              <Badge
                count={`${record.mismatch > 0 ? '+' : ''}${record.mismatch}`}
                style={{ 
                  backgroundColor: getMismatchColor(record.mismatchPercentage) === 'red' ? '#f5222d' : 
                                   getMismatchColor(record.mismatchPercentage) === 'orange' ? '#fa8c16' : '#52c41a' 
                }}
              />
            </div>
            <div className="text-center mt-1">
              <span className={`text-sm font-medium ${
                record.mismatchPercentage > 0 ? 'text-red-600' : 'text-blue-600'
              }`}>
                {record.mismatchPercentage > 0 ? '+' : ''}{record.mismatchPercentage.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Severity & Status",
      key: "severityStatus",
      width: 150,
      render: (_, record) => (
        <div className="space-y-2">
          <Tag color={getSeverityColor(record.severity)}>{record.severity}</Tag>
          <br />
          <Tag color={getStatusColor(record.status)}>{record.status}</Tag>
          <div className="text-xs text-gray-500 mt-1">
            Last inspection: {dayjs(record.lastInspection).format("DD MMM")}
          </div>
        </div>
      ),
    },
    {
      title: "Disposal Details",
      key: "disposalDetails",
      width: 180,
      render: (_, record) => (
        <div>
          <div className="flex items-center gap-1 mb-1">
            <EnvironmentOutlined className="text-green-500" />
            <span className="text-sm">{record.authorizedRecyclers} Recyclers</span>
          </div>
          <div className="flex items-center gap-1 mb-2">
            <span className="text-sm">{record.manifestsCount} Manifests</span>
          </div>
          <div className="text-xs text-gray-600">
            Waste Types: {record.wasteTypes.length} categories
          </div>
          <div className="text-xs text-gray-500 mt-1">
            Officer: {record.officer}
          </div>
        </div>
      ),
    },
    {
      title: "Possible Cause",
      dataIndex: "possibleCause",
      key: "cause",
      width: 250,
      render: (cause) => (
        <div className="text-sm text-gray-700">
          {cause}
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
                Waste Generation vs Disposal Report
              </Title>
              <Text className="text-gray-600">
                Compare declared waste generated vs waste handed to authorized recyclers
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
                value={15}
                valueStyle={{ color: '#f5222d', fontSize: '28px' }}
                prefix={<AlertOutlined />}
              />
              <div className="text-xs text-red-600 mt-2">Require immediate investigation</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200">
              <Statistic
                title="Avg Mismatch"
                value={19.7}
                precision={1}
                suffix="%"
                valueStyle={{ color: '#fa8c16', fontSize: '28px' }}
                prefix={<WarningOutlined />}
              />
              <div className="text-xs text-orange-600 mt-2">This month average</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200">
              <Statistic
                title="Industries Monitored"
                value={122}
                valueStyle={{ color: '#1890ff', fontSize: '28px' }}
                prefix={<ExclamationCircleOutlined />}
              />
              <div className="text-xs text-blue-600 mt-2">Under waste tracking</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <Statistic
                title="Waste Tracked"
                value={2847}
                valueStyle={{ color: '#52c41a', fontSize: '28px' }}
                suffix=" MT"
                prefix={<DeleteOutlined />}
              />
              <div className="text-xs text-green-600 mt-2">Total this month</div>
            </Card>
          </Col>
        </Row>

        {/* Charts Row */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-red-50 to-pink-50 border border-red-200">
              <Title level={5} className="text-center mb-4 text-red-700">
                Mismatch Range Distribution
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={mismatchDistributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="count"
                  >
                    {mismatchDistributionData.map((entry, index) => (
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
                Severity Distribution
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={severityDistributionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="severity" fontSize={12} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip formatter={(value) => [`${value} Cases`, "Count"]} />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {severityDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
              <Title level={5} className="text-center mb-4 text-blue-700">
                Monthly Mismatch Trend
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" fontSize={12} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      name === 'avgMismatch' ? `${value}%` : value,
                      name === 'avgMismatch' ? 'Avg Mismatch' : 'Cases'
                    ]} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="avgMismatch" 
                    stroke="#1890ff" 
                    strokeWidth={3}
                    dot={{ fill: '#1890ff', strokeWidth: 2, r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        {/* Waste Type Analysis */}
        <Row className="mb-6">
          <Col span={24}>
            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <Title level={5} className="text-center mb-4 text-green-700">
                Waste Type Mismatch Analysis
              </Title>
              <ResponsiveContainer width="100%" height={300}>
                <ScatterChart data={wasteTypeAnalysisData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="industries" 
                    type="number" 
                    name="Industries" 
                    fontSize={12} 
                    stroke="#666" 
                  />
                  <YAxis 
                    dataKey="avgMismatch" 
                    type="number" 
                    name="Avg Mismatch %" 
                    fontSize={11} 
                    stroke="#666" 
                  />
                  <RechartsTooltip 
                    cursor={{ strokeDasharray: '3 3' }}
                    formatter={(value, name) => [
                      name === 'avgMismatch' ? `${value}%` : value,
                      name === 'avgMismatch' ? 'Average Mismatch' : 'Industries'
                    ]}
                    labelFormatter={(label) => `Waste Type: ${label}`}
                  />
                  <Scatter dataKey="avgMismatch" fill="#52c41a" />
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
          message={`Showing ${filteredData.length} of ${wasteGenerationDisposalData.length} waste generation vs disposal reports`}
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
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) =>
                `${range[0]}-${range[1]} of ${total} waste reports`,
            }}
            scroll={{ x: 1400 }}
            className="waste-generation-disposal-table"
          />
        </Card>
      </div>
    </div>
  );
}