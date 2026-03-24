import { useState } from 'react';
import { Table, Button, Modal, Form, Input } from 'antd';
import { getData, saveData } from '@/models/TH02/BT2';

export default () => {
	const [data, setData] = useState(getData());
	const [open, setOpen] = useState(false);
	const [form] = Form.useForm();

	const addBlock = (values: any) => {
		const newBlock = {
			id: Date.now().toString(),
			name: values.name,
		};

		const newData = {
			...data,
			blocks: [...data.blocks, newBlock],
		};

		setData(newData);
		saveData(newData);
		setOpen(false);
	};

	return (
		<>
			<Button type='primary' onClick={() => setOpen(true)}>
				Thêm khối kiến thức
			</Button>

			<Table rowKey='id' dataSource={data.blocks} columns={[{ title: 'Tên khối', dataIndex: 'name' }]} />

			<Modal visible={open} onCancel={() => setOpen(false)} onOk={() => form.submit()}>
				<Form form={form} onFinish={addBlock}>
					<Form.Item name='name' label='Tên khối'>
						<Input />
					</Form.Item>
				</Form>
			</Modal>
		</>
	);
};
