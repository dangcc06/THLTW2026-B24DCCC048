import { useState } from 'react';
import { Card, Button, Space, Table, Tag, message } from 'antd';
import { Choice, GameHistory, getRandomChoice, getResult } from '@/models/TH02/BT1';

const BT1 = () => {
	const [history, setHistory] = useState<GameHistory[]>([]);

	const playGame = (playerChoice: Choice) => {
		const computerChoice = getRandomChoice();
		const result = getResult(playerChoice, computerChoice);

		const newGame: GameHistory = {
			id: Date.now().toString(),
			player: playerChoice,
			computer: computerChoice,
			result,
		};

		setHistory([newGame, ...history]);

		message.success(`Bạn: ${playerChoice} | Máy: ${computerChoice} → ${result}`);
	};

	const renderResult = (result: string) => {
		if (result === 'Thắng') return <Tag color='green'>Thắng</Tag>;
		if (result === 'Thua') return <Tag color='red'>Thua</Tag>;
		return <Tag color='orange'>Hòa</Tag>;
	};

	const columns = [
		{
			title: 'STT',
			render: (_: any, __: any, index: number) => index + 1,
		},
		{
			title: 'Bạn chọn',
			dataIndex: 'player',
		},
		{
			title: 'Máy chọn',
			dataIndex: 'computer',
		},
		{
			title: 'Kết quả',
			render: (_: any, record: GameHistory) => renderResult(record.result),
		},
	];

	return (
		<div style={{ padding: 24 }}>
			<Card title='🎮 Trò chơi Oẳn Tù Tì'>
				<Space style={{ marginBottom: 20 }}>
					<Button type='primary' onClick={() => playGame('keo')}>
						Kéo ✌
					</Button>

					<Button type='primary' onClick={() => playGame('bua')}>
						Búa ✊
					</Button>

					<Button type='primary' onClick={() => playGame('bao')}>
						Bao ✋
					</Button>
				</Space>

				<Table rowKey='id' columns={columns} dataSource={history} pagination={{ pageSize: 5 }} />
			</Card>
		</div>
	);
};

export default BT1;
