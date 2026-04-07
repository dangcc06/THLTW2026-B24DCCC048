import { Card, Row, Col, Select, Slider, Rate, Input } from 'antd';
import { useState } from 'react';
import { useSelector } from 'umi';

const { Option } = Select;

export default function Home() {
	const data = useSelector((state: any) => state.th06.destinations);

	const [type, setType] = useState<string | undefined>();
	const [price, setPrice] = useState<number>(2000);
	const [rating, setRating] = useState<number>(0);
	const [search, setSearch] = useState('');
	const [sort, setSort] = useState<string>();

	// ===== FILTER =====
	let filtered = data.filter((d: any) => {
		return (
			(!type || d.type === type) &&
			d.price <= price &&
			d.rating >= rating &&
			d.name.toLowerCase().includes(search.toLowerCase())
		);
	});

	// ===== SORT =====
	if (sort === 'price_asc') {
		filtered = [...filtered].sort((a, b) => a.price - b.price);
	}
	if (sort === 'price_desc') {
		filtered = [...filtered].sort((a, b) => b.price - a.price);
	}
	if (sort === 'rating') {
		filtered = [...filtered].sort((a, b) => b.rating - a.rating);
	}

	return (
		<>
			{/* ===== FILTER BAR ===== */}
			<Row gutter={16} style={{ marginBottom: 20 }}>
				<Col xs={24} sm={12} md={6}>
					<Input placeholder='Tìm kiếm...' onChange={(e) => setSearch(e.target.value)} />
				</Col>

				<Col xs={24} sm={12} md={6}>
					<Select placeholder='Loại hình' style={{ width: '100%' }} onChange={setType} allowClear>
						<Option value='biển'>Biển</Option>
						<Option value='núi'>Núi</Option>
						<Option value='thành phố'>Thành phố</Option>
					</Select>
				</Col>

				<Col xs={24} sm={12} md={6}>
					<div>Giá tối đa</div>
					<Slider max={2000} defaultValue={2000} onChange={(v) => setPrice(v)} />
				</Col>

				<Col xs={24} sm={12} md={6}>
					<div>Rating</div>
					<Rate onChange={setRating} />
				</Col>

				<Col xs={24} sm={12} md={6}>
					<Select placeholder='Sắp xếp' style={{ width: '100%' }} onChange={setSort} allowClear>
						<Option value='price_asc'>Giá tăng dần</Option>
						<Option value='price_desc'>Giá giảm dần</Option>
						<Option value='rating'>Rating cao</Option>
					</Select>
				</Col>
			</Row>

			{/* ===== CARD LIST ===== */}
			<Row gutter={[16, 16]}>
				{filtered.map((item: any) => (
					<Col xs={24} sm={12} md={8} lg={6} key={item.id}>
						<Card
							hoverable
							cover={<img alt={item.name} src={item.image || `https://picsum.photos/300/200?random=${item.id}`} />}
						>
							<Card.Meta
								title={item.name}
								description={
									<>
										<p>{item.description}</p>
										<p>Loại: {item.type}</p>
										<p>Giá: {item.price} VNĐ</p>
										<p>Thời gian: {item.visitTime} giờ</p>
										<Rate disabled defaultValue={item.rating} />
									</>
								}
							/>
						</Card>
					</Col>
				))}
			</Row>
		</>
	);
}
