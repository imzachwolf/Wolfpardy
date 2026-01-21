import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

function shuffleArray<T>(array: T[]): T[] {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

interface MultiSelectQuestionProps {
    options: string[];
    correctAnswers: string[];
    onAnswer: (correct: boolean) => void;
}

export const MultiSelectQuestion: React.FC<MultiSelectQuestionProps> = ({
    options,
    correctAnswers,
    onAnswer,
}) => {
    const [randomizedOptions, setRandomizedOptions] = useState<string[]>([]);
    const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
    const [hasSubmitted, setHasSubmitted] = useState(false);

    useEffect(() => {
        // Shuffle options once on mount so they don't jump around on re-renders
        setRandomizedOptions(shuffleArray(options));
    }, [options]);

    const toggleOption = (option: string) => {
        if (hasSubmitted) return;
        setSelectedOptions(prev => {
            if (prev.includes(option)) {
                return prev.filter(o => o !== option);
            } else {
                return [...prev, option];
            }
        });
    };

    const handleSubmit = () => {
        setHasSubmitted(true);

        // Validation:
        // 1. Are all selected options correct?
        // 2. Are all correct options selected?
        const isCorrect =
            selectedOptions.length === correctAnswers.length &&
            selectedOptions.every(opt => correctAnswers.includes(opt));

        setTimeout(() => onAnswer(isCorrect), 1500);
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {randomizedOptions.map((option, index) => {
                    const isSelected = selectedOptions.includes(option);
                    const isCorrect = correctAnswers.includes(option);
                    const showResult = hasSubmitted;

                    return (
                        <motion.button
                            key={option}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={!hasSubmitted ? { scale: 1.05 } : {}}
                            whileTap={!hasSubmitted ? { scale: 0.95 } : {}}
                            onClick={() => toggleOption(option)}
                            disabled={hasSubmitted}
                            className={clsx(
                                "p-4 rounded-xl text-sm font-semibold transition-all duration-300 border-2 select-none",
                                !hasSubmitted && !isSelected && "bg-slate-700 border-slate-600 hover:border-indigo-400 hover:bg-slate-600",
                                !hasSubmitted && isSelected && "bg-indigo-600 border-indigo-400 text-white shadow-lg shadow-indigo-500/30",
                                showResult && isSelected && isCorrect && "bg-emerald-600 border-emerald-400 text-white ring-2 ring-emerald-400 ring-offset-2 ring-offset-slate-900",
                                showResult && isSelected && !isCorrect && "bg-red-600 border-red-400 text-white opacity-80",
                                showResult && !isSelected && isCorrect && "bg-emerald-900/50 border-emerald-600 text-emerald-200 border-dashed",
                                showResult && !isSelected && !isCorrect && "bg-slate-800 border-slate-700 text-slate-500 opacity-50"
                            )}
                        >
                            {option}
                        </motion.button>
                    );
                })}
            </div>

            <div className="flex flex-col gap-4">
                <div className="text-center text-sm text-slate-400">
                    {selectedOptions.length} selected
                </div>

                {!hasSubmitted && (
                    <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        onClick={handleSubmit}
                        disabled={selectedOptions.length === 0}
                        className={clsx(
                            "w-full py-4 rounded-xl font-bold text-lg transition-all",
                            selectedOptions.length === 0
                                ? "bg-slate-700 text-slate-500 cursor-not-allowed"
                                : "bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-900/50 hover:shadow-indigo-500/30"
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
                            (selectedOptions.length === correctAnswers.length &&
                                selectedOptions.every(opt => correctAnswers.includes(opt)))
                                ? "text-emerald-400"
                                : "text-red-400"
                        )}
                    >
                        {(selectedOptions.length === correctAnswers.length &&
                            selectedOptions.every(opt => correctAnswers.includes(opt)))
                            ? "✓ Perfect!"
                            : "✗ Nice try!"}

                        <div className="text-sm font-normal mt-2 text-slate-400">
                            {correctAnswers.filter(ans => !selectedOptions.includes(ans)).length > 0 &&
                                `Missed: ${correctAnswers.filter(ans => !selectedOptions.includes(ans)).join(', ')}`}
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
};
