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
  Alert,
  Dropdown,
  Tooltip,
  Progress,
  Badge,
} from "antd";
import {
  ArrowLeftOutlined,
  DownloadOutlined,
  ReloadOutlined,
  SearchOutlined,
  FilterOutlined,
  ExclamationCircleOutlined,
  WarningOutlined,
  SendOutlined,
  EyeOutlined,
  CalendarOutlined,
  StopOutlined,
  PhoneOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import type { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const { Title, Text } = Typography;
const { Option } = Select;

interface NonSubmitterRecord {
  id: string;
  industryName: string;
  industryId: string;
  industryCategory: string;
  region: string;
  returnType: "Monthly" | "Quarterly" | "Annual";
  missedPeriods: string[];
  currentPeriodDue: string;
  daysOverdue: number;
  lastSubmissionDate: string | null;
  daysSinceLastSubmission: number;
  complianceHistory: number;
  riskLevel: "Critical" | "High" | "Medium" | "Low";
  remindersSent: number;
  lastReminderDate: string;
  contactPerson: string;
  phone: string;
  email: string;
  operationalStatus: "Active" | "Inactive" | "Unknown";
  pastViolations: number;
  location: string;
  escalationLevel: "None" | "Level 1" | "Level 2" | "Legal Action";
}

const NonSubmitterReportPage = () => {
  const [loading] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [filters, setFilters] = useState({
    searchText: "",
    returnType: "all",
    riskLevel: "all",
    region: "all",
    industryCategory: "all",
    daysOverdue: "all",
    operationalStatus: "all",
  });

  // Chart data for visualizations
  const riskDistributionData = [
    { name: "Critical", count: 12, fill: "#ff4d4f" },
    { name: "High", count: 10, fill: "#fa8c16" },
    { name: "Medium", count: 6, fill: "#faad14" },
    { name: "Low", count: 3, fill: "#52c41a" },
  ];

  const escalationData = [
    { level: "None", count: 8, fill: "#52c41a" },
    { level: "Level 1", count: 12, fill: "#1890ff" },
    { level: "Level 2", count: 7, fill: "#faad14" },
    { level: "Legal Action", count: 4, fill: "#ff4d4f" },
  ];

  const categoryBreakdownData = [
    { category: "Chemical", critical: 5, high: 3, medium: 2, low: 1 },
    { category: "Steel", critical: 4, high: 3, medium: 1, low: 1 },
    { category: "Textile", critical: 2, high: 2, medium: 2, low: 1 },
    { category: "Pharma", critical: 1, high: 2, medium: 1, low: 0 },
  ];

  // Mock data
  const mockData: NonSubmitterRecord[] = [
    {
      id: "1",
      industryName: "Defaulter Chemicals Ltd",
      industryId: "IND401",
      industryCategory: "Chemical",
      region: "North Zone",
      returnType: "Monthly",
      missedPeriods: ["Nov 2023", "Dec 2023"],
      currentPeriodDue: "December 2023",
      daysOverdue: 45,
      lastSubmissionDate: "2023-10-15",
      daysSinceLastSubmission: 75,
      complianceHistory: 25,
      riskLevel: "Critical",
      remindersSent: 8,
      lastReminderDate: "2024-01-15",
      contactPerson: "Peter Johnson",
      phone: "+91 9876543219",
      email: "peter@defaulter.com",
      operationalStatus: "Active",
      pastViolations: 15,
      location: "Industrial Area Phase-1",
      escalationLevel: "Level 2",
    },
    {
      id: "2",
      industryName: "Silent Steel Works",
      industryId: "IND402",
      industryCategory: "Steel",
      region: "West Zone",
      returnType: "Quarterly",
      missedPeriods: ["Q3 2023", "Q4 2023"],
      currentPeriodDue: "Q4 2023",
      daysOverdue: 35,
      lastSubmissionDate: "2023-06-30",
      daysSinceLastSubmission: 180,
      complianceHistory: 15,
      riskLevel: "Critical",
      remindersSent: 12,
      lastReminderDate: "2024-01-20",
      contactPerson: "Maria Santos",
      phone: "+91 9876543220",
      email: "maria@silentsteel.com",
      operationalStatus: "Unknown",
      pastViolations: 22,
      location: "Heavy Industrial Zone",
      escalationLevel: "Legal Action",
    },
    {
      id: "3",
      industryName: "Negligent Textiles Pvt Ltd",
      industryId: "IND403",
      industryCategory: "Textile",
      region: "South Zone",
      returnType: "Monthly",
      missedPeriods: ["Dec 2023"],
      currentPeriodDue: "December 2023",
      daysOverdue: 20,
      lastSubmissionDate: "2023-11-14",
      daysSinceLastSubmission: 45,
      complianceHistory: 45,
      riskLevel: "High",
      remindersSent: 4,
      lastReminderDate: "2024-01-10",
      contactPerson: "David Lee",
      phone: "+91 9876543221",
      email: "david@negligent.com",
      operationalStatus: "Active",
      pastViolations: 7,
      location: "Textile Hub Area",
      escalationLevel: "Level 1",
    },
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Critical":
        return "red";
      case "High":
        return "orange";
      case "Medium":
        return "blue";
      case "Low":
        return "green";
      default:
        return "default";
    }
  };

  const getEscalationColor = (level: string) => {
    switch (level) {
      case "None":
        return "green";
      case "Level 1":
        return "blue";
      case "Level 2":
        return "orange";
      case "Legal Action":
        return "red";
      default:
        return "default";
    }
  };


  const getDaysOverdueColor = (days: number) => {
    if (days >= 60) return "#ff4d4f";
    if (days >= 30) return "#faad14";
    if (days >= 15) return "#faad14";
    return "#52c41a";
  };

  const columns: ColumnsType<NonSubmitterRecord> = [
    {
      title: "Industry Details",
      key: "industry",
      render: (_, record) => (
        <div>
          <div className="font-semibold text-blue-600">
            {record.industryName}
          </div>
          <div className="text-sm text-gray-500">ID: {record.industryId}</div>
          <div className="text-sm text-gray-500">{record.location}</div>
          <div className="flex items-center mt-1 space-x-1">
            <Tag color="blue">
              {record.region}
            </Tag>
            <Badge
              status={
                record.operationalStatus === "Active"
                  ? "success"
                  : record.operationalStatus === "Inactive"
                  ? "error"
                  : "default"
              }
              text={record.operationalStatus}
              className="text-xs"
            />
          </div>
        </div>
      ),
      width: 220,
    },
    {
      title: "Return Details",
      key: "returnDetails",
      render: (_, record) => (
        <div>
          <Tag color="purple">{record.returnType}</Tag>
          <div className="text-sm mt-1">Due: {record.currentPeriodDue}</div>
          <div
            className="text-sm font-semibold"
            style={{ color: getDaysOverdueColor(record.daysOverdue) }}
          >
            {record.daysOverdue} days overdue
          </div>
          <div className="text-xs text-gray-500 mt-1">
            Missed: {record.missedPeriods.length} period(s)
          </div>
        </div>
      ),
    },
    {
      title: "Last Submission",
      key: "lastSubmission",
      render: (_, record) => (
        <div>
          {record.lastSubmissionDate ? (
            <>
              <div className="text-sm">
                {dayjs(record.lastSubmissionDate).format("DD MMM YYYY")}
              </div>
              <div className="text-xs text-red-500">
                {record.daysSinceLastSubmission} days ago
              </div>
            </>
          ) : (
            <div className="text-sm text-red-500">Never submitted</div>
          )}
        </div>
      ),
      sorter: (a, b) => a.daysSinceLastSubmission - b.daysSinceLastSubmission,
    },
    {
      title: "Risk & Compliance",
      key: "riskCompliance",
      render: (_, record) => (
        <div>
          <Tag color={getRiskColor(record.riskLevel)} className="mb-1">
            {record.riskLevel} Risk
          </Tag>
          <div className="w-20">
            <Progress
              percent={record.complianceHistory}
              size="small"
              strokeColor={
                record.complianceHistory >= 70
                  ? "#52c41a"
                  : record.complianceHistory >= 40
                  ? "#faad14"
                  : "#ff4d4f"
              }
            />
            <div className="text-xs text-center mt-1">
              {record.complianceHistory}% Historic
            </div>
          </div>
          <div className="text-xs text-red-500 mt-1">
            {record.pastViolations} violations
          </div>
        </div>
      ),
      filters: [
        { text: "Critical", value: "Critical" },
        { text: "High", value: "High" },
        { text: "Medium", value: "Medium" },
        { text: "Low", value: "Low" },
      ],
      onFilter: (value, record) => record.riskLevel === value,
    },
    {
      title: "Industry Category",
      dataIndex: "industryCategory",
      key: "industryCategory",
      filters: [
        { text: "Chemical", value: "Chemical" },
        { text: "Steel", value: "Steel" },
        { text: "Textile", value: "Textile" },
        { text: "Pharmaceutical", value: "Pharmaceutical" },
      ],
      onFilter: (value, record) => record.industryCategory === value,
    },
    {
      title: "Communications",
      key: "communications",
      render: (_, record) => (
        <div>
          <div className="text-sm">
            <Tag color="orange">
              {record.remindersSent} Reminders
            </Tag>
          </div>
          <div className="text-xs text-gray-500 mt-1">
            Last: {dayjs(record.lastReminderDate).format("DD MMM")}
          </div>
          <div className="text-xs mt-1">
            <Tag
              color={getEscalationColor(record.escalationLevel)}
            >
              {record.escalationLevel}
            </Tag>
          </div>
        </div>
      ),
    },
    {
      title: "Contact",
      key: "contact",
      render: (_, record) => (
        <div className="text-sm">
          <div className="font-medium">{record.contactPerson}</div>
          <div className="text-gray-500">{record.phone}</div>
          <div className="text-gray-500 text-xs">{record.email}</div>
        </div>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space direction="vertical" size="small">
          <div>
            <Tooltip title="View Details">
              <Button type="text" icon={<EyeOutlined />} size="small" />
            </Tooltip>
            <Tooltip title="Send Reminder">
              <Button type="text" icon={<SendOutlined />} size="small" />
            </Tooltip>
          </div>
          <div>
            <Tooltip title="Call Industry">
              <Button type="text" icon={<PhoneOutlined />} size="small" />
            </Tooltip>
            <Tooltip title="Escalate">
              <Button
                type="text"
                icon={<WarningOutlined />}
                size="small"
                danger
              />
            </Tooltip>
          </div>
        </Space>
      ),
    },
  ];

  const handleBulkAction = (action: string) => {
    console.log(`Bulk action: ${action} for records:`, selectedRowKeys);
  };

  const bulkActionItems = [
    {
      key: "send-reminders",
      label: "Send Final Notices",
      icon: <SendOutlined />,
    },
    {
      key: "escalate",
      label: "Escalate to Next Level",
      icon: <WarningOutlined />,
    },
    {
      key: "legal-action",
      label: "Initiate Legal Action",
      icon: <StopOutlined />,
    },
    {
      key: "schedule-inspections",
      label: "Schedule Inspections",
      icon: <EyeOutlined />,
    },
    {
      key: "export-selected",
      label: "Export Selected",
      icon: <DownloadOutlined />,
    },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center mb-4">
            <Link href="/admin/reports">
              <Button type="text" icon={<ArrowLeftOutlined />} className="mr-3">
                Back to Reports
              </Button>
            </Link>
            <div>
              <Title level={2} className="mb-1">
                Non-Submitter Report
              </Title>
              <Text className="text-gray-600">
                Identify and track industries that have failed to submit
                mandatory environmental returns
              </Text>
            </div>
          </div>
        </div>

        {/* Critical Alert */}
        <Alert
          message="Immediate Action Required"
          description="31 industries have failed to submit their mandatory returns. 12 are critically overdue (>60 days) and require immediate enforcement action."
          type="error"
          showIcon
          closable
          className="mb-6"
          action={
            <Button size="small" danger>
              View Critical Cases
            </Button>
          }
        />

        {/* Analytics Dashboard */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-red-50 to-pink-50 border border-red-200">
              <Title level={5} className="text-center mb-4 text-red-700">
                Risk Level Distribution
              </Title>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={riskDistributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="count"
                  >
                    {riskDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <RechartsTooltip
                    formatter={(value) => [`${value} Industries`, "Count"]}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200">
              <Title level={5} className="text-center mb-4 text-orange-700">
                Escalation Status
              </Title>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={escalationData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis
                    dataKey="level"
                    fontSize={11}
                    stroke="#666"
                    angle={-45}
                    textAnchor="end"
                    height={60}
                  />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip
                    formatter={(value) => [`${value} Cases`, "Count"]}
                    labelStyle={{ color: "#666" }}
                  />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {escalationData.map((entry, index) => (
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
                Category Risk Breakdown
              </Title>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={categoryBreakdownData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="category" fontSize={11} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip
                    formatter={(value, name) => {
                      const labels = {
                        critical: "Critical",
                        high: "High",
                        medium: "Medium",
                        low: "Low",
                      };
                      return [
                        `${value} Industries`,
                        labels[name as keyof typeof labels] || name,
                      ];
                    }}
                    labelStyle={{ color: "#666" }}
                  />
                  <Legend />
                  <Bar
                    dataKey="critical"
                    stackId="a"
                    fill="#ff4d4f"
                    name="Critical"
                  />
                  <Bar dataKey="high" stackId="a" fill="#fa8c16" name="High" />
                  <Bar
                    dataKey="medium"
                    stackId="a"
                    fill="#faad14"
                    name="Medium"
                  />
                  <Bar
                    dataKey="low"
                    stackId="a"
                    fill="#52c41a"
                    name="Low"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        {/* Statistics Overview */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={12} sm={6}>
            <Card className="bg-gradient-to-br from-red-50 to-red-100 border border-red-200">
              <Statistic
                title={
                  <span className="text-red-700 font-medium">
                    Total Non-Submitters
                  </span>
                }
                value={31}
                valueStyle={{
                  color: "#dc3545",
                  fontSize: "24px",
                  fontWeight: "bold",
                }}
                prefix={<ExclamationCircleOutlined />}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200">
              <Statistic
                title={
                  <span className="text-orange-700 font-medium">
                    Critical Risk
                  </span>
                }
                value={12}
                valueStyle={{
                  color: "#fd7e14",
                  fontSize: "24px",
                  fontWeight: "bold",
                }}
                prefix={<WarningOutlined />}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200">
              <Statistic
                title={
                  <span className="text-purple-700 font-medium">
                    Legal Action Required
                  </span>
                }
                value={8}
                valueStyle={{
                  color: "#6f42c1",
                  fontSize: "24px",
                  fontWeight: "bold",
                }}
                prefix={<StopOutlined />}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border border-yellow-200">
              <Statistic
                title={
                  <span className="text-yellow-700 font-medium">
                    Avg Days Overdue
                  </span>
                }
                value={42}
                suffix="days"
                valueStyle={{
                  color: "#ffc107",
                  fontSize: "24px",
                  fontWeight: "bold",
                }}
                prefix={<CalendarOutlined />}
              />
            </Card>
          </Col>
        </Row>

        {/* Filters */}
        <Card className="mb-6">
          <Row gutter={[16, 16]} align="middle">
            <Col xs={24} sm={5}>
              <Input
                placeholder="Search industries..."
                prefix={<SearchOutlined />}
                value={filters.searchText}
                onChange={(e) =>
                  setFilters({ ...filters, searchText: e.target.value })
                }
              />
            </Col>
            <Col xs={12} sm={3}>
              <Select
                placeholder="Return Type"
                value={filters.returnType}
                onChange={(value) =>
                  setFilters({ ...filters, returnType: value })
                }
                className="w-full"
              >
                <Option value="all">All Types</Option>
                <Option value="Monthly">Monthly</Option>
                <Option value="Quarterly">Quarterly</Option>
                <Option value="Annual">Annual</Option>
              </Select>
            </Col>
            <Col xs={12} sm={3}>
              <Select
                placeholder="Risk Level"
                value={filters.riskLevel}
                onChange={(value) =>
                  setFilters({ ...filters, riskLevel: value })
                }
                className="w-full"
              >
                <Option value="all">All Risk Levels</Option>
                <Option value="Critical">Critical</Option>
                <Option value="High">High</Option>
                <Option value="Medium">Medium</Option>
                <Option value="Low">Low</Option>
              </Select>
            </Col>
            <Col xs={12} sm={3}>
              <Select
                placeholder="Days Overdue"
                value={filters.daysOverdue}
                onChange={(value) =>
                  setFilters({ ...filters, daysOverdue: value })
                }
                className="w-full"
              >
                <Option value="all">All Periods</Option>
                <Option value="15">15+ days</Option>
                <Option value="30">30+ days</Option>
                <Option value="60">60+ days</Option>
              </Select>
            </Col>
            <Col xs={12} sm={3}>
              <Select
                placeholder="Region"
                value={filters.region}
                onChange={(value) => setFilters({ ...filters, region: value })}
                className="w-full"
              >
                <Option value="all">All Regions</Option>
                <Option value="North Zone">North Zone</Option>
                <Option value="South Zone">South Zone</Option>
                <Option value="East Zone">East Zone</Option>
                <Option value="West Zone">West Zone</Option>
              </Select>
            </Col>
            <Col xs={12} sm={4}>
              <Space>
                <Button type="primary" icon={<SearchOutlined />}>
                  Search
                </Button>
                <Button icon={<ReloadOutlined />}>Reset</Button>
              </Space>
            </Col>
          </Row>
        </Card>

        {/* Action Bar */}
        <Card className="mb-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <Text strong>
                {selectedRowKeys.length > 0
                  ? `${selectedRowKeys.length} items selected`
                  : `${mockData.length} total records`}
              </Text>
              {selectedRowKeys.length > 0 && (
                <Dropdown
                  menu={{
                    items: bulkActionItems,
                    onClick: ({ key }) => handleBulkAction(key),
                  }}
                >
                  <Button icon={<FilterOutlined />} danger>
                    Enforcement Actions
                  </Button>
                </Dropdown>
              )}
            </div>
            <Space>
              <Button icon={<DownloadOutlined />}>Export Excel</Button>
              <Button icon={<DownloadOutlined />}>Export PDF</Button>
              <Button
                type="primary"
                icon={<ReloadOutlined />}
                loading={loading}
              >
                Refresh Data
              </Button>
            </Space>
          </div>
        </Card>

        {/* Main Table */}
        <Card>
          <Table
            columns={columns}
            dataSource={mockData}
            rowKey="id"
            loading={loading}
            rowSelection={{
              selectedRowKeys,
              onChange: setSelectedRowKeys,
              selections: [
                Table.SELECTION_ALL,
                Table.SELECTION_INVERT,
                Table.SELECTION_NONE,
              ],
            }}
            pagination={{
              total: mockData.length,
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) =>
                `${range[0]}-${range[1]} of ${total} items`,
            }}
            scroll={{ x: 1500 }}
          />
        </Card>
      </div>
    </div>
  );
};

export default NonSubmitterReportPage;
