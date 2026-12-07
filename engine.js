// Motor de reglas de la partida. No utiliza bibliotecas externas.
const MAX_LIVES = 5;

function createInitialState() {
  return {
    phase: 'ready', levelIndex: 0, questionIndex: 0,
    score: 0, lives: MAX_LIVES, elapsed: 0,
    history: [], lastResult: null,
    streak: 0, recoveryUsed: false,
  };
}

function startGame(previous) {
  return { ...createInitialState(), phase: 'playing' };//
}

function tick(state) {
  if (state.phase !== 'playing') return state;//
  return { ...state, elapsed: state.elapsed + 1 }; 
}

function recoverLife(state) {
  if (state.phase !== 'playing' || state.recoveryUsed ||
      state.score < 20 || state.lives >= MAX_LIVES) return state;
  return {
    ...state,
    score: state.score - 20,
    lives: state.lives + 1,
    recoveryUsed: true,
  };
}

function currentQuestion(state, levels) {
  if (state.phase !== 'playing') return null;
  return levels[state.levelIndex]?.questions[state.questionIndex] ?? null;
}

function chooseAnswer(state, selectedIndex, levels) {
  if (state.phase !== 'playing') return state;
  const q = currentQuestion(state, levels);
  if (!q) return state;

  const correct = selectedIndex === q.correct;//
  const streak = correct ? state.streak + 1 : 0 ;
  const score = state.score + (correct ? 10 : 0 ) + (streak === 3 || streak === 6 || streak === 9 ? 5 : 0);
  const lives = Math.max(0, state.lives - (correct ? 0 : 1));
  const history = [
    ...state.history,
    { questionId: q.id, level: state.levelIndex + 1,
      choice: selectedIndex, correct, scoreAfter: score },
  ];


  const result = { ...state, score, lives, history, streak,
    lastResult: correct ? 'correct' : 'incorrect' };
  if (lives === 0) return { ...result, phase: 'lost' };

  let nextLevelIndex = state.levelIndex;
  let nextQuestionIndex = state.questionIndex + 1;//
  if (nextQuestionIndex >= levels[state.levelIndex].questions.length) {
    nextLevelIndex += 1;
    nextQuestionIndex = 0;
  }
  if (nextLevelIndex >= levels.length) {
    return { ...result, phase: 'won',
      levelIndex: nextLevelIndex, questionIndex: nextQuestionIndex };
  }
  return { ...result, levelIndex: nextLevelIndex,
    questionIndex: nextQuestionIndex };
}

module.exports = {
  MAX_LIVES, createInitialState, startGame, tick,
  currentQuestion, chooseAnswer, recoverLife,
};
