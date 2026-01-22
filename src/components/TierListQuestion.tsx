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
import type { TierItem } from '../types';

interface TierListQuestionProps {
    items: TierItem[];
    correctTiers: Record<string, string[]>;
    onAnswer: (correct: boolean) => void;
}

const TIERS = [
    { id: 'S', label: 'S', color: 'from-red-600 to-red-500', borderColor: 'border-red-500', bgHover: 'bg-red-500/20' },
    { id: 'A', label: 'A', color: 'from-orange-500 to-amber-500', borderColor: 'border-orange-500', bgHover: 'bg-orange-500/20' },
    { id: 'B', label: 'B', color: 'from-yellow-500 to-yellow-400', borderColor: 'border-yellow-500', bgHover: 'bg-yellow-500/20' },
    { id: 'F', label: 'F', color: 'from-slate-600 to-slate-500', borderColor: 'border-slate-500', bgHover: 'bg-slate-500/20' },
];

// Draggable snack item with image
const DraggableItem: React.FC<{ item: TierItem; isInTier?: boolean }> = ({ item, isInTier }) => {
    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: item.id });

    const style = {
        transform: CSS.Translate.toString(transform),
    };

    if (isDragging) {
        return (
            <div
                ref={setNodeRef}
                style={style}
                className="w-20 h-24 rounded-lg bg-slate-700/50 border-2 border-dashed border-indigo-500/50 opacity-40"
            />
        );
    }

    return (
        <motion.div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            whileHover={{ scale: 1.05, y: -2 }}
            className={clsx(
                "flex flex-col items-center gap-1 p-2 rounded-lg cursor-grab active:cursor-grabbing transition-all select-none",
                isInTier
                    ? "bg-slate-700/80 border border-slate-600 w-16"
                    : "bg-gradient-to-br from-slate-800 to-slate-700 shadow-lg border border-slate-600 w-20"
            )}
        >
            {item.imageUrl && (
                <img
                    src={import.meta.env.BASE_URL + item.imageUrl.replace(/^\//, '')}
                    alt={item.name}
                    className={clsx(
                        "rounded-md object-cover",
                        isInTier ? "w-12 h-12" : "w-14 h-14"
                    )}
                />
            )}
            <span className={clsx(
                "text-white font-medium text-center leading-tight",
                isInTier ? "text-[10px]" : "text-xs"
            )}>
                {item.name}
            </span>
        </motion.div>
    );
};

// Drag overlay item (follows cursor)
const DragOverlayItem: React.FC<{ item: TierItem }> = ({ item }) => (
    <div className="flex flex-col items-center gap-1 p-2 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 shadow-2xl border-2 border-white/30 scale-110 rotate-2 cursor-grabbing w-20">
        {item.imageUrl && (
            <img
                src={import.meta.env.BASE_URL + item.imageUrl.replace(/^\//, '')}
                alt={item.name}
                className="w-14 h-14 rounded-md object-cover"
            />
        )}
        <span className="text-white font-bold text-xs text-center">{item.name}</span>
    </div>
);

// Droppable tier row
const TierRow: React.FC<{
    tier: typeof TIERS[0];
    items: TierItem[];
    isOver: boolean;
}> = ({ tier, items, isOver }) => {
    const { setNodeRef } = useDroppable({ id: tier.id });

    return (
        <div className="flex gap-2 items-stretch">
            {/* Tier Label */}
            <div className={clsx(
                "w-14 flex-shrink-0 flex items-center justify-center rounded-lg font-black text-2xl text-white bg-gradient-to-br",
                tier.color
            )}>
                {tier.label}
            </div>
            {/* Drop zone */}
            <div
                ref={setNodeRef}
                className={clsx(
                    "flex-1 min-h-[80px] rounded-lg border-2 transition-all duration-200 flex flex-wrap gap-2 p-2 items-center",
                    isOver ? `${tier.bgHover} ${tier.borderColor} border-dashed` : "bg-slate-800/50 border-slate-700/50"
                )}
            >
                {items.map((item) => (
                    <DraggableItem key={item.id} item={item} isInTier />
                ))}
                {items.length === 0 && (
                    <span className="text-slate-600 text-sm italic">Drop snacks here...</span>
                )}
            </div>
        </div>
    );
};

// Snack palette at the bottom
const SnackPalette: React.FC<{ items: TierItem[]; isOver: boolean }> = ({ items, isOver }) => {
    const { setNodeRef } = useDroppable({ id: 'palette' });

    return (
        <div
            ref={setNodeRef}
            className={clsx(
                "min-h-[120px] rounded-xl border-2 transition-all duration-200 flex flex-wrap gap-3 p-4 items-center justify-center",
                isOver ? "bg-indigo-500/10 border-indigo-500 border-dashed" : "bg-slate-800/30 border-slate-700/50"
            )}
        >
            {items.length > 0 ? (
                items.map((item) => (
                    <DraggableItem key={item.id} item={item} />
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
    // Create a map for quick item lookup
    const itemMap = new Map(items.map(item => [item.id, item]));

    const [tierContents, setTierContents] = useState<Record<string, string[]>>({
        S: [],
        A: [],
        B: [],
        F: [],
    });
    const [paletteItemIds, setPaletteItemIds] = useState<string[]>(items.map(i => i.id));
    const [activeId, setActiveId] = useState<string | null>(null);
    const [overId, setOverId] = useState<string | null>(null);
    const [hasSubmitted, setHasSubmitted] = useState(false);
    const [score, setScore] = useState({ correct: 0, total: items.length });

    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
        useSensor(KeyboardSensor)
    );

    // Get TierItem objects from IDs
    const getItemsFromIds = (ids: string[]): TierItem[] =>
        ids.map(id => itemMap.get(id)).filter((item): item is TierItem => item !== undefined);

    const findItemLocation = (itemId: string): string | null => {
        if (paletteItemIds.includes(itemId)) return 'palette';
        for (const [tierId, tierItemIds] of Object.entries(tierContents)) {
            if (tierItemIds.includes(itemId)) return tierId;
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
            setPaletteItemIds(prev => prev.filter(i => i !== itemId));
        } else {
            setTierContents(prev => ({
                ...prev,
                [sourceId]: prev[sourceId].filter(i => i !== itemId)
            }));
        }

        // Add to target
        if (targetId === 'palette') {
            setPaletteItemIds(prev => [...prev, itemId]);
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
        for (const [tierId, expectedItemIds] of Object.entries(correctTiers)) {
            const actualItemIds = tierContents[tierId] || [];
            for (const itemId of actualItemIds) {
                if (expectedItemIds.includes(itemId)) {
                    correct++;
                }
            }
        }

        setScore({ correct, total: items.length });

        // Consider it correct if 70% or more are right
        const isCorrect = correct >= Math.ceil(items.length * 0.7);
        setTimeout(() => onAnswer(isCorrect), 2000);
    };

    const allPlaced = paletteItemIds.length === 0;
    const activeItem = activeId ? itemMap.get(activeId) : null;

    return (
        <div className="space-y-4 max-w-4xl mx-auto">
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
                            items={getItemsFromIds(tierContents[tier.id])}
                            isOver={overId === tier.id}
                        />
                    ))}
                </div>

                {/* Snack palette */}
                <div className="mt-6">
                    <p className="text-slate-500 text-xs uppercase tracking-wider mb-2 text-center">Snack Palette</p>
                    <SnackPalette items={getItemsFromIds(paletteItemIds)} isOver={overId === 'palette'} />
                </div>

                <DragOverlay dropAnimation={{ duration: 200, easing: 'cubic-bezier(0.18, 0.67, 0.6, 1.22)' }}>
                    {activeItem ? <DragOverlayItem item={activeItem} /> : null}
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
                    {allPlaced ? 'Lock In Tier List' : `Place all snacks first (${items.length - paletteItemIds.length}/${items.length})`}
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
