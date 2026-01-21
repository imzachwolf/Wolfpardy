import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    DndContext,
    DragOverlay,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    useDroppable,
    useDraggable,
} from '@dnd-kit/core';
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import clsx from 'clsx';

interface TierListQuestionProps {
    items: string[];
    correctTiers: Record<string, string[]>;
    onAnswer: (correct: boolean) => void;
}

const TIERS = [
    { id: 'S', label: 'S', color: 'from-red-600 to-red-500', borderColor: 'border-red-500', bgHover: 'bg-red-500/20' },
    { id: 'A', label: 'A', color: 'from-orange-500 to-amber-500', borderColor: 'border-orange-500', bgHover: 'bg-orange-500/20' },
    { id: 'B', label: 'B', color: 'from-yellow-500 to-yellow-400', borderColor: 'border-yellow-500', bgHover: 'bg-yellow-500/20' },
    { id: 'F', label: 'F', color: 'from-slate-600 to-slate-500', borderColor: 'border-slate-500', bgHover: 'bg-slate-500/20' },
];

// Draggable snack item
const DraggableItem: React.FC<{ id: string; isInTier?: boolean }> = ({ id, isInTier }) => {
    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id });

    const style = {
        transform: CSS.Translate.toString(transform),
    };

    if (isDragging) {
        return (
            <div
                ref={setNodeRef}
                style={style}
                className="px-4 py-2 rounded-lg bg-slate-700/50 border-2 border-dashed border-indigo-500/50 text-slate-600 opacity-40"
            >
                {id}
            </div>
        );
    }

    return (
        <motion.div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            whileHover={{ scale: 1.05 }}
            className={clsx(
                "px-4 py-2 rounded-lg font-medium cursor-grab active:cursor-grabbing transition-all select-none",
                isInTier
                    ? "bg-slate-700 border border-slate-600 text-white text-sm"
                    : "bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-lg border border-indigo-400/30"
            )}
        >
            {id}
        </motion.div>
    );
};

// Drag overlay item (follows cursor)
const DragOverlayItem: React.FC<{ id: string }> = ({ id }) => (
    <div className="px-4 py-2 rounded-lg font-medium bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-2xl border-2 border-white/20 scale-110 rotate-2 cursor-grabbing">
        {id}
    </div>
);

// Droppable tier row
const TierRow: React.FC<{
    tier: typeof TIERS[0];
    items: string[];
    isOver: boolean;
}> = ({ tier, items, isOver }) => {
    const { setNodeRef } = useDroppable({ id: tier.id });

    return (
        <div className="flex gap-2 items-stretch">
            {/* Tier Label */}
            <div className={clsx(
                "w-16 flex-shrink-0 flex items-center justify-center rounded-lg font-black text-2xl text-white bg-gradient-to-br",
                tier.color
            )}>
                {tier.label}
            </div>
            {/* Drop zone */}
            <div
                ref={setNodeRef}
                className={clsx(
                    "flex-1 min-h-[60px] rounded-lg border-2 transition-all duration-200 flex flex-wrap gap-2 p-2 items-center",
                    isOver ? `${tier.bgHover} ${tier.borderColor} border-dashed` : "bg-slate-800/50 border-slate-700/50"
                )}
            >
                {items.map((item) => (
                    <DraggableItem key={item} id={item} isInTier />
                ))}
                {items.length === 0 && (
                    <span className="text-slate-600 text-sm italic">Drop snacks here...</span>
                )}
            </div>
        </div>
    );
};

// Snack palette at the bottom
const SnackPalette: React.FC<{ items: string[]; isOver: boolean }> = ({ items, isOver }) => {
    const { setNodeRef } = useDroppable({ id: 'palette' });

    return (
        <div
            ref={setNodeRef}
            className={clsx(
                "min-h-[80px] rounded-xl border-2 transition-all duration-200 flex flex-wrap gap-3 p-4 items-center justify-center",
                isOver ? "bg-indigo-500/10 border-indigo-500 border-dashed" : "bg-slate-800/30 border-slate-700/50"
            )}
        >
            {items.length > 0 ? (
                items.map((item) => (
                    <DraggableItem key={item} id={item} />
                ))
            ) : (
                <span className="text-slate-500 text-sm italic">All snacks placed! 🎉</span>
            )}
        </div>
    );
};

export const TierListQuestion: React.FC<TierListQuestionProps> = ({
    items,
    correctTiers,
    onAnswer,
}) => {
    const [tierContents, setTierContents] = useState<Record<string, string[]>>({
        S: [],
        A: [],
        B: [],
        F: [],
    });
    const [paletteItems, setPaletteItems] = useState<string[]>(items);
    const [activeId, setActiveId] = useState<string | null>(null);
    const [overId, setOverId] = useState<string | null>(null);
    const [hasSubmitted, setHasSubmitted] = useState(false);
    const [score, setScore] = useState({ correct: 0, total: items.length });

    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
        useSensor(KeyboardSensor)
    );

    const findItemLocation = (itemId: string): string | null => {
        if (paletteItems.includes(itemId)) return 'palette';
        for (const [tierId, tierItems] of Object.entries(tierContents)) {
            if (tierItems.includes(itemId)) return tierId;
        }
        return null;
    };

    const handleDragStart = (event: DragStartEvent) => {
        setActiveId(event.active.id as string);
    };

    const handleDragOver = (event: any) => {
        setOverId(event.over?.id as string || null);
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        setActiveId(null);
        setOverId(null);

        if (!over) return;

        const itemId = active.id as string;
        const targetId = over.id as string;
        const sourceId = findItemLocation(itemId);

        if (!sourceId || sourceId === targetId) return;

        // Remove from source
        if (sourceId === 'palette') {
            setPaletteItems(prev => prev.filter(i => i !== itemId));
        } else {
            setTierContents(prev => ({
                ...prev,
                [sourceId]: prev[sourceId].filter(i => i !== itemId)
            }));
        }

        // Add to target
        if (targetId === 'palette') {
            setPaletteItems(prev => [...prev, itemId]);
        } else if (TIERS.some(t => t.id === targetId)) {
            setTierContents(prev => ({
                ...prev,
                [targetId]: [...prev[targetId], itemId]
            }));
        }
    };

    const handleSubmit = () => {
        setHasSubmitted(true);

        // Calculate score - how many items are in their correct tier
        let correct = 0;
        for (const [tierId, expectedItems] of Object.entries(correctTiers)) {
            const actualItems = tierContents[tierId] || [];
            for (const item of actualItems) {
                if (expectedItems.includes(item)) {
                    correct++;
                }
            }
        }

        setScore({ correct, total: items.length });

        // Consider it correct if 70% or more are right
        const isCorrect = correct >= Math.ceil(items.length * 0.7);
        setTimeout(() => onAnswer(isCorrect), 2000);
    };

    const allPlaced = paletteItems.length === 0;

    return (
        <div className="space-y-4 max-w-3xl mx-auto">
            <p className="text-center text-slate-400 text-sm mb-2">
                Drag snacks from the palette into the tier you think they belong in
            </p>

            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDragEnd={handleDragEnd}
            >
                {/* Tier rows */}
                <div className="space-y-2">
                    {TIERS.map((tier) => (
                        <TierRow
                            key={tier.id}
                            tier={tier}
                            items={tierContents[tier.id]}
                            isOver={overId === tier.id}
                        />
                    ))}
                </div>

                {/* Snack palette */}
                <div className="mt-6">
                    <p className="text-slate-500 text-xs uppercase tracking-wider mb-2 text-center">Snack Palette</p>
                    <SnackPalette items={paletteItems} isOver={overId === 'palette'} />
                </div>

                <DragOverlay dropAnimation={{ duration: 200, easing: 'cubic-bezier(0.18, 0.67, 0.6, 1.22)' }}>
                    {activeId ? <DragOverlayItem id={activeId} /> : null}
                </DragOverlay>
            </DndContext>

            {!hasSubmitted && (
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    onClick={handleSubmit}
                    disabled={!allPlaced}
                    className={clsx(
                        "w-full py-4 rounded-xl font-bold text-lg transition-all shadow-lg mt-4",
                        allPlaced
                            ? "bg-indigo-600 text-white hover:bg-indigo-500 cursor-pointer"
                            : "bg-slate-700 text-slate-500 cursor-not-allowed"
                    )}
                >
                    {allPlaced ? 'Lock In Tier List' : `Place all snacks first (${items.length - paletteItems.length}/${items.length})`}
                </motion.button>
            )}

            {hasSubmitted && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center space-y-2 py-4"
                >
                    <div className={clsx(
                        "text-2xl font-bold",
                        score.correct === score.total ? "text-emerald-400" :
                            score.correct >= Math.ceil(score.total * 0.7) ? "text-amber-400" : "text-red-400"
                    )}>
                        {score.correct === score.total
                            ? "✓ Perfect! You know me so well!"
                            : `${score.correct}/${score.total} correct placements`}
                    </div>
                </motion.div>
            )}
        </div>
    );
};
