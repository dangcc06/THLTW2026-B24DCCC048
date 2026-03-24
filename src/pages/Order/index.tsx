import { useState, useMemo } from 'react';
import { Table, Button, Modal, Form, Input, Select, InputNumber, Space, Slider, Tag, message } from 'antd';
import useProduct from '@/models/Product/product';
import useOrder, { OrderStatus } from '@/models/Order/order';
import type { Order } from '@/models/Order/order';

const { Option } = Select;

const OrderPage = () => {
	const { products, updateProduct } = useProduct();
	const { orders, addOrder, updateOrderStatus } = useOrder();

	const [form] = Form.useForm();
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [detailOrder, setDetailOrder] = useState<Order | null>(null);
	const [keyword, setKeyword] = useState('');
	const [filterStatus, setFilterStatus] = useState<OrderStatus | undefined>();
	const [dateRange, setDateRange] = useState<any>();
	const [PriceRange, setPriceRange] = useState<[number, number] | undefined>();

	const filteredOrders = useMemo(() => {
		let data = [...orders];

		if (keyword) {
			data = data.filter(
				(o) => o.customerName.toLowerCase().includes(keyword.toLowerCase()) || String(o.id).includes(keyword),
			);
		}

		if (filterStatus) {
			data = data.filter((o) => o.status === filterStatus);
		}

		if (PriceRange) {
			const [min, max] = PriceRange;
			data = data.filter((o) => o.total >= min && o.total <= max);
		}

		if (dateRange) {
			const [start, end] = dateRange;
			data = data.filter((o) => {
				const d = new Date(o.createdAt);
				return d >= start && d <= end;
			});
		}

		return data;
	}, [orders, keyword, filterStatus, PriceRange, dateRange]);

	// ================== TẠO ĐƠN ==================
	const handleCreateOrder = async () => {
		try {
			const values = await form.validateFields();

			if (!values.items || values.items.length === 0) {
				message.error('Phải chọn ít nhất 1 sản phẩm');
				return;
			}

			const items = values.items.map((item: any) => {
				const product = products.find((p: any) => p.id === item.productId);

				if (!product) {
					throw new Error('Sản phẩm không tồn tại');
				}

				if (item.quantity <= 0) {
					throw new Error('Số lượng phải > 0');
				}

				if (item.quantity > product.quantity) {
					throw new Error(`Sản phẩm ${product.name} vượt tồn kho`);
				}

				return {
					productId: product.id,
					name: product.name,
					price: product.price,
					quantity: item.quantity,
				};
			});

			const total = items.reduce((sum: number, i: any) => sum + i.price * i.quantity, 0);

			addOrder({
				customerName: values.customerName,
				phone: values.phone,
				address: values.address,
				items,
				total,
			});

			message.success('Tạo đơn hàng thành công');
			setIsModalOpen(false);
			form.resetFields();
		} catch (e: any) {
			message.error(e.message || 'Lỗi tạo đơn hàng');
		}
	};

	// ================== ĐỔI TRẠNG THÁI ==================
	const handleChangeStatus = (order: Order, nextStatus: OrderStatus) => {
		if (order.status === nextStatus) return;

		const items = order.items ?? [];

		items.forEach((item) => {
			const product = products.find((p: any) => p.id === item.productId);
			if (!product) return;

			// Chưa hoàn thành → Hoàn thành: trừ kho
			if (order.status !== 'Hoàn thành' && nextStatus === 'Hoàn thành') {
				updateProduct(product.id, {
					quantity: product.quantity - item.quantity,
				});
			}

			// Hoàn thành → Đã hủy: hoàn kho
			if (order.status === 'Hoàn thành' && nextStatus === 'Đã hủy') {
				updateProduct(product.id, {
					quantity: product.quantity + item.quantity,
				});
			}
		});

		updateOrderStatus(order.id, nextStatus);
	};

	// ================== TAG TRẠNG THÁI ==================
	const renderStatusTag = (status: string) => {
		switch (status) {
			case 'Chờ xử lý':
				return <Tag color='orange'>Chờ xử lý</Tag>;
			case 'Đang giao':
				return <Tag color='blue'>Đang giao</Tag>;
			case 'Hoàn thành':
				return <Tag color='green'>Hoàn thành</Tag>;
			case 'Đã hủy':
				return <Tag color='red'>Đã hủy</Tag>;
			default:
				return <Tag>{status}</Tag>;
		}
	};

	// ================== CỘT TABLE ==================
	const columns = [
		{
			title: 'Mã đơn',
			dataIndex: 'id',
		},
		{
			title: 'Khách hàng',
			dataIndex: 'customerName',
		},
		{
			title: 'Số SP',
			render: (_: any, r: Order) => r.items?.length ?? 0,
		},
		{
			title: 'Ngày tạo',
			dataIndex: 'createdAt',
			sorter: (a: Order, b: Order) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
		},
		{
			title: 'Tổng tiền',
			dataIndex: 'total',
			sorter: (a: Order, b: Order) => a.total - b.total,
			render: (v?: number) => (v ?? 0).toLocaleString('vi-VN') + ' ₫',
		},

		{
			title: 'Trạng thái',
			render: (_: any, r: Order) => (
				<Space>
					{renderStatusTag(r.status)}
					<Select value={r.status} style={{ width: 130 }} onChange={(v) => handleChangeStatus(r, v)}>
						<Option value='Chờ xử lý'>Chờ xử lý</Option>
						<Option value='Đang giao'>Đang giao</Option>
						<Option value='Hoàn thành'>Hoàn thành</Option>
						<Option value='Đã hủy'>Đã hủy</Option>
					</Select>
				</Space>
			),
		},
		{
			title: 'Ngày tạo',
			dataIndex: 'createdAt',
		},
		{
			title: 'Thao tác',
			render: (_: any, r: Order) => <Button onClick={() => setDetailOrder(r)}>Xem</Button>,
		},
	];

	// ================== RENDER ==================
	return (
		<div style={{ padding: 24 }}>
			<h2>Quản lý đơn hàng</h2>
			<Space style={{ marginBottom: 16 }}>
				<Input
					placeholder='Tìm khách hàng / mã đơn'
					onChange={(e) => setKeyword(e.target.value)}
					style={{ width: 220 }}
				/>

				<Select
					allowClear
					placeholder='Trạng thái đơn hàng'
					style={{ width: 160 }}
					onChange={(v) => setFilterStatus(v)}
				>
					<Option value='Chờ xử lý'>Chờ xử lý</Option>
					<Option value='Đang giao'>Đang giao</Option>
					<Option value='Hoàn thành'>Hoàn thành</Option>
					<Option value='Đã hủy'>Đã hủy</Option>
				</Select>

				<Slider
					range
					max={500000000}
					step={1000000}
					style={{ width: 220 }}
					onChange={(v) => setPriceRange(v as [number, number])}
				/>
			</Space>

			<Button type='primary' onClick={() => setIsModalOpen(true)}>
				Tạo đơn hàng
			</Button>

			<Table rowKey='id' columns={columns} dataSource={filteredOrders} style={{ marginTop: 16 }} />

			{/* MODAL TẠO ĐƠN */}
			<Modal title='Tạo đơn hàng' visible={isModalOpen} onOk={handleCreateOrder} onCancel={() => setIsModalOpen(false)}>
				<Form form={form} layout='vertical'>
					<Form.Item name='customerName' label='Tên khách hàng' rules={[{ required: true }]}>
						<Input />
					</Form.Item>

					<Form.Item
						name='phone'
						label='Số điện thoại'
						rules={[
							{ required: true },
							{
								pattern: /^[0-9]{10,11}$/,
								message: 'SĐT không hợp lệ',
							},
						]}
					>
						<Input />
					</Form.Item>

					<Form.Item name='address' label='Địa chỉ' rules={[{ required: true }]}>
						<Input />
					</Form.Item>

					<Form.List name='items'>
						{(fields, { add, remove }) => (
							<>
								{fields.map(({ key, name }) => (
									<Space key={key}>
										<Form.Item name={[name, 'productId']} rules={[{ required: true }]}>
											<Select style={{ width: 200 }}>
												{products.map((p: any) => (
													<Option key={p.id} value={p.id}>
														{p.name}
													</Option>
												))}
											</Select>
										</Form.Item>

										<Form.Item name={[name, 'quantity']} rules={[{ required: true }]}>
											<InputNumber min={1} />
										</Form.Item>

										<Button danger onClick={() => remove(name)}>
											X
										</Button>
									</Space>
								))}

								<Button type='dashed' onClick={() => add()}>
									+ Thêm sản phẩm
								</Button>
							</>
						)}
					</Form.List>
				</Form>
			</Modal>

			{/* MODAL CHI TIẾT */}
			<Modal visible={!!detailOrder} onCancel={() => setDetailOrder(null)} footer={null} title='Chi tiết đơn hàng'>
				{detailOrder?.items?.length ? (
					detailOrder.items.map((i) => (
						<p key={i.productId}>
							{i.name} – {i.quantity} × {i.price.toLocaleString('vi-VN')} ₫
						</p>
					))
				) : (
					<p>Không có sản phẩm</p>
				)}
			</Modal>
		</div>
	);
};

export default OrderPage;
