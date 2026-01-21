import React from 'react';
import { INITIAL_CATEGORIES } from '../data/questions';
import { CategoryColumn } from './CategoryColumn';

export const GameBoard: React.FC = () => {
    return (
        <div className="flex w-full gap-4 overflow-x-auto p-8">
            {INITIAL_CATEGORIES.map((category) => (
                <CategoryColumn key={category.id} category={category} />
            ))}
        </div>
    );
};
