import React, { useState } from 'react';
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  InputNumber,
  Popconfirm,
  message,
  Space,
  Tag
} from 'antd';
import useProduct from '@/models/Product/product';

const { Search } = Input;

const ProductPage = () => {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
  } = useProduct();

  const [searchText, setSearchText] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [form] = Form.useForm();
  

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

  // tìm kiếm
  const filteredProducts = products.filter((item: any) =>
    item.name.toLowerCase().includes(searchText.toLowerCase()),
  );

  const renderStatus = (quantity: number) => {
  if (quantity === 0) return <Tag color="red">Hết hàng</Tag>;
  if (quantity <= 10) return <Tag color="orange">Sắp hết</Tag>;
  return <Tag color="green">Còn hàng</Tag>;
  };

  const columns = [
    {
      title: 'STT',
      render: (_: any, __: any, index: number) => index + 1,
    },
    {
      title: 'Tên sản phẩm',
      dataIndex: 'name',
    },
    {
      title: 'Giá',
      dataIndex: 'price',
      render: (price: number) => price.toLocaleString('vi-VN') + ' ₫',
    },
    {
      title: 'Số lượng',
      dataIndex: 'quantity',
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
          <Popconfirm
            title="Bạn có chắc chắn muốn xóa?"
            onConfirm={() => deleteProduct(record.id)}
          >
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
        <Search
          placeholder="Tìm kiếm theo tên sản phẩm"
          allowClear
          onChange={(e) => setSearchText(e.target.value)}
        />
        <Button type="primary" onClick={openAddModal}>
          Thêm sản phẩm
        </Button>
      </Space>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={filteredProducts}
      />

      <Modal
        title={isEdit ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}
        visible={isModalOpen}
        onOk={handleSubmit}
        onCancel={() => setIsModalOpen(false)}
        okText={isEdit ? 'Cập nhật' : 'Thêm'}
        cancelText="Hủy"
      >
        <Form form={form} layout="vertical">
          <Form.Item
            label="Tên sản phẩm"
            name="name"
            rules={[{ required: true, message: 'Vui lòng nhập tên sản phẩm' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Giá"
            name="price"
            rules={[
              { required: true, message: 'Vui lòng nhập giá' },
              { type: 'number', min: 1, message: 'Giá phải là số dương' },
            ]}
          >
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            label="Số lượng"
            name="quantity"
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
