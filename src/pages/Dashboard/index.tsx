import { Card, Statistic, Row, Col } from 'antd';
import useProduct from '@/models/Product/product';
import useOrder from '@/models/Order/order';

export default function Dashboard() {
	const { products } = useProduct();
	const { orders } = useOrder();

	const revenue = orders.filter((o) => o.status === 'Hoàn thành').reduce((s, o) => s + o.total, 0);

	return (
		<Row gutter={16}>
			<Col span={6}>
				<Card>
					<Statistic title='Sản phẩm' value={products.length} />
				</Card>
			</Col>
			<Col span={6}>
				<Card>
					<Statistic title='Đơn hàng' value={orders.length} />
				</Card>
			</Col>
			<Col span={6}>
				<Card>
					<Statistic title='Doanh thu' value={revenue} suffix='₫' />
				</Card>
			</Col>
		</Row>
	);
}
