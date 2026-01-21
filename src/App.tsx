import { GameProvider, useGame } from './store/GameContext';
import { GameBoard } from './components/GameBoard';
import { MultipleChoiceQuestion } from './components/MultipleChoiceQuestion';
import { RankingQuestion } from './components/RankingQuestion';
import { OpenEndedQuestion } from './components/OpenEndedQuestion';
import { TierListQuestion } from './components/TierListQuestion';
import { MultiSelectQuestion } from './components/MultiSelectQuestion';
import { INITIAL_CATEGORIES } from './data/questions';
import { motion, AnimatePresence } from 'framer-motion';

const GameInterface = () => {
  const { score, activeQuestionId, setActiveQuestion, completeQuestion, addScore, subtractScore } = useGame();

  // Find active question data
  const activeQuestion = activeQuestionId
    ? INITIAL_CATEGORIES
      .flatMap(c => c.questions)
      .find(q => q.id === activeQuestionId)
    : null;

  const handleAnswer = (correct: boolean) => {
    if (!activeQuestion) return;

    completeQuestion(activeQuestion.id);
    if (correct) {
      addScore(activeQuestion.value);
    } else {
      subtractScore(Math.floor(activeQuestion.value / 2));
    }

    setTimeout(() => setActiveQuestion(null), 500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="relative flex items-center justify-center px-8 py-5 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-900/95 border-b border-slate-800/50 shadow-xl backdrop-blur-sm z-10">
        <h1 className="text-3xl font-display tracking-tight logo-gradient flex items-center gap-2">
          WOLFPARDY
          <span className="text-3xl">🐺</span>
        </h1>
        <motion.div
          key={score}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          className="absolute right-8 text-2xl font-mono-game text-emerald-400 font-bold bg-slate-800/80 px-5 py-2.5 rounded-xl border border-emerald-500/30 score-glow"
        >
          ${score}
        </motion.div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden flex flex-col items-center justify-center py-8">
        <AnimatePresence mode="wait">
          {activeQuestion ? (
            <motion.div
              key="question-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-8"
            >
              <motion.div
                initial={{ scale: 0.9, y: 30, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.95, y: -20, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="w-full max-w-4xl rounded-3xl modal-border p-10 shadow-2xl text-center space-y-8 max-h-[90vh] overflow-y-auto"
              >
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="font-mono-game text-xl tracking-widest"
                >
                  <span className="text-indigo-400">FOR</span>
                  <span className="ml-3 text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                    ${activeQuestion.value}
                  </span>
                </motion.div>
                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="text-3xl md:text-4xl font-bold leading-tight text-white"
                >
                  {activeQuestion.prompt}
                </motion.h2>

                {/* Question Type Components */}
                <div className="py-4">
                  {activeQuestion.type === 'multiple-choice' && activeQuestion.options && (
                    <MultipleChoiceQuestion
                      options={activeQuestion.options}
                      correctAnswer={activeQuestion.correctAnswer || ''}
                      onAnswer={handleAnswer}
                    />
                  )}

                  {activeQuestion.type === 'ranking' && activeQuestion.correctOrder && (
                    <RankingQuestion
                      items={activeQuestion.correctOrder}
                      correctOrder={activeQuestion.correctOrder}
                      onAnswer={handleAnswer}
                    />
                  )}

                  {activeQuestion.type === 'open-ended' && (
                    <OpenEndedQuestion
                      hint={activeQuestion.correctAnswer}
                      onAnswer={handleAnswer}
                    />
                  )}

                  {activeQuestion.type === 'tier-list' && activeQuestion.tierItems && activeQuestion.correctTiers && (
                    <TierListQuestion
                      items={activeQuestion.tierItems}
                      correctTiers={activeQuestion.correctTiers}
                      onAnswer={handleAnswer}
                    />
                  )}

                  {activeQuestion.type === 'multi-select' && activeQuestion.options && activeQuestion.correctAnswers && (
                    <MultiSelectQuestion
                      options={activeQuestion.options}
                      correctAnswers={activeQuestion.correctAnswers}
                      onAnswer={handleAnswer}
                    />
                  )}
                </div>

                <button
                  onClick={() => setActiveQuestion(null)}
                  className="text-slate-500 hover:text-slate-300 transition-colors text-sm opacity-60 hover:opacity-100"
                >
                  Cancel (no points)
                </button>
              </motion.div>
            </motion.div>
          ) : (
            <GameBoard />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

function App() {
  return (
    <GameProvider>
      <GameInterface />
    </GameProvider>
  );
}

export default App;

