export interface GuessHistory {
  id: string;
  value: number;
  result: 'low' | 'high' | 'correct';
}

export interface GameState {
  randomNumber: number;
  remainingTurns: number;
  gameOver: boolean;
  history: GuessHistory[];
}

export const createGame = (): GameState => ({
  randomNumber: Math.floor(Math.random() * 100) + 1,
  remainingTurns: 10,
  gameOver: false,
  history: [],
});

export const checkGuess = (
  guess: number,
  state: GameState,
): GameState => {
  if (state.gameOver) return state;

  let result: 'low' | 'high' | 'correct';

  if (guess < state.randomNumber) result = 'low';
  else if (guess > state.randomNumber) result = 'high';
  else result = 'correct';

  const newHistory = [
    ...state.history,
    { id: Date.now().toString(), value: guess, result },
  ];

  const newTurns = state.remainingTurns - 1;

  return {
    ...state,
    history: newHistory,
    remainingTurns: result === 'correct' ? state.remainingTurns : newTurns,
    gameOver: result === 'correct' || newTurns === 0,
  };
};