import { useState } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber } from 'antd';
import { getData, saveData } from '@/models/TH02/BT2';

export default () => {
	const [data, setData] = useState(getData());
	const [open, setOpen] = useState(false);
	const [form] = Form.useForm();

	const addSubject = (values: any) => {
		const newSubject = {
			id: Date.now().toString(),
			...values,
		};

		const newData = {
			...data,
			subjects: [...data.subjects, newSubject],
		};

		setData(newData);
		saveData(newData);
		setOpen(false);
	};

	return (
		<>
			<Button type='primary' onClick={() => setOpen(true)}>
				Thêm môn học
			</Button>

			<Table
				rowKey='id'
				dataSource={data.subjects}
				columns={[
					{ title: 'Mã môn', dataIndex: 'code' },
					{ title: 'Tên môn', dataIndex: 'name' },
					{ title: 'Tín chỉ', dataIndex: 'credits' },
				]}
			/>

			<Modal visible={open} onCancel={() => setOpen(false)} onOk={() => form.submit()}>
				<Form form={form} onFinish={addSubject}>
					<Form.Item name='code' label='Mã môn'>
						<Input />
					</Form.Item>

					<Form.Item name='name' label='Tên môn'>
						<Input />
					</Form.Item>

					<Form.Item name='credits' label='Tín chỉ'>
						<InputNumber style={{ width: '100%' }} />
					</Form.Item>
				</Form>
			</Modal>
		</>
	);
};
