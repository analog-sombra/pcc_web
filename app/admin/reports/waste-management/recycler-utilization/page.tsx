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
  EnvironmentOutlined,
  ExclamationCircleOutlined,
  WarningOutlined,
  BarChartOutlined,
  EyeOutlined,
  PhoneOutlined,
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
  ComposedChart,
} from "recharts";

const { Title, Text } = Typography;
const { Option } = Select;
const { Search } = Input;

// Mock data for recycler utilization
const recyclerUtilizationData = [
  {
    key: "1",
    recyclerId: "REC001",
    recyclerName: "Green Recycling Pvt Ltd",
    licenseNumber: "REC-2024-001",
    approvedCapacity: 500,
    currentUtilization: 485,
    utilizationPercentage: 97.0,
    wasteReceived: 485,
    industriesServed: 25,
    status: "Near Capacity",
    wasteTypes: ["Chemical Sludge", "Heavy Metals", "Oil Waste"],
    reportingMonth: "2024-11",
    lastUpdate: "2024-11-25",
    officer: "Dr. Rajesh Kumar",
    suspiciousActivity: false,
    complianceScore: 92,
  },
  {
    key: "2",
    recyclerId: "REC002",
    recyclerName: "EcoWaste Solutions Ltd",
    licenseNumber: "REC-2024-005",
    approvedCapacity: 300,
    currentUtilization: 145,
    utilizationPercentage: 48.3,
    wasteReceived: 145,
    industriesServed: 18,
    status: "Under-utilized",
    wasteTypes: ["Pharmaceutical", "Chemical", "Packaging"],
    reportingMonth: "2024-11",
    lastUpdate: "2024-11-22",
    officer: "Ms. Priya Singh",
    suspiciousActivity: false,
    complianceScore: 78,
  },
  {
    key: "3",
    recyclerId: "REC003",
    recyclerName: "Clean Earth Recycling",
    licenseNumber: "REC-2024-007",
    approvedCapacity: 200,
    currentUtilization: 245,
    utilizationPercentage: 122.5,
    wasteReceived: 245,
    industriesServed: 32,
    status: "Over-capacity",
    wasteTypes: ["Textile Waste", "Dyes", "Chemical Containers"],
    reportingMonth: "2024-11",
    lastUpdate: "2024-11-20",
    officer: "Dr. Vikram Patel",
    suspiciousActivity: true,
    complianceScore: 45,
  },
  {
    key: "4",
    recyclerId: "REC004",
    recyclerName: "BioCycle Industries",
    licenseNumber: "REC-2024-003",
    approvedCapacity: 350,
    currentUtilization: 298,
    utilizationPercentage: 85.1,
    wasteReceived: 298,
    industriesServed: 22,
    status: "Optimal",
    wasteTypes: ["Bio-medical", "Pharmaceutical", "Organic"],
    reportingMonth: "2024-11",
    lastUpdate: "2024-11-24",
    officer: "Mr. Ravi Agarwal",
    suspiciousActivity: false,
    complianceScore: 88,
  },
  {
    key: "5",
    recyclerId: "REC005",
    recyclerName: "Zero Waste Corp",
    licenseNumber: "REC-2024-012",
    approvedCapacity: 150,
    currentUtilization: 35,
    utilizationPercentage: 23.3,
    wasteReceived: 35,
    industriesServed: 5,
    status: "Severely Under-utilized",
    wasteTypes: ["Electronic", "Metal", "Plastic"],
    reportingMonth: "2024-11",
    lastUpdate: "2024-11-18",
    officer: "Dr. Sunita Rao",
    suspiciousActivity: true,
    complianceScore: 62,
  },
];

// Chart data
const utilizationRangeData = [
  { range: "0-25%", count: 8, fill: "#f5222d" },
  { range: "26-50%", count: 12, fill: "#fa8c16" },
  { range: "51-75%", count: 15, fill: "#fadb14" },
  { range: "76-100%", count: 22, fill: "#52c41a" },
  { range: "100%+", count: 6, fill: "#ff4d4f" },
];

const statusDistributionData = [
  { status: "Optimal", count: 22, fill: "#52c41a" },
  { status: "Under-utilized", count: 20, fill: "#fadb14" },
  { status: "Near Capacity", count: 15, fill: "#fa8c16" },
  { status: "Over-capacity", count: 6, fill: "#f5222d" },
  { status: "Severely Under-utilized", count: 8, fill: "#ff4d4f" },
];

const monthlyTrendData = [
  { month: "Jul", avgUtilization: 72.5, recyclers: 58 },
  { month: "Aug", avgUtilization: 75.2, recyclers: 61 },
  { month: "Sep", avgUtilization: 78.1, recyclers: 63 },
  { month: "Oct", avgUtilization: 76.8, recyclers: 65 },
  { month: "Nov", avgUtilization: 79.3, recyclers: 71 },
];

const capacityAnalysisData = [
  { recycler: "Green Recycling", capacity: 500, utilized: 485, industries: 25 },
  { recycler: "EcoWaste Solutions", capacity: 300, utilized: 145, industries: 18 },
  { recycler: "Clean Earth", capacity: 200, utilized: 245, industries: 32 },
  { recycler: "BioCycle Industries", capacity: 350, utilized: 298, industries: 22 },
  { recycler: "Zero Waste Corp", capacity: 150, utilized: 35, industries: 5 },
];

export default function RecyclerUtilizationPage() {
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterSuspicious, setFilterSuspicious] = useState<string>("all");
  const [searchText, setSearchText] = useState<string>("");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Optimal": return "green";
      case "Under-utilized": return "orange";
      case "Near Capacity": return "blue";
      case "Over-capacity": return "red";
      case "Severely Under-utilized": return "red";
      default: return "default";
    }
  };

  const getUtilizationColor = (percentage: number) => {
    if (percentage < 25) return "#f5222d";
    if (percentage < 50) return "#fa8c16";
    if (percentage < 75) return "#fadb14";
    if (percentage <= 100) return "#52c41a";
    return "#ff4d4f";
  };

  const getComplianceColor = (score: number) => {
    if (score >= 90) return "#52c41a";
    if (score >= 80) return "#fadb14";
    if (score >= 70) return "#fa8c16";
    return "#f5222d";
  };

  const filteredData = recyclerUtilizationData.filter(item => {
    const matchesStatus = filterStatus === "all" || item.status === filterStatus;
    const matchesSuspicious = filterSuspicious === "all" || 
      (filterSuspicious === "suspicious" ? item.suspiciousActivity : !item.suspiciousActivity);
    const matchesSearch = searchText === "" || 
      item.recyclerName.toLowerCase().includes(searchText.toLowerCase()) ||
      item.recyclerId.toLowerCase().includes(searchText.toLowerCase()) ||
      item.licenseNumber.toLowerCase().includes(searchText.toLowerCase());
    
    return matchesStatus && matchesSuspicious && matchesSearch;
  });

  const columns: ColumnsType<typeof recyclerUtilizationData[0]> = [
    {
      title: "Recycler Details",
      key: "recyclerDetails",
      width: 250,
      render: (_, record) => (
        <div>
          <div className="font-medium text-gray-900">{record.recyclerName}</div>
          <div className="text-sm text-gray-500">{record.recyclerId}</div>
          <div className="text-xs text-gray-400">{record.licenseNumber}</div>
          <div className="mt-2">
            {record.suspiciousActivity && (
              <Tag color="red" icon={<WarningOutlined />}>
                Flagged
              </Tag>
            )}
            <Tag color={getStatusColor(record.status)}>{record.status}</Tag>
          </div>
        </div>
      ),
    },
    {
      title: "Capacity Analysis",
      key: "capacityAnalysis",
      width: 200,
      render: (_, record) => (
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs text-gray-600">Approved:</span>
            <span className="font-medium text-blue-600">{record.approvedCapacity} MT</span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-gray-600">Utilized:</span>
            <span className="font-medium text-green-600">{record.currentUtilization} MT</span>
          </div>
          <Progress 
            percent={Math.min(record.utilizationPercentage, 100)}
            strokeColor={getUtilizationColor(record.utilizationPercentage)}
            size="small"
            className="mb-2"
          />
          <div className="text-center">
            <Badge 
              count={`${record.utilizationPercentage.toFixed(1)}%`}
              style={{ 
                backgroundColor: getUtilizationColor(record.utilizationPercentage)
              }}
            />
          </div>
        </div>
      ),
    },
    {
      title: "Waste Details",
      key: "wasteDetails",
      width: 180,
      render: (_, record) => (
        <div>
          <div className="flex items-center gap-1 mb-1">
            <EnvironmentOutlined className="text-green-500" />
            <span className="text-sm">{record.wasteReceived} MT received</span>
          </div>
          <div className="text-sm text-gray-600 mb-2">
            {record.industriesServed} industries served
          </div>
          <div className="text-xs text-gray-600">
            Types: {record.wasteTypes.slice(0, 2).join(", ")}
            {record.wasteTypes.length > 2 && ` +${record.wasteTypes.length - 2} more`}
          </div>
        </div>
      ),
    },
    {
      title: "Compliance",
      key: "compliance",
      width: 150,
      render: (_, record) => (
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs text-gray-600">Score:</span>
            <span className="font-medium">{record.complianceScore}%</span>
          </div>
          <Progress
            percent={record.complianceScore}
            size="small"
            strokeColor={getComplianceColor(record.complianceScore)}
            showInfo={false}
            className="mb-2"
          />
          <div className="text-xs text-gray-500">
            Period: {record.reportingMonth}
          </div>
          <div className="text-xs text-gray-500">
            Officer: {record.officer}
          </div>
        </div>
      ),
    },
    {
      title: "Last Update",
      key: "lastUpdate",
      width: 120,
      render: (_, record) => (
        <div>
          <div className="text-sm text-gray-700">
            {dayjs(record.lastUpdate).format("DD MMM YYYY")}
          </div>
          <div className="text-xs text-gray-500">
            {dayjs(record.lastUpdate).fromNow()}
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
          <Tooltip title="Contact Recycler">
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
                Authorized Recycler Utilization Report
              </Title>
              <Text className="text-gray-600">
                Monitor waste sent to recyclers vs their approved capacity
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
                title="Total Recyclers"
                value={71}
                valueStyle={{ color: '#52c41a', fontSize: '28px' }}
                prefix={<EnvironmentOutlined />}
              />
              <div className="text-xs text-green-600 mt-2">Active authorized recyclers</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200">
              <Statistic
                title="Avg Utilization"
                value={79.3}
                precision={1}
                suffix="%"
                valueStyle={{ color: '#1890ff', fontSize: '28px' }}
                prefix={<BarChartOutlined />}
              />
              <div className="text-xs text-blue-600 mt-2">Capacity utilization rate</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200">
              <Statistic
                title="Over-capacity"
                value={6}
                valueStyle={{ color: '#fa8c16', fontSize: '28px' }}
                prefix={<ExclamationCircleOutlined />}
              />
              <div className="text-xs text-orange-600 mt-2">Exceeding approved limits</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-red-50 to-pink-50 border border-red-200">
              <Statistic
                title="Flagged Activities"
                value={14}
                valueStyle={{ color: '#f5222d', fontSize: '28px' }}
                prefix={<WarningOutlined />}
              />
              <div className="text-xs text-red-600 mt-2">Suspicious patterns detected</div>
            </Card>
          </Col>
        </Row>

        {/* Charts Row */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
              <Title level={5} className="text-center mb-4 text-blue-700">
                Utilization Range Distribution
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={utilizationRangeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="count"
                  >
                    {utilizationRangeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <RechartsTooltip formatter={(value) => [`${value} Recyclers`, "Count"]} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <Title level={5} className="text-center mb-4 text-green-700">
                Status Distribution
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={statusDistributionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="status" 
                    fontSize={10} 
                    stroke="#666" 
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip formatter={(value) => [`${value} Recyclers`, "Count"]} />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {statusDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200">
              <Title level={5} className="text-center mb-4 text-purple-700">
                Monthly Utilization Trend
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={monthlyTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" fontSize={12} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      name === 'avgUtilization' ? `${value}%` : value,
                      name === 'avgUtilization' ? 'Avg Utilization' : 'Active Recyclers'
                    ]} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="avgUtilization" 
                    stroke="#722ed1" 
                    strokeWidth={3}
                    dot={{ fill: '#722ed1', strokeWidth: 2, r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        {/* Capacity Analysis */}
        <Row className="mb-6">
          <Col span={24}>
            <Card className="bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200">
              <Title level={5} className="text-center mb-4 text-orange-700">
                Recycler Capacity vs Utilization Analysis
              </Title>
              <ResponsiveContainer width="100%" height={300}>
                <ComposedChart data={capacityAnalysisData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="recycler" 
                    fontSize={11} 
                    stroke="#666" 
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      `${value} MT`,
                      name === 'capacity' ? 'Approved Capacity' : 
                      name === 'utilized' ? 'Current Utilization' : 'Industries Served'
                    ]}
                  />
                  <Legend />
                  <Bar dataKey="capacity" fill="#d9d9d9" name="Approved Capacity" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="utilized" fill="#fa8c16" name="Current Utilization" radius={[2, 2, 0, 0]} />
                  <Line 
                    type="monotone" 
                    dataKey="industries" 
                    stroke="#52c41a" 
                    strokeWidth={3}
                    name="Industries Served"
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        {/* Filters and Search */}
        <Card className="mb-6">
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={8}>
              <Search
                placeholder="Search recyclers..."
                allowClear
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                prefix={<SearchOutlined />}
              />
            </Col>
            <Col xs={24} sm={8}>
              <Select
                style={{ width: "100%" }}
                placeholder="Filter by Status"
                value={filterStatus}
                onChange={setFilterStatus}
              >
                <Option value="all">All Statuses</Option>
                <Option value="Optimal">Optimal</Option>
                <Option value="Under-utilized">Under-utilized</Option>
                <Option value="Near Capacity">Near Capacity</Option>
                <Option value="Over-capacity">Over-capacity</Option>
                <Option value="Severely Under-utilized">Severely Under-utilized</Option>
              </Select>
            </Col>
            <Col xs={24} sm={8}>
              <Select
                style={{ width: "100%" }}
                placeholder="Filter by Activity"
                value={filterSuspicious}
                onChange={setFilterSuspicious}
              >
                <Option value="all">All Recyclers</Option>
                <Option value="suspicious">Flagged Only</Option>
                <Option value="normal">Normal Only</Option>
              </Select>
            </Col>
          </Row>
        </Card>

        {/* Results Summary */}
        <Alert
          message={`Showing ${filteredData.length} of ${recyclerUtilizationData.length} recycler utilization reports`}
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
                `${range[0]}-${range[1]} of ${total} recyclers`,
            }}
            scroll={{ x: 1300 }}
            className="recycler-utilization-table"
          />
        </Card>
      </div>
    </div>
  );
}