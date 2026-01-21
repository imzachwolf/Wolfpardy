import React, { useState } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface MultipleChoiceQuestionProps {
    options: string[];
    correctAnswer: string;
    onAnswer: (correct: boolean) => void;
}

export const MultipleChoiceQuestion: React.FC<MultipleChoiceQuestionProps> = ({
    options,
    correctAnswer,
    onAnswer,
}) => {
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [hasSubmitted, setHasSubmitted] = useState(false);

    const handleSubmit = () => {
        if (selectedOption === null) return;
        setHasSubmitted(true);
        const isCorrect = selectedOption === correctAnswer;
        setTimeout(() => onAnswer(isCorrect), 1200);
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
                {options.map((option, index) => {
                    const isSelected = selectedOption === option;
                    const isCorrect = option === correctAnswer;
                    const showResult = hasSubmitted;

                    return (
                        <motion.button
                            key={option}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={!hasSubmitted ? { scale: 1.02 } : {}}
                            whileTap={!hasSubmitted ? { scale: 0.98 } : {}}
                            onClick={() => !hasSubmitted && setSelectedOption(option)}
                            disabled={hasSubmitted}
                            className={clsx(
                                "p-5 rounded-xl text-lg font-semibold transition-all duration-300 border-2",
                                !hasSubmitted && !isSelected && "bg-slate-700 border-slate-600 hover:border-indigo-400 hover:bg-slate-600",
                                !hasSubmitted && isSelected && "bg-indigo-600 border-indigo-400 text-white shadow-lg shadow-indigo-500/30",
                                showResult && isCorrect && "bg-emerald-600 border-emerald-400 text-white",
                                showResult && !isCorrect && isSelected && "bg-red-600 border-red-400 text-white",
                                showResult && !isCorrect && !isSelected && "bg-slate-800 border-slate-700 text-slate-500"
                            )}
                        >
                            {option}
                        </motion.button>
                    );
                })}
            </div>

            {!hasSubmitted && (
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    onClick={handleSubmit}
                    disabled={selectedOption === null}
                    className={clsx(
                        "w-full py-4 rounded-xl font-bold text-lg transition-all",
                        selectedOption === null
                            ? "bg-slate-700 text-slate-500 cursor-not-allowed"
                            : "bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg"
                    )}
                >
                    Lock In Answer
                </motion.button>
            )}

            {hasSubmitted && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={clsx(
                        "text-center text-2xl font-bold py-4 rounded-xl",
                        selectedOption === correctAnswer ? "text-emerald-400" : "text-red-400"
                    )}
                >
                    {selectedOption === correctAnswer ? "✓ Correct!" : "✗ Wrong!"}
                </motion.div>
            )}
        </div>
    );
};
