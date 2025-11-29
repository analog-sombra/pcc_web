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
  ExclamationCircleOutlined,
  WarningOutlined,
  CalendarOutlined,
  FileTextOutlined,
  PhoneOutlined,
  MailOutlined,
  AlertOutlined,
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
  AreaChart,
  Area,
} from "recharts";

const { Title, Text } = Typography;
const { Option } = Select;
const { Search } = Input;

// Mock data for department renewal pending
const departmentRenewalData = [
  {
    key: "1",
    departmentId: "DEPT001",
    departmentName: "Environmental Monitoring Division",
    renewalType: "Annual Authorization",
    currentExpiryDate: "2024-12-15",
    applicationStatus: "Draft Submitted",
    officer: "Dr. Rajesh Kumar",
    priority: "High",
    daysToExpiry: 16,
    documentsRequired: ["Environmental Impact Assessment", "Water Quality Report", "Air Quality Analysis"],
    completedDocuments: 2,
    totalDocuments: 3,
    lastActionDate: "2024-11-20",
    remindersSent: 3,
    escalationLevel: "Level 2",
    contactPerson: "Ms. Priya Sharma",
    contactPhone: "+91-98765-43210",
    contactEmail: "priya.sharma@env.gov.in",
  },
  {
    key: "2",
    departmentId: "DEPT002",
    departmentName: "Water Resources Department",
    renewalType: "Consent to Operate",
    currentExpiryDate: "2024-12-30",
    applicationStatus: "Under Review",
    officer: "Mr. Suresh Patel",
    priority: "Medium",
    daysToExpiry: 31,
    documentsRequired: ["Water Usage Report", "Discharge Quality Analysis", "Conservation Plan"],
    completedDocuments: 3,
    totalDocuments: 3,
    lastActionDate: "2024-11-25",
    remindersSent: 1,
    escalationLevel: "Level 1",
    contactPerson: "Dr. Anita Verma",
    contactPhone: "+91-87654-32109",
    contactEmail: "anita.verma@water.gov.in",
  },
  {
    key: "3",
    departmentId: "DEPT003",
    departmentName: "Air Quality Control Board",
    renewalType: "Emission Clearance",
    currentExpiryDate: "2025-01-10",
    applicationStatus: "Pending Documentation",
    officer: "Dr. Vikram Singh",
    priority: "High",
    daysToExpiry: 42,
    documentsRequired: ["Emission Testing Report", "Stack Monitoring Data", "Control Measures Plan"],
    completedDocuments: 1,
    totalDocuments: 3,
    lastActionDate: "2024-11-18",
    remindersSent: 5,
    escalationLevel: "Level 3",
    contactPerson: "Mr. Amit Gupta",
    contactPhone: "+91-76543-21098",
    contactEmail: "amit.gupta@airquality.gov.in",
  },
  {
    key: "4",
    departmentId: "DEPT004",
    departmentName: "Solid Waste Management",
    renewalType: "Waste Handling License",
    currentExpiryDate: "2025-01-20",
    applicationStatus: "Technical Review",
    officer: "Ms. Kavita Joshi",
    priority: "Medium",
    daysToExpiry: 52,
    documentsRequired: ["Waste Processing Report", "Recycling Statistics", "Disposal Compliance"],
    completedDocuments: 2,
    totalDocuments: 3,
    lastActionDate: "2024-11-22",
    remindersSent: 2,
    escalationLevel: "Level 1",
    contactPerson: "Dr. Ravi Agarwal",
    contactPhone: "+91-65432-10987",
    contactEmail: "ravi.agarwal@waste.gov.in",
  },
  {
    key: "5",
    departmentId: "DEPT005",
    departmentName: "Forest & Wildlife Division",
    renewalType: "Forest Clearance",
    currentExpiryDate: "2024-12-08",
    applicationStatus: "Expired - Grace Period",
    officer: "Dr. Sunita Rao",
    priority: "Critical",
    daysToExpiry: -21,
    documentsRequired: ["Forest Impact Study", "Wildlife Assessment", "Compensation Plan"],
    completedDocuments: 0,
    totalDocuments: 3,
    lastActionDate: "2024-10-15",
    remindersSent: 7,
    escalationLevel: "Legal Notice",
    contactPerson: "Mr. Deepak Mehta",
    contactPhone: "+91-54321-09876",
    contactEmail: "deepak.mehta@forest.gov.in",
  },
];

// Chart data
const statusDistributionData = [
  { status: "Draft Submitted", count: 8, fill: "#fadb14" },
  { status: "Under Review", count: 15, fill: "#1890ff" },
  { status: "Pending Documentation", count: 12, fill: "#fa8c16" },
  { status: "Technical Review", count: 6, fill: "#52c41a" },
  { status: "Expired - Grace Period", count: 3, fill: "#f5222d" },
];

const priorityDistributionData = [
  { priority: "Critical", count: 5, fill: "#f5222d" },
  { priority: "High", count: 18, fill: "#fa8c16" },
  { priority: "Medium", count: 15, fill: "#fadb14" },
  { priority: "Low", count: 6, fill: "#52c41a" },
];

const renewalTrendData = [
  { month: "Jul", pending: 25, completed: 18, overdue: 2 },
  { month: "Aug", pending: 28, completed: 22, overdue: 3 },
  { month: "Sep", pending: 32, completed: 20, overdue: 5 },
  { month: "Oct", pending: 35, completed: 25, overdue: 4 },
  { month: "Nov", pending: 44, completed: 30, overdue: 7 },
];

const departmentWorkloadData = [
  { department: "Environmental", pending: 12, capacity: 15 },
  { department: "Water Resources", pending: 8, capacity: 10 },
  { department: "Air Quality", pending: 15, capacity: 12 },
  { department: "Solid Waste", pending: 6, capacity: 8 },
  { department: "Forest & Wildlife", pending: 3, capacity: 5 },
];

export default function RenewalPendingDepartmentPage() {
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterPriority, setFilterPriority] = useState<string>("all");
  const [searchText, setSearchText] = useState<string>("");

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "critical": return "red";
      case "high": return "orange";
      case "medium": return "blue";
      case "low": return "green";
      default: return "default";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Draft Submitted": return "orange";
      case "Under Review": return "blue";
      case "Pending Documentation": return "orange";
      case "Technical Review": return "green";
      case "Expired - Grace Period": return "red";
      default: return "default";
    }
  };

  const getEscalationColor = (level: string) => {
    switch (level) {
      case "Legal Notice": return "red";
      case "Level 3": return "orange";
      case "Level 2": return "blue";
      case "Level 1": return "green";
      default: return "default";
    }
  };

  const filteredData = departmentRenewalData.filter(item => {
    const matchesStatus = filterStatus === "all" || item.applicationStatus === filterStatus;
    const matchesPriority = filterPriority === "all" || item.priority.toLowerCase() === filterPriority;
    const matchesSearch = searchText === "" || 
      item.departmentName.toLowerCase().includes(searchText.toLowerCase()) ||
      item.departmentId.toLowerCase().includes(searchText.toLowerCase()) ||
      item.officer.toLowerCase().includes(searchText.toLowerCase());
    
    return matchesStatus && matchesPriority && matchesSearch;
  });

  const columns: ColumnsType<typeof departmentRenewalData[0]> = [
    {
      title: "Department Details",
      dataIndex: "departmentName",
      key: "departmentDetails",
      width: 280,
      render: (_, record) => (
        <div>
          <div className="font-medium text-gray-900">{record.departmentName}</div>
          <div className="text-sm text-gray-500">{record.departmentId}</div>
          <div className="text-xs text-gray-400 mt-1">Officer: {record.officer}</div>
          <div className="mt-2">
            <Tag color={getPriorityColor(record.priority)} className="mt-1">
              {record.priority} Priority
            </Tag>
          </div>
        </div>
      ),
    },
    {
      title: "Renewal Information",
      dataIndex: "renewalType",
      key: "renewalInfo",
      width: 200,
      render: (_, record) => (
        <div>
          <div className="font-medium text-gray-900">{record.renewalType}</div>
          <div className="text-sm text-gray-600 mt-1">
            Expires: {dayjs(record.currentExpiryDate).format("DD MMM YYYY")}
          </div>
          <div className="mt-1">
            {record.daysToExpiry < 0 ? (
              <Badge count={Math.abs(record.daysToExpiry)} overflowCount={999}>
                <Tag color="red">Overdue</Tag>
              </Badge>
            ) : (
              <Tag color={record.daysToExpiry <= 30 ? "orange" : "green"}>
                {record.daysToExpiry} days left
              </Tag>
            )}
          </div>
        </div>
      ),
    },
    {
      title: "Application Status",
      dataIndex: "applicationStatus",
      key: "status",
      width: 180,
      render: (status, record) => (
        <div>
          <Tag color={getStatusColor(status)}>{status}</Tag>
          <div className="text-xs text-gray-500 mt-2">
            Last Action: {dayjs(record.lastActionDate).format("DD MMM")}
          </div>
          <div className="mt-1">
            <Tag color="orange">{record.remindersSent} Reminders</Tag>
          </div>
        </div>
      ),
    },
    {
      title: "Documentation Progress",
      key: "documentation",
      width: 200,
      render: (_, record) => (
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">Progress:</span>
            <span className="font-medium">
              {record.completedDocuments}/{record.totalDocuments}
            </span>
          </div>
          <Progress 
            percent={Math.round((record.completedDocuments / record.totalDocuments) * 100)} 
            strokeColor={{
              '0%': '#ff4d4f',
              '50%': '#fadb14',
              '100%': '#52c41a',
            }}
            size="small"
          />
          <div className="text-xs text-gray-500 mt-2">
            {record.totalDocuments - record.completedDocuments} pending
          </div>
        </div>
      ),
    },
    {
      title: "Contact & Escalation",
      key: "contact",
      width: 220,
      render: (_, record) => (
        <div>
          <div className="font-medium text-gray-900">{record.contactPerson}</div>
          <div className="text-xs text-gray-500">{record.contactEmail}</div>
          <div className="text-xs text-gray-500">{record.contactPhone}</div>
          <div className="mt-2">
            <Tag color={getEscalationColor(record.escalationLevel)}>
              {record.escalationLevel}
            </Tag>
          </div>
        </div>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 150,
      render: () => (
        <Space direction="vertical" size="small">
          <Space>
            <Tooltip title="Call Department">
              <Button size="small" icon={<PhoneOutlined />} />
            </Tooltip>
            <Tooltip title="Send Email">
              <Button size="small" icon={<MailOutlined />} />
            </Tooltip>
          </Space>
          <Space>
            <Tooltip title="View Details">
              <Button size="small" icon={<FileTextOutlined />} />
            </Tooltip>
            <Tooltip title="Escalate">
              <Button size="small" icon={<AlertOutlined />} type="primary" danger />
            </Tooltip>
          </Space>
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
                Department Renewal Pending
              </Title>
              <Text className="text-gray-600">
                Government department authorization and license renewals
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
                title="Total Pending"
                value={44}
                valueStyle={{ color: '#f5222d', fontSize: '28px' }}
                prefix={<ClockCircleOutlined />}
              />
              <div className="text-xs text-red-600 mt-2">Across all departments</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200">
              <Statistic
                title="Critical Priority"
                value={5}
                valueStyle={{ color: '#fa8c16', fontSize: '28px' }}
                prefix={<ExclamationCircleOutlined />}
              />
              <div className="text-xs text-orange-600 mt-2">Require immediate attention</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200">
              <Statistic
                title="Overdue"
                value={7}
                valueStyle={{ color: '#1890ff', fontSize: '28px' }}
                prefix={<WarningOutlined />}
              />
              <div className="text-xs text-blue-600 mt-2">Past expiry date</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <Statistic
                title="This Month"
                value={18}
                valueStyle={{ color: '#52c41a', fontSize: '28px' }}
                prefix={<CalendarOutlined />}
              />
              <div className="text-xs text-green-600 mt-2">Renewals due this month</div>
            </Card>
          </Col>
        </Row>

        {/* Charts Row */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
              <Title level={5} className="text-center mb-4 text-blue-700">
                Application Status Distribution
              </Title>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={statusDistributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="count"
                  >
                    {statusDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <RechartsTooltip formatter={(value) => [`${value} Applications`, "Status"]} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200">
              <Title level={5} className="text-center mb-4 text-orange-700">
                Priority Distribution
              </Title>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={priorityDistributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="count"
                  >
                    {priorityDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <RechartsTooltip formatter={(value) => [`${value} Applications`, "Priority"]} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <Title level={5} className="text-center mb-4 text-green-700">
                Department Workload
              </Title>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={departmentWorkloadData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="department" 
                    fontSize={10} 
                    stroke="#666" 
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      `${value} Applications`, 
                      name === "pending" ? "Pending" : "Capacity"
                    ]}
                  />
                  <Bar dataKey="capacity" fill="#d9d9d9" name="Capacity" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="pending" fill="#52c41a" name="Pending" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        {/* Renewal Trend */}
        <Row className="mb-6">
          <Col span={24}>
            <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200">
              <Title level={5} className="text-center mb-4 text-purple-700">
                Monthly Renewal Trends
              </Title>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={renewalTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" fontSize={12} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip formatter={(value, name) => [`${value} Applications`, name]} />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="completed"
                    stackId="1"
                    stroke="#52c41a"
                    fill="#52c41a"
                    fillOpacity={0.7}
                    name="Completed"
                  />
                  <Area
                    type="monotone"
                    dataKey="pending"
                    stackId="1"
                    stroke="#1890ff"
                    fill="#1890ff"
                    fillOpacity={0.7}
                    name="Pending"
                  />
                  <Area
                    type="monotone"
                    dataKey="overdue"
                    stackId="1"
                    stroke="#f5222d"
                    fill="#f5222d"
                    fillOpacity={0.7}
                    name="Overdue"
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
                placeholder="Search departments..."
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
                <Option value="Draft Submitted">Draft Submitted</Option>
                <Option value="Under Review">Under Review</Option>
                <Option value="Pending Documentation">Pending Documentation</Option>
                <Option value="Technical Review">Technical Review</Option>
                <Option value="Expired - Grace Period">Expired - Grace Period</Option>
              </Select>
            </Col>
            <Col xs={24} sm={8}>
              <Select
                style={{ width: "100%" }}
                placeholder="Filter by Priority"
                value={filterPriority}
                onChange={setFilterPriority}
              >
                <Option value="all">All Priorities</Option>
                <Option value="critical">Critical</Option>
                <Option value="high">High</Option>
                <Option value="medium">Medium</Option>
                <Option value="low">Low</Option>
              </Select>
            </Col>
          </Row>
        </Card>

        {/* Results Summary */}
        <Alert
          message={`Showing ${filteredData.length} of ${departmentRenewalData.length} department renewal applications`}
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
                `${range[0]}-${range[1]} of ${total} applications`,
            }}
            scroll={{ x: 1400 }}
            className="renewal-pending-table"
          />
        </Card>
      </div>
    </div>
  );
}