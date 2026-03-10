export interface KnowledgeBlock {
	id: string;
	name: string;
}

export interface Subject {
	id: string;
	code: string;
	name: string;
	credits: number;
}

export type Difficulty = 'Dễ' | 'Trung bình' | 'Khó' | 'Rất khó';

export interface Question {
	id: string;
	subjectId: string;
	blockId: string;
	difficulty: Difficulty;
	content: string;
}

export interface ExamStructure {
	difficulty: Difficulty;
	blockId?: string;
	quantity: number;
}

export interface Exam {
	id: string;
	subjectId: string;
	questions: Question[];
}

const STORAGE_KEY = 'BANK_QUESTION';

export const getData = () => {
	const raw = localStorage.getItem(STORAGE_KEY);

	if (!raw) {
		const init = {
			blocks: [],
			subjects: [],
			questions: [],
			exams: [],
		};

		localStorage.setItem(STORAGE_KEY, JSON.stringify(init));
		return init;
	}

	return JSON.parse(raw);
};

export const saveData = (data: any) => {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};
