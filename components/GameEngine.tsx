import React, { useState } from 'react';
import { Level, Question, QuestionType, MultipleChoiceQuestion, BuildCitationQuestion, RedliningQuestion } from '../types';
import { Button } from './Button';
import { Check, X, ArrowRight, RefreshCcw } from 'lucide-react';

interface GameEngineProps {
  level: Level;
  onComplete: (xpEarned: number) => void;
  onExit: () => void;
}

export const GameEngine: React.FC<GameEngineProps> = ({ level, onComplete, onExit }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [citationBuild, setCitationBuild] = useState<string[]>([]);
  const [redlineTokens, setRedlineTokens] = useState(level.questions[0].type === QuestionType.Redlining ? (level.questions[0] as RedliningQuestion).tokens : []);
  const [xpEarned, setXpEarned] = useState(0);

  const currentQuestion = level.questions[currentQuestionIndex];

  // Reset state when moving to next question
  const nextQuestion = () => {
    if (currentQuestionIndex < level.questions.length - 1) {
      const nextQ = level.questions[currentQuestionIndex + 1];
      setCurrentQuestionIndex(prev => prev + 1);
      setHasSubmitted(false);
      setIsCorrect(false);
      setSelectedOption(null);
      setCitationBuild([]);
      if (nextQ.type === QuestionType.Redlining) {
        setRedlineTokens(JSON.parse(JSON.stringify((nextQ as RedliningQuestion).tokens)));
      }
    } else {
      onComplete(xpEarned);
    }
  };

  const handleMCSubmit = () => {
    const q = currentQuestion as MultipleChoiceQuestion;
    const correct = selectedOption === q.correctOptionIndex;
    setIsCorrect(correct);
    if (correct) setXpEarned(prev => prev + q.points);
    setHasSubmitted(true);
  };

  const handleBuildSubmit = () => {
    const q = currentQuestion as BuildCitationQuestion;
    const answer = citationBuild.join(' ');
    const expected = q.correctOrder.join(' ');
    const correct = answer === expected;
    setIsCorrect(correct);
    if (correct) setXpEarned(prev => prev + q.points);
    setHasSubmitted(true);
  };

  const handleRedlineSubmit = () => {
    const q = currentQuestion as RedliningQuestion;
    // Check if user fixed all errors and didn't break non-errors
    // We check purely against the state.
    // If a token was an error, it should have been toggled (so text matches correction).
    // If a token was NOT an error, it should not have been toggled.
    
    // Simplification: We just need to check if the current state of tokens represents a clean citation.
    // However, my simple toggle logic below keeps track.
    
    let allCorrect = true;
    
    redlineTokens.forEach(token => {
      // Logic: If it started as an Error, it MUST be toggled (using correction).
      // If it started as Correct, it MUST NOT be toggled.
      // But we are storing the *current* state in redlineTokens.
      // So we just check: Is the current text the "ideal" text?
      
      const originalToken = q.tokens.find(t => t.id === token.id);
      if (!originalToken) return;

      if (originalToken.isError) {
         // It was an error. Did the user fix it?
         if (token.text !== originalToken.correction) {
           allCorrect = false;
         }
      } else {
        // It was correct. Did the user break it?
        // (In this simple implementation, we might not have alternate text for correct items, 
        // effectively making them un-clickable traps or just static. 
        // To make it robust: Interactive tokens toggle.
        // If I click a correct token, does it become wrong? 
        // For simplicity, let's assume 'correction' exists only on errors. 
        // Clicking a correct token could highlight it as a 'suspect' but it's actually wrong to do so.
        // Let's stick to: Click errors to fix them. Clicking non-errors does nothing or visual toggle?)
        
        // Let's implement specific logic: Interactive tokens toggle between A (original) and B (alternate).
        // If original is Error, B is Correct.
        // If original is Correct, B is Error (Trap).
        
        // For this MVP, let's assume only ERRORS have corrections defined in data.
        // So if user clicked a non-error (which has no correction), nothing happened (or we blocked it).
      }
    });

    setIsCorrect(allCorrect);
    if (allCorrect) setXpEarned(prev => prev + q.points);
    setHasSubmitted(true);
  };

  const toggleRedlineToken = (id: number) => {
    if (hasSubmitted) return;
    setRedlineTokens(prev => prev.map(t => {
      if (t.id !== id) return t;
      // Only toggle if it has a correction (i.e., it's a known error spot)
      // We check for undefined because correction might be an empty string (deletion)
      if (t.correction !== undefined) {
        // Toggle between original text (from static Q) and correction
        const original = (currentQuestion as RedliningQuestion).tokens.find(qt => qt.id === id);
        // Fallback for types, though original should always exist
        const originalText = original ? original.text : t.text;
        
        return { 
          ...t, 
          // If current text is the original text, switch to correction. Otherwise switch back.
          text: t.text === originalText ? t.correction! : originalText 
        };
      }
      return t;
    }));
  };

  // Renderers
  const renderMC = () => {
    const q = currentQuestion as MultipleChoiceQuestion;
    return (
      <div className="space-y-4">
        {q.options.map((opt, idx) => (
          <button
            key={idx}
            disabled={hasSubmitted}
            onClick={() => setSelectedOption(idx)}
            className={`w-full text-left p-4 rounded border transition-all ${
              selectedOption === idx 
                ? 'bg-gold-500/20 border-gold-500 text-gold-500' 
                : 'bg-navy-800 border-navy-700 hover:bg-navy-700 text-slate-300'
            } ${hasSubmitted && idx === q.correctOptionIndex ? 'border-green-500 bg-green-900/20' : ''}
              ${hasSubmitted && selectedOption === idx && !isCorrect ? 'border-red-500 bg-red-900/20' : ''}
            `}
          >
            <span className="font-serif font-bold mr-4">{String.fromCharCode(65 + idx)}.</span>
            {opt}
          </button>
        ))}
        {!hasSubmitted && (
          <Button onClick={handleMCSubmit} disabled={selectedOption === null} fullWidth className="mt-8">
            Submit Answer
          </Button>
        )}
      </div>
    );
  };

  const renderBuild = () => {
    const q = currentQuestion as BuildCitationQuestion;
    
    // Available segments are those in q.segments that aren't in citationBuild
    // Since segments might be duplicates, we need to be careful. 
    // Usually build citations have unique segments or we track by index.
    // Let's track by index to be safe.
    
    const addToBuild = (segment: string) => {
      setCitationBuild([...citationBuild, segment]);
    };

    const removeFromBuild = (index: number) => {
      const newBuild = [...citationBuild];
      newBuild.splice(index, 1);
      setCitationBuild(newBuild);
    };

    return (
      <div className="space-y-8">
        {/* Drop Zone */}
        <div className="min-h-[80px] bg-navy-800 border-2 border-dashed border-navy-600 rounded-lg p-4 flex flex-wrap gap-2 items-center justify-center">
          {citationBuild.length === 0 && <span className="text-slate-500 text-sm italic">Tap segments below to build citation</span>}
          {citationBuild.map((seg, i) => (
            <button 
              key={i} 
              disabled={hasSubmitted}
              onClick={() => removeFromBuild(i)}
              className="px-3 py-1 bg-gold-500 text-navy-900 rounded font-medium shadow-sm hover:bg-red-500 hover:text-white transition-colors"
            >
              {seg}
            </button>
          ))}
        </div>

        {/* Source Chips */}
        <div className="flex flex-wrap gap-3 justify-center">
          {q.segments.map((seg, i) => {
            // Check how many times this segment appears in build vs source
            const countInSource = q.segments.filter(s => s === seg).length;
            const countInBuild = citationBuild.filter(s => s === seg).length;
            const isExhausted = countInBuild >= countInSource;

            return (
              <button
                key={i}
                disabled={isExhausted || hasSubmitted}
                onClick={() => addToBuild(seg)}
                className={`px-4 py-2 rounded border font-mono text-sm transition-all ${
                  isExhausted 
                    ? 'opacity-20 bg-navy-900 border-navy-800' 
                    : 'bg-navy-700 border-navy-600 hover:border-gold-500 text-slate-200'
                }`}
              >
                {seg}
              </button>
            )
          })}
        </div>
        
        {!hasSubmitted && (
          <Button onClick={handleBuildSubmit} disabled={citationBuild.length === 0} fullWidth>
            Verify Citation
          </Button>
        )}
      </div>
    );
  };

  const renderRedline = () => {
    const q = currentQuestion as RedliningQuestion;
    return (
      <div className="space-y-6">
        <div className="bg-paper text-navy-900 p-6 rounded shadow-lg font-serif text-lg leading-relaxed relative">
           <span className="absolute -top-3 left-4 bg-navy-700 text-slate-200 text-xs px-2 py-1 rounded uppercase tracking-wider">Document Preview</span>
           <p className="mb-4 text-sm text-gray-500 font-sans italic border-b border-gray-300 pb-2">{q.context}</p>
           
           <div className="flex flex-wrap items-baseline gap-1">
             {redlineTokens.map((token) => (
               <span 
                 key={token.id}
                 onClick={() => toggleRedlineToken(token.id)}
                 className={`
                    px-1 rounded cursor-pointer transition-colors border-b-2
                    ${token.type === 'interactive' && !hasSubmitted ? 'hover:bg-yellow-200 border-dashed border-gray-400' : 'border-transparent'}
                    ${hasSubmitted && token.isError && token.text !== token.correction ? 'bg-red-200' : ''} 
                    ${hasSubmitted && token.isError && token.text === token.correction ? 'bg-green-200' : ''}
                    ${token.text === '' ? 'min-w-[0.5rem] bg-gray-100/50' : ''}
                 `}
                 title={token.type === 'interactive' ? "Click to edit" : ""}
               >
                 {token.text}
               </span>
             ))}
           </div>
        </div>
        
        {!hasSubmitted && (
            <div className="flex justify-between items-center">
                <p className="text-sm text-slate-400">Click on errors to fix them.</p>
                <Button onClick={handleRedlineSubmit}>
                    Submit Redline
                </Button>
            </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-navy-900 text-slate-200 flex flex-col font-sans">
      <div className="w-full h-2 bg-navy-800">
        <div 
          className="h-full bg-gold-500 transition-all duration-300"
          style={{ width: `${((currentQuestionIndex) / level.questions.length) * 100}%` }}
        />
      </div>

      <div className="flex-1 max-w-3xl mx-auto w-full p-6 flex flex-col">
        <div className="flex justify-between items-center mb-8">
            <span className="text-gold-500 font-bold uppercase tracking-widest text-sm">
                Level {level.id}: Question {currentQuestionIndex + 1}/{level.questions.length}
            </span>
            <button onClick={onExit} className="text-slate-500 hover:text-white text-sm">Exit Level</button>
        </div>

        <h2 className="font-serif text-2xl md:text-3xl mb-8 leading-tight">
          {currentQuestion.prompt}
        </h2>

        <div className="flex-1">
          {currentQuestion.type === QuestionType.MultipleChoice && renderMC()}
          {currentQuestion.type === QuestionType.BuildCitation && renderBuild()}
          {currentQuestion.type === QuestionType.Redlining && renderRedline()}
        </div>

        {hasSubmitted && (
          <div className={`mt-8 p-6 rounded-lg animate-fade-in border ${isCorrect ? 'bg-green-900/20 border-green-900' : 'bg-red-900/20 border-red-900'}`}>
            <div className="flex items-center gap-3 mb-4">
              {isCorrect ? (
                <div className="bg-green-500 rounded-full p-1"><Check size={20} className="text-navy-900" /></div>
              ) : (
                <div className="bg-red-500 rounded-full p-1"><X size={20} className="text-white" /></div>
              )}
              <h3 className={`font-serif text-xl ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                {isCorrect ? 'Correct Citation' : 'Incorrect'}
              </h3>
            </div>
            
            <p className="text-slate-300 leading-relaxed mb-6">
              {currentQuestion.explanation}
            </p>

            <Button onClick={nextQuestion} variant={isCorrect ? "primary" : "secondary"} className="gap-2 flex items-center">
              {currentQuestionIndex < level.questions.length - 1 ? 'Next Question' : 'Finish Level'}
              <ArrowRight size={18} />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};