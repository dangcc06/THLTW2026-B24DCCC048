import React, { useState, useEffect } from 'react';
import {
  Row,
  Col,
  Card,
  Button,
  Form,
  Input,
  DatePicker,
  Table,
  Modal,
  Select,
  Space,
  Empty,
  message,
  Tooltip,
  InputNumber,
  Tag,
} from 'antd';
import {
  PlusOutlined,
  DeleteOutlined,
  EditOutlined,
  DragOutlined,
  ClockCircleOutlined,
  DollarOutlined,
  EnvironmentOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { Destination, Itinerary, ItineraryDay } from '@/models/TravelPlanning';
import { mockDestinations, mockItineraries } from '../../../../mock/travelPlanning';
import dayjs from 'dayjs';
import styles from './index.less';

interface ItineraryFormData {
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  totalBudget: number;
}

const ItineraryManagement: React.FC = () => {
  const [itineraries, setItineraries] = useState<Itinerary[]>([]);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingItinerary, setEditingItinerary] = useState<Itinerary | null>(null);
  const [detailsVisible, setDetailsVisible] = useState(false);
  const [selectedItinerary, setSelectedItinerary] = useState<Itinerary | null>(null);
  const [days, setDays] = useState<ItineraryDay[]>([]);
  const [dayForm] = Form.useForm();

  useEffect(() => {
    setItineraries(mockItineraries);
    setDestinations(mockDestinations);
  }, []);

  const handleAddItinerary = () => {
    form.resetFields();
    setEditingItinerary(null);
    setDays([]);
    setIsModalVisible(true);
  };

  const handleEditItinerary = (record: Itinerary) => {
    form.setFieldsValue({
      title: record.title,
      description: record.description,
      startDate: dayjs(record.startDate),
      endDate: dayjs(record.endDate),
      totalBudget: record.totalBudget,
    });
    setEditingItinerary(record);
    setDays(record.days);
    setIsModalVisible(true);
  };

  const handleDeleteItinerary = (id: string) => {
    Modal.confirm({
      title: 'Xóa lịch trình',
      content: 'Bạn có chắc chắn muốn xóa lịch trình này không?',
      okText: 'Xóa',
      cancelText: 'Hủy',
      okButtonProps: { danger: true },
      onOk() {
        setItineraries(itineraries.filter((i) => i.id !== id));
        message.success('Đã xóa lịch trình');
      },
    });
  };

  const handleSaveItinerary = (values: ItineraryFormData) => {
    if (days.length === 0) {
      message.error('Vui lòng thêm ít nhất một ngày vào lịch trình');
      return;
    }

    const newItinerary: Itinerary = {
      id: editingItinerary?.id || `itin-${Date.now()}`,
      userId: 'user-1',
      title: values.title,
      description: values.description,
      startDate: values.startDate as any,
      endDate: values.endDate as any,
      days: days,
      totalBudget: values.totalBudget,
      actualSpend: 0,
      budgetDetails: [
        { category: 'food', estimated: values.totalBudget * 0.3, actual: 0, currency: 'VND' },
        { category: 'accommodation', estimated: values.totalBudget * 0.4, actual: 0, currency: 'VND' },
        { category: 'transportation', estimated: values.totalBudget * 0.2, actual: 0, currency: 'VND' },
        { category: 'attractions', estimated: values.totalBudget * 0.1, actual: 0, currency: 'VND' },
      ],
      createdAt: editingItinerary?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (editingItinerary) {
      setItineraries(itineraries.map((i) => (i.id === editingItinerary.id ? newItinerary : i)));
      message.success('Đã cập nhật lịch trình');
    } else {
      setItineraries([...itineraries, newItinerary]);
      message.success('Đã tạo lịch trình mới');
    }

    setIsModalVisible(false);
    form.resetFields();
    setDays([]);
  };

  const handleAddDay = (values: any) => {
    const newDay: ItineraryDay = {
      day: days.length + 1,
      destinationId: values.destinationId,
      activities: values.activities?.split('\n').filter((a: string) => a.trim()) || [],
      travelTime: values.travelTime,
      travelCost: values.travelCost,
    };
    setDays([...days, newDay]);
    dayForm.resetFields();
  };

  const handleRemoveDay = (dayIndex: number) => {
    setDays(days.filter((_, i) => i !== dayIndex));
  };

  const handleViewDetails = (itinerary: Itinerary) => {
    setSelectedItinerary(itinerary);
    setDetailsVisible(true);
  };

  const dayColumns: ColumnsType<ItineraryDay> = [
    {
      title: 'Ngày',
      dataIndex: 'day',
      key: 'day',
      width: 60,
      render: (day) => <strong>Ngày {day}</strong>,
    },
    {
      title: 'Điểm đến',
      dataIndex: 'destinationId',
      key: 'destinationId',
      render: (id) => {
        const dest = destinations.find((d) => d.id === id);
        return dest ? dest.name : 'N/A';
      },
    },
    {
      title: 'Hoạt động',
      dataIndex: 'activities',
      key: 'activities',
      render: (activities: string[]) => (
        <div>
          {activities.map((activity, idx) => (
            <span key={idx}>
              • {activity}
              <br />
            </span>
          ))}
        </div>
      ),
    },
    {
      title: 'Thời gian di chuyển',
      dataIndex: 'travelTime',
      key: 'travelTime',
      render: (time) => (time ? `${time} phút` : '-'),
    },
    {
      title: 'Hành động',
      key: 'action',
      width: 80,
      render: (_, __, index) => (
        <Button
          type="text"
          danger
          icon={<DeleteOutlined />}
          onClick={() => handleRemoveDay(index)}
        />
      ),
    },
  ];

  const itineraryColumns: ColumnsType<Itinerary> = [
    {
      title: 'Tên lịch trình',
      dataIndex: 'title',
      key: 'title',
      render: (text: string) => <strong>{text}</strong>,
    },
    {
      title: 'Ngày khởi hành',
      dataIndex: 'startDate',
      key: 'startDate',
      render: (date) => dayjs(date).format('DD/MM/YYYY'),
    },
    {
      title: 'Ngày kết thúc',
      dataIndex: 'endDate',
      key: 'endDate',
      render: (date) => dayjs(date).format('DD/MM/YYYY'),
    },
    {
      title: 'Ngân sách',
      dataIndex: 'totalBudget',
      key: 'totalBudget',
      render: (budget) => (
        <span className={styles.budgetCell}>
          <DollarOutlined /> {(budget / 1000000).toFixed(1)}M
        </span>
      ),
    },
    {
      title: 'Số ngày',
      key: 'days',
      render: (_, record) => <span>{record.days.length} ngày</span>,
    },
    {
      title: 'Trạng thái',
      key: 'status',
      render: (_, record) => (
        <Tag color={record.actualSpend > record.totalBudget ? 'red' : 'green'}>
          {record.actualSpend > record.totalBudget ? 'Vượt ngân sách' : 'Bình thường'}
        </Tag>
      ),
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_, record) => (
        <Space>
          <Button
            type="primary"
            size="small"
            onClick={() => handleViewDetails(record)}
          >
            Chi tiết
          </Button>
          <Button
            type="default"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEditItinerary(record)}
          />
          <Button
            type="text"
            danger
            size="small"
            icon={<DeleteOutlined />}
            onClick={() => handleDeleteItinerary(record.id)}
          />
        </Space>
      ),
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Quản lý lịch trình du lịch</h1>
        <Button type="primary" icon={<PlusOutlined />} size="large" onClick={handleAddItinerary}>
          Tạo lịch trình mới
        </Button>
      </div>

      <Card className={styles.tableCard}>
        {itineraries.length === 0 ? (
          <Empty description="Chưa có lịch trình nào" />
        ) : (
          <Table
            columns={itineraryColumns}
            dataSource={itineraries}
            rowKey="id"
            pagination={{ pageSize: 10 }}
            scroll={{ x: 1200 }}
          />
        )}
      </Card>

      {/* Create/Edit Modal */}
      <Modal
        title={editingItinerary ? 'Chỉnh sửa lịch trình' : 'Tạo lịch trình mới'}
        visible={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        width={1000}
        okText="Lưu"
        cancelText="Hủy"
        onOk={() => form.submit()}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSaveItinerary}
          className={styles.form}
        >
          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item
                name="title"
                label="Tên lịch trình"
                rules={[{ required: true, message: 'Vui lòng nhập tên lịch trình' }]}
              >
                <Input placeholder="Ví dụ: Hành trình Phú Quốc 5 ngày" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                name="totalBudget"
                label="Ngân sách tổng (VND)"
                rules={[{ required: true, message: 'Vui lòng nhập ngân sách' }]}
              >
                <InputNumber placeholder="0" min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="description"
            label="Mô tả"
            rules={[{ required: true, message: 'Vui lòng nhập mô tả' }]}
          >
            <Input.TextArea placeholder="Mô tả về lịch trình du lịch của bạn" rows={3} />
          </Form.Item>

          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item
                name="startDate"
                label="Ngày khởi hành"
                rules={[{ required: true, message: 'Vui lòng chọn ngày khởi hành' }]}
              >
                <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                name="endDate"
                label="Ngày kết thúc"
                rules={[{ required: true, message: 'Vui lòng chọn ngày kết thúc' }]}
              >
                <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
              </Form.Item>
            </Col>
          </Row>

          <div className={styles.daysSection}>
            <h3>Các ngày trong lịch trình ({days.length} ngày)</h3>

            {days.length > 0 && (
              <Table
                columns={dayColumns}
                dataSource={days}
                rowKey="day"
                pagination={false}
                size="small"
                className={styles.daysTable}
              />
            )}

            <Card className={styles.addDayCard}>
              <h4>Thêm ngày mới</h4>
              <Form form={dayForm} layout="vertical">
                <Row gutter={16}>
                  <Col xs={24} sm={12}>
                    <Form.Item name="destinationId" label="Điểm đến" rules={[{ required: true }]}>
                      <Select placeholder="Chọn điểm đến">
                        {destinations.map((d) => (
                          <Select.Option key={d.id} value={d.id}>
                            {d.name} ({d.location})
                          </Select.Option>
                        ))}
                      </Select>
                    </Form.Item>
                  </Col>
                  <Col xs={24} sm={12}>
                    <Form.Item name="travelTime" label="Thời gian di chuyển (phút)">
                      <InputNumber placeholder="0" min={0} />
                    </Form.Item>
                  </Col>
                </Row>

                <Form.Item name="activities" label="Các hoạt động (mỗi hoạt động trên một dòng)">
                  <Input.TextArea placeholder="Ví dụ:&#10;Thăm quan các điểm tham quan&#10;Ăn tối tại nhà hàng bãi biển" rows={3} />
                </Form.Item>

                <Button
                  type="dashed"
                  block
                  onClick={() => {
                    dayForm.validateFields().then((values) => {
                      handleAddDay(values);
                    });
                  }}
                >
                  + Thêm ngày
                </Button>
              </Form>
            </Card>
          </div>
        </Form>
      </Modal>

      {/* Details Modal */}
      <Modal
        title={selectedItinerary?.title}
        visible={detailsVisible}
        onCancel={() => setDetailsVisible(false)}
        width={900}
        footer={[
          <Button key="close" onClick={() => setDetailsVisible(false)}>
            Đóng
          </Button>,
        ]}
      >
        {selectedItinerary && (
          <div className={styles.details}>
            <Row gutter={16} className={styles.detailsGrid}>
              <Col xs={24} sm={8}>
                <div className={styles.detailItem}>
                  <span className={styles.label}>Khởi hành:</span>
                  <strong>{dayjs(selectedItinerary.startDate).format('DD/MM/YYYY')}</strong>
                </div>
              </Col>
              <Col xs={24} sm={8}>
                <div className={styles.detailItem}>
                  <span className={styles.label}>Kết thúc:</span>
                  <strong>{dayjs(selectedItinerary.endDate).format('DD/MM/YYYY')}</strong>
                </div>
              </Col>
              <Col xs={24} sm={8}>
                <div className={styles.detailItem}>
                  <span className={styles.label}>Số ngày:</span>
                  <strong>{selectedItinerary.days.length} ngày</strong>
                </div>
              </Col>
            </Row>

            <div className={styles.budgetInfo}>
              <h4>Thông tin ngân sách</h4>
              <Row gutter={16}>
                <Col xs={24} sm={12}>
                  <div className={styles.budgetBox}>
                    <span className={styles.budgetLabel}>Ngân sách</span>
                    <span className={styles.budgetAmount}>
                      {(selectedItinerary.totalBudget / 1000000).toFixed(1)}M VND
                    </span>
                  </div>
                </Col>
                <Col xs={24} sm={12}>
                  <div className={styles.budgetBox}>
                    <span className={styles.budgetLabel}>Đã chi</span>
                    <span
                      className={
                        selectedItinerary.actualSpend > selectedItinerary.totalBudget
                          ? styles.budgetAmountDanger
                          : styles.budgetAmount
                      }
                    >
                      {(selectedItinerary.actualSpend / 1000000).toFixed(1)}M VND
                    </span>
                  </div>
                </Col>
              </Row>
            </div>

            <div className={styles.daysInfo}>
              <h4>Chi tiết các ngày</h4>
              {selectedItinerary.days.map((day) => {
                const dest = destinations.find((d) => d.id === day.destinationId);
                return (
                  <Card key={day.day} className={styles.dayCard}>
                    <strong>Ngày {day.day}</strong>
                    <div className={styles.dayDetails}>
                      <div className={styles.dayDetail}>
                        <EnvironmentOutlined /> <span>{dest?.name}</span>
                      </div>
                      {day.travelTime && (
                        <div className={styles.dayDetail}>
                          <ClockCircleOutlined /> <span>{day.travelTime} phút di chuyển</span>
                        </div>
                      )}
                      <div className={styles.activities}>
                        {day.activities.map((activity, idx) => (
                          <span key={idx} className={styles.activity}>
                            • {activity}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ItineraryManagement;
