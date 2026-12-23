import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'cht_study_progress_v2';

const DEFAULT_STATE = {
  examDate: '2027-02-17', // 預設 8 週後（可由使用者於首頁自訂）
  currentWeek: 'W1',
  topicMastery: {},      // { [topicId]: 'red' | 'yellow' | 'green' }
  readPdfs: {},          // { [pdfId]: boolean }
  routineChecks: {},     // { [blockId]: boolean }
  mistakes: [],          // quizIds[]
  quizStats: { answered: 0, correct: 0 },
  essayNotes: {},        // { [essayId]: string }
};

export function useLocalProgress() {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_STATE, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.error('Failed to load progress:', e);
    }
    return DEFAULT_STATE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Failed to save progress:', e);
    }
  }, [state]);

  const setExamDate = useCallback((examDate) => {
    setState((prev) => ({ ...prev, examDate }));
  }, []);

  const setCurrentWeek = useCallback((currentWeek) => {
    setState((prev) => ({ ...prev, currentWeek }));
  }, []);

  const setTopicMastery = useCallback((topicId, level) => {
    setState((prev) => ({
      ...prev,
      topicMastery: { ...prev.topicMastery, [topicId]: level },
    }));
  }, []);

  const toggleReadPdf = useCallback((pdfId) => {
    setState((prev) => ({
      ...prev,
      readPdfs: { ...prev.readPdfs, [pdfId]: !prev.readPdfs[pdfId] },
    }));
  }, []);

  const toggleRoutineCheck = useCallback((blockId) => {
    setState((prev) => ({
      ...prev,
      routineChecks: { ...prev.routineChecks, [blockId]: !prev.routineChecks[blockId] },
    }));
  }, []);

  const resetDailyRoutines = useCallback(() => {
    setState((prev) => ({ ...prev, routineChecks: {} }));
  }, []);

  const recordQuizResult = useCallback((quizId, isCorrect) => {
    setState((prev) => {
      const nextMistakes = isCorrect
        ? prev.mistakes.filter((id) => id !== quizId)
        : prev.mistakes.includes(quizId)
          ? prev.mistakes
          : [...prev.mistakes, quizId];
      return {
        ...prev,
        mistakes: nextMistakes,
        quizStats: {
          answered: prev.quizStats.answered + 1,
          correct: prev.quizStats.correct + (isCorrect ? 1 : 0),
        },
      };
    });
  }, []);

  const saveEssayNote = useCallback((essayId, text) => {
    setState((prev) => ({
      ...prev,
      essayNotes: { ...prev.essayNotes, [essayId]: text },
    }));
  }, []);

  return {
    state,
    setExamDate,
    setCurrentWeek,
    setTopicMastery,
    toggleReadPdf,
    toggleRoutineCheck,
    resetDailyRoutines,
    recordQuizResult,
    saveEssayNote,
  };
}
