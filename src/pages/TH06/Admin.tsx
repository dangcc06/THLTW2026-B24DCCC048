import { Table, Button, Modal, Form, Input, InputNumber, Rate, Card } from 'antd';
import { useSelector, useDispatch } from 'umi';
import { useState } from 'react';

export default function Admin() {
	const data = useSelector((state: any) => state.th06.destinations);
	const itinerary = useSelector((state: any) => state.th06.itinerary);

	const dispatch = useDispatch();

	const [open, setOpen] = useState(false);
	const [editing, setEditing] = useState<any>(null);
	const [form] = Form.useForm();

	// ===== THÊM / SỬA =====
	const handleSubmit = async () => {
		const values = await form.validateFields();

		if (editing) {
			const newData = data.map((d: any) => (d.id === editing.id ? { ...editing, ...values } : d));

			dispatch({
				type: 'th06/setDestinations',
				payload: newData,
			});
		} else {
			dispatch({
				type: 'th06/addDestination',
				payload: { id: Date.now(), ...values },
			});
		}

		setOpen(false);
		setEditing(null);
		form.resetFields();
	};

	// ===== XÓA =====
	const handleDelete = (id: number) => {
		dispatch({
			type: 'th06/deleteDestination',
			payload: id,
		});
	};

	// ===== THỐNG KÊ =====
	const totalTrips = itinerary.length;

	const popular = data.map((d: any) => {
		const count = itinerary.filter((i: any) => i.name === d.name).length;
		return { name: d.name, count };
	});

	return (
		<>
			<Button onClick={() => setOpen(true)}>Thêm điểm đến</Button>

			<Table
				rowKey='id'
				dataSource={data}
				columns={[
					{ title: 'Tên', dataIndex: 'name' },
					{ title: 'Loại', dataIndex: 'type' },
					{ title: 'Giá', dataIndex: 'price' },
					{
						title: 'Rating',
						dataIndex: 'rating',
						render: (r) => <Rate disabled defaultValue={r} />,
					},
					{
						title: 'Action',
						render: (_, record) => (
							<>
								<Button
									onClick={() => {
										setEditing(record);
										setOpen(true);
										form.setFieldsValue(record);
									}}
								>
									Sửa
								</Button>
								<Button danger onClick={() => handleDelete(record.id)}>
									Xóa
								</Button>
							</>
						),
					},
				]}
			/>

			{/* ===== MODAL ===== */}
			<Modal
				visible={open}
				onOk={handleSubmit}
				onCancel={() => {
					setOpen(false);
					setEditing(null);
				}}
			>
				<Form form={form} layout='vertical'>
					<Form.Item name='name' label='Tên'>
						<Input />
					</Form.Item>

					<Form.Item name='type' label='Loại'>
						<Input />
					</Form.Item>

					<Form.Item name='price' label='Giá'>
						<InputNumber style={{ width: '100%' }} />
					</Form.Item>

					<Form.Item name='rating' label='Rating'>
						<Rate />
					</Form.Item>
				</Form>
			</Modal>

			{/* ===== THỐNG KÊ ===== */}
			<Card title='Thống kê' style={{ marginTop: 20 }}>
				<p>Số lịch trình đã tạo: {totalTrips}</p>

				<h4>Điểm đến phổ biến:</h4>
				{popular.map((p: any) => (
					<p key={p.name}>
						{p.name}: {p.count}
					</p>
				))}
			</Card>
		</>
	);
}
