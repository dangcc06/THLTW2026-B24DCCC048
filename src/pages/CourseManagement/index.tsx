import React, { useState, useMemo } from 'react';
import { Table, Button, Modal, Form, Input, Select, InputNumber, Space, message, Card, Empty } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import styles from './index.less';

type CourseStatus = 'Đang mở' | 'Đã kết thúc' | 'Tạm dừng';

interface Course {
	id: string;
	name: string;
	instructor: string;
	students: number;
	status: CourseStatus;
	description: string;
}

const instructors = ['Nguyễn Văn A', 'Trần Thị B', 'Lê Thị C', 'Hoàng Minh D'];
const courseStatuses: CourseStatus[] = ['Đang mở', 'Đã kết thúc', 'Tạm dừng'];

const initialCourses: Course[] = [
	{
		id: 'KH001',
		name: 'Lập trình Web React cơ bản',
		instructor: 'Nguyễn Văn A',
		students: 18,
		status: 'Đang mở',
		description: '<p>Khóa học cung cấp kiến thức cơ bản về React, Ant Design và quản lý trạng thái.</p>',
	},
	{
		id: 'KH002',
		name: 'Thiết kế giao diện Web với HTML/CSS',
		instructor: 'Trần Thị B',
		students: 0,
		status: 'Tạm dừng',
		description: '<p>Khóa học giúp bạn thành thạo HTML, CSS và responsive design.</p>',
	},
	{
		id: 'KH003',
		name: 'Quản lý dự án Agile',
		instructor: 'Lê Thị C',
		students: 12,
		status: 'Đã kết thúc',
		description: '<p>Khóa học giới thiệu quy trình Agile, Scrum và thực hành quản lý dự án.</p>',
	},
];

const CourseManagement: React.FC = () => {
	const [courses, setCourses] = useState<Course[]>(initialCourses);
	const [searchName, setSearchName] = useState('');
	const [filterInstructor, setFilterInstructor] = useState<string | undefined>();
	const [filterStatus, setFilterStatus] = useState<CourseStatus | undefined>();
	const [isModalVisible, setIsModalVisible] = useState(false);
	const [editingCourse, setEditingCourse] = useState<Course | null>(null);
	const [form] = Form.useForm();

	const filteredCourses = useMemo(() => {
		return courses.filter((course) => {
			const matchesName = course.name.toLowerCase().includes(searchName.trim().toLowerCase());
			const matchesInstructor = filterInstructor ? course.instructor === filterInstructor : true;
			const matchesStatus = filterStatus ? course.status === filterStatus : true;
			return matchesName && matchesInstructor && matchesStatus;
		});
	}, [courses, searchName, filterInstructor, filterStatus]);

	const openAddModal = () => {
		setEditingCourse(null);
		form.resetFields();
		setIsModalVisible(true);
	};

	const openEditModal = (course: Course) => {
		setEditingCourse(course);
		form.setFieldsValue(course);
		setIsModalVisible(true);
	};

	const handleDeleteCourse = (course: Course) => {
		if (course.students > 0) {
			message.warning('Chỉ có thể xóa khóa học chưa có học viên.');
			return;
		}

		Modal.confirm({
			title: 'Xóa khóa học',
			content: `Bạn có chắc chắn muốn xóa khóa học "${course.name}" không?`,
			okText: 'Xóa',
			cancelText: 'Hủy',
			okButtonProps: { danger: true },
			onOk() {
				setCourses((prev) => prev.filter((item) => item.id !== course.id));
				message.success('Đã xóa khóa học.');
			},
		});
	};

	const handleSaveCourse = (values: Course) => {
		const normalizedName = values.name.trim().toLowerCase();
		const duplicate = courses.some(
			(course) => course.name.trim().toLowerCase() === normalizedName && course.id !== editingCourse?.id,
		);

		if (duplicate) {
			message.error('Tên khóa học đã tồn tại. Vui lòng chọn tên khác.');
			return;
		}

		const newCourse: Course = {
			id: editingCourse?.id || `KH${Date.now()}`,
			name: values.name.trim(),
			instructor: values.instructor,
			students: values.students,
			status: values.status,
			description: values.description,
		};

		if (editingCourse) {
			setCourses((prev) => prev.map((course) => (course.id === editingCourse.id ? newCourse : course)));
			message.success('Cập nhật khóa học thành công.');
		} else {
			setCourses((prev) => [newCourse, ...prev]);
			message.success('Thêm khóa học mới thành công.');
		}

		setIsModalVisible(false);
		form.resetFields();
	};

	const columns: ColumnsType<Course> = [
		{
			title: 'ID khóa học',
			dataIndex: 'id',
			key: 'id',
			width: 140,
		},
		{
			title: 'Tên khóa học',
			dataIndex: 'name',
			key: 'name',
			sorter: (a, b) => a.name.localeCompare(b.name),
		},
		{
			title: 'Giảng viên',
			dataIndex: 'instructor',
			key: 'instructor',
		},
		{
			title: 'Số lượng học viên',
			dataIndex: 'students',
			key: 'students',
			sorter: (a, b) => a.students - b.students,
			width: 180,
		},
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			key: 'status',
			width: 150,
		},
		{
			title: 'Hành động',
			key: 'action',
			width: 160,
			render: (_, record) => (
				<Space>
					<Button type='primary' size='small' icon={<EditOutlined />} onClick={() => openEditModal(record)}>
						Sửa
					</Button>
					<Button danger size='small' icon={<DeleteOutlined />} onClick={() => handleDeleteCourse(record)}>
						Xóa
					</Button>
				</Space>
			),
		},
	];

	return (
		<div className={styles.container}>
			<div className={styles.header}>
				<h1>Quản lý khóa học online</h1>
			</div>

			<Card className={styles.tableCard}>
				<div className={styles.actionBar}>
					<Button type='primary' icon={<PlusOutlined />} onClick={openAddModal}>
						Thêm khóa học
					</Button>

					<Space wrap>
						<Input.Search
							allowClear
							placeholder='Tìm theo tên khóa học'
							onSearch={(value) => setSearchName(value)}
							onChange={(event) => setSearchName(event.target.value)}
							style={{ width: 260 }}
						/>

						<Select
							allowClear
							placeholder='Giảng viên'
							style={{ width: 220 }}
							value={filterInstructor}
							onChange={setFilterInstructor}
						>
							{instructors.map((instructor) => (
								<Select.Option key={instructor} value={instructor}>
									{instructor}
								</Select.Option>
							))}
						</Select>

						<Select
							allowClear
							placeholder='Trạng thái'
							style={{ width: 180 }}
							value={filterStatus}
							onChange={setFilterStatus}
						>
							{courseStatuses.map((status) => (
								<Select.Option key={status} value={status}>
									{status}
								</Select.Option>
							))}
						</Select>
					</Space>
				</div>

				{filteredCourses.length === 0 ? (
					<Empty description='Không tìm thấy khóa học' style={{ padding: '80px 0' }} />
				) : (
					<Table
						rowKey='id'
						columns={columns}
						dataSource={filteredCourses}
						pagination={{ pageSize: 8 }}
						scroll={{ x: 900 }}
					/>
				)}
			</Card>

			<Modal
				title={editingCourse ? 'Chỉnh sửa khóa học' : 'Thêm khóa học'}
				visible={isModalVisible}
				onCancel={() => setIsModalVisible(false)}
				okText='Lưu'
				cancelText='Hủy'
				onOk={() => form.submit()}
			>
				<Form form={form} layout='vertical' onFinish={handleSaveCourse}>
					<Form.Item
						name='name'
						label='Tên khóa học'
						rules={[
							{ required: true, message: 'Vui lòng nhập tên khóa học' },
							{ max: 100, message: 'Tên khóa học tối đa 100 ký tự' },
						]}
					>
						<Input placeholder='Nhập tên khóa học' />
					</Form.Item>

					<Form.Item
						name='instructor'
						label='Giảng viên'
						rules={[{ required: true, message: 'Vui lòng chọn giảng viên' }]}
					>
						<Select placeholder='Chọn giảng viên'>
							{instructors.map((instructor) => (
								<Select.Option key={instructor} value={instructor}>
									{instructor}
								</Select.Option>
							))}
						</Select>
					</Form.Item>

					<Form.Item
						name='students'
						label='Số lượng học viên'
						rules={[
							{ required: true, message: 'Vui lòng nhập số lượng học viên' },
							{ type: 'number', min: 0, message: 'Số lượng phải lớn hơn hoặc bằng 0' },
						]}
					>
						<InputNumber style={{ width: '100%' }} min={0} />
					</Form.Item>

					<Form.Item name='status' label='Trạng thái' rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}>
						<Select placeholder='Chọn trạng thái'>
							{courseStatuses.map((status) => (
								<Select.Option key={status} value={status}>
									{status}
								</Select.Option>
							))}
						</Select>
					</Form.Item>

					<Form.Item
						name='description'
						label='Mô tả khóa học (HTML)'
						rules={[{ required: true, message: 'Vui lòng nhập mô tả khóa học' }]}
					>
						<Input.TextArea rows={5} placeholder='Nhập mô tả khóa học bằng HTML' />
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default CourseManagement;
