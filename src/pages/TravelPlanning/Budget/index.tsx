import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Select, Statistic, Progress, Alert, Table, Space, Empty } from 'antd';
import { DollarOutlined, AlertOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { Itinerary, BudgetDetail } from '@/models/TravelPlanning';
import { mockItineraries } from '../../../../mock/travelPlanning';
import { Column, Pie, DualAxes } from '@ant-design/charts';
import styles from './index.less';

interface BudgetChartData {
  category: string;
  planned: number;
  actual: number;
}

interface CategorySpending {
  category: string;
  estimated: number;
  actual: number;
  percentage: number;
}

const BudgetManagement: React.FC = () => {
  const [itineraries, setItineraries] = useState<Itinerary[]>([]);
  const [selectedItinerary, setSelectedItinerary] = useState<Itinerary | null>(null);
  const [budgetData, setBudgetData] = useState<BudgetChartData[]>([]);
  const [categoryData, setCategoryData] = useState<CategorySpending[]>([]);
  const [pieData, setPieData] = useState<any[]>([]);

  useEffect(() => {
    setItineraries(mockItineraries);
    if (mockItineraries.length > 0) {
      setSelectedItinerary(mockItineraries[0]);
    }
  }, []);

  useEffect(() => {
    if (selectedItinerary) {
      // Prepare budget chart data
      const chartData = selectedItinerary.budgetDetails.map((detail) => ({
        category: getCategoryLabel(detail.category),
        planned: detail.estimated / 1000000,
        actual: detail.actual / 1000000,
      }));
      setBudgetData(chartData);

      // Prepare category spending data
      const categorySpending = selectedItinerary.budgetDetails.map((detail) => ({
        category: getCategoryLabel(detail.category),
        estimated: detail.estimated,
        actual: detail.actual,
        percentage: (detail.actual / detail.estimated) * 100,
      }));
      setCategoryData(categorySpending);

      // Prepare pie chart data
      const pie = categorySpending.map((item) => ({
        type: item.category,
        value: item.actual / 1000000,
      }));
      setPieData(pie);
    }
  }, [selectedItinerary]);

  const getCategoryLabel = (category: string): string => {
    const labels: Record<string, string> = {
      food: 'Ăn uống',
      accommodation: 'Lưu trú',
      transportation: 'Di chuyển',
      attractions: 'Tham quan',
      shopping: 'Mua sắm',
      other: 'Khác',
    };
    return labels[category] || category;
  };

  const budgetColumns: ColumnsType<CategorySpending> = [
    {
      title: 'Hạng mục',
      dataIndex: 'category',
      key: 'category',
      width: 120,
    },
    {
      title: 'Dự tính (VND)',
      dataIndex: 'estimated',
      key: 'estimated',
      render: (value) => `${(value / 1000000).toFixed(1)}M`,
      align: 'right',
    },
    {
      title: 'Đã chi (VND)',
      dataIndex: 'actual',
      key: 'actual',
      render: (value) => `${(value / 1000000).toFixed(1)}M`,
      align: 'right',
    },
    {
      title: 'Tỉ lệ',
      dataIndex: 'percentage',
      key: 'percentage',
      render: (percentage) => {
        const status = percentage > 100 ? 'exception' : percentage > 80 ? 'normal' : 'success';
        return (
          <Progress
            percent={Math.min(percentage, 100)}
            size="small"
            status={status}
            format={() => `${percentage.toFixed(0)}%`}
          />
        );
      },
    },
  ];

  if (!selectedItinerary) {
    return <Empty description="Chưa có lịch trình nào" />;
  }

  const totalBudget = selectedItinerary.totalBudget;
  const totalSpent = selectedItinerary.actualSpend;
  const remaining = totalBudget - totalSpent;
  const isOverBudget = totalSpent > totalBudget;

  const columnChartConfig = {
    data: budgetData,
    xField: 'category',
    yField: 'value',
    seriesField: 'type',
    isGroup: true,
    columnStyle: {
      radius: [8, 8, 0, 0],
    },
    color: ['#667eea', '#764ba2'],
    meta: {
      value: {
        label: 'Chi tiêu (Triệu VND)',
      },
    },
  };

  const pieChartConfig = {
    data: pieData,
    angleField: 'value',
    colorField: 'type',
    radius: 0.9,
    innerRadius: 0.6,
    label: {
      type: 'inner',
      offset: '-30%',
      content: '{percentage}',
    },
    statistic: {
      title: {
        offsetY: 8,
        content: 'Total',
        style: {
          fontSize: '14px',
        },
      },
      content: {
        offsetY: 4,
        style: {
          fontSize: '22px',
        },
        content: `${(totalSpent / 1000000).toFixed(1)}M`,
      },
    },
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Quản lý ngân sách</h1>
      </div>

      <Card className={styles.selectCard}>
        <Select
          value={selectedItinerary.id}
          onChange={(value) => {
            const itinerary = itineraries.find((i) => i.id === value);
            if (itinerary) setSelectedItinerary(itinerary);
          }}
          style={{ width: '100%' }}
          optionLabelProp="label"
        >
          {itineraries.map((itinerary) => (
            <Select.Option key={itinerary.id} value={itinerary.id}>
              {itinerary.title} ({itinerary.days.length} ngày)
            </Select.Option>
          ))}
        </Select>
      </Card>

      {/* Alert for over budget */}
      {isOverBudget && (
        <Alert
          message="Cảnh báo: Bạn đã vượt ngân sách!"
          description={`Bạn đã chi vượt ${((totalSpent - totalBudget) / 1000000).toFixed(1)}M VND so với kế hoạch`}
          type="error"
          icon={<AlertOutlined />}
          closable
          style={{ marginBottom: 20 }}
        />
      )}

      {/* Summary Statistics */}
      <Row gutter={[16, 16]} className={styles.summaryRow}>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.statCard}>
            <Statistic
              title="Ngân sách dự tính"
              value={totalBudget / 1000000}
              precision={1}
              suffix="M VND"
              prefix={<DollarOutlined className={styles.blueIcon} />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.statCard}>
            <Statistic
              title="Đã chi"
              value={totalSpent / 1000000}
              precision={1}
              suffix="M VND"
              prefix={<DollarOutlined className={styles.redIcon} />}
              valueStyle={{ color: isOverBudget ? '#ff4d4f' : '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.statCard}>
            <Statistic
              title="Còn lại"
              value={remaining / 1000000}
              precision={1}
              suffix="M VND"
              prefix={<DollarOutlined className={styles.greenIcon} />}
              valueStyle={{ color: remaining < 0 ? '#ff4d4f' : '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.statCard}>
            <Statistic
              title="Tỉ lệ chi tiêu"
              value={(totalSpent / totalBudget) * 100}
              precision={1}
              suffix="%"
              prefix={<DollarOutlined className={styles.purpleIcon} />}
            />
          </Card>
        </Col>
      </Row>

      {/* Charts - Temporarily disabled due to React version compatibility */}
      {/* <Row gutter={[16, 16]} className={styles.chartsRow}>
        <Col xs={24} lg={12}>
          <Card title="So sánh chi tiêu theo hạng mục" className={styles.chartCard}>
            <Column {...columnChartConfig} height={400} />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="Tỷ lệ chi tiêu" className={styles.chartCard}>
            <Pie {...pieChartConfig} height={400} />
          </Card>
        </Col>
      </Row> */}

      {/* Budget Details Table */}
      <Row gutter={[16, 16]} className={styles.detailsRow}>
        <Col xs={24}>
          <Card title="Chi tiết chi tiêu" className={styles.detailsCard}>
            <Table
              columns={budgetColumns}
              dataSource={categoryData}
              rowKey="category"
              pagination={false}
            />
          </Card>
        </Col>
      </Row>

      {/* Category Warnings */}
      <Row gutter={[16, 16]} className={styles.warningsRow}>
        <Col xs={24}>
          <h3 className={styles.warningTitle}>Cảnh báo</h3>
          {categoryData.map((category) => {
            if (category.percentage > 100) {
              return (
                <Alert
                  key={category.category}
                  message={`Vượt chi tiêu: ${category.category}`}
                  description={`Bạn đã chi vượt ${(category.actual - category.estimated) / 1000000} triệu VND cho ${category.category}`}
                  type="warning"
                  closable
                  style={{ marginBottom: 12 }}
                />
              );
            }
            return null;
          })}
        </Col>
      </Row>
    </div>
  );
};

export default BudgetManagement;
