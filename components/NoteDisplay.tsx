import React from 'react';
import { Note } from '../types';
import { AlertCircle } from 'lucide-react';

interface NoteDisplayProps {
  note: Note;
  isPlaying: boolean;
  hint?: string;
}

const NoteDisplay: React.FC<NoteDisplayProps> = ({ note, isPlaying, hint }) => {
  const isInvalid = note.id === 'invalid';

  return (
    <div className={`
      relative flex flex-col items-center justify-center p-4 sm:p-6 rounded-3xl w-full h-full
      shadow-lg transition-all duration-300 min-h-[220px] sm:min-h-[300px]
      ${isInvalid 
        ? 'bg-stone-50 border-4 border-stone-200' 
        : `bg-white border-4 border-bamboo-300 ${isPlaying ? 'border-bamboo-400 ring-4 ring-bamboo-200/50' : ''}`
      }
    `}>
      {/* Badge */}
      <div className={`
        absolute -top-3 sm:-top-4 px-3 sm:px-4 py-1 rounded-full text-xs sm:text-sm font-bold shadow-md transition-colors
        ${isInvalid ? 'bg-stone-400 text-white' : 'bg-bamboo-500 text-white'}
      `}>
        {isInvalid ? '운지법 확인' : '현재 소리'}
      </div>

      {isInvalid ? (
        // Invalid State UI
        <div className="flex flex-col items-center justify-center h-full gap-3 sm:gap-4 text-stone-500 animate-in fade-in duration-300">
          <AlertCircle className="opacity-40 text-amber-500 w-10 h-10 sm:w-12 sm:h-12" />
          <div className="text-lg sm:text-xl font-bold font-cute text-center px-2">
            소리가 나지 않아요
          </div>
          {hint && (
            <div className="text-sm sm:text-base bg-white px-3 py-2 sm:px-4 sm:py-3 rounded-xl border-2 border-amber-100 shadow-sm text-center text-amber-700 font-bold font-cute leading-snug mx-2">
              "{hint}"
            </div>
          )}
        </div>
      ) : (
        // Valid Note UI
        <>
          {/* Main Character */}
          <div className={`text-6xl sm:text-8xl font-black mb-1 sm:mb-2 transition-colors duration-300 ${note.color}`}>
            {note.name}
          </div>

          {/* Hanja */}
          <div className="text-2xl sm:text-4xl text-stone-400 font-serif mb-3 sm:mb-4 opacity-60">
            {note.hanja}
          </div>

          {/* Western Note */}
          <div className="flex items-center gap-2 sm:gap-3 bg-stone-100 px-4 sm:px-6 py-1.5 sm:py-2 rounded-2xl mb-3 sm:mb-4">
            <span className="text-stone-500 font-bold text-xs sm:text-sm">계이름</span>
            <span className="text-xl sm:text-2xl font-bold text-stone-800">{note.western}</span>
          </div>

          {/* Description */}
          <div className="text-center text-stone-600 font-cute text-base sm:text-lg px-2">
            {note.description}
          </div>
          
          {/* Sound Indicator */}
          {isPlaying && (
            <div className="absolute top-3 right-3 sm:top-4 sm:right-4 flex gap-1">
               <div className="w-1 h-2 sm:h-3 bg-bamboo-400 animate-pulse"></div>
               <div className="w-1 h-3 sm:h-4 bg-bamboo-500 animate-pulse delay-75"></div>
               <div className="w-1 h-1.5 sm:h-2 bg-bamboo-400 animate-pulse delay-150"></div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default NoteDisplay;