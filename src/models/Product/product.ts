import { useState, useEffect } from 'react';
export interface Product {
	id: number;
	name: string;
	category: string;
	price: number;
	quantity: number;
}

const initialProducts = [
	{ id: 1, name: 'Laptop Dell XPS 13', category: 'Laptop', price: 25000000, quantity: 15 },
	{ id: 2, name: 'iPhone 15 Pro Max', category: 'Điện thoại', price: 30000000, quantity: 8 },
	{ id: 3, name: 'Samsung Galaxy S24', category: 'Điện thoại', price: 22000000, quantity: 20 },
	{ id: 4, name: 'iPad Air M2', category: 'Máy tính bảng', price: 18000000, quantity: 5 },
];

type ProductPayload = Omit<Product, 'id'>;

export default function useProduct() {
	const [products, setProducts] = useState<Product[]>(() => {
		const data = localStorage.getItem('products');
		return data ? JSON.parse(data) : initialProducts;
	});

	useEffect(() => {
		localStorage.setItem('products', JSON.stringify(products));
	}, [products]);

	const addProduct = (data: ProductPayload) => {
		setProducts([...products, { id: Date.now(), ...data }]);
	};

	const updateProduct = (id: number, data: Partial<ProductPayload>) => {
		setProducts(products.map((p) => (p.id === id ? { ...p, ...data } : p)));
	};

	const deleteProduct = (id: number) => {
		setProducts(products.filter((p) => p.id !== id));
	};

	return {
		products,
		addProduct,
		updateProduct,
		deleteProduct,
	};
}
