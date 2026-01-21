export type QuestionType = 'multiple-choice' | 'ranking' | 'open-ended' | 'tier-list';

export interface TierDefinition {
    id: string;
    label: string;
    color: string;
}

export interface TierItem {
    id: string;
    name: string;
    imageUrl?: string;
}

export interface Question {
    id: string;
    value: number; // 100, 200, 300 etc (mapped to 101, 102 in UI if needed)
    type: QuestionType;
    prompt: string;
    mediaUrl?: string;
    options?: string[]; // For multiple choice
    correctOrder?: string[]; // For ranking
    correctAnswer?: string; // For MC/Open
    tierItems?: TierItem[]; // For tier-list (with images)
    correctTiers?: Record<string, string[]>; // For tier-list: { 'S': ['item-id'], 'A': ['item-id'] }
}

export interface Category {
    id: string;
    title: string;
    questions: Question[];
}

export interface GameState {
    score: number;
    completedQuestionIds: string[];
    activeQuestionId: string | null;
}
