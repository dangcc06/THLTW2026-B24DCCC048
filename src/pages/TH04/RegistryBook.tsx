import { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, InputNumber, message, Popconfirm } from 'antd';

export default function RegistryBook() {
  const [data, setData] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  // Load localStorage
  useEffect(() => {
    const saved = localStorage.getItem('registryBooks');
    if (saved) setData(JSON.parse(saved));
  }, []);

  // Save localStorage
  useEffect(() => {
    localStorage.setItem('registryBooks', JSON.stringify(data));
  }, [data]);

  // ➕ Thêm sổ mới
  const handleAdd = async () => {
    const values = await form.validateFields();

    // ❌ check trùng năm
    const existed = data.find(d => d.year === values.year);
    if (existed) {
      message.error('Năm này đã có sổ!');
      return;
    }

    const newBook = {
      id: Date.now().toString(),
      year: values.year,
      currentNumber: 0, // reset về 0
    };

    setData([...data, newBook]);
    setOpen(false);
    form.resetFields();
  };

  // ❌ Xóa
  const handleDelete = (id: string) => {
    setData(data.filter(d => d.id !== id));
  };

  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        + Tạo sổ mới
      </Button>

      <Table
        rowKey="id"
        dataSource={data}
        columns={[
          {
            title: 'Năm',
            dataIndex: 'year',
          },
          {
            title: 'Số hiện tại',
            dataIndex: 'currentNumber',
          },
          {
            title: 'Hành động',
            render: (_, record) => (
              <Popconfirm
                title="Xóa sổ?"
                onConfirm={() => handleDelete(record.id)}
              >
                <Button danger>Xóa</Button>
              </Popconfirm>
            ),
          },
        ]}
      />

      <Modal
        title="Tạo sổ văn bằng"
        visible={open}
        onOk={handleAdd}
        onCancel={() => setOpen(false)}
      >
        <Form form={form}>
          <Form.Item
            name="year"
            label="Năm"
            rules={[{ required: true, message: 'Nhập năm' }]}
          >
            <InputNumber style={{ width: '100%' }} min={2000} max={2100} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}