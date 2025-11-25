import React from 'react';
import Hole from './Hole';
import { FingeringState } from '../types';
import { HOLES as HOLES_CONST } from '../constants';

interface DansoProps {
  fingering: FingeringState;
  onToggleHole: (index: number) => void;
}

const Danso: React.FC<DansoProps> = ({ fingering, onToggleHole }) => {
  // HOLES_CONST[0] is Hole 1 (Back)
  // HOLES_CONST[1] is Hole 2 (Top)
  // HOLES_CONST[2] is Hole 3 (Mid)
  // HOLES_CONST[3] is Hole 4 (Bot)
  
  const backHole = HOLES_CONST[0];
  const frontHoles = [HOLES_CONST[1], HOLES_CONST[2], HOLES_CONST[3]];

  return (
    <div className="flex flex-row items-start justify-center gap-4 sm:gap-24 relative p-2 sm:p-4 select-none w-full max-w-[340px] sm:max-w-none mx-auto">
      
      {/* Main Flute Body (Front) */}
      <div className="relative flex flex-col items-center">
        {/* Top of Flute (Mouthpiece area) */}
        <div className="w-16 sm:w-20 h-12 sm:h-16 bg-gradient-to-r from-bamboo-200 via-bamboo-100 to-bamboo-200 rounded-t-lg border-x-2 border-t-2 border-stone-800 shadow-lg relative overflow-hidden">
             <div className="absolute top-0 w-full h-4 bg-stone-800/10"></div>
             {/* U-shape mouthpiece cut */}
             <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-6 sm:w-8 h-5 sm:h-6 bg-stone-800 rounded-b-full"></div>
        </div>

        {/* Main Body Shaft */}
        <div className="w-16 sm:w-20 h-[360px] sm:h-[500px] bg-gradient-to-r from-bamboo-300 via-bamboo-200 to-bamboo-300 border-x-2 border-stone-800 relative flex flex-col items-center py-6 sm:py-8 shadow-2xl transition-all duration-300">
          
          {/* Decorative Knots (Bamboo joints) */}
          <div className="absolute top-[10%] w-full h-1 bg-stone-700/30 border-y border-stone-800/50"></div>
          <div className="absolute top-[40%] w-full h-1 bg-stone-700/30 border-y border-stone-800/50"></div>
          <div className="absolute top-[80%] w-full h-1 bg-stone-700/30 border-y border-stone-800/50"></div>

          {/* Front Holes */}
          <div className="flex flex-col gap-8 sm:gap-12 mt-2 sm:mt-4 z-10">
            {frontHoles.map((hole) => (
              <div key={hole.id} className="flex items-center relative">
                 {/* Number Label Left */}
                 <span className="absolute -left-8 sm:-left-12 text-stone-500 font-cute font-bold text-lg sm:text-xl w-6 text-right">
                    {hole.label.replace('제 ', '').replace('공', '')}
                 </span>
                 
                 <Hole
                    isClosed={fingering[hole.id]}
                    onClick={() => onToggleHole(hole.id)}
                    label="" 
                    size="md"
                 />
              </div>
            ))}
          </div>
          
          {/* Bottom (Unused hole visual) */}
          <div className="absolute bottom-8 sm:bottom-12 opacity-50 pointer-events-none flex items-center justify-center">
             <div className="w-6 sm:w-8 h-6 sm:h-8 bg-stone-900 rounded-full shadow-inner"></div>
             <span className="absolute -left-8 sm:-left-12 text-stone-400 font-cute text-xs sm:text-sm w-6 text-right">5</span>
          </div>

        </div>

        {/* Bottom of Flute */}
        <div className="w-16 sm:w-20 h-6 sm:h-8 bg-gradient-to-r from-bamboo-400 via-bamboo-300 to-bamboo-400 rounded-b-lg border-x-2 border-b-2 border-stone-800 shadow-lg"></div>
      </div>


      {/* Back Hole Indicator (Floating to the right) */}
      <div className="flex flex-col items-center mt-12 sm:mt-20 relative z-20">
        <div className="bg-white/90 backdrop-blur-sm p-3 sm:p-6 rounded-2xl border-2 border-dashed border-stone-300 shadow-sm flex flex-col items-center gap-2 sm:gap-3">
            <div className="text-center font-bold text-stone-600 font-cute text-lg sm:text-xl">제 1공</div>
            <Hole
                isClosed={fingering[backHole.id]}
                onClick={() => onToggleHole(backHole.id)}
                activeColor="bg-amber-800"
                size="md"
            />
            <span className="text-stone-400 text-xs sm:text-sm font-bold whitespace-nowrap">(뒤) 엄지</span>
        </div>
        
        {/* Connecting Line Visual */}
        <svg className="absolute top-16 sm:top-24 -left-6 sm:-left-24 w-6 sm:w-24 h-8 sm:h-12 pointer-events-none text-stone-400" style={{ transform: 'scaleX(-1) rotate(10deg)' }}>
            <path d="M0,0 Q10,10 25,5 sm:Q20,20 40,10" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" markerEnd="url(#arrow)" />
            <defs>
                <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                <path d="M0,0 L0,6 L9,3 z" fill="currentColor" />
                </marker>
            </defs>
        </svg>
      </div>

    </div>
  );
};

export default Danso;