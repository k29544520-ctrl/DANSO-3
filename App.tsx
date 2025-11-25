import React, { useState, useEffect, useCallback } from 'react';
import Danso from './components/Danso';
import NoteDisplay from './components/NoteDisplay';
import { NOTES, INVALID_NOTE } from './constants';
import { FingeringState, Note } from './types';
import { audioService } from './services/audioService';
import { Volume2, VolumeX, Info, Music } from 'lucide-react';

function App() {
  // Index 0: Hole 1 (Back), 1: Hole 2, 2: Hole 3, 3: Hole 4, 4: Hole 5
  const [fingering, setFingering] = useState<FingeringState>([false, false, false, false, false]);
  const [currentNote, setCurrentNote] = useState<Note>(NOTES.TAE);
  const [hint, setHint] = useState<string>('');
  const [isPlaying, setIsPlaying] = useState(false);

  // Determine note based on STRICT fingering rules
  const calculateNote = useCallback((holes: FingeringState): Note => {
    const [hole1, hole2, hole3, hole4, hole5] = holes;

    // Strict Pattern Matching based on "Jung Im Mu Hwang Tae" order
    // Note: For basic educational purposes, Hole 5 is typically left open for these 5 notes.
    // If Hole 5 is closed, it is considered an "unlearned" or "invalid" fingering for this scope.
    if (hole5) return INVALID_NOTE;
    
    // 0 holes -> Tae (F)
    if (!hole1 && !hole2 && !hole3 && !hole4) return NOTES.TAE;
    
    // 1 hole (Hole 1) -> Hwang (Eb)
    if (hole1 && !hole2 && !hole3 && !hole4) return NOTES.HWANG;
    
    // 2 holes (Hole 1+2) -> Mu (C#)
    if (hole1 && hole2 && !hole3 && !hole4) return NOTES.MU;
    
    // 3 holes (Hole 1+2+3) -> Im (B)
    if (hole1 && hole2 && hole3 && !hole4) return NOTES.IM;
    
    // 4 holes (Hole 1+2+3+4) -> Jung (A)
    if (hole1 && hole2 && hole3 && hole4) return NOTES.JUNG;

    // Any other combination is invalid for this educational tool
    return INVALID_NOTE;
  }, []);

  // Generate helpful hints for invalid states
  const getFingeringHint = useCallback((holes: FingeringState): string => {
    // User requested specifically for this message to appear for any invalid/unlearned fingering
    return "아직 배우지 않은 운지법 입니다.";
  }, []);

  useEffect(() => {
    const newNote = calculateNote(fingering);
    setCurrentNote(newNote);
    
    if (newNote.id === 'invalid') {
      setHint(getFingeringHint(fingering));
      if (isPlaying) audioService.stopTone();
    } else {
      setHint('');
      if (isPlaying) {
        audioService.playTone(newNote.frequency);
      }
    }
  }, [fingering, calculateNote, isPlaying, getFingeringHint]);

  const handleToggleHole = (index: number) => {
    setFingering(prev => {
      const newState = [...prev];
      newState[index] = !newState[index];
      return newState;
    });
  };

  const toggleSound = () => {
    if (isPlaying) {
      setIsPlaying(false);
      audioService.stopTone();
    } else {
      setIsPlaying(true);
      if (currentNote.id !== 'invalid') {
        audioService.playTone(currentNote.frequency);
      }
    }
  };

  // List of notes in display order (Requested: Jung Im Mu Hwang Tae)
  // Jung (Low) -> Tae (High)
  const scaleList = [NOTES.JUNG, NOTES.IM, NOTES.MU, NOTES.HWANG, NOTES.TAE];

  return (
    <div className="min-h-screen bg-[#fcf8f3] flex flex-col items-center py-4 sm:py-8 px-3 sm:px-4 font-sans">
      
      {/* Header */}
      <header className="mb-4 sm:mb-8 text-center">
        <h1 className="text-3xl sm:text-5xl font-bold text-stone-800 font-cute mb-1 sm:mb-2">
          단소 율명 익히기 🎋
        </h1>
        <p className="text-stone-500 text-sm sm:text-lg">
          구멍을 막아보며 소리와 율명을 확인하세요
        </p>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        
        {/* Note Display Section (Mobile: Top, Desktop: Right) */}
        <div className="lg:col-span-6 flex flex-col gap-4 sm:gap-6 sticky top-0 sm:top-8 z-30 order-1 lg:order-2">
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            {/* Current Note Display */}
            <div className="flex-1">
               <NoteDisplay note={currentNote} isPlaying={isPlaying} hint={hint} />
            </div>

            {/* Scale Ladder (Visual Order) */}
            <div className="w-full sm:w-24 bg-white rounded-2xl shadow-md border border-stone-100 p-1.5 sm:p-2 flex sm:flex-col justify-between items-center gap-1 overflow-x-auto">
              {scaleList.map((n) => {
                const isActive = currentNote.id === n.id;
                return (
                  <div 
                    key={n.id}
                    className={`
                      w-full flex-1 h-10 sm:h-auto min-w-[50px] sm:min-h-[50px] rounded-xl flex items-center justify-center font-bold text-lg sm:text-xl font-serif transition-all duration-300
                      ${isActive 
                        ? `${n.color.replace('text-', 'bg-')} text-white shadow-md scale-105` 
                        : 'bg-stone-50 text-stone-300'}
                    `}
                  >
                    {n.name}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Controls Container */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {/* Sound Control */}
            <button
              onClick={toggleSound}
              className={`
                flex items-center justify-center gap-2 sm:gap-3 px-6 py-3 sm:py-4 rounded-2xl text-lg sm:text-xl font-bold transition-all transform hover:scale-105 active:scale-95 shadow-md
                ${isPlaying 
                  ? 'bg-rose-500 text-white hover:bg-rose-600 ring-4 ring-rose-200' 
                  : 'bg-emerald-500 text-white hover:bg-emerald-600 ring-4 ring-emerald-200'}
              `}
            >
              {isPlaying ? (
                <>
                  <VolumeX size={20} className="sm:w-6 sm:h-6" />
                  소리 끄기
                </>
              ) : (
                <>
                  <Volume2 size={20} className="sm:w-6 sm:h-6" />
                  소리 켜기
                </>
              )}
            </button>
            
            {/* Info Box - Hand Positioning */}
            <div className="bg-amber-50 border-2 border-amber-100 p-3 sm:p-4 rounded-2xl flex flex-col justify-center">
                <div className="flex items-center gap-2 text-amber-800 font-bold mb-2">
                  <Info size={16} className="sm:w-[18px] sm:h-[18px]" />
                  <span className="text-sm sm:text-base">단소 짚는 법</span>
                </div>
                <div className="text-xs sm:text-sm text-stone-600 font-medium flex flex-col gap-1.5">
                   <div className="flex items-center gap-2">
                      <span className="bg-amber-200/60 px-2 py-0.5 rounded-md text-amber-900 font-bold whitespace-nowrap">왼손</span>
                      <span>엄지(1), 검지(2), 중지(3)</span>
                   </div>
                   <div className="flex items-center gap-2">
                      <span className="bg-amber-200/60 px-2 py-0.5 rounded-md text-amber-900 font-bold whitespace-nowrap">오른손</span>
                      <span>중지(4)</span>
                   </div>
                </div>
            </div>
          </div>
        </div>

        {/* Danso Visualizer (Mobile: Bottom, Desktop: Left) */}
        <div className="lg:col-span-6 flex flex-col items-center order-2 lg:order-1">
          <div className="bg-white p-4 sm:p-6 rounded-3xl shadow-xl border border-stone-100 w-full flex justify-center min-h-[450px] sm:min-h-[600px] relative">
            <Danso fingering={fingering} onToggleHole={handleToggleHole} />
            
            {/* Visual Guide for Hole Numbering */}
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 text-[10px] sm:text-xs text-stone-400 font-cute">
              * 숫자는 구멍 번호입니다
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}

export default App;