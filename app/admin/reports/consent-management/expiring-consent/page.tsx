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
  Progress,
  Tooltip,
  Row,
  Col,
  Statistic,
  Alert,
  Dropdown,
} from "antd";
import {
  ArrowLeftOutlined,
  DownloadOutlined,
  ReloadOutlined,
  SearchOutlined,
  FilterOutlined,
  ExclamationCircleOutlined,
  CalendarOutlined,
  SendOutlined,
  EyeOutlined,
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

interface ExpiringConsentRecord {
  id: string;
  industryName: string;
  industryId: string;
  consentType: string;
  currentExpiryDate: string;
  daysToExpiry: number;
  industryCategory: string;
  riskLevel: "High" | "Medium" | "Low";
  renewalStatus: "Not Started" | "In Progress" | "Submitted" | "Under Review";
  lastRenewalDate: string;
  complianceScore: number;
  contactPerson: string;
  phone: string;
  email: string;
  location: string;
  pastViolations: number;
}

const ExpiringConsentReportPage = () => {
  const [loading] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [filters, setFilters] = useState({
    searchText: "",
    expiryPeriod: "30",
    industryCategory: "all",
    renewalStatus: "all",
    riskLevel: "all",
  });

  // Chart data for visualizations
  const expiryData = [
    { name: "0-15 Days", count: 15, fill: "#ff4d4f" },
    { name: "16-30 Days", count: 17, fill: "#faad14" },
    { name: "31-60 Days", count: 25, fill: "#1890ff" },
    { name: "61-90 Days", count: 12, fill: "#52c41a" },
  ];

  const categoryData = [
    { category: "Chemical", expiring: 18, total: 45 },
    { category: "Textile", expiring: 12, total: 32 },
    { category: "Steel", expiring: 8, total: 28 },
    { category: "Pharma", expiring: 9, total: 25 },
  ];



  // Mock data - in real app, this would come from API
  const mockData: ExpiringConsentRecord[] = [
    {
      id: "1",
      industryName: "ABC Chemicals Ltd",
      industryId: "IND001",
      consentType: "Water Pollution",
      currentExpiryDate: "2024-01-15",
      daysToExpiry: 15,
      industryCategory: "Chemical",
      riskLevel: "High",
      renewalStatus: "Not Started",
      lastRenewalDate: "2022-01-15",
      complianceScore: 65,
      contactPerson: "John Doe",
      phone: "+91 9876543210",
      email: "john.doe@abcchemicals.com",
      location: "Industrial Area Phase-1",
      pastViolations: 3,
    },
    {
      id: "2",
      industryName: "XYZ Textiles Pvt Ltd",
      industryId: "IND002",
      consentType: "Air Pollution",
      currentExpiryDate: "2024-02-28",
      daysToExpiry: 58,
      industryCategory: "Textile",
      riskLevel: "Medium",
      renewalStatus: "In Progress",
      lastRenewalDate: "2021-02-28",
      complianceScore: 78,
      contactPerson: "Jane Smith",
      phone: "+91 9876543211",
      email: "jane.smith@xyztextiles.com",
      location: "Industrial Area Phase-2",
      pastViolations: 1,
    },
    {
      id: "3",
      industryName: "Steel Works Manufacturing",
      industryId: "IND003",
      consentType: "Combined Consent",
      currentExpiryDate: "2024-01-30",
      daysToExpiry: 30,
      industryCategory: "Steel",
      riskLevel: "High",
      renewalStatus: "Submitted",
      lastRenewalDate: "2020-01-30",
      complianceScore: 45,
      contactPerson: "Robert Johnson",
      phone: "+91 9876543212",
      email: "robert@steelworks.com",
      location: "Heavy Industrial Zone",
      pastViolations: 8,
    },
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "High":
        return "red";
      case "Medium":
        return "orange";
      case "Low":
        return "green";
      default:
        return "default";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Not Started":
        return "red";
      case "In Progress":
        return "blue";
      case "Submitted":
        return "orange";
      case "Under Review":
        return "purple";
      default:
        return "default";
    }
  };

  const getDaysToExpiryColor = (days: number) => {
    if (days <= 15) return "#ff4d4f";
    if (days <= 30) return "#faad14";
    return "#52c41a";
  };

  const columns: ColumnsType<ExpiringConsentRecord> = [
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
        </div>
      ),
      width: 200,
    },
    {
      title: "Consent Type",
      dataIndex: "consentType",
      key: "consentType",
      render: (type) => <Tag color="blue">{type}</Tag>,
    },
    {
      title: "Expiry Date",
      key: "expiry",
      render: (_, record) => (
        <div>
          <div className="font-medium">
            {dayjs(record.currentExpiryDate).format("DD MMM YYYY")}
          </div>
          <div
            className="text-sm font-semibold"
            style={{ color: getDaysToExpiryColor(record.daysToExpiry) }}
          >
            {record.daysToExpiry} days left
          </div>
        </div>
      ),
      sorter: (a, b) => a.daysToExpiry - b.daysToExpiry,
    },
    {
      title: "Industry Category",
      dataIndex: "industryCategory",
      key: "industryCategory",
      filters: [
        { text: "Chemical", value: "Chemical" },
        { text: "Textile", value: "Textile" },
        { text: "Steel", value: "Steel" },
        { text: "Pharmaceutical", value: "Pharmaceutical" },
      ],
      onFilter: (value, record) => record.industryCategory === value,
    },
    {
      title: "Risk Level",
      dataIndex: "riskLevel",
      key: "riskLevel",
      render: (risk) => <Tag color={getRiskColor(risk)}>{risk}</Tag>,
      filters: [
        { text: "High", value: "High" },
        { text: "Medium", value: "Medium" },
        { text: "Low", value: "Low" },
      ],
      onFilter: (value, record) => record.riskLevel === value,
    },
    {
      title: "Renewal Status",
      dataIndex: "renewalStatus",
      key: "renewalStatus",
      render: (status) => <Tag color={getStatusColor(status)}>{status}</Tag>,
    },
    {
      title: "Compliance Score",
      key: "complianceScore",
      render: (_, record) => (
        <div className="w-20">
          <Progress
            percent={record.complianceScore}
            size="small"
            strokeColor={
              record.complianceScore >= 70
                ? "#52c41a"
                : record.complianceScore >= 50
                ? "#faad14"
                : "#ff4d4f"
            }
          />
          <div className="text-xs text-center mt-1">
            {record.complianceScore}%
          </div>
        </div>
      ),
      sorter: (a, b) => a.complianceScore - b.complianceScore,
    },
    {
      title: "Contact",
      key: "contact",
      render: (record) => (
        <div className="text-sm">
          <div>{record.contactPerson}</div>
          <div className="text-gray-500">{record.phone}</div>
        </div>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: () => (
        <Space>
          <Tooltip title="View Details">
            <Button type="text" icon={<EyeOutlined />} size="small" />
          </Tooltip>
          <Tooltip title="Send Reminder">
            <Button type="text" icon={<SendOutlined />} size="small" />
          </Tooltip>
        </Space>
      ),
    },
  ];

  const handleBulkAction = (action: string) => {
    console.log(`Bulk action: ${action} for records:`, selectedRowKeys);
    // Implement bulk actions
  };

  const bulkActionItems = [
    {
      key: "send-reminders",
      label: "Send Renewal Reminders",
      icon: <SendOutlined />,
    },
    {
      key: "generate-notices",
      label: "Generate Legal Notices",
      icon: <ExclamationCircleOutlined />,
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
                Expiring Consent Report
              </Title>
              <Text className="text-gray-600">
                Track consents due for expiry and monitor renewal status to
                prevent unauthorized operations
              </Text>
            </div>
          </div>
        </div>

        {/* Alert for Critical Items */}
        <Alert
          message="Urgent Action Required"
          description="15 consents are expiring within the next 15 days. Immediate follow-up recommended."
          type="error"
          showIcon
          closable
          className="mb-6"
        />

        {/* Analytics Dashboard */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} md={12}>
            <Card className="h-full bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200">
              <Title level={5} className="text-center mb-4 text-orange-700">
                Expiry Timeline Distribution
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={expiryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={100}
                    paddingAngle={3}
                    dataKey="count"
                  >
                    {expiryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <RechartsTooltip
                    formatter={(value, name) => [
                      `${value} Consents`, 
                      name === 'count' ? 'Total' : name
                    ]}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={12}>
            <Card className="h-full bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200">
              <Title level={5} className="text-center mb-4 text-blue-700">
                Category-wise Expiring Consents
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart
                  data={categoryData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="category" fontSize={12} stroke="#666" />
                  <YAxis fontSize={12} stroke="#666" />
                  <RechartsTooltip
                    formatter={(value, name) => [
                      `${value} Industries`,
                      name === "expiring" ? "Expiring" : "Total",
                    ]}
                    labelStyle={{ color: "#666" }}
                  />
                  <Legend />
                  <Bar
                    dataKey="total"
                    fill="#e6f7ff"
                    name="Total"
                    radius={[2, 2, 0, 0]}
                  />
                  <Bar
                    dataKey="expiring"
                    fill="#1890ff"
                    name="Expiring"
                    radius={[2, 2, 0, 0]}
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
                    Expiring in 15 Days
                  </span>
                }
                value={15}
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
                    Expiring in 30 Days
                  </span>
                }
                value={32}
                valueStyle={{
                  color: "#fd7e14",
                  fontSize: "24px",
                  fontWeight: "bold",
                }}
                prefix={<CalendarOutlined />}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border border-yellow-200">
              <Statistic
                title={
                  <span className="text-yellow-700 font-medium">
                    High Risk Industries
                  </span>
                }
                value={18}
                valueStyle={{
                  color: "#ffc107",
                  fontSize: "24px",
                  fontWeight: "bold",
                }}
                prefix={<ExclamationCircleOutlined />}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200">
              <Statistic
                title={
                  <span className="text-blue-700 font-medium">
                    Renewals Not Started
                  </span>
                }
                value={23}
                valueStyle={{
                  color: "#0d6efd",
                  fontSize: "24px",
                  fontWeight: "bold",
                }}
                prefix={<ExclamationCircleOutlined />}
              />
            </Card>
          </Col>
        </Row>

        {/* Filters */}
        <Card className="mb-6">
          <Row gutter={[16, 16]} align="middle">
            <Col xs={24} sm={6}>
              <Input
                placeholder="Search industries..."
                prefix={<SearchOutlined />}
                value={filters.searchText}
                onChange={(e) =>
                  setFilters({ ...filters, searchText: e.target.value })
                }
              />
            </Col>
            <Col xs={12} sm={4}>
              <Select
                placeholder="Expiry Period"
                value={filters.expiryPeriod}
                onChange={(value) =>
                  setFilters({ ...filters, expiryPeriod: value })
                }
                className="w-full"
              >
                <Option value="15">Next 15 Days</Option>
                <Option value="30">Next 30 Days</Option>
                <Option value="60">Next 60 Days</Option>
                <Option value="90">Next 90 Days</Option>
              </Select>
            </Col>
            <Col xs={12} sm={4}>
              <Select
                placeholder="Category"
                value={filters.industryCategory}
                onChange={(value) =>
                  setFilters({ ...filters, industryCategory: value })
                }
                className="w-full"
              >
                <Option value="all">All Categories</Option>
                <Option value="Chemical">Chemical</Option>
                <Option value="Textile">Textile</Option>
                <Option value="Steel">Steel</Option>
              </Select>
            </Col>
            <Col xs={12} sm={4}>
              <Select
                placeholder="Renewal Status"
                value={filters.renewalStatus}
                onChange={(value) =>
                  setFilters({ ...filters, renewalStatus: value })
                }
                className="w-full"
              >
                <Option value="all">All Status</Option>
                <Option value="Not Started">Not Started</Option>
                <Option value="In Progress">In Progress</Option>
                <Option value="Submitted">Submitted</Option>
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
                <Option value="High">High</Option>
                <Option value="Medium">Medium</Option>
                <Option value="Low">Low</Option>
              </Select>
            </Col>
            <Col xs={12} sm={3}>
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
                  <Button icon={<FilterOutlined />}>Bulk Actions</Button>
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
            scroll={{ x: 1200 }}
          />
        </Card>
      </div>
    </div>
  );
};

export default ExpiringConsentReportPage;
