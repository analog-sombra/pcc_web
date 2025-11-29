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
  Timeline,
} from "antd";
import {
  ArrowLeftOutlined,
  DownloadOutlined,
  ReloadOutlined,
  SearchOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined,
  FileTextOutlined,
  CommentOutlined,
  UserOutlined,
  CalendarOutlined,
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
  AreaChart,
  Area,
} from "recharts";

const { Title, Text } = Typography;
const { Option } = Select;
const { Search } = Input;

// Mock data for acceptance/rejection reports
const acceptanceRejectionData = [
  {
    key: "1",
    submissionId: "SUB2024001",
    industryId: "IND001",
    industryName: "ABC Chemicals Ltd.",
    category: "Red",
    submissionType: "Monthly Return",
    submissionDate: "2024-11-15",
    reviewDate: "2024-11-20",
    status: "Accepted",
    officer: "Dr. Rajesh Kumar",
    reviewTime: 5,
    deficiencies: 0,
    correctionRequests: 0,
    finalApproval: "2024-11-20",
    comments: "All parameters within acceptable limits. Good compliance record.",
    complianceScore: 92,
  },
  {
    key: "2",
    submissionId: "SUB2024002",
    industryId: "IND002",
    industryName: "XYZ Manufacturing Co.",
    category: "Orange",
    submissionType: "Quarterly Return",
    submissionDate: "2024-11-10",
    reviewDate: "2024-11-18",
    status: "Rejected",
    officer: "Ms. Priya Singh",
    reviewTime: 8,
    deficiencies: 3,
    correctionRequests: 2,
    finalApproval: null,
    comments: "Multiple data inconsistencies. Missing pollution control measures documentation.",
    complianceScore: 45,
  },
  {
    key: "3",
    submissionId: "SUB2024003",
    industryId: "IND003",
    industryName: "Green Energy Solutions",
    category: "Green",
    submissionType: "Annual Return",
    submissionDate: "2024-11-08",
    reviewDate: "2024-11-22",
    status: "Conditionally Accepted",
    officer: "Dr. Vikram Patel",
    reviewTime: 14,
    deficiencies: 1,
    correctionRequests: 1,
    finalApproval: "2024-11-25",
    comments: "Minor calibration issues noted. Corrective action plan submitted and approved.",
    complianceScore: 78,
  },
  {
    key: "4",
    submissionId: "SUB2024004",
    industryId: "IND004",
    industryName: "Steel Works Pvt Ltd",
    category: "Red",
    submissionType: "Monthly Return",
    submissionDate: "2024-11-12",
    reviewDate: null,
    status: "Under Review",
    officer: "Mr. Ravi Agarwal",
    reviewTime: null,
    deficiencies: null,
    correctionRequests: 0,
    finalApproval: null,
    comments: "Technical review in progress. Additional data requested from industry.",
    complianceScore: null,
  },
  {
    key: "5",
    submissionId: "SUB2024005",
    industryId: "IND005",
    industryName: "Pharma Corp Ltd",
    category: "Orange",
    submissionType: "Monthly Return",
    submissionDate: "2024-11-18",
    reviewDate: "2024-11-25",
    status: "Returned for Corrections",
    officer: "Dr. Sunita Rao",
    reviewTime: 7,
    deficiencies: 2,
    correctionRequests: 3,
    finalApproval: null,
    comments: "Incomplete waste management data. Water quality parameters need re-measurement.",
    complianceScore: 62,
  },
];

// Chart data
const statusDistributionData = [
  { status: "Accepted", count: 45, fill: "#52c41a" },
  { status: "Conditionally Accepted", count: 28, fill: "#fadb14" },
  { status: "Returned for Corrections", count: 18, fill: "#fa8c16" },
  { status: "Rejected", count: 12, fill: "#f5222d" },
  { status: "Under Review", count: 15, fill: "#1890ff" },
];

const monthlyTrendData = [
  { month: "Jul", accepted: 42, rejected: 8, pending: 5 },
  { month: "Aug", accepted: 38, rejected: 12, pending: 8 },
  { month: "Sep", accepted: 45, rejected: 10, pending: 6 },
  { month: "Oct", accepted: 48, rejected: 9, pending: 7 },
  { month: "Nov", accepted: 52, rejected: 11, pending: 9 },
];

const reviewTimeData = [
  { range: "0-3 days", count: 35, fill: "#52c41a" },
  { range: "4-7 days", count: 42, fill: "#fadb14" },
  { range: "8-14 days", count: 28, fill: "#fa8c16" },
  { range: "15+ days", count: 12, fill: "#f5222d" },
];

const categoryPerformanceData = [
  { category: "Red", acceptanceRate: 65, avgReviewTime: 8.5 },
  { category: "Orange", acceptanceRate: 75, avgReviewTime: 6.2 },
  { category: "Green", acceptanceRate: 88, avgReviewTime: 4.8 },
];

export default function AcceptanceRejectionPage() {
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [searchText, setSearchText] = useState<string>("");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Accepted": return "green";
      case "Conditionally Accepted": return "orange";
      case "Rejected": return "red";
      case "Under Review": return "blue";
      case "Returned for Corrections": return "orange";
      default: return "default";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Accepted": return <CheckCircleOutlined />;
      case "Conditionally Accepted": return <ExclamationCircleOutlined />;
      case "Rejected": return <CloseCircleOutlined />;
      case "Under Review": return <ClockCircleOutlined />;
      case "Returned for Corrections": return <FileTextOutlined />;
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

  const filteredData = acceptanceRejectionData.filter(item => {
    const matchesStatus = filterStatus === "all" || item.status === filterStatus;
    const matchesCategory = filterCategory === "all" || item.category.toLowerCase() === filterCategory;
    const matchesSearch = searchText === "" || 
      item.industryName.toLowerCase().includes(searchText.toLowerCase()) ||
      item.industryId.toLowerCase().includes(searchText.toLowerCase()) ||
      item.submissionId.toLowerCase().includes(searchText.toLowerCase());
    
    return matchesStatus && matchesCategory && matchesSearch;
  });

  const columns: ColumnsType<typeof acceptanceRejectionData[0]> = [
    {
      title: "Submission Details",
      key: "submissionDetails",
      width: 220,
      render: (_, record) => (
        <div>
          <div className="font-medium text-gray-900">{record.submissionId}</div>
          <div className="text-sm text-gray-600">{record.industryName}</div>
          <div className="text-xs text-gray-500">{record.industryId}</div>
          <div className="mt-1">
            <Tag color={getCategoryColor(record.category)}>{record.category}</Tag>
            <Tag color="blue">{record.submissionType}</Tag>
          </div>
        </div>
      ),
    },
    {
      title: "Timeline",
      key: "timeline",
      width: 200,
      render: (_, record) => (
        <div>
          <div className="text-sm">
            <span className="text-gray-600">Submitted: </span>
            <span>{dayjs(record.submissionDate).format("DD MMM YYYY")}</span>
          </div>
          {record.reviewDate && (
            <div className="text-sm">
              <span className="text-gray-600">Reviewed: </span>
              <span>{dayjs(record.reviewDate).format("DD MMM YYYY")}</span>
            </div>
          )}
          {record.finalApproval && (
            <div className="text-sm">
              <span className="text-gray-600">Approved: </span>
              <span>{dayjs(record.finalApproval).format("DD MMM YYYY")}</span>
            </div>
          )}
          {record.reviewTime && (
            <div className="text-xs text-gray-500 mt-1">
              Review time: {record.reviewTime} days
            </div>
          )}
        </div>
      ),
    },
    {
      title: "Status",
      key: "status",
      width: 180,
      render: (_, record) => (
        <div>
          <div className="flex items-center gap-2 mb-2">
            {getStatusIcon(record.status)}
            <Tag color={getStatusColor(record.status)}>{record.status}</Tag>
          </div>
          {record.complianceScore && (
            <div>
              <div className="text-xs text-gray-600 mb-1">Compliance Score</div>
              <Progress
                percent={record.complianceScore}
                size="small"
                strokeColor={{
                  '0%': record.complianceScore >= 80 ? '#52c41a' : record.complianceScore >= 60 ? '#fadb14' : '#f5222d',
                  '100%': record.complianceScore >= 80 ? '#73d13d' : record.complianceScore >= 60 ? '#fadb14' : '#ff4d4f',
                }}
              />
            </div>
          )}
        </div>
      ),
    },
    {
      title: "Review Details",
      key: "reviewDetails",
      width: 150,
      render: (_, record) => (
        <div>
          <div className="text-sm text-gray-600">
            Officer: {record.officer}
          </div>
          <div className="text-sm mt-1">
            <span className="text-red-600">Deficiencies: {record.deficiencies || 0}</span>
          </div>
          <div className="text-sm">
            <span className="text-orange-600">Corrections: {record.correctionRequests}</span>
          </div>
        </div>
      ),
    },
    {
      title: "Comments",
      dataIndex: "comments",
      key: "comments",
      width: 300,
      render: (comments) => (
        <div className="text-sm text-gray-700">
          <CommentOutlined className="mr-2" />
          {comments}
        </div>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 120,
      render: () => (
        <Space direction="vertical" size="small">
          <Tooltip title="View Full Report">
            <Button size="small" icon={<FileTextOutlined />} />
          </Tooltip>
          <Tooltip title="Contact Industry">
            <Button size="small" icon={<UserOutlined />} />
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
                Submission Acceptance & Rejection
              </Title>
              <Text className="text-gray-600">
                Review status and approval workflow for return submissions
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
                title="Acceptance Rate"
                value={78.5}
                precision={1}
                suffix="%"
                valueStyle={{ color: '#52c41a', fontSize: '28px' }}
                prefix={<CheckCircleOutlined />}
              />
              <div className="text-xs text-green-600 mt-2">This month</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-red-50 to-pink-50 border border-red-200">
              <Statistic
                title="Rejection Rate"
                value={12.8}
                precision={1}
                suffix="%"
                valueStyle={{ color: '#f5222d', fontSize: '28px' }}
                prefix={<CloseCircleOutlined />}
              />
              <div className="text-xs text-red-600 mt-2">Requires resubmission</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200">
              <Statistic
                title="Avg Review Time"
                value={6.8}
                precision={1}
                suffix=" days"
                valueStyle={{ color: '#1890ff', fontSize: '28px' }}
                prefix={<ClockCircleOutlined />}
              />
              <div className="text-xs text-blue-600 mt-2">Processing duration</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200">
              <Statistic
                title="Pending Review"
                value={25}
                valueStyle={{ color: '#fa8c16', fontSize: '28px' }}
                prefix={<CalendarOutlined />}
              />
              <div className="text-xs text-orange-600 mt-2">Awaiting assessment</div>
            </Card>
          </Col>
        </Row>

        {/* Charts Row */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
              <Title level={5} className="text-center mb-4 text-blue-700">
                Status Distribution
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={statusDistributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="count"
                  >
                    {statusDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <RechartsTooltip formatter={(value) => [`${value} Submissions`, "Count"]} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <Title level={5} className="text-center mb-4 text-green-700">
                Review Time Distribution
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={reviewTimeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="range" 
                    fontSize={11} 
                    stroke="#666" 
                    angle={-45}
                    textAnchor="end"
                    height={60}
                  />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip formatter={(value) => [`${value} Submissions`, "Count"]} />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {reviewTimeData.map((entry, index) => (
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
                Category Performance
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={categoryPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="category" fontSize={12} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      name === 'acceptanceRate' ? `${value}%` : `${value} days`,
                      name === 'acceptanceRate' ? 'Acceptance Rate' : 'Avg Review Time'
                    ]}
                  />
                  <Bar dataKey="acceptanceRate" fill="#52c41a" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        {/* Monthly Trend */}
        <Row className="mb-6">
          <Col span={24}>
            <Card className="bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200">
              <Title level={5} className="text-center mb-4 text-orange-700">
                Monthly Review Trends
              </Title>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={monthlyTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" fontSize={12} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip formatter={(value, name) => [`${value} Submissions`, name]} />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="accepted"
                    stackId="1"
                    stroke="#52c41a"
                    fill="#52c41a"
                    fillOpacity={0.8}
                    name="Accepted"
                  />
                  <Area
                    type="monotone"
                    dataKey="rejected"
                    stackId="1"
                    stroke="#f5222d"
                    fill="#f5222d"
                    fillOpacity={0.8}
                    name="Rejected"
                  />
                  <Area
                    type="monotone"
                    dataKey="pending"
                    stackId="1"
                    stroke="#1890ff"
                    fill="#1890ff"
                    fillOpacity={0.8}
                    name="Pending"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        {/* Filters and Search */}
        <Card className="mb-6">
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={8}>
              <Search
                placeholder="Search submissions..."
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
                <Option value="Accepted">Accepted</Option>
                <Option value="Conditionally Accepted">Conditionally Accepted</Option>
                <Option value="Rejected">Rejected</Option>
                <Option value="Under Review">Under Review</Option>
                <Option value="Returned for Corrections">Returned for Corrections</Option>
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
          message={`Showing ${filteredData.length} of ${acceptanceRejectionData.length} submission reviews`}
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
                `${range[0]}-${range[1]} of ${total} submissions`,
            }}
            scroll={{ x: 1400 }}
            className="acceptance-rejection-table"
          />
        </Card>
      </div>
    </div>
  );
}