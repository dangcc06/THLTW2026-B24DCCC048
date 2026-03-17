import { useState } from 'react';
import {
  Table,
  Button,
  Modal,
  Form,
  Select,
  Input,
  InputNumber,
  Space,
  message,
} from 'antd';
import { getData, saveData } from '@/models/TH03/TH03';

export default () => {
  const [data, setData] = useState(getData());
  const [open, setOpen] = useState(false);
  const [replyOpen, setReplyOpen] = useState(false);
  const [currentReview, setCurrentReview] = useState<any>(null);

  const [form] = Form.useForm();
  const [replyForm] = Form.useForm();

  // ✅ chỉ booking hoàn thành & chưa được đánh giá
  const availableBookings = data.bookings.filter(
    (b: any) =>
      b.status === 'Hoàn thành' &&
      !data.reviews.some((r: any) => r.bookingId === b.id)
  );

  // ✅ thêm review (gắn với booking)
  const submit = (values: any) => {
    const newReview = {
      id: Date.now().toString(),
      bookingId: values.bookingId,
      employeeId: values.employeeId,
      rating: values.rating,
      comment: values.comment,
    };

    const newData = {
      ...data,
      reviews: [...data.reviews, newReview],
    };

    setData(newData);
    saveData(newData);
    message.success('Đánh giá thành công');
    setOpen(false);
    form.resetFields();
  };

  // ✅ phản hồi
  const submitReply = (values: any) => {
    const newData = {
      ...data,
      reviews: data.reviews.map((r: any) =>
        r.id === currentReview.id
          ? { ...r, response: values.response }
          : r
      ),
    };

    setData(newData);
    saveData(newData);
    message.success('Đã phản hồi');
    setReplyOpen(false);
    replyForm.resetFields();
  };

  // ✅ rating trung bình
  const getAvg = (employeeId: string) => {
    const list = data.reviews.filter((r: any) => r.employeeId === employeeId);
    if (!list.length) return '0.0';
    return (
      list.reduce((sum: number, r: any) => sum + r.rating, 0) /
      list.length
    ).toFixed(1);
  };

  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        Thêm đánh giá
      </Button>

      {/* TABLE REVIEW */}
      <Table
        rowKey="id"
        dataSource={data.reviews}
        columns={[
          {
            title: 'Nhân viên',
            render: (_: any, r: any) =>
              data.employees.find((e: any) => e.id === r.employeeId)?.name,
          },
          { title: 'Rating', dataIndex: 'rating' },
          { title: 'Comment', dataIndex: 'comment' },
          {
            title: 'Phản hồi',
            dataIndex: 'response',
            render: (text: string) => text || 'Chưa phản hồi',
          },
        ]}
      />

      <h3 style={{ marginTop: 24 }}>⭐ Đánh giá trung bình</h3>

      {/* TABLE AVG */}
      <Table
        rowKey="id"
        dataSource={data.employees}
        pagination={false}
        columns={[
          { title: 'Tên', dataIndex: 'name' },
          {
            title: 'Rating TB',
            render: (_: any, r: any) => getAvg(r.id),
          },
          {
            title: 'Action',
            render: (_: any, emp: any) => {
              const empReviews = data.reviews.filter(
                (r: any) => r.employeeId === emp.id
              );

              return (
                <Space direction="vertical">
                  {empReviews.map((rv: any) => (
                    <Button
                      key={rv.id}
                      size="small"
                      onClick={() => {
                        setCurrentReview(rv);
                        replyForm.setFieldsValue({
                          response: rv.response,
                        });
                        setReplyOpen(true);
                      }}
                    >
                      Phản hồi
                    </Button>
                  ))}
                </Space>
              );
            },
          },
        ]}
      />

      {/* MODAL ADD */}
      <Modal
        title="Đánh giá"
        visible={open}
        onOk={() => form.submit()}
        onCancel={() => setOpen(false)}
      >
        <Form form={form} onFinish={submit} layout="vertical">
          <Form.Item
            name="bookingId"
            label="Chọn lịch đã hoàn thành"
            rules={[{ required: true }]}
          >
            <Select
              onChange={(value) => {
                const booking = availableBookings.find(
                  (b: any) => b.id === value
                );
                form.setFieldsValue({ employeeId: booking.employeeId });
              }}
            >
              {availableBookings.map((b: any) => {
                const emp = data.employees.find(
                  (e: any) => e.id === b.employeeId
                );
                return (
                  <Select.Option key={b.id} value={b.id}>
                    {emp?.name} - {b.time}
                  </Select.Option>
                );
              })}
            </Select>
          </Form.Item>

          <Form.Item name="employeeId" hidden>
            <Input />
          </Form.Item>

          <Form.Item
            name="rating"
            label="Rating"
            rules={[{ required: true }]}
          >
            <InputNumber min={1} max={5} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item name="comment" label="Nhận xét">
            <Input />
          </Form.Item>
        </Form>
      </Modal>

      {/* MODAL REPLY */}
      <Modal
        title="Phản hồi đánh giá"
        visible={replyOpen}
        onOk={() => replyForm.submit()}
        onCancel={() => setReplyOpen(false)}
      >
        <Form form={replyForm} onFinish={submitReply} layout="vertical">
          <Form.Item name="response" label="Nội dung phản hồi">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};
