import { Reducer } from 'umi';

export interface Destination {
	id: number;
	name: string;
	type: string;
	price: number;
	rating: number;
}

export interface ItineraryItem {
	id: number;
	name: string;
	cost: number;
}

export interface Th06State {
	destinations: Destination[];
	itinerary: ItineraryItem[];
}

const Th06Model = {
	namespace: 'th06',

	state: {
		destinations: [
			{ id: 1, name: 'Đà Nẵng', type: 'biển', price: 1000, rating: 4 },
			{ id: 2, name: 'Đà Lạt', type: 'núi', price: 800, rating: 5 },
			{ id: 3, name: 'Hà Nội', type: 'thành phố', price: 1200, rating: 3 },
		],
		itinerary: [],
	} as Th06State,

	reducers: {
		addDestination(state: Th06State, action: { payload: Destination }) {
			return {
				...state,
				destinations: [...state.destinations, action.payload],
			};
		},

		deleteDestination(state: Th06State, action: { payload: number }) {
			return {
				...state,
				destinations: state.destinations.filter((d) => d.id !== action.payload),
			};
		},

		addToItinerary(state: Th06State, action: { payload: ItineraryItem }) {
			return {
				...state,
				itinerary: [...state.itinerary, action.payload],
			};
		},

		removeFromItinerary(state: Th06State, action: { payload: number }) {
			return {
				...state,
				itinerary: state.itinerary.filter((i) => i.id !== action.payload),
			};
		},
	},
};

export default Th06Model;
