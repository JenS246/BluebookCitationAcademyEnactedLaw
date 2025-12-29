import React, { useState, useEffect } from 'react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { Dashboard } from './components/Dashboard';
import { GameEngine } from './components/GameEngine';
import { LEVELS } from './data';
import { loadProgress, saveProgress, getRank } from './utils';
import { UserProgress, Level } from './types';
import { Trophy, RefreshCcw } from 'lucide-react';
import { Button } from './components/Button';

enum AppState {
  Welcome,
  Dashboard,
  Playing,
  LevelComplete
}

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.Welcome);
  const [progress, setProgress] = useState<UserProgress>({ xp: 0, levelCompleted: 0, rank: 'Candidate' });
  const [activeLevel, setActiveLevel] = useState<Level | null>(null);
  const [lastEarnedXp, setLastEarnedXp] = useState(0);

  useEffect(() => {
    const saved = loadProgress();
    setProgress(saved);
  }, []);

  const handleStart = () => {
    setAppState(AppState.Dashboard);
  };

  const handleSelectLevel = (level: Level) => {
    setActiveLevel(level);
    setAppState(AppState.Playing);
  };

  const handleLevelComplete = (xpEarned: number) => {
    setLastEarnedXp(xpEarned);
    
    // Update progress
    const newXp = progress.xp + xpEarned;
    // Level is completed if it's the current highest level
    let newLevelCompleted = progress.levelCompleted;
    if (activeLevel && activeLevel.id === progress.levelCompleted + 1) {
        // Logic check: Level IDs are 1-based, index is 0-based.
        // If I just finished Level 1 (ID 1), my levelCompleted should become 1.
        newLevelCompleted = activeLevel.id; 
    }

    const newProgress = {
      xp: newXp,
      levelCompleted: Math.max(progress.levelCompleted, newLevelCompleted),
      rank: getRank(newXp)
    };

    setProgress(newProgress);
    saveProgress(newProgress);
    setAppState(AppState.LevelComplete);
  };

  const handleReturnToDashboard = () => {
    setActiveLevel(null);
    setAppState(AppState.Dashboard);
  };

  if (appState === AppState.Welcome) {
    return <WelcomeScreen onStart={handleStart} />;
  }

  if (appState === AppState.Playing && activeLevel) {
    return (
      <GameEngine 
        level={activeLevel} 
        onComplete={handleLevelComplete}
        onExit={handleReturnToDashboard}
      />
    );
  }

  if (appState === AppState.LevelComplete) {
      return (
          <div className="min-h-screen bg-navy-900 flex items-center justify-center p-6 text-center animate-fade-in">
              <div className="max-w-md w-full bg-navy-800 p-8 rounded-lg border border-gold-500/30 shadow-2xl">
                  <div className="flex justify-center mb-6">
                      <div className="p-4 bg-gold-500/20 rounded-full">
                        <Trophy size={48} className="text-gold-500" />
                      </div>
                  </div>
                  <h2 className="font-serif text-3xl text-slate-100 mb-2">Level Complete</h2>
                  <p className="text-slate-400 mb-8">Excellent work, Counselor.</p>
                  
                  <div className="bg-navy-900 p-6 rounded mb-8 border border-navy-700">
                      <p className="text-sm text-slate-500 uppercase tracking-widest mb-2">XP Earned</p>
                      <p className="text-4xl font-serif text-gold-500">+{lastEarnedXp}</p>
                  </div>

                  <Button onClick={handleReturnToDashboard} fullWidth>
                      Return to Dashboard
                  </Button>
              </div>
          </div>
      )
  }

  return (
    <Dashboard 
      levels={LEVELS} 
      progress={progress} 
      onSelectLevel={handleSelectLevel} 
    />
  );
};

export default App;