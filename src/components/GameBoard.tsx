import React from 'react';
import { INITIAL_CATEGORIES } from '../data/questions';
import { CategoryColumn } from './CategoryColumn';
import { motion } from 'framer-motion';

export const GameBoard: React.FC = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex w-full max-w-6xl gap-5 overflow-x-auto px-6 py-4 mx-auto"
        >
            {INITIAL_CATEGORIES.map((category, index) => (
                <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                    className="flex-1"
                >
                    <CategoryColumn category={category} />
                </motion.div>
            ))}
        </motion.div>
    );
};

