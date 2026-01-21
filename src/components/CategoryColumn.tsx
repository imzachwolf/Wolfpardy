import React from 'react';
import type { Category } from '../types';
import { QuestionTile } from './QuestionTile';
import { useGame } from '../store/GameContext';

interface CategoryColumnProps {
    category: Category;
}

export const CategoryColumn: React.FC<CategoryColumnProps> = ({ category }) => {
    const { setActiveQuestion } = useGame();

    return (
        <div className="flex flex-col gap-4 min-w-[200px] flex-1">
            <div className="flex h-24 items-center justify-center rounded-lg bg-slate-800 p-2 text-center text-xl font-bold border-b-4 border-indigo-500 shadow-md">
                {category.title}
            </div>
            <div className="flex flex-col gap-4">
                {category.questions.map((q) => (
                    <QuestionTile
                        key={q.id}
                        id={q.id}
                        value={q.value}
                        onClick={() => setActiveQuestion(q.id)}
                    />
                ))}
            </div>
        </div>
    );
};
