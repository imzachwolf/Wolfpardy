import React from 'react';
import { useGame } from '../store/GameContext';
import clsx from 'clsx';
import { motion } from 'framer-motion';

interface QuestionTileProps {
    id: string;
    value: number;
    onClick: () => void;
}

export const QuestionTile: React.FC<QuestionTileProps> = ({ id, value, onClick }) => {
    const { completedQuestionIds } = useGame();
    const isCompleted = completedQuestionIds.includes(id);

    return (
        <motion.button
            whileHover={!isCompleted ? { scale: 1.05 } : {}}
            whileTap={!isCompleted ? { scale: 0.95 } : {}}
            onClick={!isCompleted ? onClick : undefined}
            className={clsx(
                "flex h-24 w-full items-center justify-center rounded-lg border-2 text-3xl font-bold shadow-lg transition-colors",
                isCompleted
                    ? "border-slate-700 bg-slate-800 text-slate-600 cursor-default"
                    : "border-indigo-500 bg-indigo-600 text-white hover:bg-indigo-500 cursor-pointer"
            )}
        >
            {isCompleted ? '' : value}
        </motion.button>
    );
};
