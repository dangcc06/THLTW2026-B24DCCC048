import { useState, useMemo } from 'react';
import { Table, Button, Modal, Form, Input, Select, Space, Popconfirm } from 'antd';
import { getData, saveData } from '@/models/TH02/BT2';
import type { Question, Subject, KnowledgeBlock } from '@/models/TH02/BT2';

export default () => {
	const [data, setData] = useState(getData());
	const [open, setOpen] = useState(false);
	const [editing, setEditing] = useState<Question | null>(null);

	const [form] = Form.useForm();

	const [subjectFilter, setSubjectFilter] = useState<string | undefined>();
	const [difficultyFilter, setDifficultyFilter] = useState<string | undefined>();
	const [blockFilter, setBlockFilter] = useState<string | undefined>();

	const filtered = useMemo(() => {
		return data.questions.filter((q: Question) => {
			return (
				(!subjectFilter || String(q.subjectId) === String(subjectFilter)) &&
				(!difficultyFilter || q.difficulty === difficultyFilter) &&
				(!blockFilter || String(q.blockId) === String(blockFilter))
			);
		});
	}, [data, subjectFilter, difficultyFilter, blockFilter]);

	const submit = (values: any) => {
		if (editing) {
			const newData = {
				...data,
				questions: data.questions.map((q: Question) =>
					q.id === editing.id ? { ...q, ...values } : q,
				),
			};

			setData(newData);
			saveData(newData);
		} else {
			const newQuestion = {
				id: Date.now().toString(),
				...values,
			};

			const newData = {
				...data,
				questions: [...data.questions, newQuestion],
			};

			setData(newData);
			saveData(newData);
		}

		setOpen(false);
		setEditing(null);
		form.resetFields();
	};

	const deleteQuestion = (id: string) => {
		const newData = {
			...data,
			questions: data.questions.filter((q: Question) => q.id !== id),
		};

		setData(newData);
		saveData(newData);
	};

	const columns = [
		{
			title: 'Mã',
			dataIndex: 'id',
		},
		{
			title: 'Môn',
			render: (_: any, r: Question) =>
				data.subjects.find((s: Subject) => s.id === r.subjectId)?.name,
		},
		{
			title: 'Nội dung',
			dataIndex: 'content',
		},
		{
			title: 'Độ khó',
			dataIndex: 'difficulty',
		},
		{
			title: 'Khối',
			render: (_: any, r: Question) =>
				data.blocks.find((b: KnowledgeBlock) => b.id === r.blockId)?.name,
		},
		{
			title: 'Thao tác',
			render: (_: any, r: Question) => (
				<Space>
					<Button
						onClick={() => {
							setEditing(r);
							form.setFieldsValue(r);
							setOpen(true);
						}}
					>
						Sửa
					</Button>

					<Popconfirm title='Xóa câu hỏi?' onConfirm={() => deleteQuestion(r.id)}>
						<Button danger>Xóa</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<>
			<Space style={{ marginBottom: 20 }}>
				<Button
					type='primary'
					onClick={() => {
						setEditing(null);
						form.resetFields();
						setOpen(true);
					}}
				>
					Thêm câu hỏi
				</Button>

				<Select
					placeholder='Môn học'
					allowClear
					style={{ width: 200 }}
					onChange={setSubjectFilter}
				>
					{data.subjects.map((s: Subject) => (
						<Select.Option key={s.id} value={s.id}>
							{s.name}
						</Select.Option>
					))}
				</Select>

				<Select
					placeholder='Độ khó'
					allowClear
					style={{ width: 150 }}
					onChange={setDifficultyFilter}
				>
					<Select.Option value='Dễ'>Dễ</Select.Option>
					<Select.Option value='Trung bình'>Trung bình</Select.Option>
					<Select.Option value='Khó'>Khó</Select.Option>
					<Select.Option value='Rất khó'>Rất khó</Select.Option>
				</Select>

				<Select
					placeholder='Khối kiến thức'
					allowClear
					style={{ width: 200 }}
					onChange={setBlockFilter}
				>
					{data.blocks.map((b: KnowledgeBlock) => (
						<Select.Option key={b.id} value={b.id}>
							{b.name}
						</Select.Option>
					))}
				</Select>
			</Space>

			<Table
				rowKey='id'
				columns={columns}
				dataSource={[...filtered]}
			/>

			<Modal
				title='Câu hỏi'
				visible={open}
				onCancel={() => {
					setOpen(false);
					setEditing(null);
					form.resetFields();
				}}
				onOk={() => form.submit()}
			>
				<Form form={form} layout='vertical' onFinish={submit}>
					<Form.Item name='subjectId' label='Môn học' rules={[{ required: true }]}>
						<Select>
							{data.subjects.map((s: Subject) => (
								<Select.Option key={s.id} value={s.id}>
									{s.name}
								</Select.Option>
							))}
						</Select>
					</Form.Item>

					<Form.Item name='blockId' label='Khối kiến thức' rules={[{ required: true }]}>
						<Select>
							{data.blocks.map((b: KnowledgeBlock) => (
								<Select.Option key={b.id} value={b.id}>
									{b.name}
								</Select.Option>
							))}
						</Select>
					</Form.Item>

					<Form.Item name='difficulty' label='Độ khó' rules={[{ required: true }]}>
						<Select>
							<Select.Option value='Dễ'>Dễ</Select.Option>
							<Select.Option value='Trung bình'>Trung bình</Select.Option>
							<Select.Option value='Khó'>Khó</Select.Option>
							<Select.Option value='Rất khó'>Rất khó</Select.Option>
						</Select>
					</Form.Item>

					<Form.Item
						name='content'
						label='Nội dung'
						rules={[{ required: true, message: 'Nhập nội dung câu hỏi' }]}
					>
						<Input.TextArea rows={4} />
					</Form.Item>
				</Form>
			</Modal>
		</>
	);
};