import { useState } from 'react';
import { Table, Select, Modal, Button, Space, message } from 'antd';

interface Club {
	id: string;
	name: string;
}

interface MemberRow {
	id: string;
	name: string;
	email: string;
	phone?: string;
	status: 'Pending' | 'Approved' | 'Rejected';
	club: string;
}

export default function Member() {
	// ======== Mock Data ========
	const mockClubs: Club[] = [
		{ id: '1', name: 'CLB Bóng đá' },
		{ id: '2', name: 'CLB Âm nhạc' },
		{ id: '3', name: 'CLB Nghệ thuật' },
	];

	const mockMembers: MemberRow[] = [
		{
			id: '1',
			name: 'Nguyen Van A',
			email: 'a@example.com',
			phone: '0123456789',
			status: 'Approved',
			club: 'CLB Bóng đá',
		},
		{
			id: '2',
			name: 'Tran Thi B',
			email: 'b@example.com',
			phone: '0987654321',
			status: 'Approved',
			club: 'CLB Âm nhạc',
		},
		{
			id: '3',
			name: 'Le Van C',
			email: 'c@example.com',
			phone: '0111222333',
			status: 'Pending',
			club: 'CLB Nghệ thuật',
		},
	];

	// ======== State ========
	const [data, setData] = useState<MemberRow[]>(mockMembers);
	const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
	const [open, setOpen] = useState(false);
	const [newClub, setNewClub] = useState<string>('');

	// ======== Columns ========
	const columns = [
		{ title: 'Họ tên', dataIndex: 'name', key: 'name' },
		{ title: 'Email', dataIndex: 'email', key: 'email' },
		{ title: 'SĐT', dataIndex: 'phone', key: 'phone' },
		{ title: 'CLB hiện tại', dataIndex: 'club', key: 'club' },
	];

	// ======== Handlers ========
	const handleChangeClub = () => {
		if (!newClub) {
			message.error('Vui lòng chọn CLB mới');
			return;
		}

		setData(
			data.map((m) => {
				if (selectedRowKeys.includes(m.id)) {
					return { ...m, club: newClub };
				}
				return m;
			}),
		);

		message.success(`Đã chuyển ${selectedRowKeys.length} thành viên sang CLB "${newClub}"`);
		setSelectedRowKeys([]);
		setNewClub('');
		setOpen(false);
	};

	return (
		<>
			<Space style={{ marginBottom: 16 }}>
				<Button type='primary' disabled={!selectedRowKeys.length} onClick={() => setOpen(true)}>
					Chuyển CLB ({selectedRowKeys.length})
				</Button>
			</Space>

			<Table
				rowKey='id'
				rowSelection={{
					selectedRowKeys,
					onChange: setSelectedRowKeys,
				}}
				dataSource={data.filter((m) => m.status === 'Approved')}
				columns={columns}
				pagination={{ pageSize: 5 }}
			/>

			<Modal
				title={`Chuyển CLB cho ${selectedRowKeys.length} thành viên`}
				visible={open}
				onOk={handleChangeClub}
				onCancel={() => {
					setOpen(false);
					setNewClub('');
				}}
			>
				<Select
					style={{ width: '100%' }}
					placeholder='Chọn CLB mới'
					value={newClub || undefined}
					onChange={(val) => setNewClub(val)}
				>
					{mockClubs.map((c) => (
						<Select.Option key={c.id} value={c.name}>
							{c.name}
						</Select.Option>
					))}
				</Select>
			</Modal>
		</>
	);
}
