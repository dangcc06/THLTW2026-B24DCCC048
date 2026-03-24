import { useState, useEffect } from 'react';
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  Popconfirm,
  message,
  Space,
} from 'antd';

export default function FieldConfig() {
  const [fields, setFields] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form] = Form.useForm();

  // Load data
  useEffect(() => {
    const saved = localStorage.getItem('fieldConfig');
    if (saved) setFields(JSON.parse(saved));
  }, []);

  // Save data
  useEffect(() => {
    localStorage.setItem('fieldConfig', JSON.stringify(fields));
  }, [fields]);

  // ➕ Thêm / ✏️ sửa
  const handleSubmit = async () => {
    const values = await form.validateFields();

    if (editing) {
      // update
      const newData = fields.map(f =>
        f.id === editing.id ? { ...f, ...values } : f
      );
      setFields(newData);
      message.success('Cập nhật thành công');
    } else {
      // create
      const newField = {
        id: Date.now().toString(),
        ...values,
      };
      setFields([...fields, newField]);
      message.success('Thêm thành công');
    }

    setOpen(false);
    setEditing(null);
    form.resetFields();
  };

  // ✏️ edit
  const handleEdit = (record: any) => {
    setEditing(record);
    setOpen(true);
    form.setFieldsValue(record);
  };

  // ❌ delete
  const handleDelete = (id: string) => {
    setFields(fields.filter(f => f.id !== id));
    message.success('Đã xóa');
  };

  return (
    <>
      <Button
        type="primary"
        onClick={() => {
          setOpen(true);
          setEditing(null);
          form.resetFields();
        }}
      >
        + Thêm field
      </Button>

      <Table
        rowKey="id"
        dataSource={fields}
        style={{ marginTop: 16 }}
        columns={[
          {
            title: 'Tên field',
            dataIndex: 'name',
          },
          {
            title: 'Kiểu dữ liệu',
            dataIndex: 'type',
          },
          {
            title: 'Hành động',
            render: (_, record) => (
              <Space>
                <Button onClick={() => handleEdit(record)}>Sửa</Button>
                <Popconfirm
                  title="Xóa field?"
                  onConfirm={() => handleDelete(record.id)}
                >
                  <Button danger>Xóa</Button>
                </Popconfirm>
              </Space>
            ),
          },
        ]}
      />

      <Modal
        title={editing ? 'Chỉnh sửa field' : 'Thêm field'}
        visible={open}
        onOk={handleSubmit}
        onCancel={() => setOpen(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Tên field"
            rules={[{ required: true, message: 'Nhập tên field' }]}
          >
            <Input placeholder="Ví dụ: Nơi sinh, Điểm TB..." />
          </Form.Item>

          <Form.Item
            name="type"
            label="Kiểu dữ liệu"
            rules={[{ required: true }]}
          >
            <Select
              options={[
                { label: 'String', value: 'string' },
                { label: 'Number', value: 'number' },
                { label: 'Date', value: 'date' },
              ]}
            />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}