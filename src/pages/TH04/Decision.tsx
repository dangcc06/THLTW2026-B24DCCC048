import { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, DatePicker, Select } from 'antd';

export default function Decision() {
  const [data, setData] = useState<any[]>([]);
  const [books, setBooks] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  // Load decisions
  useEffect(() => {
    const saved = localStorage.getItem('decisions');
    if (saved) setData(JSON.parse(saved));
  }, []);

  // Save decisions
  useEffect(() => {
    localStorage.setItem('decisions', JSON.stringify(data));
  }, [data]);

  // Load books
  useEffect(() => {
    const saved = localStorage.getItem('registryBooks');
    if (saved) setBooks(JSON.parse(saved));
  }, []);

  const handleAdd = async () => {
    const values = await form.validateFields();

    const newItem = {
      id: Date.now().toString(),
      soQD: values.soQD,
      trichYeu: values.trichYeu,
      ngayBanHanh: values.ngayBanHanh?.format('YYYY-MM-DD'),
      registryBookId: values.registryBookId, // 🔥 QUAN TRỌNG
      lookupCount: 0,
    };

    setData([...data, newItem]);

    form.resetFields();
    setOpen(false);
  };

  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        Thêm QĐ
      </Button>

      <Table
        rowKey="id"
        dataSource={data}
        columns={[
          { title: 'Số QĐ', dataIndex: 'soQD' },
          { title: 'Trích yếu', dataIndex: 'trichYeu' },
          { title: 'Ngày', dataIndex: 'ngayBanHanh' },
          { title: 'Lượt tra cứu', dataIndex: 'lookupCount' },
        ]}
      />

      <Modal visible={open} onOk={handleAdd} onCancel={() => setOpen(false)}>
        <Form form={form} layout="vertical">
          <Form.Item name="soQD" label="Số QĐ" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="trichYeu" label="Trích yếu">
            <Input />
          </Form.Item>

          <Form.Item name="ngayBanHanh" label="Ngày">
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>

          {/* 🔥 CHỌN SỔ */}
          <Form.Item
            name="registryBookId"
            label="Sổ văn bằng"
            rules={[{ required: true }]}
          >
            <Select
              placeholder="Chọn sổ"
              options={(books || []).map(b => ({
                label: `Năm ${b.year}`,
                value: b.id,
              }))}
            />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}