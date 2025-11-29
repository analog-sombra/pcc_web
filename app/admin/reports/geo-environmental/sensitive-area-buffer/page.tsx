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
  Slider,
  Switch,
  Badge,
  Alert,
} from "antd";
import {
  ArrowLeftOutlined,
  DownloadOutlined,
  ReloadOutlined,
  WarningOutlined,
  EyeOutlined,
  SafetyOutlined,
  HomeOutlined,
  BankOutlined,
  MedicineBoxOutlined,
  RadiusUprightOutlined,
  IeOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import type { ColumnsType } from "antd/es/table";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";

const { Title, Text } = Typography;
const { Option } = Select;
const { Search } = Input;

// Mock data for sensitive areas buffer analysis
const sensitiveAreasData = [
  {
    key: "1",
    areaName: "City General Hospital",
    areaType: "Healthcare",
    location: "Central District",
    coordinates: { lat: 23.0301, lng: 72.5797 },
    bufferRadius: 500,
    nearbyIndustries: 8,
    criticalIndustries: 3,
    avgDistance: 320,
    riskLevel: "High",
    pollutionIndex: 165,
    affectedCapacity: 1200,
    protectionStatus: "Inadequate",
    violations: 5,
    lastInspection: "2024-11-15",
    actionRequired: "Buffer Enforcement",
  },
  {
    key: "2",
    areaName: "Greenfield School Complex",
    areaType: "Educational",
    location: "Residential Area",
    coordinates: { lat: 23.0425, lng: 72.5934 },
    bufferRadius: 300,
    nearbyIndustries: 4,
    criticalIndustries: 1,
    avgDistance: 450,
    riskLevel: "Medium",
    pollutionIndex: 125,
    affectedCapacity: 2500,
    protectionStatus: "Adequate",
    violations: 1,
    lastInspection: "2024-11-10",
    actionRequired: "Monitoring",
  },
];

// Chart data
const bufferViolationData = [
  { distance: "0-100m", violations: 12, fill: "#f5222d" },
  { distance: "100-200m", violations: 8, fill: "#fa8c16" },
  { distance: "200-300m", violations: 5, fill: "#fadb14" },
  { distance: "300-500m", violations: 3, fill: "#52c41a" },
  { distance: "500m+", violations: 1, fill: "#1890ff" },
];

const areaTypeRisk = [
  { subject: "Healthcare", A: 120, B: 85, fullMark: 150 },
  { subject: "Educational", A: 98, B: 130, fullMark: 150 },
  { subject: "Residential", A: 86, B: 110, fullMark: 150 },
  { subject: "Religious", A: 75, B: 90, fullMark: 150 },
  { subject: "Recreational", A: 65, B: 95, fullMark: 150 },
];

const monthlyTrend = [
  { month: "May", violations: 15, inspections: 25 },
  { month: "Jun", violations: 18, inspections: 30 },
  { month: "Jul", violations: 12, inspections: 28 },
  { month: "Aug", violations: 20, inspections: 32 },
  { month: "Sep", violations: 16, inspections: 29 },
  { month: "Oct", violations: 14, inspections: 35 },
];

export default function SensitiveAreaBufferPage() {
  const [bufferRadius, setBufferRadius] = useState<number>(500);
  const [showAll, setShowAll] = useState<boolean>(false);
  const [filterArea, setFilterArea] = useState<string>("all");
  const [filterRisk, setFilterRisk] = useState<string>("all");

  const columns: ColumnsType<(typeof sensitiveAreasData)[0]> = [
    {
      title: "Sensitive Area Details",
      key: "areaDetails",
      width: 220,
      render: (_, record) => (
        <div>
          <div className="font-medium text-gray-900">{record.areaName}</div>
          <div className="flex items-center gap-1 mt-1">
            {record.areaType === "Healthcare" && (
              <MedicineBoxOutlined className="text-red-500" />
            )}
            {record.areaType === "Educational" && (
              <BankOutlined className="text-blue-500" />
            )}
            {record.areaType === "Residential" && (
              <HomeOutlined className="text-green-500" />
            )}
            <Tag
              color={
                record.areaType === "Healthcare"
                  ? "red"
                  : record.areaType === "Educational"
                  ? "blue"
                  : "green"
              }
            >
              {record.areaType}
            </Tag>
          </div>
          <div className="text-sm text-gray-500 mt-1">{record.location}</div>
          <div className="text-xs text-gray-400">
            {record.coordinates.lat.toFixed(4)},{" "}
            {record.coordinates.lng.toFixed(4)}
          </div>
        </div>
      ),
    },
    {
      title: "Buffer Zone Analysis",
      key: "bufferAnalysis",
      width: 160,
      render: (_, record) => (
        <div>
          <div className="flex items-center gap-2 mb-2">
            <RadiusUprightOutlined className="text-purple-500" />
            <span className="font-bold">{record.bufferRadius}m</span>
            <span className="text-xs text-gray-500">radius</span>
          </div>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span>Industries:</span>
              <span className="font-medium">{record.nearbyIndustries}</span>
            </div>
            <div className="flex justify-between">
              <span>Critical:</span>
              <span className="text-red-600 font-bold">
                {record.criticalIndustries}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Avg Distance:</span>
              <span
                className={
                  record.avgDistance < record.bufferRadius
                    ? "text-red-600 font-bold"
                    : "text-green-600"
                }
              >
                {record.avgDistance}m
              </span>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Risk Assessment",
      key: "riskAssessment",
      width: 140,
      render: (_, record) => (
        <div>
          <div className="mb-2">
            <Tag
              color={
                record.riskLevel.toLowerCase() === "high" ? "red" : "orange"
              }
            >
              {record.riskLevel}
            </Tag>
          </div>
          <div className="mb-2">
            <div className="text-xs text-gray-600 mb-1">Pollution Index:</div>
            <Badge
              count={record.pollutionIndex}
              style={{
                backgroundColor:
                  record.pollutionIndex > 150 ? "#f5222d" : "#fa8c16",
              }}
            />
          </div>
          <div className="text-xs">
            <div>Capacity: {record.affectedCapacity}</div>
            <div className="mt-1">
              Status:
              <span
                className={
                  record.protectionStatus === "Inadequate"
                    ? "text-red-600 font-medium ml-1"
                    : "text-green-600 ml-1"
                }
              >
                {record.protectionStatus}
              </span>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Violations & Actions",
      key: "violationsActions",
      width: 150,
      render: (_, record) => (
        <div>
          <div className="flex items-center gap-2 mb-2">
            <WarningOutlined className="text-red-500" />
            <span className="font-bold text-red-600">{record.violations}</span>
            <span className="text-xs text-gray-500">violations</span>
          </div>
          <div className="text-xs space-y-1">
            <div>
              Last Check: {new Date(record.lastInspection).toLocaleDateString()}
            </div>
            <div className="font-medium text-blue-600">
              {record.actionRequired}
            </div>
          </div>
          <div className="mt-2 space-x-1">
            <Button size="small" icon={<EyeOutlined />} />
            <Button size="small" icon={<IeOutlined />} type="primary" />
          </div>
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
                Sensitive Area Buffer Zone Analysis
              </Title>
              <Text className="text-gray-600">
                Monitor protection zones around sensitive facilities
              </Text>
            </div>
          </div>
          <Space>
            <Button icon={<ReloadOutlined />}>Refresh</Button>
            <Button type="primary" icon={<DownloadOutlined />}>
              Export
            </Button>
          </Space>
        </div>
      </div>

      <div className="p-6">
        <Alert
          message="Buffer Zone Compliance"
          description="Industries within 500m of sensitive areas require special permits and enhanced monitoring"
          type="info"
          className="mb-6"
          showIcon
        />

        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-blue-50 to-cyan-50">
              <Statistic
                title="Sensitive Areas"
                value={24}
                valueStyle={{ color: "#1890ff", fontSize: "28px" }}
                prefix={<SafetyOutlined />}
              />
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-red-50 to-pink-50">
              <Statistic
                title="Buffer Violations"
                value={29}
                valueStyle={{ color: "#f5222d", fontSize: "28px" }}
                prefix={<WarningOutlined />}
              />
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-purple-50 to-indigo-50">
              <Statistic
                title="At-Risk Population"
                value={45.6}
                suffix="K"
                valueStyle={{ color: "#722ed1", fontSize: "28px" }}
                prefix={<HomeOutlined />}
              />
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-green-50 to-emerald-50">
              <Statistic
                title="Protected Areas"
                value={18}
                valueStyle={{ color: "#52c41a", fontSize: "28px" }}
                prefix={<IeOutlined />}
              />
            </Card>
          </Col>
        </Row>

        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} lg={8}>
            <Card>
              <Title level={5} className="text-center mb-4">
                Buffer Distance Violations
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={bufferViolationData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="violations"
                  >
                    {bufferViolationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <RechartsTooltip formatter={(value, name) => [value, name === 'violations' ? 'Violations' : name]} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} lg={8}>
            <Card>
              <Title level={5} className="text-center mb-4">
                Area Type Risk Analysis
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart data={areaTypeRisk}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" />
                  <PolarRadiusAxis angle={90} domain={[0, 150]} />
                  <Radar
                    name="Risk Score"
                    dataKey="A"
                    stroke="#f5222d"
                    fill="#f5222d"
                    fillOpacity={0.3}
                  />
                  <Radar
                    name="Protection"
                    dataKey="B"
                    stroke="#52c41a"
                    fill="#52c41a"
                    fillOpacity={0.3}
                  />
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} lg={8}>
            <Card>
              <Title level={5} className="text-center mb-4">
                Monthly Violations Trend
              </Title>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={monthlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <RechartsTooltip formatter={(value) => [`${value}`, "Violations"]} />
                  <Area
                    type="monotone"
                    dataKey="violations"
                    stackId="1"
                    stroke="#f5222d"
                    fill="#f5222d"
                    fillOpacity={0.6}
                  />
                  <Area
                    type="monotone"
                    dataKey="inspections"
                    stackId="1"
                    stroke="#1890ff"
                    fill="#1890ff"
                    fillOpacity={0.6}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        <Card className="mb-6">
          <Title level={5} className="mb-4">
            Buffer Analysis Controls
          </Title>
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={6}>
              <div>
                <Text strong>Buffer Radius (m):</Text>
                <Slider
                  min={100}
                  max={1000}
                  step={50}
                  value={bufferRadius}
                  onChange={setBufferRadius}
                  marks={{ 100: "100m", 500: "500m", 1000: "1km" }}
                />
              </div>
            </Col>
            <Col xs={24} sm={4}>
              <div>
                <Text strong>Show All Areas:</Text>
                <div style={{ marginTop: 8 }}>
                  <Switch
                    checked={showAll}
                    onChange={setShowAll}
                    checkedChildren="ALL"
                    unCheckedChildren="RISK"
                  />
                </div>
              </div>
            </Col>
            <Col xs={24} sm={7}>
              <div>
                <Text strong>Area Type:</Text>
                <Select
                  style={{ width: "100%", marginTop: 4 }}
                  value={filterArea}
                  onChange={setFilterArea}
                >
                  <Option value="all">All Types</Option>
                  <Option value="healthcare">Healthcare</Option>
                  <Option value="educational">Educational</Option>
                  <Option value="residential">Residential</Option>
                  <Option value="religious">Religious</Option>
                </Select>
              </div>
            </Col>
            <Col xs={24} sm={7}>
              <div>
                <Text strong>Risk Level:</Text>
                <Select
                  style={{ width: "100%", marginTop: 4 }}
                  value={filterRisk}
                  onChange={setFilterRisk}
                >
                  <Option value="all">All Risk Levels</Option>
                  <Option value="high">High Risk</Option>
                  <Option value="medium">Medium Risk</Option>
                  <Option value="low">Low Risk</Option>
                </Select>
              </div>
            </Col>
          </Row>
        </Card>

        <Card>
          <Table
            columns={columns}
            dataSource={sensitiveAreasData}
            pagination={{ pageSize: 10 }}
            scroll={{ x: 1200 }}
          />
        </Card>
      </div>
    </div>
  );
}
