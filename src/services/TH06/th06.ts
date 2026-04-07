import request from 'umi-request';

const API = 'http://localhost:3001';

export async function getDestinations() {
	return request(`${API}/destinations`);
}

export async function createDestination(data: any) {
	return request(`${API}/destinations`, {
		method: 'POST',
		data,
	});
}

export async function deleteDestination(id: number) {
	return request(`${API}/destinations/${id}`, {
		method: 'DELETE',
	});
}
