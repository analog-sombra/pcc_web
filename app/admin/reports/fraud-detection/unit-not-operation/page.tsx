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
  Progress,
  Badge,
} from "antd";
import {
  ArrowLeftOutlined,
  DownloadOutlined,
  ReloadOutlined,
  EditOutlined,
  WarningOutlined,
  HistoryOutlined,
  EyeOutlined,
  BellOutlined,
  PoweroffOutlined,
  CheckCircleOutlined,
  StopOutlined,
  PlayCircleOutlined,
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
} from "recharts";

const { Title, Text } = Typography;
const { Option } = Select;
const { Search } = Input;

// Mock data for unit not in operation claims
const unitOperationData = [
  {
    key: "1",
    industryId: "IND003",
    industryName: "Textile Mills Ltd.",
    category: "Orange",
    location: "Industrial Area C, Plot 78",
    unitsTotal: 8,
    unitsNonOperation: 4,
    operationalDays: 185,
    claimPeriod: "6 months",
    powerConsumption: "1200 kWh/day",
    waterUsage: "500 L/hour",
    staffPresent: 65,
    suspicionLevel: "High",
    riskScore: 78,
    actualOperation: "Likely Operating",
    officer: "Mr. Suresh Patel",
    actionRequired: "Physical Inspection",
    status: "Under Investigation",
  },
  {
    key: "2",
    industryId: "IND004",
    industryName: "Paper Processing Co.",
    category: "Red",
    location: "Industrial Area D, Plot 23",
    unitsTotal: 6,
    unitsNonOperation: 2,
    operationalDays: 120,
    claimPeriod: "4 months",
    powerConsumption: "800 kWh/day",
    waterUsage: "300 L/hour",
    staffPresent: 45,
    suspicionLevel: "Medium",
    riskScore: 55,
    actualOperation: "Partially Operating",
    officer: "Dr. Anjali Shah",
    actionRequired: "Data Verification",
    status: "Monitoring",
  },
];

// Chart data
const operationStatusData = [
  { status: "Claimed Non-Op", count: 45, fill: "#f5222d" },
  { status: "Likely Operating", count: 28, fill: "#fa8c16" },
  { status: "Verified Non-Op", count: 12, fill: "#52c41a" },
  { status: "Under Review", count: 15, fill: "#1890ff" },
];

const monthlyTrendData = [
  { month: "May", claims: 8, verified: 3 },
  { month: "Jun", claims: 12, verified: 4 },
  { month: "Jul", claims: 15, verified: 6 },
  { month: "Aug", claims: 18, verified: 5 },
  { month: "Sep", claims: 22, verified: 8 },
  { month: "Oct", claims: 25, verified: 9 },
];

export default function UnitNotOperationPage() {
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [searchText, setSearchText] = useState<string>("");

  const columns: ColumnsType<typeof unitOperationData[0]> = [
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
            <Tag color={record.category.toLowerCase() === 'red' ? 'red' : 'orange'}>
              {record.category}
            </Tag>
          </div>
        </div>
      ),
    },
    {
      title: "Operation Claims",
      key: "operationClaims",
      width: 150,
      render: (_, record) => (
        <div>
          <div className="flex items-center gap-2 mb-1">
            <StopOutlined className="text-red-500" />
            <span className="font-bold">{record.unitsNonOperation}/{record.unitsTotal}</span>
            <span className="text-xs text-gray-500">units</span>
          </div>
          <div className="text-xs text-gray-600 mb-2">
            Claim: {record.claimPeriod}
          </div>
          <Progress 
            percent={Math.round((record.unitsNonOperation / record.unitsTotal) * 100)}
            size="small"
            strokeColor="#f5222d"
          />
        </div>
      ),
    },
    {
      title: "Activity Indicators",
      key: "activityIndicators",
      width: 200,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span>Power:</span>
            <span className={record.powerConsumption !== "0 kWh/day" ? "text-orange-600 font-medium" : "text-green-600"}>
              {record.powerConsumption}
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span>Water:</span>
            <span className={record.waterUsage !== "0 L/hour" ? "text-orange-600 font-medium" : "text-green-600"}>
              {record.waterUsage}
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span>Staff:</span>
            <span className={record.staffPresent > 0 ? "text-orange-600 font-medium" : "text-green-600"}>
              {record.staffPresent} present
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span>Days Active:</span>
            <span className={record.operationalDays > 100 ? "text-red-600 font-bold" : "text-gray-600"}>
              {record.operationalDays}
            </span>
          </div>
        </div>
      ),
    },
    {
      title: "Assessment",
      key: "assessment",
      width: 150,
      render: (_, record) => (
        <div>
          <div className="mb-2">
            <Tag color={record.actualOperation.includes('Likely') ? 'red' : 'orange'}>
              {record.actualOperation}
            </Tag>
          </div>
          <div className="mb-2">
            <Badge 
              count={record.riskScore}
              style={{ backgroundColor: record.riskScore > 70 ? '#f5222d' : '#52c41a' }}
            />
          </div>
          <div className="text-xs text-gray-600">{record.status}</div>
        </div>
      ),
    },
    {
      title: "Action Required",
      key: "actionRequired",
      width: 150,
      render: (_, record) => (
        <div>
          <div className="font-medium text-blue-600 text-xs mb-1">
            {record.actionRequired}
          </div>
          <div className="text-xs text-gray-500">
            Officer: {record.officer.split(' ')[0]}
          </div>
          <Space direction="vertical" size="small" className="mt-2">
            <Button size="small" icon={<EyeOutlined />} />
            <Button size="small" icon={<PlayCircleOutlined />} type="primary" />
          </Space>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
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
                Unit Not in Operation Claims Report
              </Title>
              <Text className="text-gray-600">
                Verify industries claiming non-operational status
              </Text>
            </div>
          </div>
          <Space>
            <Button icon={<ReloadOutlined />}>Refresh</Button>
            <Button type="primary" icon={<DownloadOutlined />}>Export</Button>
          </Space>
        </div>
      </div>

      <div className="p-6">
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-red-50 to-pink-50">
              <Statistic
                title="Total Claims"
                value={100}
                valueStyle={{ color: '#f5222d', fontSize: '28px' }}
                prefix={<PoweroffOutlined />}
              />
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-orange-50 to-yellow-50">
              <Statistic
                title="Suspicious Claims"
                value={45}
                valueStyle={{ color: '#fa8c16', fontSize: '28px' }}
                prefix={<WarningOutlined />}
              />
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-green-50 to-cyan-50">
              <Statistic
                title="Verified Claims"
                value={12}
                valueStyle={{ color: '#52c41a', fontSize: '28px' }}
                prefix={<CheckCircleOutlined />}
              />
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-purple-50 to-indigo-50">
              <Statistic
                title="Under Review"
                value={43}
                valueStyle={{ color: '#722ed1', fontSize: '28px' }}
                prefix={<HistoryOutlined />}
              />
            </Card>
          </Col>
        </Row>

        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} lg={12}>
            <Card>
              <Title level={5} className="text-center mb-4">Operation Status Claims</Title>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={operationStatusData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="count"
                  >
                    {operationStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <RechartsTooltip formatter={(value, name) => [value, name === 'count' ? 'Claims' : name]} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} lg={12}>
            <Card>
              <Title level={5} className="text-center mb-4">Monthly Claims vs Verification</Title>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <RechartsTooltip formatter={(value) => [`${value}`, "Claims"]} />
                  <Legend />
                  <Line type="monotone" dataKey="claims" stroke="#f5222d" name="Claims" />
                  <Line type="monotone" dataKey="verified" stroke="#52c41a" name="Verified" />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        <Card className="mb-6">
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={8}>
              <Search
                placeholder="Search industries..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </Col>
            <Col xs={24} sm={8}>
              <Select
                style={{ width: "100%" }}
                placeholder="Filter by Status"
                value={filterStatus}
                onChange={setFilterStatus}
              >
                <Option value="all">All Claims</Option>
                <Option value="suspicious">Suspicious</Option>
                <Option value="verified">Verified</Option>
                <Option value="review">Under Review</Option>
              </Select>
            </Col>
          </Row>
        </Card>

        <Card>
          <Table
            columns={columns}
            dataSource={unitOperationData}
            pagination={{ pageSize: 10 }}
            scroll={{ x: 1400 }}
          />
        </Card>
      </div>
    </div>
  );
}