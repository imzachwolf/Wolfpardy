import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragOverlay,
} from '@dnd-kit/core';
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core';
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
    isDragOverlay?: boolean;
}

const SortableItem: React.FC<SortableItemProps> = ({ id, disabled, result, isDragOverlay = false }) => {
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

    // When being dragged, make the original item semi-transparent
    if (isDragging && !isDragOverlay) {
        return (
            <div
                ref={setNodeRef}
                style={style}
                className="flex items-center gap-4 p-4 rounded-xl border-2 border-dashed border-indigo-500/50 bg-slate-800/50 opacity-40"
            >
                <div className="p-2">
                    <GripVertical size={20} className="text-slate-600" />
                </div>
                <span className="flex-1 font-medium text-lg text-slate-600">{id}</span>
            </div>
        );
    }

    return (
        <motion.div
            ref={!isDragOverlay ? setNodeRef : undefined}
            style={!isDragOverlay ? style : undefined}
            {...(!isDragOverlay ? attributes : {})}
            {...(!isDragOverlay ? listeners : {})}
            initial={!isDragOverlay ? { opacity: 0, x: -20 } : false}
            animate={!isDragOverlay ? { opacity: 1, x: 0 } : false}
            className={clsx(
                "flex items-center gap-4 p-4 rounded-xl border-2 transition-all",
                isDragOverlay && "shadow-2xl scale-105 rotate-1 ring-2 ring-indigo-500 ring-offset-2 ring-offset-slate-900",
                !result && !isDragOverlay && "bg-slate-700 border-slate-600 cursor-grab active:cursor-grabbing",
                !result && isDragOverlay && "bg-gradient-to-r from-indigo-600 to-purple-600 border-indigo-400 cursor-grabbing",
                result === 'correct' && "bg-emerald-600/20 border-emerald-500",
                result === 'wrong' && "bg-red-600/20 border-red-500",
                disabled && "cursor-default"
            )}
        >
            <div
                className={clsx(
                    "p-2 rounded-lg transition-colors",
                    isDragOverlay ? "text-white" : "",
                    disabled ? "text-slate-600" : "text-slate-400"
                )}
            >
                <GripVertical size={20} />
            </div>
            <span className={clsx(
                "flex-1 font-medium text-lg select-none",
                isDragOverlay && "text-white font-semibold"
            )}>{id}</span>
            {result === 'correct' && <Check className="text-emerald-400" size={24} />}
            {result === 'wrong' && <X className="text-red-400" size={24} />}
        </motion.div>
    );
};

// Standalone item component for the overlay (not connected to sortable)
const DragOverlayItem: React.FC<{ id: string }> = ({ id }) => {
    return (
        <div className="flex items-center gap-4 p-4 rounded-xl border-2 shadow-2xl scale-105 rotate-1 ring-2 ring-indigo-500 ring-offset-2 ring-offset-slate-900 bg-gradient-to-r from-indigo-600 to-purple-600 border-indigo-400 cursor-grabbing">
            <div className="p-2 text-white">
                <GripVertical size={20} />
            </div>
            <span className="flex-1 font-semibold text-lg text-white">{id}</span>
        </div>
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
    const [activeId, setActiveId] = useState<string | null>(null);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 5, // Small threshold to prevent accidental drags
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragStart = (event: DragStartEvent) => {
        setActiveId(event.active.id as string);
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        setActiveId(null);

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
                onDragStart={handleDragStart}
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

                <DragOverlay dropAnimation={{
                    duration: 200,
                    easing: 'cubic-bezier(0.18, 0.67, 0.6, 1.22)',
                }}>
                    {activeId ? <DragOverlayItem id={activeId} /> : null}
                </DragOverlay>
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

