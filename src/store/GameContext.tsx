import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { GameState } from '../types';

interface GameContextType extends GameState {
    addScore: (points: number) => void;
    subtractScore: (points: number) => void;
    completeQuestion: (id: string) => void;
    setActiveQuestion: (id: string | null) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [score, setScore] = useState(0);
    const [completedQuestionIds, setCompletedQuestionIds] = useState<string[]>([]);
    const [activeQuestionId, setActiveQuestion] = useState<string | null>(null);

    const addScore = (points: number) => {
        setScore((prev) => prev + points);
    };

    const subtractScore = (points: number) => {
        setScore((prev) => Math.max(0, prev - points));
    };

    const completeQuestion = (id: string) => {
        setCompletedQuestionIds((prev) => {
            if (prev.includes(id)) return prev;
            return [...prev, id];
        });
    };

    return (
        <GameContext.Provider
            value={{
                score,
                completedQuestionIds,
                activeQuestionId,
                addScore,
                subtractScore,
                completeQuestion,
                setActiveQuestion,
            }}
        >
            {children}
        </GameContext.Provider>
    );
};

export const useGame = () => {
    const context = useContext(GameContext);
    if (context === undefined) {
        throw new Error('useGame must be used within a GameProvider');
    }
    return context;
};

