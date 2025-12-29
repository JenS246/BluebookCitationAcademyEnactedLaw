import React from 'react';
import { Level, UserProgress } from '../types';
import { getProgressPercentage } from '../utils';
import { Lock, CheckCircle, Play, Star } from 'lucide-react';

interface DashboardProps {
  levels: Level[];
  progress: UserProgress;
  onSelectLevel: (level: Level) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ levels, progress, onSelectLevel }) => {
  const percent = getProgressPercentage(progress.xp);

  return (
    <div className="min-h-screen bg-navy-900 text-slate-200 p-6 md:p-12 font-sans">
      <header className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-navy-700 pb-6 gap-6">
        <div>
          <h2 className="text-gold-500 text-sm uppercase tracking-[0.2em] mb-2 font-medium">Career Progress</h2>
          <h1 className="font-serif text-3xl md:text-4xl text-white">{progress.rank}</h1>
        </div>
        
        <div className="w-full md:w-1/3">
          <div className="flex justify-between text-xs text-slate-400 mb-2 uppercase tracking-wide">
            <span>XP: {progress.xp}</span>
            <span>Next Rank</span>
          </div>
          <div className="h-3 bg-navy-800 rounded-full overflow-hidden border border-navy-700">
            <div 
              className="h-full bg-gradient-to-r from-gold-600 to-gold-400 transition-all duration-1000 ease-out"
              style={{ width: `${percent}%` }}
            ></div>
          </div>
        </div>
      </header>

      <main>
        <h3 className="font-serif text-2xl mb-8 text-slate-100 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-gold-500 inline-block"></span>
            Curriculum: Enacted Law
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {levels.map((level, index) => {
            const isLocked = index > progress.levelCompleted;
            const isCompleted = index < progress.levelCompleted;
            
            return (
              <button
                key={level.id}
                disabled={isLocked}
                onClick={() => onSelectLevel(level)}
                className={`
                  relative p-6 rounded-lg border text-left transition-all duration-300 group
                  flex flex-col h-64
                  ${isLocked 
                    ? 'bg-navy-800/50 border-navy-800 opacity-70 cursor-not-allowed' 
                    : 'bg-navy-800 border-navy-700 hover:border-gold-500/50 hover:bg-navy-800/80 hover:-translate-y-1 hover:shadow-xl'}
                `}
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="font-serif text-4xl text-navy-600 font-bold opacity-30 group-hover:opacity-20 transition-opacity">
                    {level.id.toString().padStart(2, '0')}
                  </span>
                  {isLocked ? (
                    <Lock className="text-slate-600" size={20} />
                  ) : isCompleted ? (
                    <CheckCircle className="text-green-500" size={20} />
                  ) : (
                    <div className="bg-gold-500/10 p-2 rounded-full">
                         <Play className="text-gold-500 fill-current" size={16} />
                    </div>
                  )}
                </div>
                
                <h4 className={`font-serif text-xl mb-2 ${isLocked ? 'text-slate-500' : 'text-slate-100 group-hover:text-gold-500 transition-colors'}`}>
                  {level.title}
                </h4>
                
                <p className="text-sm text-slate-400 line-clamp-2 mb-auto">
                  {level.description}
                </p>

                <div className="mt-4 pt-4 border-t border-navy-700/50 flex items-center text-xs font-medium uppercase tracking-wider text-slate-500">
                    <Star size={12} className="mr-2 text-gold-500" />
                    {level.xpReward} XP Reward
                </div>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
};