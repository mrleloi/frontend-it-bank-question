// src/presentation/hooks/api/useSession.ts
import { useCallback } from "react";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../infrastructure/store/hooks";
import {
  setCurrentQuestion,
  pauseSession,
  resumeSession,
  clearSession,
} from "../../../infrastructure/store/slices/sessionSlice";
import { Question } from "../../../core/domain/entities/Question";

export const useSession = () => {
  const dispatch = useAppDispatch();
  const {
    currentSession,
    currentQuestion,
    loading,
    error,
    timeStarted,
    pausedTime,
  } = useAppSelector((state) => state.session);

  const startSession = useCallback(async (facetId?: string) => {
    // This would integrate with use case
    // For now, just placeholder
    console.log("Starting session for facet:", facetId);
  }, []);

  const endSession = useCallback(() => {
    dispatch(clearSession());
  }, [dispatch]);

  const setQuestion = useCallback(
    (question: Question | null) => {
      dispatch(setCurrentQuestion(question));
    },
    [dispatch],
  );

  const pause = useCallback(() => {
    dispatch(pauseSession());
  }, [dispatch]);

  const resume = useCallback(() => {
    dispatch(resumeSession());
  }, [dispatch]);

  const getTimeSpent = useCallback(() => {
    if (!timeStarted) return pausedTime;
    return pausedTime + (Date.now() - timeStarted);
  }, [timeStarted, pausedTime]);

  return {
    currentSession,
    currentQuestion,
    loading,
    error,
    startSession,
    endSession,
    setQuestion,
    pause,
    resume,
    getTimeSpent,
    isActive: currentSession?.isActive() || false,
  };
};
