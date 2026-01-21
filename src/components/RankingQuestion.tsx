import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
} from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    useSortable,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Check, X } from 'lucide-react';
import clsx from 'clsx';

interface SortableItemProps {
    id: string;
    disabled: boolean;
    result?: 'correct' | 'wrong' | null;
}

const SortableItem: React.FC<SortableItemProps> = ({ id, disabled, result }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id, disabled });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <motion.div
            ref={setNodeRef}
            style={style}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={clsx(
                "flex items-center gap-4 p-4 rounded-xl border-2 transition-colors",
                isDragging && "z-50 shadow-2xl",
                !result && "bg-slate-700 border-slate-600",
                result === 'correct' && "bg-emerald-600/20 border-emerald-500",
                result === 'wrong' && "bg-red-600/20 border-red-500"
            )}
        >
            <div
                {...attributes}
                {...listeners}
                className={clsx(
                    "p-2 rounded-lg transition-colors cursor-grab active:cursor-grabbing",
                    disabled ? "text-slate-600" : "text-slate-400 hover:text-white hover:bg-slate-600"
                )}
            >
                <GripVertical size={20} />
            </div>
            <span className="flex-1 font-medium text-lg">{id}</span>
            {result === 'correct' && <Check className="text-emerald-400" size={24} />}
            {result === 'wrong' && <X className="text-red-400" size={24} />}
        </motion.div>
    );
};

interface RankingQuestionProps {
    items: string[];
    correctOrder: string[];
    onAnswer: (correct: boolean) => void;
}

export const RankingQuestion: React.FC<RankingQuestionProps> = ({
    items,
    correctOrder,
    onAnswer,
}) => {
    // Shuffle items on initial render
    const shuffledItems = useMemo(() => {
        const shuffled = [...items];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }, []);

    const [orderedItems, setOrderedItems] = useState<string[]>(shuffledItems);
    const [hasSubmitted, setHasSubmitted] = useState(false);
    const [itemResults, setItemResults] = useState<Record<string, 'correct' | 'wrong'>>({});

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        if (over && active.id !== over.id) {
            setOrderedItems((items) => {
                const oldIndex = items.indexOf(active.id as string);
                const newIndex = items.indexOf(over.id as string);
                return arrayMove(items, oldIndex, newIndex);
            });
        }
    };

    const handleSubmit = () => {
        setHasSubmitted(true);

        // Calculate results for each position
        const results: Record<string, 'correct' | 'wrong'> = {};
        orderedItems.forEach((item, index) => {
            results[item] = item === correctOrder[index] ? 'correct' : 'wrong';
        });
        setItemResults(results);

        // Check if order is completely correct
        const isCorrect = orderedItems.every((item, index) => item === correctOrder[index]);
        setTimeout(() => onAnswer(isCorrect), 1500);
    };

    const correctCount = Object.values(itemResults).filter(r => r === 'correct').length;

    return (
        <div className="space-y-6 max-w-xl mx-auto">
            <p className="text-center text-slate-400 text-sm mb-4">
                Drag and drop to rank from highest to lowest
            </p>

            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
            >
                <SortableContext
                    items={orderedItems}
                    strategy={verticalListSortingStrategy}
                >
                    <div className="space-y-3">
                        {orderedItems.map((item, index) => (
                            <div key={item} className="flex items-center gap-3">
                                <span className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-800 text-indigo-400 font-bold text-sm">
                                    {index + 1}
                                </span>
                                <div className="flex-1">
                                    <SortableItem
                                        id={item}
                                        disabled={hasSubmitted}
                                        result={itemResults[item]}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </SortableContext>
            </DndContext>

            {!hasSubmitted && (
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    onClick={handleSubmit}
                    className="w-full py-4 rounded-xl font-bold text-lg bg-indigo-600 text-white hover:bg-indigo-500 transition-colors shadow-lg"
                >
                    Submit Ranking
                </motion.button>
            )}

            {hasSubmitted && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center space-y-2"
                >
                    <div className={clsx(
                        "text-2xl font-bold",
                        correctCount === orderedItems.length ? "text-emerald-400" : "text-amber-400"
                    )}>
                        {correctCount === orderedItems.length
                            ? "✓ Perfect!"
                            : `${correctCount}/${orderedItems.length} Correct`}
                    </div>
                </motion.div>
            )}
        </div>
    );
};
