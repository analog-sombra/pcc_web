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
  BugOutlined,
  EyeOutlined,
  FileSearchOutlined,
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
  ScatterChart,
  Scatter,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";

const { Title, Text } = Typography;
const { Option } = Select;
const { Search } = Input;

// Mock data for anomalous data
const anomalousDataReports = [
  {
    key: "1",
    industryId: "IND001",
    industryName: "ABC Chemicals Ltd.",
    category: "Red",
    submissionDate: "2024-11-20",
    anomalyType: "Sudden Spike",
    parameter: "BOD Levels",
    reportedValue: 450,
    expectedRange: "50-120",
    deviationPercentage: 275,
    severity: "High",
    dataPoints: 15,
    verification: "Pending",
    possibleCause: "Equipment malfunction or data entry error",
    officer: "Dr. Rajesh Kumar",
    followUpRequired: true,
    status: "Under Investigation",
  },
  {
    key: "2",
    industryId: "IND002",
    industryName: "XYZ Manufacturing Co.",
    category: "Orange",
    submissionDate: "2024-11-18",
    anomalyType: "Consistent Low Values",
    parameter: "Suspended Particles",
    reportedValue: 5,
    expectedRange: "20-50",
    deviationPercentage: -75,
    severity: "Medium",
    dataPoints: 8,
    verification: "Verified",
    possibleCause: "Under-reporting or measurement calibration issue",
    officer: "Ms. Priya Singh",
    followUpRequired: true,
    status: "Action Required",
  },
  {
    key: "3",
    industryId: "IND003",
    industryName: "Steel Works Pvt Ltd",
    category: "Red",
    submissionDate: "2024-11-22",
    anomalyType: "Missing Data Points",
    parameter: "Air Emission Levels",
    reportedValue: null,
    expectedRange: "10-30",
    deviationPercentage: null,
    severity: "High",
    dataPoints: 0,
    verification: "Not Applicable",
    possibleCause: "Non-submission or system failure",
    officer: "Dr. Vikram Patel",
    followUpRequired: true,
    status: "Critical",
  },
  {
    key: "4",
    industryId: "IND004",
    industryName: "Pharma Corp Ltd",
    category: "Orange",
    submissionDate: "2024-11-15",
    anomalyType: "Irregular Pattern",
    parameter: "pH Levels",
    reportedValue: 4.2,
    expectedRange: "6.5-8.5",
    deviationPercentage: -35,
    severity: "Medium",
    dataPoints: 12,
    verification: "In Progress",
    possibleCause: "Process variation or sampling error",
    officer: "Mr. Ravi Agarwal",
    followUpRequired: false,
    status: "Monitoring",
  },
];

// Chart data
const anomalyTypeData = [
  { type: "Sudden Spike", count: 35, fill: "#f5222d" },
  { type: "Consistent Low Values", count: 28, fill: "#fa8c16" },
  { type: "Missing Data Points", count: 22, fill: "#fadb14" },
  { type: "Irregular Pattern", count: 15, fill: "#1890ff" },
];

const severityDistributionData = [
  { severity: "Critical", count: 12, fill: "#f5222d" },
  { severity: "High", count: 28, fill: "#fa8c16" },
  { severity: "Medium", count: 35, fill: "#fadb14" },
  { severity: "Low", count: 18, fill: "#52c41a" },
];

const trendData = [
  { month: "Jul", anomalies: 85 },
  { month: "Aug", anomalies: 92 },
  { month: "Sep", anomalies: 78 },
  { month: "Oct", anomalies: 95 },
  { month: "Nov", anomalies: 108 },
];

const parameterData = [
  { parameter: "BOD", anomalies: 25 },
  { parameter: "COD", anomalies: 22 },
  { parameter: "pH", anomalies: 18 },
  { parameter: "Suspended Particles", anomalies: 15 },
  { parameter: "Air Emissions", anomalies: 12 },
  { parameter: "Heavy Metals", anomalies: 8 },
];

export default function AnomalousDataPage() {
  const [filterSeverity, setFilterSeverity] = useState<string>("all");
  const [filterType, setFilterType] = useState<string>("all");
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
      case "Critical": return "red";
      case "Under Investigation": return "orange";
      case "Action Required": return "blue";
      case "Monitoring": return "green";
      default: return "default";
    }
  };

  const getVerificationColor = (verification: string) => {
    switch (verification) {
      case "Verified": return "green";
      case "In Progress": return "blue";
      case "Pending": return "orange";
      case "Not Applicable": return "gray";
      default: return "default";
    }
  };

  const filteredData = anomalousDataReports.filter(item => {
    const matchesSeverity = filterSeverity === "all" || item.severity.toLowerCase() === filterSeverity;
    const matchesType = filterType === "all" || item.anomalyType === filterType;
    const matchesSearch = searchText === "" || 
      item.industryName.toLowerCase().includes(searchText.toLowerCase()) ||
      item.industryId.toLowerCase().includes(searchText.toLowerCase()) ||
      item.parameter.toLowerCase().includes(searchText.toLowerCase());
    
    return matchesSeverity && matchesType && matchesSearch;
  });

  const columns: ColumnsType<typeof anomalousDataReports[0]> = [
    {
      title: "Industry & Parameter",
      key: "industryParameter",
      width: 250,
      render: (_, record) => (
        <div>
          <div className="font-medium text-gray-900">{record.industryName}</div>
          <div className="text-sm text-gray-500">{record.industryId}</div>
          <div className="text-sm font-medium text-blue-600 mt-1">{record.parameter}</div>
          <div className="text-xs text-gray-400">
            Submitted: {dayjs(record.submissionDate).format("DD MMM YYYY")}
          </div>
        </div>
      ),
    },
    {
      title: "Anomaly Details",
      key: "anomaly",
      width: 220,
      render: (_, record) => (
        <div>
          <Tag color="purple" className="mb-2">{record.anomalyType}</Tag>
          <div className="text-sm">
            <span className="text-gray-600">Reported: </span>
            <span className="font-medium">
              {record.reportedValue !== null ? record.reportedValue : "Missing"}
            </span>
          </div>
          <div className="text-sm">
            <span className="text-gray-600">Expected: </span>
            <span>{record.expectedRange}</span>
          </div>
          {record.deviationPercentage !== null && (
            <div className="text-sm mt-1">
              <Badge 
                count={`${Math.abs(record.deviationPercentage)}%`}
                style={{ backgroundColor: record.deviationPercentage > 0 ? '#f5222d' : '#1890ff' }}
              />
              <span className="ml-1 text-xs text-gray-500">deviation</span>
            </div>
          )}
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
            Data Points: {record.dataPoints}
          </div>
        </div>
      ),
    },
    {
      title: "Verification",
      key: "verification",
      width: 120,
      render: (_, record) => (
        <div>
          <Tag color={getVerificationColor(record.verification)}>
            {record.verification}
          </Tag>
          <div className="text-xs text-gray-500 mt-2">
            Officer: {record.officer}
          </div>
          {record.followUpRequired && (
            <div className="mt-1">
              <Tag color="red">Follow-up Required</Tag>
            </div>
          )}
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
          <Tooltip title="Investigate">
            <Button size="small" icon={<FileSearchOutlined />} type="primary" />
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
                Anomalous Data Detection
              </Title>
              <Text className="text-gray-600">
                Detection and analysis of unusual patterns in submitted data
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
                title="Total Anomalies"
                value={108}
                valueStyle={{ color: '#f5222d', fontSize: '28px' }}
                prefix={<BugOutlined />}
              />
              <div className="text-xs text-red-600 mt-2">This month detected</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200">
              <Statistic
                title="Critical Cases"
                value={12}
                valueStyle={{ color: '#fa8c16', fontSize: '28px' }}
                prefix={<AlertOutlined />}
              />
              <div className="text-xs text-orange-600 mt-2">Require immediate action</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200">
              <Statistic
                title="Under Investigation"
                value={35}
                valueStyle={{ color: '#1890ff', fontSize: '28px' }}
                prefix={<ExclamationCircleOutlined />}
              />
              <div className="text-xs text-blue-600 mt-2">Active investigations</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <Statistic
                title="Detection Rate"
                value={15.2}
                precision={1}
                valueStyle={{ color: '#52c41a', fontSize: '28px' }}
                suffix="%"
                prefix={<BarChartOutlined />}
              />
              <div className="text-xs text-green-600 mt-2">Of total submissions</div>
            </Card>
          </Col>
        </Row>

        {/* Charts Row */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} md={12}>
            <Card className="h-full bg-gradient-to-br from-red-50 to-pink-50 border border-red-200">
              <Title level={5} className="text-center mb-4 text-red-700">
                Anomaly Types Distribution
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={anomalyTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="count"
                  >
                    {anomalyTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <RechartsTooltip formatter={(value) => [`${value} Cases`, "Count"]} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={12}>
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
        </Row>

        {/* Additional Charts */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} md={12}>
            <Card className="h-full bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
              <Title level={5} className="text-center mb-4 text-blue-700">
                Monthly Detection Trend
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" fontSize={12} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip formatter={(value) => [`${value} Anomalies`, "Detected"]} />
                  <Line 
                    type="monotone" 
                    dataKey="anomalies" 
                    stroke="#1890ff" 
                    strokeWidth={3}
                    dot={{ fill: '#1890ff', strokeWidth: 2, r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={12}>
            <Card className="h-full bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <Title level={5} className="text-center mb-4 text-green-700">
                Parameter-wise Anomalies
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={parameterData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis type="number" fontSize={11} stroke="#666" />
                  <YAxis dataKey="parameter" type="category" fontSize={12} stroke="#666" width={120} />
                  <RechartsTooltip formatter={(value) => [`${value} Cases`, "Anomalies"]} />
                  <Bar dataKey="anomalies" fill="#52c41a" radius={[0, 4, 4, 0]} />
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
                placeholder="Search industries or parameters..."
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
                placeholder="Filter by Anomaly Type"
                value={filterType}
                onChange={setFilterType}
              >
                <Option value="all">All Types</Option>
                <Option value="Sudden Spike">Sudden Spike</Option>
                <Option value="Consistent Low Values">Consistent Low Values</Option>
                <Option value="Missing Data Points">Missing Data Points</Option>
                <Option value="Irregular Pattern">Irregular Pattern</Option>
              </Select>
            </Col>
          </Row>
        </Card>

        {/* Results Summary */}
        <Alert
          message={`Showing ${filteredData.length} of ${anomalousDataReports.length} anomalous data reports`}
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
                `${range[0]}-${range[1]} of ${total} anomalous reports`,
            }}
            scroll={{ x: 1400 }}
            className="anomalous-data-table"
          />
        </Card>
      </div>
    </div>
  );
}