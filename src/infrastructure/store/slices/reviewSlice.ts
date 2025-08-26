// src/infrastructure/store/slices/reviewSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SpacedRepetitionCard } from '../../../core/domain/entities/SpacedRepetitionCard';
import { Question } from '../../../core/domain/entities/Question';

interface ReviewState {
    dueCards: SpacedRepetitionCard[];
    currentCard: SpacedRepetitionCard | null;
    currentQuestion: Question | null;
    cardsReviewed: number;
    correctReviews: number;
    totalDue: number;
    loading: boolean;
    error: string | null;
    sessionStarted: boolean;
    sessionStartTime: number | null;
}

const initialState: ReviewState = {
    dueCards: [],
    currentCard: null,
    currentQuestion: null,
    cardsReviewed: 0,
    correctReviews: 0,
    totalDue: 0,
    loading: false,
    error: null,
    sessionStarted: false,
    sessionStartTime: null,
};

const reviewSlice = createSlice({
    name: 'review',
    initialState,
    reducers: {
        setDueCards: (state, action: PayloadAction<SpacedRepetitionCard[]>) => {
            state.dueCards = action.payload;
            state.totalDue = action.payload.length;
        },
        setCurrentCard: (state, action: PayloadAction<{ card: SpacedRepetitionCard; question: Question } | null>) => {
            if (action.payload) {
                state.currentCard = action.payload.card;
                state.currentQuestion = action.payload.question;
            } else {
                state.currentCard = null;
                state.currentQuestion = null;
            }
        },
        startReviewSession: (state) => {
            state.sessionStarted = true;
            state.sessionStartTime = Date.now();
            state.cardsReviewed = 0;
            state.correctReviews = 0;
        },
        endReviewSession: (state) => {
            state.sessionStarted = false;
            state.sessionStartTime = null;
            state.currentCard = null;
            state.currentQuestion = null;
        },
        markCardReviewed: (state, action: PayloadAction<{ correct: boolean }>) => {
            state.cardsReviewed += 1;
            if (action.payload.correct) {
                state.correctReviews += 1;
            }
            // Remove current card from due cards
            if (state.currentCard) {
                state.dueCards = state.dueCards.filter(card => card.id !== state.currentCard!.id);
            }
        },
        updateCardInQueue: (state, action: PayloadAction<SpacedRepetitionCard>) => {
            const index = state.dueCards.findIndex(card => card.id === action.payload.id);
            if (index >= 0) {
                state.dueCards[index] = action.payload;
            }
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload;
        },
        clearError: (state) => {
            state.error = null;
        },
        resetReviewState: (state) => {
            console.log("Resetting review state to initial, was:", state);
            return { ...initialState };
        },
    },
});

export const {
    setDueCards,
    setCurrentCard,
    startReviewSession,
    endReviewSession,
    markCardReviewed,
    updateCardInQueue,
    setLoading,
    setError,
    clearError,
    resetReviewState,
} = reviewSlice.actions;

export default reviewSlice.reducer;