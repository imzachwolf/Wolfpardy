import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, ThumbsUp, ThumbsDown } from 'lucide-react';
import clsx from 'clsx';

interface OpenEndedQuestionProps {
    hint?: string;
    onAnswer: (correct: boolean) => void;
}

export const OpenEndedQuestion: React.FC<OpenEndedQuestionProps> = ({
    hint,
    onAnswer,
}) => {
    const [showHint, setShowHint] = useState(false);

    return (
        <div className="space-y-8">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-slate-400 text-lg"
            >
                Discuss this question together! The host will judge your answer.
            </motion.div>

            {hint && (
                <div className="flex flex-col items-center gap-4">
                    <button
                        onClick={() => setShowHint(!showHint)}
                        className={clsx(
                            "flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all",
                            showHint
                                ? "bg-amber-600/20 text-amber-400 border border-amber-500/50"
                                : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                        )}
                    >
                        <Eye size={20} />
                        {showHint ? "Hide Answer" : "Reveal Answer"}
                    </button>

                    <AnimatePresence>
                        {showHint && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="w-full overflow-hidden"
                            >
                                <div className="p-6 bg-gradient-to-br from-amber-900/30 to-amber-800/20 rounded-xl border border-amber-500/30 text-center">
                                    <p className="text-sm text-amber-400/70 uppercase tracking-wider mb-2">Expected Answer</p>
                                    <p className="text-xl font-semibold text-amber-100">{hint}</p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            )}

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex gap-4 justify-center pt-4"
            >
                <button
                    onClick={() => onAnswer(false)}
                    className="flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-lg bg-red-600/20 text-red-400 border-2 border-red-500/50 hover:bg-red-600 hover:text-white hover:border-red-500 transition-all"
                >
                    <ThumbsDown size={24} />
                    Wrong
                </button>
                <button
                    onClick={() => onAnswer(true)}
                    className="flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-lg bg-emerald-600/20 text-emerald-400 border-2 border-emerald-500/50 hover:bg-emerald-600 hover:text-white hover:border-emerald-500 transition-all"
                >
                    <ThumbsUp size={24} />
                    Correct
                </button>
            </motion.div>
        </div>
    );
};
