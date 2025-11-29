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
  DatePicker,
  Badge,
} from "antd";
import {
  ArrowLeftOutlined,
  DownloadOutlined,
  ReloadOutlined,
  EyeOutlined,
  MessageOutlined,
  ClockCircleOutlined,
  GlobalOutlined,
  HeatMapOutlined,
  AlertOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import type { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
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

dayjs.extend(relativeTime);

const { Title, Text } = Typography;
const { Option } = Select;
const { Search } = Input;
const { RangePicker } = DatePicker;

// Mock data for complaint hotspots
const complaintHotspotData = [
  {
    key: "1",
    location: "Industrial Area A - Zone 3",
    coordinates: { lat: 23.0225, lng: 72.5714 },
    complaintCount: 45,
    timeframe: "Last 30 days",
    severity: "High",
    complaintTypes: ["Air Pollution", "Noise", "Odor"],
    nearbyIndustries: ["ABC Chemicals", "Steel Works Ltd.", "Paint Manufacturing"],
    responseRate: 65,
    resolutionRate: 35,
    avgResponseTime: "4.2 hours",
    recentComplaint: "2024-11-20T14:30:00",
    trending: "Increasing",
    riskScore: 85,
    actionRequired: "Immediate Inspection",
  },
  {
    key: "2",
    location: "Residential Complex - Sector 12",
    coordinates: { lat: 23.0456, lng: 72.6142 },
    complaintCount: 28,
    timeframe: "Last 30 days",
    severity: "Medium",
    complaintTypes: ["Water Quality", "Air Pollution"],
    nearbyIndustries: ["Textile Hub", "Chemical Processing"],
    responseRate: 78,
    resolutionRate: 58,
    avgResponseTime: "6.8 hours",
    recentComplaint: "2024-11-19T09:15:00",
    trending: "Stable",
    riskScore: 62,
    actionRequired: "Regular Monitoring",
  },
];

// Chart data
const complaintHotspots = [
  { x: 23.022, y: 72.571, complaints: 45, location: "Industrial Area A" },
  { x: 23.045, y: 72.614, complaints: 28, location: "Sector 12" },
  { x: 23.019, y: 72.588, complaints: 38, location: "Industrial Zone B" },
  { x: 23.067, y: 72.622, complaints: 22, location: "Residential Area" },
  { x: 23.033, y: 72.598, complaints: 31, location: "Commercial District" },
];

const complaintTypeDistribution = [
  { type: "Air Pollution", count: 156, fill: "#f5222d" },
  { type: "Water Quality", count: 123, fill: "#1890ff" },
  { type: "Noise Pollution", count: 89, fill: "#fa8c16" },
  { type: "Odor Issues", count: 67, fill: "#722ed1" },
  { type: "Waste Disposal", count: 45, fill: "#52c41a" },
];

const timelineData = [
  { hour: "00", complaints: 2 },
  { hour: "06", complaints: 8 },
  { hour: "08", complaints: 25 },
  { hour: "12", complaints: 35 },
  { hour: "16", complaints: 42 },
  { hour: "18", complaints: 38 },
  { hour: "22", complaints: 15 },
];

export default function ComplaintHotspotPage() {
  const [timeRange, setTimeRange] = useState<string>("30days");
  const [filterSeverity, setFilterSeverity] = useState<string>("all");
  const [searchText, setSearchText] = useState<string>("");

  const columns: ColumnsType<typeof complaintHotspotData[0]> = [
    {
      title: "Hotspot Location",
      key: "location",
      width: 200,
      render: (_, record) => (
        <div>
          <div className="font-medium text-gray-900">{record.location}</div>
          <div className="text-xs text-gray-400 mt-1">
            {record.coordinates.lat.toFixed(4)}, {record.coordinates.lng.toFixed(4)}
          </div>
          <div className="flex items-center gap-1 mt-2">
            <MessageOutlined className="text-blue-500" />
            <span className="font-bold text-lg">{record.complaintCount}</span>
            <span className="text-xs text-gray-500">complaints</span>
          </div>
          <div className="text-xs text-gray-600">{record.timeframe}</div>
        </div>
      ),
    },
    {
      title: "Complaint Analysis",
      key: "complaintAnalysis",
      width: 200,
      render: (_, record) => (
        <div>
          <div className="mb-2">
            <Tag color={record.severity.toLowerCase() === 'high' ? 'red' : 'orange'}>
              {record.severity} Severity
            </Tag>
          </div>
          <div className="space-y-1">
            <div className="text-xs font-medium">Common Issues:</div>
            <div className="flex flex-wrap gap-1">
              {record.complaintTypes.slice(0, 2).map((type) => (
                <Tag key={type}  color="blue">
                  {type}
                </Tag>
              ))}
              {record.complaintTypes.length > 2 && (
                <Tag color="gray">+{record.complaintTypes.length - 2}</Tag>
              )}
            </div>
          </div>
          <div className="mt-2 text-xs">
            <div className="flex items-center gap-1">
              <ClockCircleOutlined className="text-orange-500" />
              <span>Recent: {dayjs(record.recentComplaint).fromNow()}</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Response Metrics",
      key: "responseMetrics",
      width: 150,
      render: (_, record) => (
        <div className="space-y-2">
          <div>
            <div className="text-xs text-gray-600">Response Rate:</div>
            <div className="flex items-center gap-1">
              <div className={`w-3 h-3 rounded-full ${record.responseRate > 70 ? 'bg-green-500' : 'bg-orange-500'}`}></div>
              <span className="font-medium">{record.responseRate}%</span>
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-600">Resolution:</div>
            <div className="flex items-center gap-1">
              <div className={`w-3 h-3 rounded-full ${record.resolutionRate > 50 ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <span className="font-medium">{record.resolutionRate}%</span>
            </div>
          </div>
          <div className="text-xs">
            Avg Response: <span className="font-medium">{record.avgResponseTime}</span>
          </div>
        </div>
      ),
    },
    {
      title: "Nearby Industries",
      key: "nearbyIndustries",
      width: 180,
      render: (_, record) => (
        <div>
          <div className="space-y-1">
            {record.nearbyIndustries.slice(0, 2).map((industry, idx) => (
              <div key={idx} className="text-xs p-1 bg-gray-50 rounded">
                {industry}
              </div>
            ))}
            {record.nearbyIndustries.length > 2 && (
              <div className="text-xs text-blue-600 cursor-pointer">
                +{record.nearbyIndustries.length - 2} more industries
              </div>
            )}
          </div>
          <div className="mt-2">
            <div className="text-xs text-gray-600 mb-1">Trend:</div>
            <Tag color={record.trending === 'Increasing' ? 'red' : 'green'}>
              {record.trending}
            </Tag>
          </div>
        </div>
      ),
    },
    {
      title: "Risk & Action",
      key: "riskAction",
      width: 120,
      render: (_, record) => (
        <div className="text-center">
          <div className="mb-2">
            <Badge 
              count={record.riskScore}
              style={{ backgroundColor: record.riskScore > 80 ? '#f5222d' : '#fa8c16' }}
            />
          </div>
          <div className="text-xs font-medium text-blue-600 mb-2">
            {record.actionRequired}
          </div>
          <Space direction="vertical" size="small">
            <Button size="small" icon={<EyeOutlined />} />
            <Button size="small" icon={<GlobalOutlined />} type="primary" />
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
                Complaint Hotspot Mapping
              </Title>
              <Text className="text-gray-600">
                Geographic analysis of pollution complaint patterns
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
                title="Total Complaints"
                value={480}
                valueStyle={{ color: '#f5222d', fontSize: '28px' }}
                prefix={<MessageOutlined />}
              />
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-orange-50 to-yellow-50">
              <Statistic
                title="Active Hotspots"
                value={12}
                valueStyle={{ color: '#fa8c16', fontSize: '28px' }}
                prefix={<HeatMapOutlined />}
              />
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-purple-50 to-indigo-50">
              <Statistic
                title="High Priority"
                value={5}
                valueStyle={{ color: '#722ed1', fontSize: '28px' }}
                prefix={<AlertOutlined />}
              />
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-blue-50 to-cyan-50">
              <Statistic
                title="Avg Response Time"
                value={5.2}
                suffix="hrs"
                valueStyle={{ color: '#1890ff', fontSize: '28px' }}
                prefix={<ClockCircleOutlined />}
              />
            </Card>
          </Col>
        </Row>

        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} lg={12}>
            <Card>
              <Title level={5} className="text-center mb-4">Complaint Hotspot Distribution</Title>
              <ResponsiveContainer width="100%" height={300}>
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" dataKey="x" domain={[23.01, 23.08]} />
                  <YAxis type="number" dataKey="y" domain={[72.55, 72.65]} />
                  <RechartsTooltip 
                    formatter={(value, name, props) => [
                      name === 'complaints' ? `${value} complaints` : value,
                      props.payload.location
                    ]}
                  />
                  <Scatter data={complaintHotspots} fill="#f5222d" />
                </ScatterChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} lg={12}>
            <Card>
              <Title level={5} className="text-center mb-4">Complaint Type Distribution</Title>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={complaintTypeDistribution}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="count"
                  >
                    {complaintTypeDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <RechartsTooltip formatter={(value, name) => [value, name === 'count' ? 'Complaints' : name]} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        <Row gutter={[16, 16]} className="mb-6">
          <Col span={24}>
            <Card>
              <Title level={5} className="text-center mb-4">Complaint Timeline (24 Hours)</Title>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={timelineData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" />
                  <YAxis />
                  <RechartsTooltip formatter={(value) => [`${value} complaints`, 'Count']} />
                  <Line type="monotone" dataKey="complaints" stroke="#1890ff" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        <Card className="mb-6">
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={6}>
              <Search
                placeholder="Search locations..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </Col>
            <Col xs={24} sm={6}>
              <Select
                style={{ width: "100%" }}
                placeholder="Time Range"
                value={timeRange}
                onChange={setTimeRange}
              >
                <Option value="7days">Last 7 Days</Option>
                <Option value="30days">Last 30 Days</Option>
                <Option value="90days">Last 90 Days</Option>
                <Option value="1year">Last Year</Option>
              </Select>
            </Col>
            <Col xs={24} sm={6}>
              <Select
                style={{ width: "100%" }}
                placeholder="Severity Level"
                value={filterSeverity}
                onChange={setFilterSeverity}
              >
                <Option value="all">All Severities</Option>
                <Option value="high">High</Option>
                <Option value="medium">Medium</Option>
                <Option value="low">Low</Option>
              </Select>
            </Col>
            <Col xs={24} sm={6}>
              <RangePicker style={{ width: "100%" }} />
            </Col>
          </Row>
        </Card>

        <Card>
          <Table
            columns={columns}
            dataSource={complaintHotspotData}
            pagination={{ pageSize: 10 }}
            scroll={{ x: 1200 }}
          />
        </Card>
      </div>
    </div>
  );
}