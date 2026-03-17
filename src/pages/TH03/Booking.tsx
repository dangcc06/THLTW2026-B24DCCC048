import { useState } from 'react';
import {
	Table,
	Button,
	Modal,
	Form,
	Select,
	Space,
	Popconfirm,
	DatePicker,
	message,
} from 'antd';
import dayjs from 'dayjs';
import { getData, saveData } from '@/models/TH03/TH03';

export default () => {
	const [data, setData] = useState(getData());
	const [open, setOpen] = useState(false);
	const [editing, setEditing] = useState<any>(null);
	const [form] = Form.useForm();

	
const isConflict = (employeeId: string, time: any, duration: number) => {
	const newStart = dayjs(time);
	const newEnd = newStart.add(duration, 'minute');

	return data.bookings.some((b: any) => {
		if (b.employeeId !== employeeId) return false;
		if (b.status === 'Hủy') return false;

		const service = data.services.find((s: any) => s.id === b.serviceId);
		if (!service) return false;

		const oldStart = dayjs(b.time);
		const oldEnd = oldStart.add(service.duration, 'minute');

		return newStart.isBefore(oldEnd) && newEnd.isAfter(oldStart);
	});
};

	const submit = (values: any) => {
		const service = data.services.find((s: any) => s.id === values.serviceId);

		if (!service) {
			message.error('Không tìm thấy dịch vụ');
			return;
		}

		// 🚨 check trùng lịch
		if (isConflict(values.employeeId, values.time, service.duration)) {
			message.error('Nhân viên đã có lịch trong thời gian này!');
			return;
		}

		let newData;

		if (editing) {
			newData = {
				...data,
				bookings: data.bookings.map((b: any) =>
					b.id === editing.id ? { ...b, ...values } : b
				),
			};
		} else {
			newData = {
				...data,
				bookings: [
					...data.bookings,
					{
						id: Date.now().toString(),
						...values,
						status: 'Chờ duyệt',
					},
				],
			};
		}

		setData(newData);
		saveData(newData);
		setOpen(false);
		form.resetFields();
		setEditing(null);
	};

	const deleteBooking = (id: string) => {
		const newData = {
			...data,
			bookings: data.bookings.filter((b: any) => b.id !== id),
		};
		setData(newData);
		saveData(newData);
	};

	const columns = [
		{
			title: 'Nhân viên',
			render: (_: any, r: any) =>
				data.employees.find((e: any) => e.id === r.employeeId)?.name,
		},
		{
			title: 'Dịch vụ',
			render: (_: any, r: any) =>
				data.services.find((s: any) => s.id === r.serviceId)?.name,
		},
		{
			title: 'Thời gian',
			render: (_: any, r: any) => dayjs(r.time).format('DD/MM/YYYY HH:mm'),
		},
		{
			title: 'Trạng thái',
			dataIndex: 'status',
		},
		{
			title: 'Thao tác',
			render: (_: any, r: any) => (
				<Space>
					<Button
						onClick={() => {
							setEditing(r);
							form.setFieldsValue({
								...r,
								time: dayjs(r.time),
							});
							setOpen(true);
						}}
					>
						Sửa
					</Button>

					<Popconfirm
						title="Xóa lịch?"
						onConfirm={() => deleteBooking(r.id)}
					>
						<Button danger>Xóa</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<>
			<Button type="primary" onClick={() => setOpen(true)}>
				Thêm booking
			</Button>

			<Table rowKey="id" columns={columns} dataSource={data.bookings} />

			<Modal
				title="Booking"
				visible={open}
				onCancel={() => setOpen(false)}
				onOk={() => form.submit()}
			>
				<Form form={form} layout="vertical" onFinish={submit}>
					<Form.Item name="employeeId" label="Nhân viên" required>
						<Select>
							{data.employees.map((e: any) => (
								<Select.Option key={e.id} value={e.id}>
									{e.name}
								</Select.Option>
							))}
						</Select>
					</Form.Item>

					<Form.Item name="serviceId" label="Dịch vụ" required>
						<Select>
							{data.services.map((s: any) => (
								<Select.Option key={s.id} value={s.id}>
									{s.name}
								</Select.Option>
							))}
						</Select>
					</Form.Item>

					<Form.Item name="time" label="Thời gian" required>
						<DatePicker
							showTime
							format="DD/MM/YYYY HH:mm"
							style={{ width: '100%' }}
						/>
					</Form.Item>

					<Form.Item name="status" label="Trạng thái">
						<Select>
							<Select.Option value="Chờ duyệt">Chờ duyệt</Select.Option>
							<Select.Option value="Xác nhận">Xác nhận</Select.Option>
							<Select.Option value="Hoàn thành">Hoàn thành</Select.Option>
							<Select.Option value="Hủy">Hủy</Select.Option>
						</Select>
					</Form.Item>
				</Form>
			</Modal>
		</>
	);
};