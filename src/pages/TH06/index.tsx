import { Layout, Menu } from 'antd';
import { useState } from 'react';
import Home from './Home';
import Itinerary from './Itinerary';
import Budget from './Budget';
import Admin from './Admin';

const { Header, Content } = Layout;

export default function Index() {
	const [page, setPage] = useState('home');

	return (
		<Layout>
			<Header>
				<Menu
					theme='dark'
					mode='horizontal'
					selectedKeys={[page]}
					onClick={(e) => setPage(e.key)}
					items={[
						{ key: 'home', label: 'Khám phá' },
						{ key: 'itinerary', label: 'Lịch trình' },
						{ key: 'budget', label: 'Ngân sách' },
						{ key: 'admin', label: 'Admin' },
					]}
				/>
			</Header>

			<Content style={{ padding: 20 }}>
				{page === 'home' && <Home />}
				{page === 'itinerary' && <Itinerary />}
				{page === 'budget' && <Budget />}
				{page === 'admin' && <Admin />}
			</Content>
		</Layout>
	);
}
