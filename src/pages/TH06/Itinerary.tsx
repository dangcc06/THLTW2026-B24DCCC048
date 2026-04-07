import { useState } from 'react';
import { useSelector, useDispatch } from 'umi';
import { Card, Button, Select, Row, Col } from 'antd';

const { Option } = Select;

export default function Itinerary() {
	const dispatch = useDispatch();

	const destinations = useSelector((state: any) => state.th06.destinations);
	const itinerary = useSelector((state: any) => state.th06.itinerary);

	const [day, setDay] = useState<number>(1);

	// ===== THÊM ĐIỂM =====
	const addPlace = (id: number) => {
		const place = destinations.find((d: any) => d.id === id);

		dispatch({
			type: 'th06/addToItinerary',
			payload: {
				id: Date.now(),
				name: place.name,
				cost: place.price,
				day,
				foodCost: place.foodCost,
				hotelCost: place.hotelCost,
				transportCost: place.transportCost,
				visitTime: place.visitTime,
			},
		});
	};

	// ===== XÓA =====
	const removePlace = (id: number) => {
		dispatch({
			type: 'th06/removeFromItinerary',
			payload: id,
		});
	};

	// ===== SẮP XẾP =====
	const moveUp = (index: number) => {
		if (index === 0) return;

		const newList = [...itinerary];
		[newList[index - 1], newList[index]] = [newList[index], newList[index - 1]];

		dispatch({
			type: 'th06/setItinerary',
			payload: newList,
		});
	};

	const moveDown = (index: number) => {
		if (index === itinerary.length - 1) return;

		const newList = [...itinerary];
		[newList[index], newList[index + 1]] = [newList[index + 1], newList[index]];

		dispatch({
			type: 'th06/setItinerary',
			payload: newList,
		});
	};

	// ===== TÍNH TIỀN =====
	const total = itinerary.reduce((sum: number, i: any) => sum + i.cost, 0);

	// ===== GROUP THEO NGÀY =====
	const grouped = itinerary.reduce((acc: any, item: any) => {
		if (!acc[item.day]) acc[item.day] = [];
		acc[item.day].push(item);
		return acc;
	}, {});

	return (
		<>
			{/* ===== CHỌN NGÀY + THÊM ===== */}
			<Row gutter={16} style={{ marginBottom: 20 }}>
				<Col>
					<Select value={day} onChange={setDay}>
						<Option value={1}>Day 1</Option>
						<Option value={2}>Day 2</Option>
						<Option value={3}>Day 3</Option>
					</Select>
				</Col>

				<Col>
					<Select placeholder='Chọn điểm đến' style={{ width: 200 }} onChange={addPlace}>
						{destinations.map((d: any) => (
							<Option key={d.id} value={d.id}>
								{d.name}
							</Option>
						))}
					</Select>
				</Col>
			</Row>

			{/* ===== HIỂN THỊ THEO NGÀY ===== */}
			{Object.keys(grouped).map((d: any) => (
				<div key={d}>
					<h3>Day {d}</h3>

					{grouped[d].map((item: any, index: number) => (
						<Card key={item.id} style={{ marginBottom: 10 }}>
							<p>
								<strong>{item.name}</strong>
							</p>
							<p>Thời gian tham quan: {item.visitTime} giờ</p>
							<p>
								Chi phí: {item.cost} VNĐ (Ăn uống: {item.foodCost}, Lưu trú: {item.hotelCost}, Di chuyển:{' '}
								{item.transportCost})
							</p>

							{/* ===== THỜI GIAN DI CHUYỂN ===== */}
							{index > 0 && (
								<p>
									⏱ Di chuyển từ điểm trước: ~{Math.floor(Math.random() * 3) + 1}-{Math.floor(Math.random() * 3) + 3}{' '}
									giờ
								</p>
							)}

							<Button onClick={() => moveUp(index)}>⬆</Button>
							<Button onClick={() => moveDown(index)}>⬇</Button>
							<Button danger onClick={() => removePlace(item.id)}>
								Xóa
							</Button>
						</Card>
					))}
				</div>
			))}

			{/* ===== TỔNG TIỀN ===== */}
			<h2>Tổng chi phí: {total}</h2>
		</>
	);
}
