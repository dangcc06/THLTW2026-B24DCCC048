import {
  Card,
  Table,
  Button,
  Modal,
  Form,
  Input,
  DatePicker,
  InputNumber,
  Space,
  Popconfirm,
  Tag,
  Progress,
  Select,
  message,
} from 'antd';
import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { getData, saveData, StudyItem, Goal } from '@/models/BTH2/BTH2';

const BTH2 = () => {
  const [data, setData] = useState(getData());
  const [form] = Form.useForm();
  const [goalForm] = Form.useForm();
  const [open, setOpen] = useState(false);
  const [goalOpen, setGoalOpen] = useState(false);
  const [editing, setEditing] = useState<StudyItem | null>(null);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);

  useEffect(() => {
    saveData(data);
  }, [data]);

  const currentMonth = dayjs().format('YYYY-MM');

  const subjectList = Array.from(
    new Set(data.items.map((i) => i.subject)),
  );

  const totalHoursMonth = data.items
    .filter((i) => i.datetime.startsWith(currentMonth))
    .reduce((sum, i) => sum + i.duration, 0);

  const calculateSubjectHours = (subject: string) =>
    data.items
      .filter(
        (i) =>
          i.subject === subject &&
          i.datetime.startsWith(currentMonth),
      )
      .reduce((sum, i) => sum + i.duration, 0);

  const addOrUpdate = (values: any) => {
    const newItem: StudyItem = {
      id: editing?.id || Date.now().toString(),
      subject: values.subject,
      datetime: values.datetime.format('YYYY-MM-DD HH:mm'),
      duration: values.duration,
      content: values.content,
      note: values.note,
    };

    if (editing) {
      setData({
        ...data,
        items: data.items.map((i) =>
          i.id === editing.id ? newItem : i,
        ),
      });
      message.success('Cập nhật thành công');
    } else {
      setData({ ...data, items: [...data.items, newItem] });
      message.success('Thêm thành công');
    }

    setEditing(null);
    setOpen(false);
    form.resetFields();
  };

  const deleteItem = (id: string) => {
    setData({
      ...data,
      items: data.items.filter((i) => i.id !== id),
    });
    message.success('Đã xóa');
  };

  const columns = [
    { title: 'Môn học', dataIndex: 'subject' },
    { title: 'Ngày giờ', dataIndex: 'datetime' },
    { title: 'Thời lượng (giờ)', dataIndex: 'duration' },
    { title: 'Nội dung', dataIndex: 'content' },
    { title: 'Ghi chú', dataIndex: 'note' },
    {
      title: 'Thao tác',
      render: (_: any, record: StudyItem) => (
        <Space>
          <Button
            onClick={() => {
              setEditing(record);
              form.setFieldsValue({
                ...record,
                datetime: dayjs(record.datetime),
              });
              setOpen(true);
            }}
          >
            Sửa
          </Button>
          <Popconfirm
            title="Xóa?"
            onConfirm={() => deleteItem(record.id)}
          >
            <Button danger>Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const goalsThisMonth = data.goals.filter(
    (g) => g.month === currentMonth,
  );

  const renderGoalStatus = (goal: Goal) => {
    const actual = goal.subject
      ? calculateSubjectHours(goal.subject)
      : totalHoursMonth;

    const percent =
      goal.targetHours > 0
        ? Math.min(100, (actual / goal.targetHours) * 100)
        : 0;

    return (
      <>
        <Progress percent={Math.round(percent)} />
        {percent >= 100 ? (
          <Tag color="green">Đã đạt</Tag>
        ) : (
          <Tag color="red">Chưa đạt</Tag>
        )}
      </>
    );
  };

  const setGoal = (values: any) => {
    const newGoal: Goal = {
      id: editingGoal?.id || Date.now().toString(),
      subject: values.subject || undefined,
      month: currentMonth,
      targetHours: values.targetHours,
    };

    if (editingGoal) {
      setData({
        ...data,
        goals: data.goals.map((g) =>
          g.id === editingGoal.id ? newGoal : g,
        ),
      });
      message.success('Cập nhật mục tiêu');
    } else {
      const filtered = data.goals.filter(
        (g) =>
          !(
            g.month === currentMonth &&
            g.subject === newGoal.subject
          ),
      );

      setData({
        ...data,
        goals: [...filtered, newGoal],
      });
      message.success('Đặt mục tiêu thành công');
    }

    setEditingGoal(null);
    setGoalOpen(false);
    goalForm.resetFields();
  };

  return (
    <div style={{ padding: 24 }}>
      <Card
        title="📚 Quản lý học tập"
        extra={
          <Space>
            <Button type="primary" onClick={() => setOpen(true)}>
              Thêm môn học
            </Button>
            <Button onClick={() => setGoalOpen(true)}>
              Đặt mục tiêu tháng
            </Button>
          </Space>
        }
      >
        <Table
          rowKey="id"
          columns={columns}
          dataSource={data.items}
        />
      </Card>

      <Card title="🎯 Mục tiêu tháng" style={{ marginTop: 24 }}>
        {goalsThisMonth.map((goal) => (
          <Card
            key={goal.id}
            type="inner"
            title={
              goal.subject
                ? `Môn ${goal.subject}`
                : 'Tổng thời lượng tháng'
            }
            extra={
              <Space>
                <Button
                  size="small"
                  onClick={() => {
                    setEditingGoal(goal);
                    goalForm.setFieldsValue({
                      subject: goal.subject,
                      targetHours: goal.targetHours,
                    });
                    setGoalOpen(true);
                  }}
                >
                  Sửa
                </Button>
                <Button
                  size="small"
                  danger
                  onClick={() =>
                    setData({
                      ...data,
                      goals: data.goals.filter(
                        (g) => g.id !== goal.id,
                      ),
                    })
                  }
                >
                  Xóa
                </Button>
              </Space>
            }
            style={{ marginBottom: 16 }}
          >
            {renderGoalStatus(goal)}
          </Card>
        ))}
      </Card>

      <Modal
        visible={open}
        onCancel={() => setOpen(false)}
        onOk={() => form.submit()}
        title={editing ? 'Sửa môn học' : 'Thêm môn học'}
      >
        <Form form={form} layout="vertical" onFinish={addOrUpdate}>
          <Form.Item name="subject" label="Môn học" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item
            name="datetime"
            label="Ngày giờ học"
            rules={[{ required: true }]}
          >
            <DatePicker showTime style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="duration"
            label="Thời lượng (giờ)"
            rules={[{ required: true }]}
          >
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item name="content" label="Nội dung">
            <Input />
          </Form.Item>

          <Form.Item name="note" label="Ghi chú">
            <Input />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        visible={goalOpen}
        onCancel={() => {
          setGoalOpen(false);
          setEditingGoal(null);
        }}
        onOk={() => goalForm.submit()}
        title={editingGoal ? 'Sửa mục tiêu tháng' : 'Đặt mục tiêu tháng'}
      >
        <Form form={goalForm} layout="vertical" onFinish={setGoal}>
          <Form.Item name="subject" label="Môn học (để trống nếu tổng)">
            <Select allowClear placeholder="Chọn môn học">
              {subjectList.map((sub) => (
                <Select.Option key={sub} value={sub}>
                  {sub}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="targetHours"
            label="Số giờ mục tiêu"
            rules={[{ required: true }]}
          >
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default BTH2;