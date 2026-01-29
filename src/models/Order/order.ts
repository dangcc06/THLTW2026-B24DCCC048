import { useState, useEffect } from 'react';

export type OrderStatus = 'Chờ xử lý' | 'Đang giao' | 'Hoàn thành' | 'Đã hủy';

export interface OrderItem {
	productId: number;
	name: string;
	price: number;
	quantity: number;
}

export interface Order {
	id: string; // ✅ FIX: string
	customerName: string;
	phone: string;
	address: string;
	items: OrderItem[];
	total: number;
	status: OrderStatus;
	createdAt: string;
}

const ORDER_KEY = 'orders';
const ORDER_COUNTER_KEY = 'order_counter';

// ✅ Sinh ID: DH0001, DH0002...
const generateOrderId = (): string => {
	const current = Number(localStorage.getItem(ORDER_COUNTER_KEY)) || 1;

	const id = `DH${String(current).padStart(4, '0')}`;

	localStorage.setItem(ORDER_COUNTER_KEY, String(current + 1));

	return id;
};

export default function useOrder() {
	const [orders, setOrders] = useState<Order[]>(() => {
		const data = localStorage.getItem(ORDER_KEY);
		return data ? JSON.parse(data) : [];
	});

	useEffect(() => {
		localStorage.setItem(ORDER_KEY, JSON.stringify(orders));
	}, [orders]);

	const addOrder = (order: Omit<Order, 'id' | 'status' | 'createdAt'>) => {
		setOrders((prev) => [
			...prev,
			{
				...order,
				id: generateOrderId(),
				status: 'Chờ xử lý',
				createdAt: new Date().toISOString().slice(0, 10),
			},
		]);
	};

	const updateOrderStatus = (
		id: string, // ✅ FIX
		status: OrderStatus,
	) => {
		setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
	};

	return {
		orders,
		addOrder,
		updateOrderStatus,
	};
}
