import React, { useState, useEffect } from 'react';
import { Table, Button, Input, Select, Modal, Form, Input as AntInput, message, Popconfirm, Tag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import { getPosts, createPost, updatePost, deletePost, getTags } from '@/services/blog';
import { Post, CreatePostRequest, UpdatePostRequest, Tag as BlogTag } from '@/models/blog';

const { Option } = Select;
const { TextArea } = AntInput;

const ManagePosts: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [tags, setTags] = useState<BlogTag[]>([]);
  const [form] = Form.useForm();

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const response = await getPosts({ search, status: statusFilter });
      setPosts(response.data);
    } catch (error) {
      console.error('Failed to fetch posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTags = async () => {
    try {
      const tagsData = await getTags();
      setTags(tagsData);
    } catch (error) {
      console.error('Failed to fetch tags:', error);
    }
  };

  useEffect(() => {
    fetchPosts();
    fetchTags();
  }, [search, statusFilter]);

  const handleAdd = () => {
    setEditingPost(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (post: Post) => {
    setEditingPost(post);
    form.setFieldsValue({
      ...post,
      tags: post.tags.map(tag => tag.id),
    });
    setModalVisible(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await deletePost(id);
      message.success('Xóa bài viết thành công');
      fetchPosts();
    } catch (error) {
      message.error('Xóa bài viết thất bại');
    }
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      const postData = {
        ...values,
        tags: values.tags || [],
      };

      if (editingPost) {
        await updatePost({ ...postData, id: editingPost.id });
        message.success('Cập nhật bài viết thành công');
      } else {
        await createPost(postData);
        message.success('Thêm bài viết thành công');
      }

      setModalVisible(false);
      fetchPosts();
    } catch (error) {
      console.error('Failed to save post:', error);
    }
  };

  const columns = [
    {
      title: 'Tiêu đề',
      dataIndex: 'title',
      key: 'title',
      ellipsis: true,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'published' ? 'green' : 'orange'}>
          {status === 'published' ? 'Đã đăng' : 'Nháp'}
        </Tag>
      ),
    },
    {
      title: 'Thẻ',
      dataIndex: 'tags',
      key: 'tags',
      render: (tags: BlogTag[]) => (
        <div>
          {tags.map(tag => (
            <Tag key={tag.id}>{tag.name}</Tag>
          ))}
        </div>
      ),
    },
    {
      title: 'Lượt xem',
      dataIndex: 'viewCount',
      key: 'viewCount',
      sorter: (a: Post, b: Post) => a.viewCount - b.viewCount,
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdAt',
      key: 'createdAt',
      sorter: (a: Post, b: Post) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: Post) => (
        <div>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
            style={{ marginRight: 8 }}
          >
            Sửa
          </Button>
          <Popconfirm
            title="Bạn có chắc muốn xóa bài viết này?"
            onConfirm={() => handleDelete(record.id)}
            okText="Có"
            cancelText="Không"
          >
            <Button type="link" danger icon={<DeleteOutlined />}>
              Xóa
            </Button>
          </Popconfirm>
        </div>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ marginBottom: '16px', display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Input
          placeholder="Tìm kiếm theo tiêu đề"
          prefix={<SearchOutlined />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: 300 }}
        />
        <Select
          placeholder="Lọc theo trạng thái"
          value={statusFilter}
          onChange={setStatusFilter}
          style={{ width: 150 }}
          allowClear
        >
          <Option value="draft">Nháp</Option>
          <Option value="published">Đã đăng</Option>
        </Select>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          Thêm bài viết
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={posts}
        rowKey="id"
        loading={loading}
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title={editingPost ? 'Sửa bài viết' : 'Thêm bài viết'}
        visible={modalVisible}
        onOk={handleModalOk}
        onCancel={() => setModalVisible(false)}
        width={800}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="title"
            label="Tiêu đề"
            rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}
          >
            <AntInput />
          </Form.Item>

          <Form.Item
            name="slug"
            label="Slug"
            rules={[{ required: true, message: 'Vui lòng nhập slug' }]}
          >
            <AntInput />
          </Form.Item>

          <Form.Item name="excerpt" label="Tóm tắt">
            <TextArea rows={3} />
          </Form.Item>

          <Form.Item name="content" label="Nội dung" rules={[{ required: true, message: 'Vui lòng nhập nội dung' }]}>
            <TextArea rows={10} />
          </Form.Item>

          <Form.Item name="coverImage" label="Ảnh đại diện (URL)">
            <AntInput />
          </Form.Item>

          <Form.Item name="tags" label="Thẻ">
            <Select mode="multiple" placeholder="Chọn thẻ">
              {tags.map(tag => (
                <Option key={tag.id} value={tag.id}>{tag.name}</Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="status" label="Trạng thái" rules={[{ required: true }]}>
            <Select>
              <Option value="draft">Nháp</Option>
              <Option value="published">Đã đăng</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ManagePosts;