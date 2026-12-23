import React, { useState, useMemo } from 'react';
import Layout from './components/Layout';
import HomeDashboard from './pages/HomeDashboard';
import MindMapPage from './pages/MindMapPage';
import LibraryPage from './pages/LibraryPage';
import PracticePage from './pages/PracticePage';
import FlashcardsPage from './pages/FlashcardsPage';
import CheatsheetPage from './pages/CheatsheetPage';
import { useLocalProgress } from './hooks/useLocalProgress';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [flashcardModule, setFlashcardModule] = useState('all');
  const {
    state,
    setExamDate,
    setCurrentWeek,
    setTopicMastery,
    toggleReadPdf,
    toggleRoutineCheck,
    resetDailyRoutines,
    recordQuizResult,
    saveEssayNote,
  } = useLocalProgress();

  const daysLeft = useMemo(() => {
    const target = new Date(state.examDate);
    const now = new Date();
    const diff = target.getTime() - now.getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }, [state.examDate]);

  return (
    <Layout
      activeTab={activeTab}
      onTabChange={setActiveTab}
      daysLeft={daysLeft}
      mistakeCount={state.mistakes.length}
    >
      {activeTab === 'home' && (
        <HomeDashboard
          state={state}
          daysLeft={daysLeft}
          onExamDateChange={setExamDate}
          onWeekChange={setCurrentWeek}
          onToggleRoutine={toggleRoutineCheck}
          onResetRoutines={resetDailyRoutines}
          onNavigate={setActiveTab}
        />
      )}

      {activeTab === 'mindmap' && (
        <MindMapPage
          topicMastery={state.topicMastery}
          onJumpToFlashcards={(modId) => {
            setFlashcardModule(modId);
            setActiveTab('flashcards');
          }}
        />
      )}

      {activeTab === 'library' && (
        <LibraryPage
          readPdfs={state.readPdfs}
          onToggleReadPdf={toggleReadPdf}
        />
      )}

      {activeTab === 'practice' && (
        <PracticePage
          mistakes={state.mistakes}
          essayNotes={state.essayNotes}
          onRecordQuiz={recordQuizResult}
          onSaveEssayNote={saveEssayNote}
        />
      )}

      {activeTab === 'flashcards' && (
        <FlashcardsPage
          topicMastery={state.topicMastery}
          onSetMastery={setTopicMastery}
          initialModule={flashcardModule}
        />
      )}

      {activeTab === 'cheatsheet' && <CheatsheetPage />}
    </Layout>
  );
}
