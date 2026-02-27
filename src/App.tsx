/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Music, 
  Star, 
  Video, 
  Settings, 
  Play, 
  ChevronRight, 
  ChevronLeft, 
  Save, 
  Trash2, 
  Plus,
  Sparkles,
  Camera,
  Crown,
  X,
  Utensils,
  Dog,
  Mic2,
  HeartHandshake,
  Palmtree,
  Music2,
  Eye,
  Brain,
  Zap,
  Skull,
  Banknote,
  IceCream,
  User,
  Flame,
  Infinity,
  PartyPopper,
  Circle,
  Gem
} from 'lucide-react';
import { Question, INITIAL_QUESTIONS } from './types';

type GamePhase = 'START' | 'QUESTION' | 'BRIDE_ANSWER' | 'VIDEO_REVEAL' | 'END';

const RingIcon = ({ size = 32, className = "" }: { size?: number, className?: string }) => (
  <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size + (size * 0.2) }}>
    <div className="absolute top-0">
      <Gem size={size * 0.5} className="text-bach-gold drop-shadow-lg" fill="currentColor" />
    </div>
    <Circle size={size * 0.8} className="text-white mt-auto" strokeWidth={3} />
  </div>
);

const QuestionIcon = ({ type }: { type: Question['iconType'] }) => {
  const props = { size: 64, className: "text-bach-orange animate-bounce drop-shadow-[0_0_15px_rgba(255,140,0,0.5)]" };
  switch (type) {
    case 'food': return <Utensils {...props} />;
    case 'animal': return <Dog {...props} />;
    case 'social': return <Mic2 {...props} />;
    case 'argument': return <HeartHandshake {...props} />;
    case 'travel': return <Palmtree {...props} />;
    case 'dance': return <Music2 {...props} />;
    case 'heart': return <Heart {...props} fill="currentColor" />;
    case 'star': return <Eye {...props} />;
    case 'personality': return <Brain {...props} />;
    case 'crazy': return <Zap {...props} />;
    case 'peeve': return <Skull {...props} />;
    case 'money': return <Banknote {...props} />;
    case 'treat': return <IceCream {...props} />;
    case 'celebrity': return <Star {...props} fill="currentColor" />;
    case 'romance': return <Flame {...props} />;
    case 'love': return <Infinity {...props} />;
    default: return <Sparkles {...props} />;
  }
};

export default function App() {
  const [questions, setQuestions] = useState<Question[]>(() => {
    const saved = localStorage.getItem('bach_questions_v2');
    if (saved) {
      return JSON.parse(saved);
    }
    return INITIAL_QUESTIONS;
  });
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [phase, setPhase] = useState<GamePhase>('START');
  const [showSettings, setShowSettings] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    localStorage.setItem('bach_questions_v2', JSON.stringify(questions));
  }, [questions]);

  const currentQuestion = questions[currentIndex];

  const nextPhase = () => {
    if (phase === 'START') setPhase('QUESTION');
    else if (phase === 'QUESTION') setPhase('BRIDE_ANSWER');
    else if (phase === 'BRIDE_ANSWER') setPhase('VIDEO_REVEAL');
    else if (phase === 'VIDEO_REVEAL') {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setPhase('QUESTION');
      } else {
        setPhase('END');
      }
    }
  };

  const prevStep = () => {
    if (phase === 'VIDEO_REVEAL') setPhase('BRIDE_ANSWER');
    else if (phase === 'BRIDE_ANSWER') setPhase('QUESTION');
    else if (phase === 'QUESTION' && currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setPhase('VIDEO_REVEAL');
    } else if (phase === 'QUESTION' && currentIndex === 0) {
      setPhase('START');
    }
  };

  const updateQuestion = (id: string, field: keyof Question, value: string) => {
    setQuestions(prev => prev.map(q => q.id === id ? { ...q, [field]: value } : q));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-bach-blue via-bach-purple to-bach-pink font-sans selection:bg-bach-orange selection:text-white">
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute top-10 left-10 animate-pulse text-bach-orange"><Star size={100} fill="currentColor" /></div>
        <div className="absolute bottom-20 right-10 animate-bounce text-bach-pink"><Heart size={120} fill="currentColor" /></div>
        <div className="absolute top-1/2 left-1/4 rotate-12 text-bach-purple"><Music size={80} /></div>
        <div className="absolute bottom-1/4 right-1/3 -rotate-12 text-bach-orange"><Sparkles size={90} /></div>
        <div className="absolute top-1/4 right-1/4 animate-pulse text-bach-pink"><PartyPopper size={60} /></div>
      </div>

      {/* Header */}
      <header className="relative z-10 p-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <RingIcon size={36} />
          <h1 className="font-display italic font-black text-2xl tracking-tighter text-white drop-shadow-xl">
            COLE & KYNDEL
          </h1>
        </div>
        <button 
          onClick={() => setShowSettings(!showSettings)}
          className="p-3 rounded-full glass hover:bg-white/20 transition-all text-white border-white/20"
        >
          <Settings size={24} />
        </button>
      </header>

      <main className="relative z-10 max-w-4xl mx-auto px-6 pt-12 pb-40 min-h-[70vh] flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {phase === 'START' && (
            <motion.div 
              key="start"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="text-center space-y-8"
            >
              <div className="space-y-4">
                <h2 className="text-7xl md:text-9xl font-display italic font-black text-white leading-none tracking-tighter drop-shadow-2xl">
                  The <span className="text-bach-orange">Perfect</span> <br />
                  Match
                </h2>
                <p className="text-xl text-white font-mono uppercase tracking-widest bg-black/20 backdrop-blur-sm inline-block px-6 py-2 rounded-full border border-white/10">
                  Cole & Kyndel: Meant to Be
                </p>
              </div>
              <button 
                onClick={nextPhase}
                className="group relative px-14 py-7 bg-white text-bach-blue font-black text-2xl rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:scale-105 active:scale-95 transition-all overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-3">
                  LET'S PLAY <Play fill="currentColor" />
                </span>
                <div className="absolute inset-0 bg-bach-orange translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
            </motion.div>
          )}

          {phase === 'QUESTION' && (
            <motion.div 
              key="question"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="w-full text-center space-y-8"
            >
              <div className="space-y-6">
                <span className="inline-block px-6 py-2 rounded-full bg-white/10 text-white font-mono text-sm uppercase tracking-widest border border-white/20">
                  Question {currentIndex + 1} of {questions.length}
                </span>
                
                <div className="flex justify-center mb-4">
                  <QuestionIcon type={currentQuestion.iconType} />
                </div>

                <h2 className="text-4xl md:text-7xl font-display font-black text-white leading-tight drop-shadow-lg">
                  {currentQuestion.text}
                </h2>
              </div>

              {currentQuestion.imageUrl && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="max-w-md mx-auto aspect-square rounded-[2rem] overflow-hidden border-8 border-white shadow-2xl rotate-2"
                >
                  <img 
                    src={currentQuestion.imageUrl} 
                    alt="Cole and Kyndel" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              )}

              <button 
                onClick={nextPhase}
                className="px-12 py-6 glass text-white font-black text-2xl rounded-2xl hover:bg-white/20 hover:scale-105 transition-all flex items-center gap-3 mx-auto shadow-xl border-white/30"
              >
                Kyndel's Turn <ChevronRight />
              </button>
            </motion.div>
          )}

          {phase === 'BRIDE_ANSWER' && (
            <motion.div 
              key="bride"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              className="w-full text-center space-y-12"
            >
              <div className="relative inline-block">
                <div className="absolute -inset-8 bg-bach-orange rounded-full blur-3xl opacity-40 animate-pulse" />
                <div className="relative glass p-16 rounded-full border-8 border-white shadow-2xl">
                  <Heart size={140} fill="white" className="text-white animate-pulse" />
                </div>
              </div>
              <div className="space-y-4">
                <h2 className="text-6xl font-display italic font-black text-white drop-shadow-lg">
                  What does Kyndel say?
                </h2>
                <p className="text-white/80 font-mono text-lg uppercase tracking-[0.3em]">Waiting for the answer...</p>
              </div>
              <button 
                onClick={nextPhase}
                className="px-12 py-6 bg-bach-orange text-white font-black text-2xl rounded-2xl hover:scale-110 transition-all flex items-center gap-3 mx-auto shadow-[0_15px_40px_rgba(255,140,0,0.4)]"
              >
                REVEAL COLE <Video />
              </button>
            </motion.div>
          )}

          {phase === 'VIDEO_REVEAL' && (
            <motion.div 
              key="video"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className="w-full space-y-10"
            >
              <div className="aspect-video w-full glass rounded-[2.5rem] overflow-hidden relative border-8 border-white shadow-2xl">
                {currentQuestion.videoUrl ? (
                  <video 
                    ref={videoRef}
                    src={currentQuestion.videoUrl}
                    className="w-full h-full object-cover"
                    controls
                    autoPlay
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white/40 space-y-6 bg-black/40">
                    <Video size={100} strokeWidth={1} className="animate-pulse" />
                    <p className="font-mono text-lg uppercase tracking-widest">No video clip uploaded yet</p>
                    <button 
                      onClick={() => setShowSettings(true)}
                      className="px-6 py-2 glass rounded-full text-sm hover:bg-white/20 transition-all"
                    >
                      Add video in settings
                    </button>
                  </div>
                )}
              </div>
              <div className="flex justify-between items-center bg-white/10 p-6 rounded-3xl backdrop-blur-md border border-white/20">
                <h3 className="text-3xl font-display font-bold text-white italic">
                  The Verdict
                </h3>
                <button 
                  onClick={nextPhase}
                  className="px-10 py-5 bg-white text-bach-blue font-black text-xl rounded-2xl hover:bg-bach-orange hover:text-white transition-all flex items-center gap-2 shadow-lg"
                >
                  {currentIndex === questions.length - 1 ? 'FINISH' : 'NEXT QUESTION'} <ChevronRight />
                </button>
              </div>
            </motion.div>
          )}

          {phase === 'END' && (
            <motion.div 
              key="end"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center space-y-12"
            >
              <div className="relative">
                <Sparkles className="absolute -top-16 -left-16 text-bach-orange animate-bounce" size={80} />
                <Sparkles className="absolute -bottom-16 -right-16 text-bach-pink animate-bounce delay-150" size={80} />
                <h2 className="text-8xl md:text-[10rem] font-display italic font-black text-white tracking-tighter leading-none drop-shadow-2xl">
                  Mr. & Mrs. <br />
                  <span className="text-bach-orange">Soon!</span>
                </h2>
              </div>
              <p className="text-3xl text-white font-mono uppercase tracking-widest">Cole & Kyndel Forever!</p>
              <button 
                onClick={() => {
                  setCurrentIndex(0);
                  setPhase('START');
                }}
                className="px-12 py-6 glass text-white font-black text-2xl rounded-full hover:bg-white/20 transition-all shadow-2xl"
              >
                Play Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Navigation Controls */}
      {phase !== 'START' && phase !== 'END' && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 z-20 bg-black/30 backdrop-blur-xl px-8 py-4 rounded-full border border-white/10 shadow-2xl">
          <button 
            onClick={prevStep}
            className="p-3 glass rounded-full text-white/50 hover:text-white hover:scale-110 transition-all"
          >
            <ChevronLeft size={28} />
          </button>
          <div className="flex gap-2">
            {questions.map((_, i) => (
              <div 
                key={i}
                className={`h-2.5 rounded-full transition-all duration-500 ${
                  i === currentIndex ? 'w-10 bg-bach-orange shadow-[0_0_10px_rgba(255,140,0,0.8)]' : 'w-2.5 bg-white/20'
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Settings Modal */}
      <AnimatePresence>
        {showSettings && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
          >
            <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={() => setShowSettings(false)} />
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-3xl bg-zinc-900 rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 flex flex-col max-h-[90vh]"
            >
              <div className="p-8 border-b border-white/10 flex justify-between items-center bg-zinc-800/50">
                <h2 className="text-2xl font-black flex items-center gap-3 text-white">
                  <Settings size={28} className="text-bach-orange" /> Game Setup
                </h2>
                <button onClick={() => setShowSettings(false)} className="p-3 hover:bg-white/10 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-8 space-y-8">
                <div className="bg-bach-blue/10 p-6 rounded-3xl border border-bach-blue/20">
                  <p className="text-bach-blue font-bold text-lg mb-2">Host Dashboard</p>
                  <p className="text-sm text-white/60">
                    Customize the experience for Cole & Kyndel. Add video clips and photos for each question.
                  </p>
                </div>

                {questions.map((q, idx) => (
                  <div key={q.id} className="space-y-4 p-6 bg-white/5 rounded-[2rem] border border-white/10 hover:border-bach-orange/30 transition-colors">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono text-bach-orange uppercase tracking-widest font-bold">Question {idx + 1}</span>
                      <QuestionIcon type={q.iconType} />
                    </div>
                    <textarea 
                      value={q.text}
                      onChange={(e) => updateQuestion(q.id, 'text', e.target.value)}
                      placeholder="Enter question..."
                      rows={2}
                      className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white focus:border-bach-pink outline-none transition-all resize-none"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 ml-2">Video Answer URL</label>
                        <div className="flex gap-3 items-center bg-black/40 rounded-2xl px-4 py-3 border border-white/10 focus-within:border-bach-orange transition-all">
                          <Video size={18} className="text-white/40" />
                          <input 
                            type="text"
                            value={q.videoUrl}
                            onChange={(e) => updateQuestion(q.id, 'videoUrl', e.target.value)}
                            placeholder="Paste video link..."
                            className="flex-1 bg-transparent text-sm text-white outline-none"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 ml-2">Question Photo URL</label>
                        <div className="flex gap-3 items-center bg-black/40 rounded-2xl px-4 py-3 border border-white/10 focus-within:border-bach-pink transition-all">
                          <Camera size={18} className="text-white/40" />
                          <input 
                            type="text"
                            value={q.imageUrl}
                            onChange={(e) => updateQuestion(q.id, 'imageUrl', e.target.value)}
                            placeholder="Paste photo link..."
                            className="flex-1 bg-transparent text-sm text-white outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-8 border-t border-white/10 bg-zinc-800/50 flex justify-between items-center">
                <button 
                  onClick={() => {
                    if (confirm('Reset all questions to default? This will clear your custom URLs.')) {
                      setQuestions(INITIAL_QUESTIONS);
                      localStorage.removeItem('bach_questions_v2');
                    }
                  }}
                  className="text-white/40 hover:text-red-400 text-sm font-bold flex items-center gap-2 transition-colors"
                >
                  <Trash2 size={18} /> Reset to Defaults
                </button>
                <button 
                  onClick={() => setShowSettings(false)}
                  className="px-10 py-4 bg-bach-orange text-white font-black text-lg rounded-2xl hover:scale-105 transition-all shadow-xl"
                >
                  Save & Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
