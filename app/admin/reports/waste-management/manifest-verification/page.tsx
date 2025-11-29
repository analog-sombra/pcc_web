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
  FileTextOutlined,
  WarningOutlined,
  ExclamationCircleOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  EyeOutlined,
  AlertOutlined,
  CopyOutlined,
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

// Mock data for manifest verification
const manifestVerificationData = [
  {
    key: "1",
    manifestId: "MAN2024001",
    industryId: "IND001",
    industryName: "ABC Chemicals Ltd.",
    wasteType: "Chemical Sludge",
    quantity: 25.5,
    generationDate: "2024-11-15",
    transportDate: "2024-11-18",
    recyclerName: "Green Recycling Pvt Ltd",
    recyclerLicense: "REC-2024-001",
    status: "Complete",
    issues: [],
    completenessScore: 100,
    consistencyScore: 95,
    officer: "Dr. Rajesh Kumar",
    lastVerified: "2024-11-20",
    flagged: false,
  },
  {
    key: "2",
    manifestId: "MAN2024002",
    industryId: "IND002",
    industryName: "Steel Works Pvt Ltd",
    wasteType: "Heavy Metal Sludge",
    quantity: 45.8,
    generationDate: "2024-11-10",
    transportDate: null,
    recyclerName: "EcoWaste Solutions",
    recyclerLicense: "REC-2024-005",
    status: "Incomplete",
    issues: ["Missing transport date", "Unsigned by transporter"],
    completenessScore: 75,
    consistencyScore: 80,
    officer: "Ms. Priya Singh",
    lastVerified: "2024-11-22",
    flagged: true,
  },
  {
    key: "3",
    manifestId: "MAN2024003",
    industryId: "IND003",
    industryName: "Pharma Corp Ltd",
    wasteType: "Pharmaceutical Waste",
    quantity: 15.2,
    generationDate: "2024-11-12",
    transportDate: "2024-11-13",
    recyclerName: "BioCycle Industries",
    recyclerLicense: "REC-2024-003",
    status: "Duplicate Entry",
    issues: ["Duplicate manifest ID found", "Cross-reference mismatch"],
    completenessScore: 90,
    consistencyScore: 45,
    officer: "Dr. Vikram Patel",
    lastVerified: "2024-11-21",
    flagged: true,
  },
  {
    key: "4",
    manifestId: "MAN2024004",
    industryId: "IND004",
    industryName: "Textile Manufacturing",
    wasteType: "Dye Sludge",
    quantity: 38.7,
    generationDate: "2024-11-08",
    transportDate: "2024-11-11",
    recyclerName: "Clean Earth Recycling",
    recyclerLicense: "REC-2024-007",
    status: "Suspicious",
    issues: ["Quantity alteration detected", "Timeline inconsistency"],
    completenessScore: 85,
    consistencyScore: 35,
    officer: "Mr. Ravi Agarwal",
    lastVerified: "2024-11-19",
    flagged: true,
  },
];

// Chart data
const statusDistributionData = [
  { status: "Complete", count: 156, fill: "#52c41a" },
  { status: "Incomplete", count: 45, fill: "#fa8c16" },
  { status: "Duplicate Entry", count: 12, fill: "#fadb14" },
  { status: "Suspicious", count: 18, fill: "#f5222d" },
  { status: "Under Review", count: 28, fill: "#1890ff" },
];

const issueTypeData = [
  { issue: "Missing Information", count: 35, fill: "#fa8c16" },
  { issue: "Duplicate Entries", count: 22, fill: "#fadb14" },
  { issue: "Quantity Alterations", count: 18, fill: "#f5222d" },
  { issue: "Timeline Issues", count: 25, fill: "#1890ff" },
  { issue: "Signature Problems", count: 15, fill: "#722ed1" },
];

const completenessScoreData = [
  { month: "Jul", avgScore: 85.2 },
  { month: "Aug", avgScore: 87.1 },
  { month: "Sep", avgScore: 83.8 },
  { month: "Oct", avgScore: 86.5 },
  { month: "Nov", avgScore: 88.3 },
];

const recyclerComplianceData = [
  { recycler: "Green Recycling", manifests: 45, issues: 3, compliance: 93.3 },
  { recycler: "EcoWaste Solutions", manifests: 38, issues: 8, compliance: 78.9 },
  { recycler: "BioCycle Industries", manifests: 32, issues: 2, compliance: 93.8 },
  { recycler: "Clean Earth", manifests: 28, issues: 12, compliance: 57.1 },
  { recycler: "Green Earth Recycling", manifests: 25, issues: 1, compliance: 96.0 },
];

export default function ManifestVerificationPage() {
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterFlagged, setFilterFlagged] = useState<string>("all");
  const [searchText, setSearchText] = useState<string>("");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Complete": return "green";
      case "Incomplete": return "orange";
      case "Duplicate Entry": return "yellow";
      case "Suspicious": return "red";
      case "Under Review": return "blue";
      default: return "default";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Complete": return <CheckCircleOutlined />;
      case "Incomplete": return <ExclamationCircleOutlined />;
      case "Duplicate Entry": return <CopyOutlined />;
      case "Suspicious": return <CloseCircleOutlined />;
      case "Under Review": return <FileTextOutlined />;
      default: return null;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return "#52c41a";
    if (score >= 80) return "#fadb14";
    if (score >= 70) return "#fa8c16";
    return "#f5222d";
  };

  const filteredData = manifestVerificationData.filter(item => {
    const matchesStatus = filterStatus === "all" || item.status === filterStatus;
    const matchesFlagged = filterFlagged === "all" || 
      (filterFlagged === "flagged" ? item.flagged : !item.flagged);
    const matchesSearch = searchText === "" || 
      item.manifestId.toLowerCase().includes(searchText.toLowerCase()) ||
      item.industryName.toLowerCase().includes(searchText.toLowerCase()) ||
      item.recyclerName.toLowerCase().includes(searchText.toLowerCase());
    
    return matchesStatus && matchesFlagged && matchesSearch;
  });

  const columns: ColumnsType<typeof manifestVerificationData[0]> = [
    {
      title: "Manifest Details",
      key: "manifestDetails",
      width: 200,
      render: (_, record) => (
        <div>
          <div className="font-medium text-gray-900">{record.manifestId}</div>
          <div className="text-sm text-gray-600">{record.industryName}</div>
          <div className="text-xs text-gray-500">{record.industryId}</div>
          <div className="text-sm font-medium text-blue-600 mt-1">{record.wasteType}</div>
          <div className="text-xs text-gray-500">
            Quantity: {record.quantity} MT
          </div>
        </div>
      ),
    },
    {
      title: "Timeline",
      key: "timeline",
      width: 150,
      render: (_, record) => (
        <div>
          <div className="text-sm">
            <span className="text-gray-600">Generated: </span>
            <span>{dayjs(record.generationDate).format("DD MMM")}</span>
          </div>
          {record.transportDate ? (
            <div className="text-sm">
              <span className="text-gray-600">Transported: </span>
              <span>{dayjs(record.transportDate).format("DD MMM")}</span>
            </div>
          ) : (
            <div className="text-sm text-red-600">Transport: Pending</div>
          )}
          <div className="text-xs text-gray-500 mt-1">
            Verified: {dayjs(record.lastVerified).format("DD MMM")}
          </div>
        </div>
      ),
    },
    {
      title: "Status & Issues",
      key: "statusIssues",
      width: 180,
      render: (_, record) => (
        <div>
          <div className="flex items-center gap-2 mb-2">
            {record.flagged && <AlertOutlined className="text-red-500" />}
            {getStatusIcon(record.status)}
            <Tag color={getStatusColor(record.status)}>{record.status}</Tag>
          </div>
          {record.issues.length > 0 ? (
            <div>
              <div className="text-xs text-red-600 font-medium mb-1">
                Issues ({record.issues.length}):
              </div>
              {record.issues.map((issue, idx) => (
                <div key={idx} className="text-xs text-gray-600">
                  • {issue}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-xs text-green-600">No issues found</div>
          )}
        </div>
      ),
    },
    {
      title: "Verification Scores",
      key: "scores",
      width: 180,
      render: (_, record) => (
        <div>
          <div className="mb-3">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-gray-600">Completeness:</span>
              <span className="font-medium">{record.completenessScore}%</span>
            </div>
            <Progress
              percent={record.completenessScore}
              size="small"
              strokeColor={getScoreColor(record.completenessScore)}
              showInfo={false}
            />
          </div>
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-gray-600">Consistency:</span>
              <span className="font-medium">{record.consistencyScore}%</span>
            </div>
            <Progress
              percent={record.consistencyScore}
              size="small"
              strokeColor={getScoreColor(record.consistencyScore)}
              showInfo={false}
            />
          </div>
        </div>
      ),
    },
    {
      title: "Recycler Information",
      key: "recyclerInfo",
      width: 200,
      render: (_, record) => (
        <div>
          <div className="font-medium text-gray-900">{record.recyclerName}</div>
          <div className="text-sm text-gray-600">{record.recyclerLicense}</div>
          <div className="text-xs text-gray-500 mt-1">
            Verification Officer: {record.officer}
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
          <Tooltip title="View Manifest">
            <Button size="small" icon={<EyeOutlined />} />
          </Tooltip>
          <Tooltip title="Download Copy">
            <Button size="small" icon={<DownloadOutlined />} />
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
                Manifest Verification & Completion Report
              </Title>
              <Text className="text-gray-600">
                Check manifest completeness and consistency, flag missing or altered entries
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
                title="Complete Manifests"
                value={156}
                valueStyle={{ color: '#52c41a', fontSize: '28px' }}
                prefix={<CheckCircleOutlined />}
              />
              <div className="text-xs text-green-600 mt-2">Properly documented</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-red-50 to-pink-50 border border-red-200">
              <Statistic
                title="Flagged Issues"
                value={48}
                valueStyle={{ color: '#f5222d', fontSize: '28px' }}
                prefix={<AlertOutlined />}
              />
              <div className="text-xs text-red-600 mt-2">Require attention</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200">
              <Statistic
                title="Avg Completeness"
                value={88.3}
                precision={1}
                suffix="%"
                valueStyle={{ color: '#1890ff', fontSize: '28px' }}
                prefix={<FileTextOutlined />}
              />
              <div className="text-xs text-blue-600 mt-2">Document quality score</div>
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200">
              <Statistic
                title="Under Review"
                value={28}
                valueStyle={{ color: '#fa8c16', fontSize: '28px' }}
                prefix={<ExclamationCircleOutlined />}
              />
              <div className="text-xs text-orange-600 mt-2">Pending verification</div>
            </Card>
          </Col>
        </Row>

        {/* Charts Row */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
              <Title level={5} className="text-center mb-4 text-blue-700">
                Manifest Status Distribution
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
                  <RechartsTooltip formatter={(value) => [`${value} Manifests`, "Count"]} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200">
              <Title level={5} className="text-center mb-4 text-orange-700">
                Common Issues
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={issueTypeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="issue" 
                    fontSize={10} 
                    stroke="#666" 
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip formatter={(value) => [`${value} Cases`, "Count"]} />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {issueTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="h-full bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <Title level={5} className="text-center mb-4 text-green-700">
                Monthly Completeness Trend
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={completenessScoreData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" fontSize={12} stroke="#666" />
                  <YAxis fontSize={11} stroke="#666" />
                  <RechartsTooltip formatter={(value) => [`${value}%`, "Avg Score"]} />
                  <Line 
                    type="monotone" 
                    dataKey="avgScore" 
                    stroke="#52c41a" 
                    strokeWidth={3}
                    dot={{ fill: '#52c41a', strokeWidth: 2, r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        {/* Recycler Compliance */}
        <Row className="mb-6">
          <Col span={24}>
            <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200">
              <Title level={5} className="text-center mb-4 text-purple-700">
                Recycler Manifest Compliance
              </Title>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={recyclerComplianceData}>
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
                      name === 'compliance' ? `${value}%` : value,
                      name === 'compliance' ? 'Compliance Rate' : 
                      name === 'manifests' ? 'Manifests Processed' : 'Issues Found'
                    ]}
                  />
                  <Legend />
                  <Bar dataKey="manifests" fill="#722ed1" name="Manifests" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="compliance" fill="#52c41a" name="Compliance %" radius={[2, 2, 0, 0]} />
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
                placeholder="Search manifests..."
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
                <Option value="Complete">Complete</Option>
                <Option value="Incomplete">Incomplete</Option>
                <Option value="Duplicate Entry">Duplicate Entry</Option>
                <Option value="Suspicious">Suspicious</Option>
                <Option value="Under Review">Under Review</Option>
              </Select>
            </Col>
            <Col xs={24} sm={8}>
              <Select
                style={{ width: "100%" }}
                placeholder="Filter by Flag Status"
                value={filterFlagged}
                onChange={setFilterFlagged}
              >
                <Option value="all">All Items</Option>
                <Option value="flagged">Flagged Only</Option>
                <Option value="normal">Normal Only</Option>
              </Select>
            </Col>
          </Row>
        </Card>

        {/* Results Summary */}
        <Alert
          message={`Showing ${filteredData.length} of ${manifestVerificationData.length} manifest verification reports`}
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
                `${range[0]}-${range[1]} of ${total} manifests`,
            }}
            scroll={{ x: 1300 }}
            className="manifest-verification-table"
          />
        </Card>
      </div>
    </div>
  );
}