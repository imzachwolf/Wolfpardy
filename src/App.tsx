import { GameProvider, useGame } from './store/GameContext';
import { GameBoard } from './components/GameBoard';
import { MultipleChoiceQuestion } from './components/MultipleChoiceQuestion';
import { RankingQuestion } from './components/RankingQuestion';
import { OpenEndedQuestion } from './components/OpenEndedQuestion';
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
      <header className="flex items-center justify-between px-8 py-4 bg-slate-900 border-b border-slate-800 shadow-sm z-10">
        <h1 className="text-2xl font-black tracking-tighter text-indigo-500">
          WOLFPARDY 🐺
        </h1>
        <div className="text-xl font-mono text-emerald-400 font-bold bg-slate-800 px-4 py-2 rounded-md border border-slate-700">
          ${score}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden flex flex-col items-center justify-start">
        <AnimatePresence mode="wait">
          {activeQuestion ? (
            <motion.div
              key="question-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/95 backdrop-blur-sm p-8"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="w-full max-w-4xl rounded-2xl border-4 border-indigo-500 bg-slate-800 p-12 shadow-2xl text-center space-y-8 max-h-[90vh] overflow-y-auto"
              >
                <div className="text-indigo-400 font-mono text-xl uppercase tracking-widest">
                  For ${activeQuestion.value}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                  {activeQuestion.prompt}
                </h2>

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
                </div>

                <button
                  onClick={() => setActiveQuestion(null)}
                  className="text-slate-500 hover:text-slate-300 transition-colors text-sm"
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

