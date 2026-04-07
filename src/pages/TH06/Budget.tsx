import { Card, Progress, Alert, Row, Col, Statistic } from 'antd';
import { useSelector } from 'umi';

export default function Budget() {
	const itinerary = useSelector((state: any) => state.th06.itinerary);

	// ===== GIẢ LẬP PHÂN BỔ CHI PHÍ =====
	const food = itinerary.reduce((s: number, i: any) => s + i.cost * 0.3, 0);
	const hotel = itinerary.reduce((s: number, i: any) => s + i.cost * 0.5, 0);
	const transport = itinerary.reduce((s: number, i: any) => s + i.cost * 0.2, 0);

	const total = food + hotel + transport;

	const budgetLimit = 3000;

	return (
		<Card title='Quản lý ngân sách'>
			{/* ===== SỐ LIỆU ===== */}
			<Row gutter={16}>
				<Col span={8}>
					<Statistic title='Ăn uống' value={food} />
				</Col>
				<Col span={8}>
					<Statistic title='Lưu trú' value={hotel} />
				</Col>
				<Col span={8}>
					<Statistic title='Di chuyển' value={transport} />
				</Col>
			</Row>

			<br />

			{/* ===== BIỂU ĐỒ (FAKE = PROGRESS) ===== */}
			<p>Ăn uống</p>
			<Progress percent={(food / total) * 100 || 0} />

			<p>Lưu trú</p>
			<Progress percent={(hotel / total) * 100 || 0} />

			<p>Di chuyển</p>
			<Progress percent={(transport / total) * 100 || 0} />

			<br />

			<h3>Tổng: {total}</h3>

			{/* ===== CẢNH BÁO ===== */}
			{total > budgetLimit && <Alert type='error' message='⚠️ Vượt ngân sách!' />}
		</Card>
	);
}
