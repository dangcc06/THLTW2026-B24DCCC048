import { useState, useEffect } from 'react';
import {
  Form,
  Input,
  Button,
  DatePicker,
  Table,
  Card,
  message,
  Modal,
} from 'antd';

export default function Search() {
  const [form] = Form.useForm();

  const [diplomas, setDiplomas] = useState<any[]>([]);
  const [decisions, setDecisions] = useState<any[]>([]);
  const [result, setResult] = useState<any[]>([]);
  const [detail, setDetail] = useState<any>(null);

  // Load data
  useEffect(() => {
    setDiplomas(JSON.parse(localStorage.getItem('diplomas') || '[]'));
    setDecisions(JSON.parse(localStorage.getItem('decisions') || '[]'));
  }, []);

  // 🔍 Search
  const onFinish = (values: any) => {
    const filled = Object.values(values).filter(v => v);

    if (filled.length < 2) {
      message.error('Nhập ít nhất 2 điều kiện');
      return;
    }

    const filtered = diplomas.filter(d => {
      return (
        (!values.soHieu || d.soHieu.includes(values.soHieu)) &&
        (!values.soVaoSo || d.soVaoSo == values.soVaoSo) &&
        (!values.msv || d.msv.includes(values.msv)) &&
        (!values.hoTen || d.hoTen.toLowerCase().includes(values.hoTen.toLowerCase())) &&
        (!values.ngaySinh || d.ngaySinh === values.ngaySinh?.format('YYYY-MM-DD'))
      );
    });

    setResult(filtered);
  };

  // 👁️ Xem chi tiết + tăng lượt tra cứu
  const handleView = (record: any) => {
    const decision = decisions.find(d => d.id === record.decisionId);

    if (decision) {
      decision.lookupCount += 1;
      localStorage.setItem('decisions', JSON.stringify(decisions));
    }

    setDetail({
      ...record,
      decision,
    });
  };

  return (
    <Card title="Tra cứu văn bằng">
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item name="soHieu" label="Số hiệu văn bằng">
          <Input />
        </Form.Item>

        <Form.Item name="soVaoSo" label="Số vào sổ">
          <Input />
        </Form.Item>

        <Form.Item name="msv" label="Mã sinh viên">
          <Input />
        </Form.Item>

        <Form.Item name="hoTen" label="Họ tên">
          <Input />
        </Form.Item>

        <Form.Item name="ngaySinh" label="Ngày sinh">
          <DatePicker style={{ width: '100%' }} />
        </Form.Item>

        <Button type="primary" htmlType="submit">
          Tra cứu
        </Button>
      </Form>

      {/* Kết quả */}
      <Table
        style={{ marginTop: 20 }}
        rowKey="id"
        dataSource={result}
        columns={[
          { title: 'Số hiệu', dataIndex: 'soHieu' },
          { title: 'MSV', dataIndex: 'msv' },
          { title: 'Họ tên', dataIndex: 'hoTen' },
          { title: 'Số vào sổ', dataIndex: 'soVaoSo' },
          {
            title: 'Chi tiết',
            render: (_, record) => (
              <Button onClick={() => handleView(record)}>Xem</Button>
            ),
          },
        ]}
      />

      {/* Modal chi tiết */}
      <Modal
        visible={!!detail}
        onCancel={() => setDetail(null)}
        footer={null}
        title="Chi tiết văn bằng"
      >
        {detail && (
          <>
            <p><b>Số hiệu:</b> {detail.soHieu}</p>
            <p><b>MSV:</b> {detail.msv}</p>
            <p><b>Họ tên:</b> {detail.hoTen}</p>
            <p><b>Số vào sổ:</b> {detail.soVaoSo}</p>

            <hr />

            <p><b>Quyết định:</b> {detail.decision?.soQD}</p>
            <p><b>Ngày:</b> {detail.decision?.ngayBanHanh}</p>
            <p><b>Lượt tra cứu:</b> {detail.decision?.lookupCount}</p>
          </>
        )}
      </Modal>
    </Card>
  );
}