import React from 'react';
import type { Category } from '../types';
import { QuestionTile } from './QuestionTile';
import { useGame } from '../store/GameContext';
import { motion } from 'framer-motion';

interface CategoryColumnProps {
    category: Category;
}

export const CategoryColumn: React.FC<CategoryColumnProps> = ({ category }) => {
    const { setActiveQuestion } = useGame();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-3 min-w-[200px] flex-1"
        >
            <div className="category-header flex min-h-[80px] items-center justify-center rounded-xl p-4 text-center text-sm font-bold border border-slate-700/50 shadow-lg leading-snug">
                <span className="text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-200 to-slate-400 break-words">
                    {category.title}
                </span>
            </div>
            <div className="flex flex-col gap-3">
                {category.questions.map((q, index) => (
                    <motion.div
                        key={q.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                    >
                        <QuestionTile
                            id={q.id}
                            value={q.value}
                            onClick={() => setActiveQuestion(q.id)}
                        />
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

