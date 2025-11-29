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
  Progress,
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
  PhoneOutlined,
  MailOutlined,
  SendOutlined,
  EyeOutlined,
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
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const { Title, Text } = Typography;
const { Option } = Select;
const { Search } = Input;

// Mock data for delayed submitters
const delayedSubmitterData = [
  {
    key: "1",
    industryId: "IND001",
    industryName: "ABC Chemicals Ltd.",
    category: "Red",
    region: "North Zone",
    dueDate: "2024-11-01",
    actualSubmissionDate: "2024-11-18",
    delayDays: 17,
    submissionType: "Monthly Return",
    officer: "Dr. Rajesh Kumar",
    delayReason: "Technical Issues",
    penaltyApplied: true,
    penaltyAmount: 5000,
    remindersSent: 4,
    escalationLevel: "Level 2",
    contactPerson: "Mr. Amit Sharma",
    contactPhone: "+91-98765-43210",
    status: "Submitted Late",
    trend: "improving"
  },
  {
    key: "2",
    industryId: "IND002",
    industryName: "XYZ Manufacturing Co.",
    category: "Orange",
    region: "South Zone",
    dueDate: "2024-11-05",
    actualSubmissionDate: null,
    delayDays: 24,
    submissionType: "Quarterly Return",
    officer: "Ms. Priya Singh",
    delayReason: "Resource Constraints",
    penaltyApplied: false,
    penaltyAmount: 0,
    remindersSent: 6,
    escalationLevel: "Level 3",
    contactPerson: "Dr. Sunil Gupta",
    contactPhone: "+91-87654-32109",
    status: "Still Pending",
    trend: "declining"
  },
  {
    key: "3",
    industryId: "IND003",
    industryName: "Green Energy Solutions",
    category: "Green",
    region: "East Zone",
    dueDate: "2024-11-10",
    actualSubmissionDate: "2024-11-22",
    delayDays: 12,
    submissionType: "Annual Return",
    officer: "Dr. Vikram Patel",
    delayReason: "Data Collection Delay",
    penaltyApplied: true,
    penaltyAmount: 2500,
    remindersSent: 3,
    escalationLevel: "Level 1",
    contactPerson: "Ms. Kavita Joshi",
    contactPhone: "+91-76543-21098",
    status: "Submitted Late",
    trend: "stable"
  },
  {
    key: "4",
    industryId: "IND004",
    industryName: "Steel Works Pvt Ltd",
    category: "Red",
    region: "West Zone",
    dueDate: "2024-10-25",
    actualSubmissionDate: null,
    delayDays: 35,
    submissionType: "Monthly Return",
    officer: "Mr. Ravi Agarwal",
    delayReason: "Non-Compliance",
    penaltyApplied: true,
    penaltyAmount: 15000,
    remindersSent: 8,
    escalationLevel: "Legal Notice",
    contactPerson: "Mr. Deepak Mehta",
    contactPhone: "+91-65432-10987",
    status: "Critical Overdue",
    trend: "declining"
  }
];

// Chart data
const delayTrendData = [
  { month: "Jul", delayed: 15, onTime: 85 },
  { month: "Aug", delayed: 18, onTime: 82 },
  { month: "Sep", delayed: 22, onTime: 78 },
  { month: "Oct", delayed: 28, onTime: 72 },
  { month: "Nov", delayed: 32, onTime: 68 },
];

const reasonDistributionData = [
  { reason: "Technical Issues", count: 35, fill: "#1890ff" },
  { reason: "Resource Constraints", count: 28, fill: "#fa8c16" },
  { reason: "Data Collection Delay", count: 22, fill: "#fadb14" },
  { reason: "Non-Compliance", count: 15, fill: "#f5222d" },
];

const delayRangeData = [
  { range: "1-7 days", count: 45, fill: "#52c41a" },
  { range: "8-15 days", count: 32, fill: "#fadb14" },
  { range: "16-30 days", count: 18, fill: "#fa8c16" },
  { range: "30+ days", count: 12, fill: "#f5222d" },
];

export default function DelayedSubmitterPage() {
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [searchText, setSearchText] = useState<string>("");

  const getDelayColor = (days: number) => {
    if (days <= 7) return "green";
    if (days <= 15) return "orange";
    if (days <= 30) return "orange";
    return "red";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Submitted Late": return "orange";
      case "Still Pending": return "red";
      case "Critical Overdue": return "red";
      default: return "default";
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

  const filteredData = delayedSubmitterData.filter(item => {
    const matchesCategory = filterCategory === "all" || item.category.toLowerCase() === filterCategory;
    const matchesStatus = filterStatus === "all" || item.status === filterStatus;
    const matchesSearch = searchText === "" || 
      item.industryName.toLowerCase().includes(searchText.toLowerCase()) ||
      item.industryId.toLowerCase().includes(searchText.toLowerCase());
    
    return matchesCategory && matchesStatus && matchesSearch;
  });

  const columns: ColumnsType<typeof delayedSubmitterData[0]> = [
    {
      title: "Industry Details",
      dataIndex: "industryName",
      key: "industryDetails",
      width: 250,
      render: (_, record) => (
        <div>
          <div className="font-medium text-gray-900">{record.industryName}</div>
          <div className="text-sm text-gray-500">{record.industryId}</div>
          <div className="text-xs text-gray-400">{record.region}</div>
          <div className="mt-1">
            <Tag color={getCategoryColor(record.category)}>{record.category}</Tag>
          </div>
        </div>
      ),
    },
    {
      title: "Submission Details",
      key: "submission",
      width: 200,
      render: (_, record) => (
        <div>
          <div className="font-medium text-gray-900">{record.submissionType}</div>
          <div className="text-sm text-gray-600 mt-1">
            Due: {dayjs(record.dueDate).format("DD MMM YYYY")}
          </div>
          {record.actualSubmissionDate ? (
            <div className="text-sm text-gray-600">
              Submitted: {dayjs(record.actualSubmissionDate).format("DD MMM YYYY")}
            </div>
          ) : (
            <div className="text-sm text-red-600">Still Pending</div>
          )}
          <div className="text-xs text-gray-500 mt-1">
            Officer: {record.officer}
          </div>
        </div>
      ),
    },
    {
      title: "Delay Information",
      key: "delay",
      width: 180,
      render: (_, record) => (
        <div className="text-center">
          <div className="text-2xl font-bold mb-2">
            <Badge 
              count={record.delayDays} 
              style={{ backgroundColor: getDelayColor(record.delayDays) === 'red' ? '#f5222d' : 
                       getDelayColor(record.delayDays) === 'orange' ? '#fa8c16' : '#52c41a' }}
            />
          </div>
          <div className="text-xs text-gray-600">days delayed</div>
          <div className="mt-2">
            <Tag color={getStatusColor(record.status)}>{record.status}</Tag>
          </div>
        </div>
      ),
    },
    {
      title: "Reason & Actions",
      key: "reason",
      width: 200,
      render: (_, record) => (
        <div>
          <div className="font-medium text-gray-900">{record.delayReason}</div>
          <div className="text-sm text-gray-600 mt-1">
            Reminders: {record.remindersSent}
          </div>
          <div className="text-sm text-gray-600">
            Escalation: {record.escalationLevel}
          </div>
          {record.penaltyApplied && (
            <div className="mt-2">
              <Tag color="red">Penalty: ₹{record.penaltyAmount}</Tag>
            </div>
          )}
        </div>
      ),
    },
    {
      title: "Contact",
      key: "contact",
      width: 180,
      render: (_, record) => (
        <div>
          <div className="font-medium text-gray-900">{record.contactPerson}</div>
          <div className="text-xs text-gray-500">{record.contactPhone}</div>
          <div className="mt-2">
            <Space>
              <Tooltip title="Call">
                <Button size="small" icon={<PhoneOutlined />} />
              </Tooltip>
              <Tooltip title="Email">
                <Button size="small" icon={<MailOutlined />} />
              </Tooltip>
            </Space>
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
          <Tooltip title="Send Reminder">
            <Button size="small" icon={<SendOutlined />} type="primary" />
          </Tooltip>
          <Tooltip title="View Details">
            <Button size="small" icon={<EyeOutlined />} />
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
                Delayed Submission Report
              </Title>
              <Text className="text-gray-600">
                Industries with delayed return filing submissions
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
                title="Total Delayed"
                value={107}
                valueStyle={{ color: '#f5222d', fontSize: '28px' }}
                prefix={<ClockCircleOutlined />}
              />
              <div className="text-xs text-red-600 mt-2">Submissions this month</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200">
              <Statistic
                title="Avg Delay"
                value={18.5}
                precision={1}
                valueStyle={{ color: '#fa8c16', fontSize: '28px' }}
                prefix={<WarningOutlined />}
              />
              <div className="text-xs text-orange-600 mt-2">Days average delay</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200">
              <Statistic
                title="Still Pending"
                value={32}
                valueStyle={{ color: '#1890ff', fontSize: '28px' }}
                prefix={<ExclamationCircleOutlined />}
              />
              <div className="text-xs text-blue-600 mt-2">Not yet submitted</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200">
              <Statistic
                title="Penalty Amount"
                value={125000}
                valueStyle={{ color: '#722ed1', fontSize: '28px' }}
                prefix="₹"
              />
              <div className="text-xs text-purple-600 mt-2">Total penalties imposed</div>
            </Card>
          </Col>
        </Row>

        {/* Charts Row */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} md={12}>
            <Card className="h-full bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
              <Title level={5} className="text-center mb-4 text-blue-700">
                Monthly Delay Trend
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={delayTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" fontSize={12} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip formatter={(value, name) => [`${value}%`, name === 'delayed' ? 'Delayed' : 'On Time']} />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="delayed" 
                    stroke="#f5222d" 
                    strokeWidth={3}
                    dot={{ fill: '#f5222d', strokeWidth: 2, r: 6 }}
                    name="Delayed"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="onTime" 
                    stroke="#52c41a" 
                    strokeWidth={3}
                    dot={{ fill: '#52c41a', strokeWidth: 2, r: 6 }}
                    name="On Time"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={12}>
            <Card className="h-full bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200">
              <Title level={5} className="text-center mb-4 text-orange-700">
                Delay Reasons
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={reasonDistributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="count"
                  >
                    {reasonDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <RechartsTooltip formatter={(value) => [`${value} Cases`, "Count"]} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        {/* Delay Range Chart */}
        <Row className="mb-6">
          <Col span={24}>
            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <Title level={5} className="text-center mb-4 text-green-700">
                Delay Duration Distribution
              </Title>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={delayRangeData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis type="number" fontSize={11} stroke="#666" />
                  <YAxis dataKey="range" type="category" fontSize={12} stroke="#666" width={100} />
                  <RechartsTooltip formatter={(value) => [`${value} Submissions`, "Count"]} />
                  <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                    {delayRangeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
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
                placeholder="Filter by Status"
                value={filterStatus}
                onChange={setFilterStatus}
              >
                <Option value="all">All Status</Option>
                <Option value="Submitted Late">Submitted Late</Option>
                <Option value="Still Pending">Still Pending</Option>
                <Option value="Critical Overdue">Critical Overdue</Option>
              </Select>
            </Col>
          </Row>
        </Card>

        {/* Results Summary */}
        <Alert
          message={`Showing ${filteredData.length} of ${delayedSubmitterData.length} delayed submissions`}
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
                `${range[0]}-${range[1]} of ${total} delayed submissions`,
            }}
            scroll={{ x: 1200 }}
            className="delayed-submitter-table"
          />
        </Card>
      </div>
    </div>
  );
}