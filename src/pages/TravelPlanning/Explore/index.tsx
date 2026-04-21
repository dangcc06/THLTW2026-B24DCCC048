import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Pagination, Form, Select, Slider, Space, Tabs, Empty, Spin, message } from 'antd';
import { StarOutlined, EnvironmentOutlined, ClockCircleOutlined } from '@ant-design/icons';
import type { Destination } from '@/models/TravelPlanning';
import { mockDestinations } from '../../../../mock/travelPlanning';
import styles from './index.less';

interface FilterParams {
  type?: string[];
  minRating?: number;
  maxPrice?: number;
}

const TravelExplore: React.FC = () => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [filteredDestinations, setFilteredDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const [filters, setFilters] = useState<FilterParams>({});
  const [form] = Form.useForm();
  const [sortBy, setSortBy] = useState<string>('rating');

  // Mock API call
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setDestinations(mockDestinations);
      setFilteredDestinations(mockDestinations);
      setLoading(false);
    }, 500);
  }, []);

  // Apply filters
  useEffect(() => {
    let result = [...destinations];

    // Filter by type
    if (filters.type && filters.type.length > 0) {
      result = result.filter((d) => filters.type!.includes(d.type));
    }

    // Filter by rating
    if (filters.minRating !== undefined && filters.minRating > 0) {
      result = result.filter((d) => d.rating >= filters.minRating!);
    }

    // Filter by accommodation cost
    if (filters.maxPrice !== undefined && filters.maxPrice > 0) {
      result = result.filter((d) => d.accommodationCost <= filters.maxPrice!);
    }

    // Sort
    if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'price') {
      result.sort((a, b) => a.accommodationCost - b.accommodationCost);
    } else if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    setFilteredDestinations(result);
    setCurrentPage(1);
  }, [destinations, filters, sortBy]);

  const handleFilterChange = (changedValues: any) => {
    setFilters({
      type: changedValues.type,
      minRating: changedValues.rating?.[0],
      maxPrice: changedValues.price?.[1],
    });
  };

  const paginatedDestinations = filteredDestinations.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const destinationCard = (destination: Destination) => (
    <Card
      hoverable
      cover={
        <div className={styles.imageContainer}>
          <img
            alt={destination.name}
            src={`https://via.placeholder.com/400x250?text=${encodeURIComponent(destination.name)}`}
            className={styles.image}
          />
          <div className={styles.typeTag}>{destination.type.toUpperCase()}</div>
        </div>
      }
      className={styles.destinationCard}
    >
      <div className={styles.cardHeader}>
        <h3 className={styles.destinationName}>{destination.name}</h3>
        <div className={styles.rating}>
          <StarOutlined className={styles.starIcon} />
          <span className={styles.ratingValue}>{destination.rating}</span>
          <span className={styles.reviewCount}>({destination.reviewCount})</span>
        </div>
      </div>

      <div className={styles.location}>
        <EnvironmentOutlined />
        <span>{destination.location}</span>
      </div>

      <p className={styles.description}>{destination.description.substring(0, 100)}...</p>

      <div className={styles.info}>
        <div className={styles.infoItem}>
          <span className={styles.label}>Tham quan:</span>
          <span>
            <ClockCircleOutlined /> {destination.viewingTime}h
          </span>
        </div>
        <div className={styles.infoItem}>
          <span className={styles.label}>Mùa tốt:</span>
          <span>{destination.bestSeason}</span>
        </div>
      </div>

      <div className={styles.costInfo}>
        <div className={styles.costItem}>
          <span className={styles.costLabel}>Ăn uống:</span>
          <span className={styles.costValue}>{(destination.foodCost / 1000).toFixed(0)}K</span>
        </div>
        <div className={styles.costItem}>
          <span className={styles.costLabel}>Lưu trú:</span>
          <span className={styles.costValue}>{(destination.accommodationCost / 1000).toFixed(0)}K</span>
        </div>
      </div>

      <Button type="primary" block size="large" className={styles.detailButton}>
        Xem chi tiết
      </Button>
    </Card>
  );

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Khám phá điểm đến</h1>
        <p>Tìm những điểm đến lý tưởng cho chuyến du lịch của bạn</p>
      </div>

      <Spin spinning={loading}>
        <div className={styles.content}>
          <div className={styles.sidebar}>
            <Form
              form={form}
              layout="vertical"
              onValuesChange={handleFilterChange}
              className={styles.filterForm}
            >
              <Form.Item label="Loại địa điểm" name="type">
                <Select
                  mode="multiple"
                  placeholder="Chọn loại địa điểm"
                  options={[
                    { label: 'Biển', value: 'beach' },
                    { label: 'Núi', value: 'mountain' },
                    { label: 'Thành phố', value: 'city' },
                    { label: 'Lịch sử', value: 'historical' },
                    { label: 'Thiên nhiên', value: 'nature' },
                  ]}
                />
              </Form.Item>

              <Form.Item label="Đánh giá tối thiểu" name="rating">
                <Slider range min={0} max={5} step={0.5} marks={{ 0: '0', 5: '5' }} />
              </Form.Item>

              <Form.Item label="Giá lưu trú tối đa (VND)" name="price">
                <Slider
                  range
                  min={0}
                  max={5000000}
                  step={100000}
                  marks={{
                    0: '0',
                    5000000: '5M',
                  }}
                />
              </Form.Item>

              <Form.Item label="Sắp xếp" name="sort">
                <Select
                  placeholder="Chọn cách sắp xếp"
                  options={[
                    { label: 'Đánh giá cao nhất', value: 'rating' },
                    { label: 'Giá thấp nhất', value: 'price' },
                    { label: 'Tên (A-Z)', value: 'name' },
                  ]}
                  onChange={setSortBy}
                  value={sortBy}
                />
              </Form.Item>
            </Form>
          </div>

          <div className={styles.mainContent}>
            {filteredDestinations.length === 0 ? (
              <Empty description="Không tìm thấy điểm đến nào" />
            ) : (
              <>
                <div className={styles.resultsInfo}>
                  <span>Tìm thấy {filteredDestinations.length} điểm đến</span>
                </div>

                <Row gutter={[16, 16]} className={styles.destinationGrid}>
                  {paginatedDestinations.map((destination) => (
                    <Col key={destination.id} xs={24} sm={12} lg={8} className={styles.gridCol}>
                      {destinationCard(destination)}
                    </Col>
                  ))}
                </Row>

                {filteredDestinations.length > pageSize && (
                  <div className={styles.pagination}>
                    <Pagination
                      current={currentPage}
                      pageSize={pageSize}
                      total={filteredDestinations.length}
                      onChange={setCurrentPage}
                      showSizeChanger
                      onShowSizeChange={(page, size) => setPageSize(size)}
                      showTotal={(total) => `Tổng cộng ${total} điểm đến`}
                    />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </Spin>
    </div>
  );
};

export default TravelExplore;
