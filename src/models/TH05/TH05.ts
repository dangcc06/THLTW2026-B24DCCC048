import { Effect, Reducer } from 'umi';

export interface TH05State {
	clubs: any[];
	applications: any[];
	histories: any[];
}

export interface TH05Model {
	namespace: 'th05';
	state: TH05State;
	reducers: {
		setClubs: Reducer<TH05State>;
		setApplications: Reducer<TH05State>;
		addHistory: Reducer<TH05State>;
	};
}

const Model: TH05Model = {
	namespace: 'th05',

	state: {
		clubs: [],
		applications: [],
		histories: [],
	},

	reducers: {
		setClubs(state = { clubs: [], applications: [], histories: [] }, { payload }) {
			return { ...state, clubs: payload };
		},

		setApplications(state = { clubs: [], applications: [], histories: [] }, { payload }) {
			return { ...state, applications: payload };
		},

		addHistory(state = { clubs: [], applications: [], histories: [] }, { payload }) {
			return {
				...state,
				histories: [...state.histories, payload],
			};
		},
	},
};

export default Model;
