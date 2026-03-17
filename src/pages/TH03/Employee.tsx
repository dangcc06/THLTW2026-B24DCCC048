import { useState } from 'react';
import {
	Table,
	Button,
	Modal,
	Form,
	Input,
	InputNumber,
	Popconfirm,
	Space,
	Select,
	TimePicker,
	message,
} from 'antd';
import dayjs from 'dayjs';
import { getData, saveData, Employee } from '@/models/TH03/TH03';

export default () => {
	const [data, setData] = useState(getData());
	const [open, setOpen] = useState(false);
	const [editing, setEditing] = useState<Employee | null>(null);
	const [form] = Form.useForm();

	const submit = (values: any) => {
		// 🔥 convert time
		const workingDays = values.workingDays.map((d: any) => {
			if (d.end.isBefore(d.start)) {
				message.error('Giờ kết thúc phải lớn hơn giờ bắt đầu');
				throw new Error();
			}

			return {
				day: d.day,
				start: d.start.format('HH:mm'),
				end: d.end.format('HH:mm'),
			};
		});

		let newData;

		const payload = {
			name: values.name,
			maxPerDay: values.maxPerDay,
			workingDays,
		};

		if (editing) {
			newData = {
				...data,
				employees: data.employees.map((e: Employee) =>
					e.id === editing.id ? { ...e, ...payload } : e
				),
			};
		} else {
			newData = {
				...data,
				employees: [
					...data.employees,
					{
						id: Date.now().toString(),
						...payload,
					},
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
			employees: data.employees.filter((e: Employee) => e.id !== id),
		};
		setData(newData);
		saveData(newData);
	};

	const columns = [
		{ title: 'Tên', dataIndex: 'name' },
		{ title: 'Số khách/ngày', dataIndex: 'maxPerDay' },
		{
			title: 'Lịch làm',
			render: (_: any, r: Employee) =>
				r.workingDays
					?.map((d) => `${d.day}: ${d.start} - ${d.end}`)
					.join(', '),
		},
		{
			title: 'Action',
			render: (_: any, r: Employee) => (
				<Space>
					<Button
						onClick={() => {
							setEditing(r);

							form.setFieldsValue({
								name: r.name,
								maxPerDay: r.maxPerDay,
								workingDays: r.workingDays.map((d) => ({
									day: d.day,
									start: dayjs(d.start, 'HH:mm'),
									end: dayjs(d.end, 'HH:mm'),
								})),
							});

							setOpen(true);
						}}
					>
						Sửa
					</Button>

					<Popconfirm title="Xóa?" onConfirm={() => remove(r.id)}>
						<Button danger>Xóa</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<>
			<Button type="primary" onClick={() => setOpen(true)}>
				Thêm nhân viên
			</Button>

			<Table rowKey="id" dataSource={data.employees} columns={columns} />

			<Modal
				title="Nhân viên"
				visible={open}
				onOk={() => form.submit()}
				onCancel={() => setOpen(false)}
			>
				<Form form={form} onFinish={submit} layout="vertical">
					<Form.Item name="name" label="Tên" rules={[{ required: true }]}>
						<Input />
					</Form.Item>

					<Form.Item
						name="maxPerDay"
						label="Số khách/ngày"
						rules={[{ required: true }]}
					>
						<InputNumber style={{ width: '100%' }} />
					</Form.Item>

					{/* 🔥 LỊCH LÀM */}
					<Form.List name="workingDays">
						{(fields, { add, remove }) => (
							<>
								{fields.map(({ key, name }) => (
									<Space key={key} style={{ display: 'flex', marginBottom: 8 }}>
										<Form.Item
											name={[name, 'day']}
											rules={[{ required: true }]}
										>
											<Select placeholder="Ngày" style={{ width: 120 }}>
												<Select.Option value="Thứ 2">T2</Select.Option>
												<Select.Option value="Thứ 3">T3</Select.Option>
												<Select.Option value="Thứ 4">T4</Select.Option>
												<Select.Option value="Thứ 5">T5</Select.Option>
												<Select.Option value="Thứ 6">T6</Select.Option>
												<Select.Option value="Thứ 7">T7</Select.Option>
												<Select.Option value="CN">CN</Select.Option>
											</Select>
										</Form.Item>

										<Form.Item
											name={[name, 'start']}
											rules={[{ required: true }]}
										>
											<TimePicker format="HH:mm" />
										</Form.Item>

										<Form.Item
											name={[name, 'end']}
											rules={[{ required: true }]}
										>
											<TimePicker format="HH:mm" />
										</Form.Item>

										<Button danger onClick={() => remove(name)}>
											X
										</Button>
									</Space>
								))}

								<Button type="dashed" onClick={() => add()}>
									+ Thêm ngày
								</Button>
							</>
						)}
					</Form.List>
				</Form>
			</Modal>
		</>
	);
};