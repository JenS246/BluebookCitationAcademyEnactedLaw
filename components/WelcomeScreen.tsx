import React from 'react';
import { Button } from './Button';
import { Scale, BookOpen, GraduationCap } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-navy-900 flex flex-col items-center justify-center relative overflow-hidden text-center p-4">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-gold-500 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-navy-700 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative z-10 max-w-3xl flex flex-col items-center animate-fade-in">
        <div className="mb-8 relative">
           <Scale size={64} className="text-gold-500 animate-slide-up" />
        </div>
        
        <h1 className="font-serif text-5xl md:text-7xl text-slate-100 mb-6 tracking-tight animate-slide-up" style={{ animationDelay: '0.1s' }}>
          Citation <span className="text-gold-500 italic">Academy</span>
        </h1>
        
        <p className="font-sans text-lg md:text-xl text-slate-400 mb-12 max-w-xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
          Master the art of legal citation. Rise from Candidate to Name Partner through rigorous statutory challenges.
        </p>

        <div className="flex gap-8 mb-16 animate-slide-up text-slate-400" style={{ animationDelay: '0.3s' }}>
            <div className="flex flex-col items-center gap-2">
                <BookOpen size={24} className="text-gold-500" />
                <span className="text-sm uppercase tracking-widest">Learn Rules</span>
            </div>
            <div className="w-px bg-navy-700 h-12"></div>
            <div className="flex flex-col items-center gap-2">
                <Scale size={24} className="text-gold-500" />
                <span className="text-sm uppercase tracking-widest">Apply Logic</span>
            </div>
            <div className="w-px bg-navy-700 h-12"></div>
            <div className="flex flex-col items-center gap-2">
                <GraduationCap size={24} className="text-gold-500" />
                <span className="text-sm uppercase tracking-widest">Earn Rank</span>
            </div>
        </div>

        <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <Button onClick={onStart} className="text-lg px-12 py-4">
            Begin Curriculum
          </Button>
        </div>
      </div>
      
      <div className="absolute bottom-6 text-slate-600 text-xs font-sans">
        © 2025 Citation Academy. Based on standard Bluebook style rules.
      </div>
    </div>
  );
};