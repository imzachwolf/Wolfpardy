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
            whileHover={!isCompleted ? { scale: 1.03, y: -2 } : {}}
            whileTap={!isCompleted ? { scale: 0.97 } : {}}
            onClick={!isCompleted ? onClick : undefined}
            className={clsx(
                "relative flex h-20 w-full items-center justify-center rounded-xl text-2xl font-bold transition-all duration-300 overflow-hidden",
                isCompleted
                    ? "bg-slate-800/50 text-slate-700 cursor-default border border-slate-800"
                    : "bg-gradient-to-br from-indigo-600 via-indigo-500 to-purple-600 text-white cursor-pointer tile-glow border border-indigo-400/30 shadow-lg"
            )}
        >
            {!isCompleted && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            )}
            <span className={clsx(
                "relative z-10 font-mono-game",
                isCompleted ? "opacity-0" : "drop-shadow-lg"
            )}>
                ${value}
            </span>
        </motion.button>
    );
};

