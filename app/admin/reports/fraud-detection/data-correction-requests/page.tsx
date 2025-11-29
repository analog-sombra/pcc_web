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
  Progress,
  Tooltip,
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
} from "@ant-design/icons";
import Link from "next/link";
import type { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const { Title, Text } = Typography;
const { Option } = Select;
const { Search } = Input;

// Mock data for data correction requests
const dataCorrectionData = [
  {
    key: "1",
    industryId: "IND001",
    industryName: "ABC Chemicals Ltd.",
    category: "Red",
    location: "Industrial Area A, Plot 45",
    totalCorrections: 18,
    period: "Last 6 months",
    correctionRate: 75,
    suspicionLevel: "High",
    riskScore: 85,
    recentCorrections: [
      { date: "2024-11-20", type: "Production Data", reason: "Calculation Error" },
      { date: "2024-11-15", type: "Waste Report", reason: "Typo Correction" },
      { date: "2024-11-10", type: "Emission Data", reason: "Meter Reading Error" },
    ],
    officer: "Dr. Rajesh Kumar",
    actionRequired: "Investigation",
  },
  {
    key: "2",
    industryId: "IND002",
    industryName: "Steel Processing Co.",
    category: "Red",
    location: "Industrial Area B, Plot 12",
    totalCorrections: 8,
    period: "Last 6 months",
    correctionRate: 33,
    suspicionLevel: "Medium",
    riskScore: 45,
    recentCorrections: [
      { date: "2024-11-18", type: "Sampling Data", reason: "Lab Error" },
      { date: "2024-10-25", type: "Production Data", reason: "System Update" },
    ],
    officer: "Ms. Priya Singh",
    actionRequired: "Monitoring",
  },
];

// Chart data
const correctionTypeData = [
  { type: "Production Data", count: 45, fill: "#1890ff" },
  { type: "Waste Reports", count: 38, fill: "#52c41a" },
  { type: "Emission Data", count: 32, fill: "#fa8c16" },
  { type: "Sampling Data", count: 25, fill: "#f5222d" },
  { type: "Financial Data", count: 20, fill: "#722ed1" },
];

export default function DataCorrectionRequestsPage() {
  const [filterSeverity, setFilterSeverity] = useState<string>("all");
  const [searchText, setSearchText] = useState<string>("");

  const columns: ColumnsType<typeof dataCorrectionData[0]> = [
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
      title: "Correction Statistics",
      key: "correctionStats",
      width: 150,
      render: (_, record) => (
        <div>
          <div className="flex items-center gap-1 mb-1">
            <EditOutlined className="text-orange-500" />
            <span className="text-lg font-bold">{record.totalCorrections}</span>
          </div>
          <div className="text-xs text-gray-600 mb-2">
            {record.period}
          </div>
          <Progress 
            percent={record.correctionRate}
            size="small"
            strokeColor={record.correctionRate > 60 ? '#f5222d' : '#1890ff'}
            format={() => `${record.correctionRate}%`}
          />
          <Badge 
            count={record.riskScore}
            style={{ backgroundColor: record.riskScore > 70 ? '#f5222d' : '#52c41a' }}
            className="mt-1"
          />
        </div>
      ),
    },
    {
      title: "Recent Corrections",
      key: "recentCorrections",
      width: 300,
      render: (_, record) => (
        <div className="max-h-24 overflow-y-auto">
          {record.recentCorrections.map((correction, idx) => (
            <div key={idx} className="flex justify-between text-xs mb-1 p-1 bg-gray-50 rounded">
              <div>
                <div className="font-medium">{correction.type}</div>
                <div className="text-gray-500">{correction.reason}</div>
              </div>
              <div className="text-gray-400">
                {dayjs(correction.date).format("DD MMM")}
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      title: "Suspicion Level",
      key: "suspicionLevel",
      width: 120,
      render: (_, record) => (
        <div>
          <Tag color={record.suspicionLevel.toLowerCase() === 'high' ? 'red' : 'orange'}>
            {record.suspicionLevel}
          </Tag>
          <div className="text-xs font-medium text-blue-600 mt-1">
            {record.actionRequired}
          </div>
          <div className="text-xs text-gray-500 mt-1">
            Officer: {record.officer.split(' ')[0]}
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
          <Button size="small" icon={<EyeOutlined />} />
          <Button size="small" icon={<HistoryOutlined />} type="primary" />
          <Button size="small" icon={<BellOutlined />} danger />
        </Space>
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
                Frequent Data Correction Request Report
              </Title>
              <Text className="text-gray-600">
                Track industries regularly submitting data corrections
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
            <Card className="text-center bg-gradient-to-br from-orange-50 to-yellow-50">
              <Statistic
                title="Total Corrections"
                value={160}
                valueStyle={{ color: '#fa8c16', fontSize: '28px' }}
                prefix={<EditOutlined />}
              />
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card className="text-center bg-gradient-to-br from-red-50 to-pink-50">
              <Statistic
                title="High Risk Industries"
                value={31}
                valueStyle={{ color: '#f5222d', fontSize: '28px' }}
                prefix={<WarningOutlined />}
              />
            </Card>
          </Col>
        </Row>

        <Row gutter={[16, 16]} className="mb-6">
          <Col span={24}>
            <Card>
              <Title level={5} className="text-center mb-4">Correction Type Distribution</Title>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={correctionTypeData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="count"
                  >
                    {correctionTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <RechartsTooltip formatter={(value, name) => [value, name === 'count' ? 'Corrections' : name]} />
                  <Legend />
                </PieChart>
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
                placeholder="Filter by Severity"
                value={filterSeverity}
                onChange={setFilterSeverity}
              >
                <Option value="all">All Levels</Option>
                <Option value="high">High</Option>
                <Option value="medium">Medium</Option>
                <Option value="low">Low</Option>
              </Select>
            </Col>
          </Row>
        </Card>

        <Card>
          <Table
            columns={columns}
            dataSource={dataCorrectionData}
            pagination={{ pageSize: 10 }}
            scroll={{ x: 1200 }}
          />
        </Card>
      </div>
    </div>
  );
}