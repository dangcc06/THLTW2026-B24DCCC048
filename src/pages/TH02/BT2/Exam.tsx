import { useState } from 'react';
import { Button, Card, Form, InputNumber, Select, Table, message } from 'antd';
import { getData, saveData } from '@/models/TH02/BT2';

import type { Question, Subject } from '@/models/TH02/BT2';

export default () => {
	const [data, setData] = useState(getData());
	const [exam, setExam] = useState<any[]>([]);
	const [form] = Form.useForm();

	const generateExam = (values: any) => {
		const subjectQuestions = data.questions.filter((q: Question) => q.subjectId === values.subjectId);

		const result: any[] = [];

		const levels = [
			{ type: 'Dễ', quantity: values.easy },
			{ type: 'Trung bình', quantity: values.medium },
			{ type: 'Khó', quantity: values.hard },
			{ type: 'Rất khó', quantity: values.veryhard },
		];

		try {
			levels.forEach((l) => {
				if (!l.quantity) return;

				const filtered = subjectQuestions.filter((q: Question) => q.difficulty === l.type);

				if (filtered.length < l.quantity) {
					throw new Error(`Không đủ câu ${l.type}`);
				}

				result.push(...filtered.slice(0, l.quantity));
			});

			setExam(result);

			const newExam = {
				id: Date.now().toString(),
				subjectId: values.subjectId,
				questions: result,
			};

			const newData = {
				...data,
				exams: [...data.exams, newExam],
			};

			setData(newData);
			saveData(newData);

			message.success('Tạo đề thành công');
		} catch (err: any) {
			message.error(err.message);
		}
	};

	const columns = [
		{
			title: 'Nội dung câu hỏi',
			dataIndex: 'content',
		},
		{
			title: 'Độ khó',
			dataIndex: 'difficulty',
		},
	];

	return (
		<>
			<Card title='Tạo đề thi'>
				<Form form={form} layout='vertical' onFinish={generateExam}>
					<Form.Item name='subjectId' label='Môn học'>
						<Select>
							{data.subjects.map((s: Subject) => (
								<Select.Option key={s.id} value={s.id}>
									{s.name}
								</Select.Option>
							))}
						</Select>
					</Form.Item>

					<Form.Item name='easy' label='Số câu dễ'>
						<InputNumber />
					</Form.Item>

					<Form.Item name='medium' label='Số câu trung bình'>
						<InputNumber />
					</Form.Item>

					<Form.Item name='hard' label='Số câu khó'>
						<InputNumber />
					</Form.Item>

					<Form.Item name='veryhard' label='Số câu rất khó'>
						<InputNumber />
					</Form.Item>

					<Button type='primary' htmlType='submit'>
						Tạo đề
					</Button>
				</Form>
			</Card>

			<Card title='Đề thi vừa tạo' style={{ marginTop: 20 }}>
				<Table rowKey='id' columns={columns} dataSource={exam} />
			</Card>
		</>
	);
};
