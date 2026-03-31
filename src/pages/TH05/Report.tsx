// src/pages/TH05/Report.tsx
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Dữ liệu mẫu
const data = [
	{ name: 'January', value: 400 },
	{ name: 'February', value: 300 },
	{ name: 'March', value: 200 },
	{ name: 'April', value: 278 },
	{ name: 'May', value: 189 },
];

const Report: React.FC = () => {
	return (
		<div style={{ width: '100%', height: 400 }}>
			<ResponsiveContainer>
				<BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
					<CartesianGrid strokeDasharray='3 3' />
					<XAxis dataKey='name' />
					<YAxis />
					<Tooltip />
					<Legend />
					<Bar dataKey='value' fill='#8884d8' />
				</BarChart>
			</ResponsiveContainer>
		</div>
	);
};

export default Report;
