import { useState, useMemo } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, Popconfirm, message, Space, Select, Slider, Tag } from 'antd';
import useProduct from '@/models/Product/product';
import type { Product } from '@/models/Product/product';

const ProductPage = () => {
	const { products, addProduct, updateProduct, deleteProduct } = useProduct();

	const [isModalOpen, setIsModalOpen] = useState(false);
	const [isEdit, setIsEdit] = useState(false);
	const [editingProduct, setEditingProduct] = useState<any>(null);
	const [form] = Form.useForm();
	const [keyword, setKeyword] = useState('');
	const [category, setCategory] = useState<string | undefined>();
	const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000000]);
	const [status, setStatus] = useState<string | undefined>();

	const getProductStatus = (quantity: number) => {
		if (quantity === 0) return 'Hết hàng';
		if (quantity <= 10) return 'Sắp hết';
		return 'Còn hàng';
	};

	const filteredProducts = useMemo(() => {
		let data = [...products];

		if (keyword) {
			data = data.filter((p) => p.name.toLowerCase().includes(keyword.toLowerCase()));
		}

		if (category) {
			data = data.filter((p) => p.category === category);
		}

		data = data.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

		if (status) {
			data = data.filter((p) => getProductStatus(p.quantity) === status);
		}

		return data;
	}, [products, keyword, category, priceRange, status]);

	// mở modal thêm
	const openAddModal = () => {
		setIsEdit(false);
		setEditingProduct(null);
		form.resetFields();
		setIsModalOpen(true);
	};

	// mở modal sửa
	const openEditModal = (record: any) => {
		setIsEdit(true);
		setEditingProduct(record);
		setIsModalOpen(true);
		form.setFieldsValue(record);
	};

	// thêm / sửa
	const handleSubmit = () => {
		form.validateFields().then((values) => {
			if (isEdit) {
				updateProduct(editingProduct.id, values);
				message.success('Cập nhật sản phẩm thành công');
			} else {
				addProduct(values);
				message.success('Thêm sản phẩm thành công');
			}
			setIsModalOpen(false);
			form.resetFields();
		});
	};

	const renderStatus = (quantity: number) => {
		if (quantity === 0) return <Tag color='red'>Hết hàng</Tag>;
		if (quantity <= 10) return <Tag color='orange'>Sắp hết</Tag>;
		return <Tag color='green'>Còn hàng</Tag>;
	};

	const columns = [
		{
			title: 'STT',
			render: (_: any, __: any, index: number) => index + 1,
		},

		{
			title: 'Tên sản phẩm',
			dataIndex: 'name',
			sorter: (a: Product, b: Product) => a.name.localeCompare(b.name),
		},
		{
			title: 'Giá',
			dataIndex: 'price',
			sorter: (a: Product, b: Product) => a.price - b.price,
		},
		{
			title: 'Số lượng',
			dataIndex: 'quantity',
			sorter: (a: Product, b: Product) => a.quantity - b.quantity,
		},
		{
			title: 'Trạng thái',
			render: (_: any, record: any) => renderStatus(record.quantity),
		},
		{
			title: 'Thao tác',
			render: (_: any, record: any) => (
				<Space>
					<Button onClick={() => openEditModal(record)}>Sửa</Button>
					<Popconfirm title='Bạn có chắc chắn muốn xóa?' onConfirm={() => deleteProduct(record.id)}>
						<Button danger>Xóa</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<div style={{ padding: 24 }}>
			<h2>Quản lý sản phẩm</h2>

			<Space style={{ marginBottom: 16 }}>
				<Button type='primary' onClick={openAddModal}>
					Thêm sản phẩm
				</Button>

				<Input placeholder='Tìm theo tên sản phẩm' onChange={(e) => setKeyword(e.target.value)} />

				<Select allowClear placeholder='Danh mục' style={{ width: 150 }} onChange={setCategory}>
					<Select.Option value='Laptop'>Laptop</Select.Option>
					<Select.Option value='Điện thoại'>Điện thoại</Select.Option>
					<Select.Option value='Máy tính bảng'>Máy tính bảng</Select.Option>
					<Select.Option value='Phụ kiện'>Phụ kiện</Select.Option>
				</Select>

				<Select allowClear placeholder='Trạng thái' style={{ width: 150 }} onChange={setStatus}>
					<Select.Option value='Còn hàng'>Còn hàng</Select.Option>
					<Select.Option value='Sắp hết'>Sắp hết</Select.Option>
					<Select.Option value='Hết hàng'>Hết hàng</Select.Option>
				</Select>

				<Slider range max={50000000} step={1000000} style={{ width: 200 }} onChange={setPriceRange} />
			</Space>

			<Table rowKey='id' columns={columns} dataSource={filteredProducts} />

			<Modal
				title={isEdit ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}
				visible={isModalOpen}
				onOk={handleSubmit}
				onCancel={() => setIsModalOpen(false)}
				okText={isEdit ? 'Cập nhật' : 'Thêm'}
				cancelText='Hủy'
			>
				<Form form={form} layout='vertical'>
					<Form.Item
						label='Tên sản phẩm'
						name='name'
						rules={[{ required: true, message: 'Vui lòng nhập tên sản phẩm' }]}
					>
						<Input />
					</Form.Item>
					<Form.Item label='Danh mục' name='category' rules={[{ required: true, message: 'Vui lòng chọn danh mục' }]}>
						<Select placeholder='Chọn danh mục'>
							<Select.Option value='Laptop'>Laptop</Select.Option>
							<Select.Option value='Điện thoại'>Điện thoại</Select.Option>
							<Select.Option value='Máy tính bảng'>Máy tính bảng</Select.Option>
							<Select.Option value='Phụ kiện'>Phụ kiện</Select.Option>
						</Select>
					</Form.Item>
					<Form.Item
						label='Giá'
						name='price'
						rules={[
							{ required: true, message: 'Vui lòng nhập giá' },
							{ type: 'number', min: 1, message: 'Giá phải là số dương' },
						]}
					>
						<InputNumber style={{ width: '100%' }} />
					</Form.Item>

					<Form.Item
						label='Số lượng'
						name='quantity'
						rules={[
							{ required: true, message: 'Vui lòng nhập số lượng' },
							{ type: 'number', min: 1, message: 'Số lượng phải là số nguyên dương' },
						]}
					>
						<InputNumber style={{ width: '100%' }} />
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default ProductPage;
