import { useState } from 'react';
import { Table, Button, Modal, Form, Input, Popconfirm } from 'antd';
import { getData, saveData, Service } from '@/models/TH03/TH03';

export default () => {
	const [data, setData] = useState(getData());
	const [open, setOpen] = useState(false);
	const [editing, setEditing] = useState<Service | null>(null);
	const [form] = Form.useForm();

	const submit = (values: Service) => {
		let newData;
        const { id, ...rest } = values;
		if (editing) {
			newData = {
				...data,
				services: data.services.map((s: Service) =>
					s.id === editing.id ? { ...s, ...values } : s
				),
			};
		} else {
			newData = {
				...data,
				services: [
					...data.services,
					{ id: Date.now().toString(), ...rest, },
				],
			};
		}

		setData(newData);
		saveData(newData);
		setOpen(false);
		setEditing(null);
		form.resetFields();
	};

	const remove = (id: string) => {
		const newData = {
			...data,
			services: data.services.filter((s: Service) => s.id !== id),
		};
		setData(newData);
		saveData(newData);
	};

	return (
		<>
			<Button type="primary" onClick={() => setOpen(true)}>Thêm dịch vụ</Button>

			<Table rowKey="id" dataSource={data.services} columns={[
				{ title: 'Tên', dataIndex: 'name' },
				{ title: 'Giá', dataIndex: 'price' },
				{ title: 'Thời gian', dataIndex: 'duration' },
				{
					title: 'Action',
					render: (_: any, r: Service) => (
						<>
							<Button onClick={() => {
								setEditing(r);
								form.setFieldsValue(r);
								setOpen(true);
							}}>Sửa</Button>
							<Popconfirm
                            title="Bạn có chắc muốn xóa?" 
                            onConfirm={() => remove(r.id)}>
								<Button danger>Xóa</Button>
							</Popconfirm>
						</>
					),
				},
			]} />

			<Modal visible={open} onOk={() => form.submit()} onCancel={() => setOpen(false)}>
				<Form form={form} onFinish={submit} layout="vertical">
					<Form.Item name="name" label="Tên"><Input /></Form.Item>
					<Form.Item name="price" label="Giá"><Input /></Form.Item>
					<Form.Item name="duration" label="Thời gian"><Input /></Form.Item>
				</Form>
			</Modal>
		</>
	);
};