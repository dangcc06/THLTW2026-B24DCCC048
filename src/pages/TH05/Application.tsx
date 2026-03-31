import { useState } from 'react';
import { Table, Button, Tag, Modal, Form, Input, Select, Space, Popconfirm, message } from 'antd';
import { EyeOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
interface ApplicationRow {
	id: string;
	name: string;
	email: string;
	phone: string;
	gender: string;
	address: string;
	skills: string;
	club: string;
	reason: string;
	status: 'Pending' | 'Approved' | 'Rejected';
	note?: string;
}
export default function Application() {
	// ================= Mock Data =================
	const mockClubs = [
		{ id: '1', name: 'CLB Bóng đá' },
		{ id: '2', name: 'CLB Âm nhạc' },
		{ id: '3', name: 'CLB Nghệ thuật' },
	];

	const mockData = [
		{
			id: '1',
			name: 'Nguyen Van A',
			email: 'a@example.com',
			phone: '0123456789',
			gender: 'Nam',
			address: 'Hà Nội',
			skills: 'Bóng đá',
			club: 'CLB Bóng đá',
			reason: 'Yêu thích thể thao',
			status: 'Pending',
			note: '',
		},
		{
			id: '2',
			name: 'Tran Thi B',
			email: 'b@example.com',
			phone: '0987654321',
			gender: 'Nữ',
			address: 'Hồ Chí Minh',
			skills: 'Âm nhạc',
			club: 'CLB Âm nhạc',
			reason: 'Thích ca hát',
			status: 'Pending',
			note: '',
		},
	];

	// ================= State =================
	const [data, setData] = useState<any[]>(mockData);
	const [selectedRowKeys, setSelectedRowKeys] = useState<any[]>([]);
	const [modalOpen, setModalOpen] = useState(false);
	const [rejectOpen, setRejectOpen] = useState(false);
	const [editingId, setEditingId] = useState<string | null>(null);
	const [history, setHistory] = useState<any[]>([]);
	const [form] = Form.useForm();

	// ================= Functions =================
	const handleAddOrEdit = async () => {
		const values = await form.validateFields();
		const newData = {
			id: editingId || Date.now().toString(),
			status: values.status || 'Pending',
			reason: values.reason || '',
			note: values.note || '',
			...values,
		};

		if (editingId) {
			setData(data.map((item) => (item.id === editingId ? newData : item)));
			message.success('Cập nhật đơn thành công');
		} else {
			setData([...data, newData]);
			message.success('Thêm đơn thành công');
		}

		setEditingId(null);
		setModalOpen(false);
		form.resetFields();
	};

	const handleView = (record: any) => {
		Modal.info({
			title: `Chi tiết đơn của ${record.name}`,
			width: 600,
			content: (
				<div>
					{Object.entries(record).map(([k, v]) => (
						<p key={k}>
							<b>{k}:</b> {v?.toString()}
						</p>
					))}
				</div>
			),
		});
	};

	const handleEdit = (record: any) => {
		setEditingId(record.id);
		form.setFieldsValue(record);
		setModalOpen(true);
	};

	const handleDelete = (id: string) => {
		setData(data.filter((item) => item.id !== id));
		message.success('Xóa đơn thành công');
	};

	const handleApprove = () => {
		if (!selectedRowKeys.length) return;
		const now = new Date().toLocaleString();
		setData(
			data.map((item) => (selectedRowKeys.includes(item.id) ? { ...item, status: 'Approved', reason: '' } : item)),
		);
		setHistory([
			...history,
			...selectedRowKeys.map((id) => ({
				id,
				action: 'Approved',
				time: now,
			})),
		]);
		setSelectedRowKeys([]);
		message.success(`Đã duyệt ${selectedRowKeys.length} đơn`);
	};

	const handleReject = async () => {
		const values = await form.validateFields();
		const now = new Date().toLocaleString();
		setData(
			data.map((item) =>
				selectedRowKeys.includes(item.id) ? { ...item, status: 'Rejected', reason: values.reason } : item,
			),
		);
		setHistory([
			...history,
			...selectedRowKeys.map((id) => ({
				id,
				action: 'Rejected',
				time: now,
				reason: values.reason,
			})),
		]);
		setRejectOpen(false);
		setSelectedRowKeys([]);
		form.resetFields();
		message.success('Đã từ chối các đơn đã chọn');
	};

	// ================= Columns =================
	const columns = [
		{ title: 'Họ tên', dataIndex: 'name', sorter: (a: any, b: any) => a.name.localeCompare(b.name) },
		{ title: 'Email', dataIndex: 'email' },
		{ title: 'SĐT', dataIndex: 'phone' },
		{ title: 'Giới tính', dataIndex: 'gender' },
		{ title: 'Địa chỉ', dataIndex: 'address' },
		{ title: 'Sở trường', dataIndex: 'skills' },
		{
			title: 'Câu lạc bộ',
			dataIndex: 'club',
			filters: mockClubs.map((c) => ({ text: c.name, value: c.name })),
			onFilter: (value: string | number | boolean, record: ApplicationRow) => record.club === (value as string),
		},
		{ title: 'Lý do đăng ký', dataIndex: 'reason' },
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			render: (s: string) => <Tag color={s === 'Approved' ? 'green' : s === 'Rejected' ? 'red' : 'blue'}>{s}</Tag>,
			filters: [
				{ text: 'Pending', value: 'Pending' },
				{ text: 'Approved', value: 'Approved' },
				{ text: 'Rejected', value: 'Rejected' },
			],
			onFilter: (value: any, record: any) => record.status === value,
		},
		{ title: 'Ghi chú', dataIndex: 'note' },
		{
			title: 'Thao tác',
			render: (_: any, record: any) => (
				<Space>
					<Button icon={<EyeOutlined />} onClick={() => handleView(record)} />
					<Button icon={<EditOutlined />} onClick={() => handleEdit(record)} />
					<Popconfirm title='Bạn có chắc muốn xóa?' onConfirm={() => handleDelete(record.id)}>
						<Button danger icon={<DeleteOutlined />} />
					</Popconfirm>
				</Space>
			),
		},
	];

	// ================= Render =================
	return (
		<>
			<Space style={{ marginBottom: 16 }}>
				<Button type='primary' onClick={() => setModalOpen(true)}>
					Thêm đơn
				</Button>
				<Button type='primary' disabled={!selectedRowKeys.length} onClick={handleApprove}>
					Duyệt ({selectedRowKeys.length})
				</Button>
				<Button danger disabled={!selectedRowKeys.length} onClick={() => setRejectOpen(true)}>
					Từ chối ({selectedRowKeys.length})
				</Button>
			</Space>

			<Table
				rowKey='id'
				rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }}
				dataSource={data}
				columns={columns}
				pagination={{ pageSize: 5 }}
			/>

			{/* Modal thêm/chỉnh sửa */}
			<Modal
				title={editingId ? 'Chỉnh sửa đơn' : 'Thêm đơn'}
				visible={modalOpen}
				onOk={handleAddOrEdit}
				onCancel={() => {
					setModalOpen(false);
					setEditingId(null);
					form.resetFields();
				}}
				width={600}
			>
				<Form form={form} layout='vertical'>
					<Form.Item name='name' label='Họ tên' rules={[{ required: true }]}>
						<Input />
					</Form.Item>
					<Form.Item name='email' label='Email' rules={[{ required: true }]}>
						<Input />
					</Form.Item>
					<Form.Item name='phone' label='SĐT'>
						<Input />
					</Form.Item>
					<Form.Item name='gender' label='Giới tính'>
						<Select>
							<Select.Option value='Nam'>Nam</Select.Option>
							<Select.Option value='Nữ'>Nữ</Select.Option>
						</Select>
					</Form.Item>
					<Form.Item name='address' label='Địa chỉ'>
						<Input />
					</Form.Item>
					<Form.Item name='skills' label='Sở trường'>
						<Input />
					</Form.Item>
					<Form.Item name='club' label='Câu lạc bộ'>
						<Select>
							{mockClubs.map((c) => (
								<Select.Option key={c.id} value={c.name}>
									{c.name}
								</Select.Option>
							))}
						</Select>
					</Form.Item>
					<Form.Item name='reason' label='Lý do đăng ký'>
						<Input.TextArea rows={3} />
					</Form.Item>
					<Form.Item name='note' label='Ghi chú'>
						<Input.TextArea rows={2} />
					</Form.Item>
				</Form>
			</Modal>

			{/* Modal từ chối */}
			<Modal
				title='Nhập lý do từ chối'
				visible={rejectOpen}
				onOk={handleReject}
				onCancel={() => {
					setRejectOpen(false);
					form.resetFields();
				}}
			>
				<Form form={form} layout='vertical'>
					<Form.Item name='reason' label='Lý do' rules={[{ required: true }]}>
						<Input.TextArea rows={3} />
					</Form.Item>
				</Form>
			</Modal>
		</>
	);
}
