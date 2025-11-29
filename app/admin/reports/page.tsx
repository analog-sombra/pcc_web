'use client';

import React from 'react';
import { Card, Row, Col, Button, Typography, Divider, Badge, Statistic } from 'antd';
import { 
  FileTextOutlined, 
  ExclamationCircleOutlined, 
  ClockCircleOutlined,
  CheckCircleOutlined,
  WarningOutlined,
  BarChartOutlined,
  DatabaseOutlined,
  AlertOutlined,
  StopOutlined,
  EnvironmentOutlined,
  HomeOutlined,
  PhoneOutlined
} from '@ant-design/icons';
import Link from 'next/link';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const { Title, Text, Paragraph } = Typography;

interface ReportItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  urgency: string;
  count: number;
  href: string;
}

const ReportsPage = () => {
  // Chart data
  const complianceData = [
    { name: 'On Time', value: 89, fill: '#52c41a' },
    { name: 'Late', value: 42, fill: '#faad14' },
    { name: 'Not Submitted', value: 25, fill: '#ff4d4f' }
  ];

  const riskLevelData = [
    { name: 'Low Risk', count: 98, fill: '#52c41a' },
    { name: 'Medium Risk', count: 67, fill: '#faad14' },
    { name: 'High Risk', count: 34, fill: '#fa8c16' },
    { name: 'Critical Risk', count: 23, fill: '#ff4d4f' }
  ];

  const monthlyTrendData = [
    { month: 'Jul', compliant: 85, nonCompliant: 15 },
    { month: 'Aug', compliant: 82, nonCompliant: 18 },
    { month: 'Sep', compliant: 88, nonCompliant: 12 },
    { month: 'Oct', compliant: 86, nonCompliant: 14 },
    { month: 'Nov', compliant: 89, nonCompliant: 11 },
    { month: 'Dec', compliant: 87, nonCompliant: 13 }
  ];

  const consentReports = [
    {
      id: 'expiring-consent',
      title: 'Expiring Consent Report',
      description: 'Tracks consents due for expiry within 30/60/90 days. Shows renewal status, industry category, and past compliance records.',
      icon: <ClockCircleOutlined className="text-orange-500" />,
      urgency: 'high',
      count: 47,
      href: '/admin/reports/consent-management/expiring-consent'
    },
    {
      id: 'invalid-consent',
      title: 'Industries Operating Without Valid Consent',
      description: 'Lists industries with expired or missing consents. Displays gap duration and risk category.',
      icon: <ExclamationCircleOutlined className="text-red-500" />,
      urgency: 'critical',
      count: 23,
      href: '/admin/reports/consent-management/invalid-consent'
    },
    {
      id: 'renewal-pending-industry',
      title: 'Consent Renewal Pending With Industry',
      description: 'Shows initiated but not submitted renewal applications. Includes missing documents and communication logs.',
      icon: <WarningOutlined className="text-yellow-500" />,
      urgency: 'medium',
      count: 34,
      href: '/admin/reports/consent-management/renewal-pending-industry'
    },
    {
      id: 'renewal-pending-department',
      title: 'Consent Pending With Department',
      description: 'Tracks applications pending at officer stages (scrutiny, inspection, approval). Indicates SLA delays.',
      icon: <DatabaseOutlined className="text-blue-500" />,
      urgency: 'medium',
      count: 18,
      href: '/admin/reports/consent-management/renewal-pending-department'
    },
    {
      id: 'compliance-score',
      title: 'Industry Compliance Score',
      description: 'Generates a score based on consent validity, renewal discipline, and past violations.',
      icon: <BarChartOutlined className="text-green-500" />,
      urgency: 'low',
      count: 156,
      href: '/admin/reports/consent-management/compliance-score'
    }
  ];

  const returnReports = [
    {
      id: 'submission-summary',
      title: 'Monthly/Quarterly Return Submission Summary',
      description: 'Shows how many industries submitted returns on time vs late. Supports filtering by region and category.',
      icon: <CheckCircleOutlined className="text-green-500" />,
      urgency: 'low',
      count: 89,
      href: '/admin/reports/return-filing/submission-summary'
    },
    {
      id: 'non-submitter',
      title: 'Non-Submitter Report',
      description: 'Lists industries that did not file mandatory returns. Shows last submission date and compliance history.',
      icon: <AlertOutlined className="text-red-500" />,
      urgency: 'high',
      count: 31,
      href: '/admin/reports/return-filing/non-submitter'
    },
    {
      id: 'delayed-submitter',
      title: 'Delayed Submitter Report',
      description: 'Identifies industries habitually filing returns late. Shows delay days and recurrence count.',
      icon: <ClockCircleOutlined className="text-orange-500" />,
      urgency: 'medium',
      count: 42,
      href: '/admin/reports/return-filing/delayed-submitter'
    },
    {
      id: 'anomalous-data',
      title: 'Anomalous / Suspicious Data Report',
      description: 'Flags abrupt changes in industry-submitted data using trend analysis from previous submissions.',
      icon: <ExclamationCircleOutlined className="text-purple-500" />,
      urgency: 'high',
      count: 15,
      href: '/admin/reports/return-filing/anomalous-data'
    },
    {
      id: 'acceptance-rejection',
      title: 'Return Acceptance/Rejection Report',
      description: 'Tracks returns rejected due to incorrect or incomplete data. Shows return cycle and reasons.',
      icon: <FileTextOutlined className="text-blue-500" />,
      urgency: 'low',
      count: 67,
      href: '/admin/reports/return-filing/acceptance-rejection'
    }
  ];

  const wasteManagementReports = [
    {
      id: 'waste-generation-disposal',
      title: 'Hazardous Waste Generation vs Disposal Report',
      description: 'Compares declared waste generated vs waste handed to authorized recyclers. Highlights mismatches suggestive of improper disposal.',
      icon: <ExclamationCircleOutlined className="text-red-500" />,
      urgency: 'high',
      count: 28,
      href: '/admin/reports/waste-management/waste-generation-disposal'
    },
    {
      id: 'manifest-verification',
      title: 'Manifest Verification & Completion Report',
      description: 'Checks if waste manifest entries are complete and consistent. Flags missing, duplicate, or altered manifests.',
      icon: <FileTextOutlined className="text-orange-500" />,
      urgency: 'medium',
      count: 15,
      href: '/admin/reports/waste-management/manifest-verification'
    },
    {
      id: 'recycler-utilization',
      title: 'Authorized Recycler Utilization Report',
      description: 'Lists waste sent to authorized recyclers vs their approved capacity. Identifies suspicious over-reporting or under-reporting.',
      icon: <DatabaseOutlined className="text-blue-500" />,
      urgency: 'medium',
      count: 22,
      href: '/admin/reports/waste-management/recycler-utilization'
    },
    {
      id: 'unauthorized-disposal',
      title: 'Unauthorized Disposal Suspicion Report',
      description: 'Flags industries with waste generation but no recycler linkage. Useful for investigation of illegal dumping.',
      icon: <AlertOutlined className="text-red-500" />,
      urgency: 'critical',
      count: 12,
      href: '/admin/reports/waste-management/unauthorized-disposal'
    }
  ];

  const airWaterComplianceReports = [
    {
      id: 'sampling-exceedance',
      title: 'Stack/Effluent Sampling Exceedance Report',
      description: 'Shows exceedance based on lab reports submitted by industries or inspectors. Tracks pollutant parameters and exceedance levels.',
      icon: <WarningOutlined className="text-red-500" />,
      urgency: 'high',
      count: 35,
      href: '/admin/reports/air-water-compliance/sampling-exceedance'
    },
    {
      id: 'sampling-compliance',
      title: 'Sampling Compliance Report',
      description: 'Lists industries that failed to submit mandatory sample reports. Includes overdue sampling frequency by category.',
      icon: <ClockCircleOutlined className="text-orange-500" />,
      urgency: 'medium',
      count: 18,
      href: '/admin/reports/air-water-compliance/sampling-compliance'
    },
    {
      id: 'sampling-trend-violations',
      title: 'Sampling Trend & Repeated Violation Report',
      description: 'Analyzes past sampling reports to identify repeated exceedances. Highlights industries consistently near threshold limits.',
      icon: <BarChartOutlined className="text-purple-500" />,
      urgency: 'high',
      count: 26,
      href: '/admin/reports/air-water-compliance/sampling-trend-violations'
    }
  ];

  const fraudDetectionReports = [
    {
      id: 'last-minute-filing',
      title: 'Last-Minute Filing Pattern Report',
      description: 'Identifies industries that consistently submit returns or applications just before deadlines. Indicates possible attempt to reduce scrutiny.',
      icon: <ClockCircleOutlined className="text-red-500" />,
      urgency: 'high',
      count: 23,
      href: '/admin/reports/fraud-detection/last-minute-filing'
    },
    {
      id: 'production-waste-mismatch',
      title: 'Production vs Waste Generation Mismatch',
      description: 'Detects inconsistencies between declared production and declared waste. Large mismatches suggest false declarations.',
      icon: <ExclamationCircleOutlined className="text-orange-500" />,
      urgency: 'high',
      count: 15,
      href: '/admin/reports/fraud-detection/production-waste-mismatch'
    },
    {
      id: 'pollution-load-drop',
      title: 'Sudden Pollution Load Drop Report',
      description: 'Flags abrupt drop in reported waste/emissions compared to historical averages. Helps catch data manipulation attempts.',
      icon: <AlertOutlined className="text-purple-500" />,
      urgency: 'critical',
      count: 8,
      href: '/admin/reports/fraud-detection/pollution-load-drop'
    },
    {
      id: 'data-correction-requests',
      title: 'Frequent Data Correction Request Report',
      description: 'Shows industries regularly submitting corrections or amended documents. Indicates potential misuse to alter compliance records.',
      icon: <FileTextOutlined className="text-yellow-500" />,
      urgency: 'medium',
      count: 31,
      href: '/admin/reports/fraud-detection/data-correction-requests'
    },
    {
      id: 'unit-not-operation',
      title: 'Repeated "Unit Not in Operation" Claims Report',
      description: 'Tracks industries frequently stating "not operational" during inspections or filing periods. Helps identify units avoiding scrutiny.',
      icon: <StopOutlined className="text-gray-500" />,
      urgency: 'medium',
      count: 19,
      href: '/admin/reports/fraud-detection/unit-not-operation'
    }
  ];

  const geoEnvironmentalReports = [
    {
      id: 'industry-cluster-pollution',
      title: 'Industry Cluster Pollution Map',
      description: 'Shows pollution-prone areas using submitted waste/emission totals. Helps identify sensitive zones without needing sensors.',
      icon: <EnvironmentOutlined className="text-green-500" />,
      urgency: 'medium',
      count: 45,
      href: '/admin/reports/geo-environmental/industry-cluster-pollution'
    },
    {
      id: 'sensitive-area-buffer',
      title: 'Sensitive Area Buffer-Zone Industry Report',
      description: 'Maps industries near schools, rivers, residential areas, etc. Useful for compliance and new unit approval.',
      icon: <HomeOutlined className="text-blue-500" />,
      urgency: 'high',
      count: 67,
      href: '/admin/reports/geo-environmental/sensitive-area-buffer'
    },
    {
      id: 'complaint-hotspot',
      title: 'Complaint Hotspot Map',
      description: 'Aggregates citizen complaints geographically. Highlights local pollution concerns for enforcement.',
      icon: <PhoneOutlined className="text-red-500" />,
      urgency: 'high',
      count: 52,
      href: '/admin/reports/geo-environmental/complaint-hotspot'
    }
  ];

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'error';
      case 'high': return 'warning';
      case 'medium': return 'processing';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  const getUrgencyText = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'Critical';
      case 'high': return 'High Priority';
      case 'medium': return 'Medium Priority';
      case 'low': return 'Regular';
      default: return 'Normal';
    }
  };

  const ReportCard = ({ report, category }: { report: ReportItem; category: string }) => (
    <Col xs={24} sm={12} lg={8} key={report.id}>
      <Card
        hoverable
        className="h-full border-l-4 border-l-blue-500 shadow-md"
        style={{ borderLeftColor: category === 'consent' ? '#1890ff' : '#52c41a' }}
      >
        <div className="flex items-start justify-between mb-3">
          <div className="text-2xl">
            {report.icon}
          </div>
          <Badge 
            status={getUrgencyColor(report.urgency) as "success" | "processing" | "default" | "error" | "warning"} 
            text={getUrgencyText(report.urgency)}
            className="text-xs"
          />
        </div>
        
        <Title level={4} className="mb-2 line-clamp-2">
          {report.title}
        </Title>
        
        <Paragraph 
          className="text-gray-600 text-sm mb-4 line-clamp-3"
          style={{ minHeight: '60px' }}
        >
          {report.description}
        </Paragraph>
        
        <div className="flex items-center justify-between">
          <Statistic 
            value={report.count} 
            suffix="Records"
            valueStyle={{ fontSize: '16px', color: '#1890ff' }}
          />
          <Link href={report.href} passHref>
            <Button type="primary" size="small">
              View Report
            </Button>
          </Link>
        </div>
      </Card>
    </Col>
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Title level={1} className="text-gray-800 mb-2">
            PCC Compliance Monitoring Reports
          </Title>
          <Text className="text-gray-600 text-lg">
            Comprehensive reporting system for monitoring industry compliance and identifying potential violations
          </Text>
        </div>

        {/* Analytics Dashboard */}
        <Card className="mb-8">
          <Title level={3} className="mb-6">Compliance Analytics Overview</Title>
          <Row gutter={[24, 24]}>
            <Col xs={24} md={8}>
              <Card className="h-full bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200">
                <Title level={5} className="text-center mb-4 text-blue-700">Submission Compliance</Title>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={complianceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {complianceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <RechartsTooltip formatter={(value) => [`${value} Industries`, 'Count']} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card className="h-full bg-gradient-to-br from-green-50 to-green-100 border border-green-200">
                <Title level={5} className="text-center mb-4 text-green-700">Risk Level Distribution</Title>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={riskLevelData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                      dataKey="name" 
                      fontSize={11}
                      angle={-45}
                      textAnchor="end"
                      height={60}
                      stroke="#666"
                    />
                    <YAxis fontSize={11} stroke="#666" />
                    <RechartsTooltip 
                      formatter={(value) => [`${value} Industries`, 'Count']}
                      labelStyle={{ color: '#666' }}
                    />
                    <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                      {riskLevelData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card className="h-full bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200">
                <Title level={5} className="text-center mb-4 text-purple-700">6-Month Compliance Trend</Title>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={monthlyTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" fontSize={11} stroke="#666" />
                    <YAxis fontSize={11} stroke="#666" />
                    <RechartsTooltip 
                      labelStyle={{ color: '#666' }}
                      formatter={(value, name) => [
                        `${value}%`, 
                        name === 'compliant' ? 'Compliant' : 'Non-Compliant'
                      ]}
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="compliant" 
                      stroke="#52c41a" 
                      strokeWidth={3}
                      dot={{ fill: '#52c41a', strokeWidth: 2, r: 4 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="nonCompliant" 
                      stroke="#ff4d4f" 
                      strokeWidth={3}
                      dot={{ fill: '#ff4d4f', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            </Col>
          </Row>
        </Card>

        {/* Overview Statistics */}
        <Row gutter={[16, 16]} className="mb-8">
          <Col xs={12} sm={6}>
            <Card>
              <Statistic
                title="Total Active Consents"
                value={1234}
                valueStyle={{ color: '#3f8600' }}
                prefix={<CheckCircleOutlined />}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card>
              <Statistic
                title="Expiring Soon"
                value={47}
                valueStyle={{ color: '#cf1322' }}
                prefix={<ClockCircleOutlined />}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card>
              <Statistic
                title="Pending Returns"
                value={73}
                valueStyle={{ color: '#faad14' }}
                prefix={<FileTextOutlined />}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card>
              <Statistic
                title="Non-Compliant"
                value={38}
                valueStyle={{ color: '#cf1322' }}
                prefix={<ExclamationCircleOutlined />}
              />
            </Card>
          </Col>
        </Row>

        {/* Consent Management Reports Section */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <FileTextOutlined className="text-blue-500 text-xl mr-3" />
            <Title level={2} className="mb-0 text-gray-800">
              1. Consent Management Reports
            </Title>
          </div>
          <Text className="text-gray-600 mb-4 block">
            Monitor consent validity, renewals, and compliance without requiring hardware infrastructure
          </Text>
          
          <Row gutter={[16, 16]}>
            {consentReports.map((report) => (
              <ReportCard key={report.id} report={report} category="consent" />
            ))}
          </Row>
        </div>

        <Divider />

        {/* Return Filing & Data Submission Reports Section */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <DatabaseOutlined className="text-green-500 text-xl mr-3" />
            <Title level={2} className="mb-0 text-gray-800">
              2. Return Filing & Data Submission Reports
            </Title>
          </div>
          <Text className="text-gray-600 mb-4 block">
            Track return submissions, identify non-compliant industries, and detect data anomalies
          </Text>
          
          <Row gutter={[16, 16]}>
            {returnReports.map((report) => (
              <ReportCard key={report.id} report={report} category="return" />
            ))}
          </Row>
        </div>

        {/* Waste Management Reports */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <div className="w-1 h-8 bg-green-500 mr-4"></div>
            <Title level={4} className="mb-0 text-gray-800">
              3. Waste Management Reports
            </Title>
          </div>
          <Text className="text-gray-600 mb-4 block">
            Monitor hazardous waste generation, disposal, and recycler compliance through document-based analysis
          </Text>
          
          <Row gutter={[16, 16]}>
            {wasteManagementReports.map((report) => (
              <ReportCard key={report.id} report={report} category="waste" />
            ))}
          </Row>
        </div>

        {/* Air & Water Compliance Reports */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <div className="w-1 h-8 bg-purple-500 mr-4"></div>
            <Title level={4} className="mb-0 text-gray-800">
              4. Air & Water Compliance Reports
            </Title>
          </div>
          <Text className="text-gray-600 mb-4 block">
            Track sampling compliance and analyze pollution parameter trends through manual data and lab reports
          </Text>
          
          <Row gutter={[16, 16]}>
            {airWaterComplianceReports.map((report) => (
              <ReportCard key={report.id} report={report} category="compliance" />
            ))}
          </Row>
        </div>

        {/* Fraud Detection Reports */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <div className="w-1 h-8 bg-red-500 mr-4"></div>
            <Title level={4} className="mb-0 text-gray-800">
              5. Miscreant / Fraud Detection Reports
            </Title>
          </div>
          <Text className="text-gray-600 mb-4 block">
            Detect potential fraud patterns and suspicious behaviors through data analysis without hardware dependency
          </Text>
          
          <Row gutter={[16, 16]}>
            {fraudDetectionReports.map((report) => (
              <ReportCard key={report.id} report={report} category="fraud" />
            ))}
          </Row>
        </div>

        {/* Geo-Environmental Reports */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <div className="w-1 h-8 bg-teal-500 mr-4"></div>
            <Title level={4} className="mb-0 text-gray-800">
              6. Geo-Environmental (Map-Based) Reports
            </Title>
          </div>
          <Text className="text-gray-600 mb-4 block">
            Map-based environmental analysis using static data and geographic information without hardware requirements
          </Text>
          
          <Row gutter={[16, 16]}>
            {geoEnvironmentalReports.map((report) => (
              <ReportCard key={report.id} report={report} category="geo" />
            ))}
          </Row>
        </div>

        {/* Quick Actions */}
        <Card className="mt-8">
          <Title level={3} className="mb-4">Quick Actions</Title>
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={8}>
              <Button type="dashed" block icon={<FileTextOutlined />}>
                Generate Custom Report
              </Button>
            </Col>
            <Col xs={24} sm={8}>
              <Button type="dashed" block icon={<BarChartOutlined />}>
                Export All Data
              </Button>
            </Col>
            <Col xs={24} sm={8}>
              <Button type="dashed" block icon={<AlertOutlined />}>
                Schedule Automated Reports
              </Button>
            </Col>
          </Row>
        </Card>
      </div>
    </div>
  );
};

export default ReportsPage;