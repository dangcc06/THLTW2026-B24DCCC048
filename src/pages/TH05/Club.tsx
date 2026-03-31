import { useState } from 'react';
import { Table, Button, Modal, Form, Input, DatePicker, Switch, Upload, Image, Space, Popconfirm } from 'antd';
import { UploadOutlined, EyeOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { UploadProps } from 'antd';
import moment from 'moment';

export default function Club() {
	const [data, setData] = useState<any[]>([]);
	const [open, setOpen] = useState(false);
	const [form] = Form.useForm();
	const [editingId, setEditingId] = useState<string | null>(null);

	// Thêm hoặc chỉnh sửa CLB
	const handleAddOrEdit = async () => {
		const values = await form.validateFields();

		const newData = {
			id: editingId || Date.now().toString(),
			...values,
			date: values.date ? values.date.format('YYYY-MM-DD') : null,
			avatar: values.avatar?.file?.thumbUrl || null,
		};

		if (editingId) {
			setData(data.map((item) => (item.id === editingId ? newData : item)));
		} else {
			setData([...data, newData]);
		}

		setOpen(false);
		setEditingId(null);
		form.resetFields();
	};

	// Xóa CLB
	const handleDelete = (id: string) => {
		setData(data.filter((item) => item.id !== id));
	};

	// Chỉnh sửa CLB
	const handleEdit = (record: any) => {
		setEditingId(record.id);
		form.setFieldsValue({
			...record,
			date: record.date ? moment(record.date) : null,
			avatar: record.avatar ? [{ url: record.avatar, thumbUrl: record.avatar }] : [],
		});
		setOpen(true);
	};

	// Xem thành viên (giả lập popup)
	const handleViewMembers = (record: any) => {
		Modal.info({
			title: `Danh sách thành viên của ${record.name}`,
			content: <p>Hiện tại chưa có dữ liệu thành viên.</p>,
			width: 400,
		});
	};

	const uploadProps: UploadProps = {
		listType: 'picture',
		maxCount: 1,
	};

	const columns = [
		{
			title: 'Ảnh đại diện',
			dataIndex: 'avatar',
			render: (v: string) => (v ? <Image src={v} width={50} /> : '-'),
		},
		{ title: 'Tên CLB', dataIndex: 'name', sorter: (a: any, b: any) => a.name.localeCompare(b.name) },
		{ title: 'Chủ nhiệm', dataIndex: 'leader', sorter: (a: any, b: any) => a.leader?.localeCompare(b.leader) },
		{
			title: 'Ngày thành lập',
			dataIndex: 'date',
			sorter: (a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime(),
		},
		{
			title: 'Hoạt động',
			dataIndex: 'active',
			render: (v: boolean) => (v ? 'Có' : 'Không'),
			filters: [
				{ text: 'Có', value: true },
				{ text: 'Không', value: false },
			],
			onFilter: (value: any, record: any) => record.active === value,
		},
		{
			title: 'Mô tả',
			dataIndex: 'description',
			render: (v: string) => <div dangerouslySetInnerHTML={{ __html: v }} />,
		},
		{
			title: 'Thao tác',
			render: (_: any, record: any) => (
				<Space>
					<Button icon={<EyeOutlined />} onClick={() => handleViewMembers(record)} />
					<Button icon={<EditOutlined />} onClick={() => handleEdit(record)} />
					<Popconfirm title='Bạn có chắc muốn xóa?' onConfirm={() => handleDelete(record.id)}>
						<Button icon={<DeleteOutlined />} danger />
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<>
			<Button type='primary' style={{ marginBottom: 16 }} onClick={() => setOpen(true)}>
				Thêm CLB
			</Button>

			<Table rowKey='id' dataSource={data} columns={columns} pagination={{ pageSize: 5 }} />

			<Modal
				title={editingId ? 'Chỉnh sửa CLB' : 'Thêm CLB'}
				visible={open}
				onOk={handleAddOrEdit}
				onCancel={() => {
					setOpen(false);
					setEditingId(null);
					form.resetFields();
				}}
			>
				<Form form={form} layout='vertical'>
					<Form.Item name='avatar' label='Ảnh đại diện'>
						<Upload {...uploadProps}>
							<Button icon={<UploadOutlined />}>Upload</Button>
						</Upload>
					</Form.Item>

					<Form.Item name='name' label='Tên CLB' rules={[{ required: true }]}>
						<Input />
					</Form.Item>

					<Form.Item name='leader' label='Chủ nhiệm'>
						<Input />
					</Form.Item>

					<Form.Item name='date' label='Ngày thành lập'>
						<DatePicker style={{ width: '100%' }} />
					</Form.Item>

					<Form.Item name='active' label='Hoạt động' valuePropName='checked'>
						<Switch />
					</Form.Item>

					<Form.Item name='description' label='Mô tả (HTML)'>
						<Input.TextArea rows={4} placeholder='Nhập HTML hoặc văn bản mô tả...' />
					</Form.Item>
				</Form>
			</Modal>
		</>
	);
}
