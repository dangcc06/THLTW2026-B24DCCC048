export interface WorkingDay {
	day: string; // Thứ 2, Thứ 3...
	start: string; // HH:mm
	end: string;
}

export interface Employee {
	id: string;
	name: string;
	maxPerDay: number;
	workingDays: WorkingDay[];
}

export interface Service {
	id: string;
	name: string;
	price: number;
	duration: number;
}

export interface Booking {
	id: string;
	employeeId: string;
	serviceId: string;
	time: string;
	status: string;
}

export interface Review {
	id: string;
	employeeId: string;
	rating: number;
	comment: string;
	reponse?: string;
}

export const getData = () => {
	return JSON.parse(localStorage.getItem('TH03') || 'null') || {
		employees: [],
		services: [],
		bookings: [],
		reviews: [],
	};
};

export const saveData = (data: any) => {
	localStorage.setItem('TH03', JSON.stringify(data));
};