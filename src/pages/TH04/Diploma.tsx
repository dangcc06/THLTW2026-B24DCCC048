import { useState, useEffect } from 'react';
import {
  Form,
  Input,
  Button,
  DatePicker,
  Select,
  Card,
  message,
} from 'antd';

export default function Diploma() {
  const [form] = Form.useForm();

  const [fields, setFields] = useState<any[]>([]);
  const [decisions, setDecisions] = useState<any[]>([]);
  const [diplomas, setDiplomas] = useState<any[]>([]);
  const [soVaoSo, setSoVaoSo] = useState<number | null>(null);
const [books, setBooks] = useState<any[]>([]);
  // Load data
  useEffect(() => {
  setFields(JSON.parse(localStorage.getItem('fieldConfig') || '[]'));
  setDecisions(JSON.parse(localStorage.getItem('decisions') || '[]'));
  setDiplomas(JSON.parse(localStorage.getItem('diplomas') || '[]'));
  setBooks(JSON.parse(localStorage.getItem('registryBooks') || '[]')); // 🔥 THÊM
}, []);
const increaseSo = (decisionId: string) => {
  const decisions = JSON.parse(localStorage.getItem('decisions') || '[]');
  const books = JSON.parse(localStorage.getItem('registryBooks') || '[]');

  const decision = decisions.find((d: any) => d.id === decisionId);
  if (!decision) return null;

  const bookIndex = books.findIndex(
    (b: any) => b.id === decision.registryBookId
  );

  if (bookIndex === -1) return null;

  books[bookIndex].currentNumber += 1;

  localStorage.setItem('registryBooks', JSON.stringify(books));

  return books[bookIndex].currentNumber;
};
  // Khi chọn quyết định
 const handleDecisionChange = (value: string) => {
  const decisions = JSON.parse(localStorage.getItem('decisions') || '[]');
  const books = JSON.parse(localStorage.getItem('registryBooks') || '[]');

  const decision = decisions.find((d: any) => d.id === value);
  if (!decision) return;

  const book = books.find((b: any) => b.id === decision.registryBookId);
  if (!book) return;

  // 👉 chỉ hiển thị số tiếp theo (chưa lưu)
  setSoVaoSo((book.currentNumber || 0) + 1);
};

  // Render dynamic field
  const renderField = (field: any) => {
    switch (field.type) {
      case 'string':
        return <Input />;
      case 'number':
        return <Input type="number" />;
      case 'date':
        return <DatePicker style={{ width: '100%' }} />;
      default:
        return <Input />;
    }
  };

  // Submit
 const onFinish = (values: any) => {
  const realSo = increaseSo(values.decisionId);

  if (!realSo) {
    message.error('Không tạo được số vào sổ!');
    return;
  }

  const newDiploma = {
    id: Date.now().toString(),
    soVaoSo: realSo,
    ...values,
  };

  setDiplomas([...diplomas, newDiploma]);

  message.success('Lưu thành công');

  form.resetFields();
  setSoVaoSo(null);
};

  return (
    <Card title="Thêm văn bằng">
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item
  name="bookId"
  label="Sổ văn bằng (Năm)"
  rules={[{ required: true }]}
>
  <Select
    placeholder="Chọn năm"
    onChange={(value) => {
      const book = books.find((b) => b.id === value);
      if (!book) return;

      // 👉 hiển thị số tiếp theo
      setSoVaoSo((book.currentNumber || 0) + 1);
    }}
    options={(books || []).map(b => ({
      label: `Năm ${b.year}`,
      value: b.id,
    }))}
  />
</Form.Item>
        {/* Quyết định */}
        <Form.Item
          name="decisionId"
          label="Quyết định"
          rules={[{ required: true }]}
        >
          <Select
  placeholder="Chọn quyết định"
  onChange={handleDecisionChange}
  options={(decisions || []).map(d => ({
    label: `${d.soQD} - ${d.trichYeu}`,
    value: d.id,
  }))}
/>
        </Form.Item>

        {/* Số vào sổ */}
        <Form.Item label="Số vào sổ">
          <Input value={soVaoSo || ''} disabled />
        </Form.Item>

        {/* Default fields */}
        <Form.Item name="soHieu" label="Số hiệu" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="msv" label="MSV" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="hoTen" label="Họ tên" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="ngaySinh" label="Ngày sinh">
          <DatePicker style={{ width: '100%' }} />
        </Form.Item>

        {/* Dynamic fields */}
        {fields.map(field => (
          <Form.Item key={field.id} name={field.id} label={field.name}>
            {renderField(field)}
          </Form.Item>
        ))}

        <Button type="primary" htmlType="submit">
          Lưu
        </Button>
      </Form>
    </Card>
  );
}