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
  Tooltip,
} from "antd";
import {
  ArrowLeftOutlined,
  DownloadOutlined,
  ReloadOutlined,
  EnvironmentOutlined,
  WarningOutlined,
  EyeOutlined,
  CompassOutlined,
  AlertOutlined,
  TeamOutlined,
  BuildOutlined,
  GlobalOutlined,
  ZoomInOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import type { ColumnsType } from "antd/es/table";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const { Title, Text } = Typography;
const { Option } = Select;
const { Search } = Input;

// Mock data for industry clusters
const industryClusterData = [
  {
    key: "1",
    clusterName: "Chemical Hub North",
    location: "Industrial Area A",
    coordinates: { lat: 23.0225, lng: 72.5714 },
    industryCount: 45,
    primaryPollutants: ["SO2", "NOx", "PM2.5"],
    avgPollutionIndex: 185,
    riskLevel: "High",
    affectedPopulation: 125000,
    category: "Red Industries",
    dominantIndustry: "Chemicals",
    area: "12.5 sq km",
    windDirection: "NE",
    airQualityTrend: "Deteriorating",
    waterBodies: ["Sabarmati River", "Industrial Canal"],
  },
  {
    key: "2",
    clusterName: "Textile Zone East",
    location: "Industrial Area B",
    coordinates: { lat: 23.0456, lng: 72.6142 },
    industryCount: 78,
    primaryPollutants: ["BOD", "COD", "TSS"],
    avgPollutionIndex: 145,
    riskLevel: "Medium",
    affectedPopulation: 89000,
    category: "Orange Industries",
    dominantIndustry: "Textiles",
    area: "18.7 sq km",
    windDirection: "SW",
    airQualityTrend: "Stable",
    waterBodies: ["Khari River", "Treatment Plant Outlet"],
  },
];

// Map data for visualization
const pollutionHotspots = [
  { x: 23.022, y: 72.571, pollution: 185, cluster: "Chemical Hub North" },
  { x: 23.045, y: 72.614, pollution: 145, cluster: "Textile Zone East" },
  { x: 23.019, y: 72.588, pollution: 167, cluster: "Steel Complex" },
  { x: 23.067, y: 72.622, pollution: 134, cluster: "Pharmaceutical Hub" },
];

const pollutantDistribution = [
  { pollutant: "SO2", value: 185, fill: "#f5222d" },
  { pollutant: "NOx", value: 167, fill: "#fa8c16" },
  { pollutant: "PM2.5", value: 234, fill: "#722ed1" },
  { pollutant: "CO", value: 123, fill: "#1890ff" },
  { pollutant: "O3", value: 89, fill: "#52c41a" },
];

export default function IndustryClusterPollutionPage() {
  const [mapView, setMapView] = useState<string>("satellite");
  const [pollutionRadius, setPollutionRadius] = useState<number>(5);
  const [showWind, setShowWind] = useState<boolean>(true);
  const [filterRisk, setFilterRisk] = useState<string>("all");

  const columns: ColumnsType<(typeof industryClusterData)[0]> = [
    {
      title: "Cluster Information",
      key: "clusterInfo",
      width: 200,
      render: (_, record) => (
        <div>
          <div className="font-medium text-gray-900">{record.clusterName}</div>
          <div className="text-sm text-gray-500">{record.location}</div>
          <div className="text-xs text-gray-400">
            {record.coordinates.lat.toFixed(4)},{" "}
            {record.coordinates.lng.toFixed(4)}
          </div>
          <div className="mt-1 space-x-1">
            <Tag color="blue">{record.dominantIndustry}</Tag>
            <Tag color={record.category.includes("Red") ? "red" : "orange"}>
              {record.category.split(" ")[0]}
            </Tag>
          </div>
        </div>
      ),
    },
    {
      title: "Industries & Impact",
      key: "industriesImpact",
      width: 150,
      render: (_, record) => (
        <div>
          <div className="flex items-center gap-1 mb-1">
            <BuildOutlined className="text-blue-500" />
            <span className="font-bold">{record.industryCount}</span>
            <span className="text-xs text-gray-500">units</span>
          </div>
          <div className="flex items-center gap-1 mb-1">
            <TeamOutlined className="text-purple-500" />
            <span className="text-sm">
              {(record.affectedPopulation / 1000).toFixed(0)}K
            </span>
          </div>
          <div className="text-xs text-gray-600">Area: {record.area}</div>
        </div>
      ),
    },
    {
      title: "Pollution Data",
      key: "pollutionData",
      width: 180,
      render: (_, record) => (
        <div>
          <div className="mb-2">
            <div className="flex justify-between items-center">
              <span className="text-xs">Pollution Index:</span>
              <Badge
                count={record.avgPollutionIndex}
                style={{
                  backgroundColor:
                    record.avgPollutionIndex > 150 ? "#f5222d" : "#fa8c16",
                }}
              />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-xs font-medium">Primary Pollutants:</div>
            <div className="flex flex-wrap gap-1">
              {record.primaryPollutants.map((pollutant) => (
                <Tag key={pollutant} color="red">
                  {pollutant}
                </Tag>
              ))}
            </div>
          </div>
          <div className="mt-2 text-xs">
            Trend:
            <span
              className={
                record.airQualityTrend === "Deteriorating"
                  ? "text-red-600 font-medium"
                  : "text-green-600"
              }
            >
              {record.airQualityTrend}
            </span>
          </div>
        </div>
      ),
    },
    {
      title: "Environmental Factors",
      key: "environmentalFactors",
      width: 200,
      render: (_, record) => (
        <div>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span>Wind Direction:</span>
              <span className="font-medium">{record.windDirection}</span>
            </div>
            <div>
              <div className="font-medium mb-1">Nearby Water Bodies:</div>
              {record.waterBodies.map((water, idx) => (
                <div key={idx} className="text-gray-600">
                  {water}
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Risk Assessment",
      key: "riskAssessment",
      width: 120,
      render: (_, record) => (
        <div className="text-center">
          <Tag
            color={record.riskLevel.toLowerCase() === "high" ? "red" : "orange"}
          >
            {record.riskLevel}
          </Tag>
          <div className="mt-2">
            <Button size="small" icon={<GlobalOutlined />} type="primary">
              View Map
            </Button>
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
                Industry Cluster Pollution Analysis
              </Title>
              <Text className="text-gray-600">
                Geographic analysis of industrial pollution clusters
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
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-blue-50 to-cyan-50">
              <Statistic
                title="Total Clusters"
                value={8}
                valueStyle={{ color: "#1890ff", fontSize: "28px" }}
                prefix={<CompassOutlined />}
              />
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-red-50 to-pink-50">
              <Statistic
                title="High Risk Areas"
                value={3}
                valueStyle={{ color: "#f5222d", fontSize: "28px" }}
                prefix={<AlertOutlined />}
              />
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-purple-50 to-indigo-50">
              <Statistic
                title="Affected Population"
                value={456}
                suffix="K"
                valueStyle={{ color: "#722ed1", fontSize: "28px" }}
                prefix={<TeamOutlined />}
              />
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-green-50 to-emerald-50">
              <Statistic
                title="Monitored Area"
                value={124}
                suffix="sq km"
                valueStyle={{ color: "#52c41a", fontSize: "28px" }}
                prefix={<EnvironmentOutlined />}
              />
            </Card>
          </Col>
        </Row>

        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} lg={12}>
            <Card>
              <Title level={5} className="text-center mb-4">
                Pollution Distribution Map
              </Title>
              <ResponsiveContainer width="100%" height={300}>
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" dataKey="x" domain={[23.01, 23.08]} />
                  <YAxis type="number" dataKey="y" domain={[72.55, 72.65]} />
                  <RechartsTooltip
                    formatter={(value, name, props) => [
                      name === "pollution" ? `${value} AQI` : value,
                      props.payload.cluster,
                    ]}
                  />
                  <Scatter data={pollutionHotspots} fill="#f5222d" />
                </ScatterChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          <Col xs={24} lg={12}>
            <Card>
              <Title level={5} className="text-center mb-4">
                Pollutant Type Analysis
              </Title>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={pollutantDistribution}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="pollutant" />
                  <YAxis />
                  <RechartsTooltip
                    formatter={(value) => [`${value} µg/m³`, "Concentration"]}
                  />
                  <Bar dataKey="value" fill="#1890ff" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        <Card className="mb-6">
          <Title level={5} className="mb-4">
            Map Controls
          </Title>
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={6}>
              <div>
                <Text strong>Map View:</Text>
                <Select
                  style={{ width: "100%", marginTop: 4 }}
                  value={mapView}
                  onChange={setMapView}
                >
                  <Option value="satellite">Satellite</Option>
                  <Option value="terrain">Terrain</Option>
                  <Option value="hybrid">Hybrid</Option>
                </Select>
              </div>
            </Col>
            <Col xs={24} sm={6}>
              <div>
                <Text strong>Pollution Radius (km):</Text>
                <Slider
                  min={1}
                  max={10}
                  value={pollutionRadius}
                  onChange={setPollutionRadius}
                  marks={{ 1: "1km", 5: "5km", 10: "10km" }}
                />
              </div>
            </Col>
            <Col xs={24} sm={4}>
              <div>
                <Text strong>Wind Patterns:</Text>
                <div style={{ marginTop: 8 }}>
                  <Switch
                    checked={showWind}
                    onChange={setShowWind}
                    checkedChildren="ON"
                    unCheckedChildren="OFF"
                  />
                </div>
              </div>
            </Col>
            <Col xs={24} sm={8}>
              <div>
                <Text strong>Filter by Risk:</Text>
                <Select
                  style={{ width: "100%", marginTop: 4 }}
                  value={filterRisk}
                  onChange={setFilterRisk}
                >
                  <Option value="all">All Risk Levels</Option>
                  <Option value="high">High Risk Only</Option>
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
            dataSource={industryClusterData}
            pagination={{ pageSize: 10 }}
            scroll={{ x: 1200 }}
          />
        </Card>
      </div>
    </div>
  );
}
