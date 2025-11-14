import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { useGSAP } from '@gsap/react';
import { dataManager } from '../dataManager';
import { QUADRANT_DATA, FOUNDER_PERSONAS } from '../constants';
import type { Quadrant, FounderPersona } from '../types';
import ClickSpark from './ClickSpark';
import Magnet from './Magnet';
import GlareHover from './GlareHover';
import MetaBalls from './MetaBalls';
import BlobCursor from './BlobCursor';

gsap.registerPlugin(Draggable);
interface QuadrantSize {
  width: number;
  height: number;
}
const InteractiveQuadrantCard: React.FC<{
  quadrant: Quadrant;
  index: number;
  size: QuadrantSize;
  onSizeChange: (newSize: QuadrantSize) => void;
  onBiasActivation: (biasType: string) => void;
  isBlindSpot?: boolean;
  founderExamples?: string[];
}> = ({ quadrant, index, size, onSizeChange, onBiasActivation, isBlindSpot, founderExamples }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const resizeHandleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardRef.current || !resizeHandleRef.current) return;

    // Make quadrant resizable
    Draggable.create(resizeHandleRef.current, {
      type: 'x,y',
      bounds: cardRef.current,
      onDrag: function() {
        const rect = cardRef.current!.getBoundingClientRect();
        const newWidth = Math.max(200, rect.width + this.x);
        const newHeight = Math.max(150, rect.height + this.y);

        onSizeChange({ width: newWidth, height: newHeight });
      },
      onDragEnd: function() {
        // Trigger bias activation based on size changes
        if (size.width > 400 || size.height > 250) {
          onBiasActivation('expansion');
        } else if (size.width < 250 || size.height < 180) {
          onBiasActivation('contraction');
        }
      }
    });
  }, [size, onSizeChange, onBiasActivation]);

  return (
    <Magnet magnetStrength={3} padding={150}>
      <GlareHover
        width={`${size.width}px`}
        height={`${size.height}px`}
        background={quadrant.bgColor}
        borderColor={quadrant.borderColor}
        glareColor="#ffffff"
        glareOpacity={0.3}
        glareSize={200}
        transitionDuration={400}
        className={`relative p-6 rounded-lg shadow-lg flex flex-col transition-all duration-300 hover:shadow-2xl cursor-pointer group ${
          isBlindSpot ? 'ring-2 ring-yellow-400 shadow-yellow-400/20' : ''
        } border-2`}
        style={{
          minWidth: 200,
          minHeight: 150
        }}
      >
      {/* Founder-specific blind spot emphasis */}
      {isBlindSpot && founderExamples && (
        <div className="absolute -top-2 -left-2 bg-yellow-500 text-gray-900 px-2 py-1 rounded-full text-xs font-bold">
          ⚠️ ŚLEPA PLAMKA
        </div>
      )}

      {/* Resize Handle */}
      <div
        ref={resizeHandleRef}
        className="absolute bottom-2 right-2 w-6 h-6 bg-cyan-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-se-resize flex items-center justify-center"
      >
        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 20l16-16M14 10l6-6M10 14l6-6" />
        </svg>
      </div>

      {/* Content */}
      <div className="flex items-center mb-3">
        {quadrant.icon}
        <h3 className="text-xl font-bold ml-3 text-white">{quadrant.title}</h3>
      </div>
      <p className="text-gray-200 text-sm mb-2 font-semibold">{quadrant.known}</p>
      <p className="text-gray-300 flex-grow text-sm leading-relaxed">{quadrant.description}</p>

      {/* Founder-specific examples for blind spot */}
      {isBlindSpot && founderExamples && (
        <div className="mt-3 p-3 bg-yellow-900/30 rounded-lg border border-yellow-500/30">
          <h4 className="text-yellow-300 text-sm font-semibold mb-2">Przykłady dla założycieli:</h4>
          <ul className="text-yellow-200 text-xs space-y-1">
            {founderExamples.map((example, idx) => (
              <li key={idx} className="flex items-start">
                <span className="text-yellow-400 mr-2">•</span>
                {example}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Size Indicator */}
      <div className="mt-2 text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        {Math.round(size.width)} × {Math.round(size.height)}
      </div>
      </GlareHover>
    </Magnet>
  );
};

const JohariWindowDiagram: React.FC = () => {
  const [quadrantSizes, setQuadrantSizes] = useState<{ [key: number]: QuadrantSize }>({});

  const handleSizeChange = (quadrantIndex: number, newSize: QuadrantSize) => {
    setQuadrantSizes(prev => ({ ...prev, [quadrantIndex]: newSize }));
  };

  const handleBiasActivation = (biasType: string) => {
    // Handle bias activation - could trigger animations or state changes
    console.log('Bias activated:', biasType);
  };

  return (
    <section className="py-16 relative overflow-hidden">
      {/* MetaBalls Background */}
      <div className="absolute inset-0 z-0">
        <MetaBalls
          color="#00ffff"
          speed={0.2}
          ballCount={8}
          animationSize={25}
          enableTransparency={true}
          cursorBallColor="#ff00ff"
        />
      </div>
      
      {/* Blob Cursor Effect */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <BlobCursor
          fillColor="#00ffff"
          trailCount={2}
          sizes={[40, 80]}
          innerSizes={[15, 25]}
          innerColor="rgba(255,255,255,0.6)"
          opacities={[0.4, 0.3]}
          useFilter={true}
        />
      </div>
      
      <div className="relative z-20">
        <h2 className="text-4xl font-bold text-center mb-12 text-white">Okno Johari - Twoja Kosmiczna Odyseja</h2>
        <div className="grid grid-cols-2 gap-8 max-w-6xl mx-auto items-start">
        {QUADRANT_DATA.map((quadrant, index) => (
          <div key={index} className="flex items-center justify-center w-full">
            <ClickSpark sparkColor="#00FFFF" sparkSize={8} sparkRadius={20} sparkCount={6}>
              <div className="w-full max-w-[420px]">
                <InteractiveQuadrantCard
                  quadrant={quadrant}
                  index={index}
                  size={quadrantSizes[index] || { width: 340, height: 220 }}
                  onSizeChange={(newSize) => handleSizeChange(index, newSize)}
                  onBiasActivation={handleBiasActivation}
                  isBlindSpot={index === 1}
                  founderExamples={index === 1 ? ['Nadmierna pewność siebie w decyzjach biznesowych', 'Ignorowanie opinii zespołu', 'Przecenianie własnych umiejętności'] : undefined}
                />
              </div>
            </ClickSpark>
          </div>
        ))}
        </div>
      </div>
    </section>
  );
};

export { JohariWindowDiagram };
