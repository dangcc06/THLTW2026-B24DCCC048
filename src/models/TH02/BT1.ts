export type Choice = 'keo' | 'bua' | 'bao';

export interface GameHistory {
	id: string;
	player: Choice;
	computer: Choice;
	result: string;
}

export const choices: Choice[] = ['keo', 'bua', 'bao'];

export const getRandomChoice = (): Choice => {
	const index = Math.floor(Math.random() * choices.length);
	return choices[index];
};

export const getResult = (player: Choice, computer: Choice) => {
	if (player === computer) return 'Hòa';

	if (
		(player === 'keo' && computer === 'bao') ||
		(player === 'bua' && computer === 'keo') ||
		(player === 'bao' && computer === 'bua')
	) {
		return 'Thắng';
	}

	return 'Thua';
};
