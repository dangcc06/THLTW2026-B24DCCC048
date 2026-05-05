import React, { useState, useEffect } from 'react';
import { Table, Button, Space, Tag, Input, Select, DatePicker, Modal, Form, Input as AntInput, Select as AntSelect } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { Task } from '@/models/TH09';
import { getTasks, addTask, updateTask, deleteTask } from '@/services/TH09';
import dayjs from 'dayjs';
import type { ColumnsType } from 'antd/es/table';

const { Option } = AntSelect;
const { TextArea } = AntInput;

const TaskList: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [form] = Form.useForm();

  // Filters
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [priorityFilter, setPriorityFilter] = useState<string>('');

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    filterTasks();
  }, [tasks, searchText, statusFilter, priorityFilter]);

  const loadTasks = () => {
    setLoading(true);
    const taskData = getTasks();
    setTasks(taskData);
    setLoading(false);
  };

  const filterTasks = () => {
    let filtered = tasks;

    if (searchText) {
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(searchText.toLowerCase()) ||
        task.description.toLowerCase().includes(searchText.toLowerCase()) ||
        task.tags.some(tag => tag.toLowerCase().includes(searchText.toLowerCase()))
      );
    }

    if (statusFilter) {
      filtered = filtered.filter(task => task.status === statusFilter);
    }

    if (priorityFilter) {
      filtered = filtered.filter(task => task.priority === priorityFilter);
    }

    setFilteredTasks(filtered);
  };

  const handleAdd = () => {
    setEditingTask(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    form.setFieldsValue({
      ...task,
      deadline: dayjs(task.deadline),
      tags: task.tags.join(', '),
    });
    setIsModalVisible(true);
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: 'Xác nhận xóa',
      content: 'Bạn có chắc chắn muốn xóa task này?',
      onOk: () => {
        deleteTask(id);
        loadTasks();
      },
    });
  };

  const handleModalOk = () => {
    form.validateFields().then(values => {
      const taskData = {
        ...values,
        deadline: values.deadline.format('YYYY-MM-DD'),
        tags: values.tags ? values.tags.split(',').map((tag: string) => tag.trim()) : [],
      };

      if (editingTask) {
        updateTask(editingTask.id, taskData);
      } else {
        addTask(taskData);
      }

      setIsModalVisible(false);
      loadTasks();
    });
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'todo': return 'Cần làm';
      case 'in-progress': return 'Đang làm';
      case 'done': return 'Hoàn thành';
      default: return status;
    }
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'high': return 'Cao';
      case 'medium': return 'Trung bình';
      case 'low': return 'Thấp';
      default: return priority;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'red';
      case 'medium': return 'orange';
      case 'low': return 'green';
      default: return 'blue';
    }
  };

  const columns: ColumnsType<Task> = [
    {
      title: 'Tên task',
      dataIndex: 'title',
      key: 'title',
      sorter: (a, b) => a.title.localeCompare(b.title),
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'done' ? 'green' : status === 'in-progress' ? 'blue' : 'default'}>
          {getStatusText(status)}
        </Tag>
      ),
      filters: [
        { text: 'Cần làm', value: 'todo' },
        { text: 'Đang làm', value: 'in-progress' },
        { text: 'Hoàn thành', value: 'done' },
      ],
      onFilter: (value, record) => record.status === value,
    },
    {
      title: 'Ưu tiên',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority: string) => (
        <Tag color={getPriorityColor(priority)}>
          {getPriorityText(priority)}
        </Tag>
      ),
      filters: [
        { text: 'Cao', value: 'high' },
        { text: 'Trung bình', value: 'medium' },
        { text: 'Thấp', value: 'low' },
      ],
      onFilter: (value, record) => record.priority === value,
    },
    {
      title: 'Deadline',
      dataIndex: 'deadline',
      key: 'deadline',
      render: (deadline: string) => dayjs(deadline).format('DD/MM/YYYY'),
      sorter: (a, b) => dayjs(a.deadline).unix() - dayjs(b.deadline).unix(),
    },
    {
      title: 'Tags',
      dataIndex: 'tags',
      key: 'tags',
      render: (tags: string[]) => (
        <>
          {tags.map(tag => (
            <Tag key={tag} size="small">{tag}</Tag>
          ))}
        </>
      ),
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_, record) => (
        <Space size="small">
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            Sửa
          </Button>
          <Button
            type="link"
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
          >
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <h2>Danh sách Task</h2>

      <Space style={{ marginBottom: 16, display: 'flex', flexWrap: 'wrap' }}>
        <Input
          placeholder="Tìm kiếm theo tên, mô tả, tags"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: 300 }}
        />
        <Select
          placeholder="Lọc theo trạng thái"
          value={statusFilter}
          onChange={setStatusFilter}
          style={{ width: 150 }}
          allowClear
        >
          <Option value="todo">Cần làm</Option>
          <Option value="in-progress">Đang làm</Option>
          <Option value="done">Hoàn thành</Option>
        </Select>
        <Select
          placeholder="Lọc theo ưu tiên"
          value={priorityFilter}
          onChange={setPriorityFilter}
          style={{ width: 150 }}
          allowClear
        >
          <Option value="high">Cao</Option>
          <Option value="medium">Trung bình</Option>
          <Option value="low">Thấp</Option>
        </Select>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          Thêm Task
        </Button>
      </Space>

      <Table
        columns={columns}
        dataSource={filteredTasks}
        rowKey="id"
        loading={loading}
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) => `${range[0]}-${range[1]} của ${total} tasks`,
        }}
      />

      <Modal
        title={editingTask ? 'Chỉnh sửa Task' : 'Thêm Task mới'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="title"
            label="Tên task"
            rules={[{ required: true, message: 'Vui lòng nhập tên task' }]}
          >
            <AntInput />
          </Form.Item>

          <Form.Item
            name="description"
            label="Mô tả"
            rules={[{ required: true, message: 'Vui lòng nhập mô tả' }]}
          >
            <TextArea rows={3} />
          </Form.Item>

          <Form.Item
            name="deadline"
            label="Deadline"
            rules={[{ required: true, message: 'Vui lòng chọn deadline' }]}
          >
            <DatePicker format="DD/MM/YYYY" />
          </Form.Item>

          <Form.Item
            name="priority"
            label="Mức độ ưu tiên"
            rules={[{ required: true, message: 'Vui lòng chọn ưu tiên' }]}
          >
            <AntSelect>
              <Option value="high">Cao</Option>
              <Option value="medium">Trung bình</Option>
              <Option value="low">Thấp</Option>
            </AntSelect>
          </Form.Item>

          <Form.Item
            name="status"
            label="Trạng thái"
            rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}
          >
            <AntSelect>
              <Option value="todo">Cần làm</Option>
              <Option value="in-progress">Đang làm</Option>
              <Option value="done">Hoàn thành</Option>
            </AntSelect>
          </Form.Item>

          <Form.Item name="tags" label="Tags (phân cách bằng dấu phẩy)">
            <AntInput placeholder="tag1, tag2, tag3" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default TaskList;