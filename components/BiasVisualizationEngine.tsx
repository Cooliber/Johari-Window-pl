import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import type { CognitiveBias, Quadrant } from '../types';

interface BiasVisualizationProps {
  bias: CognitiveBias;
  quadrant?: Quadrant;
  isActive: boolean;
  onComplete?: () => void;
}

export const BiasVisualizationEngine: React.FC<BiasVisualizationProps> = ({
  bias,
  quadrant,
  isActive,
  onComplete
}) => {
  const [animationPhase, setAnimationPhase] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isActive || !containerRef.current) return;

    // Animate visualization entrance
    gsap.fromTo(containerRef.current,
      { opacity: 0, scale: 0.8, y: 20 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.6,
        ease: 'back.out(1.7)',
        onComplete: () => {
          startVisualization();
        }
      }
    );
  }, [isActive]);

  const startVisualization = () => {
    if (!chartRef.current) return;

    // Phase 1: Show bias activation pattern
    setAnimationPhase(1);
    gsap.to(chartRef.current, {
      background: 'linear-gradient(45deg, #ff6b35, #f7931e)',
      duration: 1,
      onComplete: () => {
        // Phase 2: Show quadrant impact
        setAnimationPhase(2);
        setTimeout(() => {
          setAnimationPhase(3);
          onComplete?.();
        }, 2000);
      }
    });
  };

  const renderVisualization = () => {
    switch (bias.title) {
      case 'Efekt Potwierdzenia':
        return (
          <div className="relative w-full h-64 bg-gray-900/50 rounded-lg overflow-hidden">
            <div ref={chartRef} className="absolute inset-0 flex items-center justify-center">
              {animationPhase >= 1 && (
                <div className="text-center">
                  <div className="w-32 h-32 rounded-full border-4 border-orange-500 flex items-center justify-center mb-4">
                    <span className="text-2xl">🔍</span>
                  </div>
                  <div className="text-orange-300 font-bold">Filtr Aktywowany</div>
                  <div className="text-sm text-gray-400 mt-2">
                    {animationPhase >= 2 ? 'Informacje sprzeczne są blokowane' : 'Szukanie potwierdzających danych...'}
                  </div>
                </div>
              )}
              {animationPhase >= 3 && quadrant && (
                <div className="absolute bottom-4 left-4 text-xs text-gray-500">
                  Wpływ na: {quadrant.title}
                </div>
              )}
            </div>
          </div>
        );

      case 'Efekt Zakotwiczenia':
        return (
          <div className="relative w-full h-64 bg-gray-900/50 rounded-lg overflow-hidden">
            <div ref={chartRef} className="absolute inset-0 p-4">
              <div className="flex justify-between items-end h-full">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-32 bg-red-500 rounded-t mb-2" style={{ height: animationPhase >= 1 ? '128px' : '32px' }}></div>
                  <span className="text-xs text-gray-400">Pierwsza cena</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-8 h-16 bg-green-500 rounded-t mb-2" style={{ height: animationPhase >= 2 ? '64px' : '16px' }}></div>
                  <span className="text-xs text-gray-400">Wartość rzeczywista</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-8 h-24 bg-blue-500 rounded-t mb-2" style={{ height: animationPhase >= 3 ? '96px' : '24px' }}></div>
                  <span className="text-xs text-gray-400">Percepcja</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'Heurystyka Dostępności':
        return (
          <div className="relative w-full h-64 bg-gray-900/50 rounded-lg overflow-hidden">
            <div ref={chartRef} className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full border-4 border-yellow-500 flex items-center justify-center mb-4">
                    <span className="text-3xl">📰</span>
                  </div>
                  {animationPhase >= 1 && (
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full animate-ping"></div>
                  )}
                  {animationPhase >= 2 && (
                    <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-yellow-400 rounded-full animate-pulse"></div>
                  )}
                </div>
                <div className="text-yellow-300 font-bold">Medialne Wzmocnienie</div>
                <div className="text-sm text-gray-400 mt-2">
                  {animationPhase >= 2 ? 'Prawdopodobieństwo wydaje się wyższe' : 'Przetwarzanie informacji...'}
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="relative w-full h-64 bg-gray-900/50 rounded-lg overflow-hidden">
            <div ref={chartRef} className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-purple-600 flex items-center justify-center mb-4">
                  <span className="text-2xl">🧠</span>
                </div>
                <div className="text-purple-300 font-bold">Aktywacja Błędu</div>
                <div className="text-sm text-gray-400 mt-2">
                  {animationPhase >= 1 ? 'Mechanizm poznawczy aktywowany' : 'Analiza w toku...'}
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  if (!isActive) return null;

  return (
    <div ref={containerRef} className="w-full max-w-md mx-auto">
      <div className="bg-gray-800/80 p-4 rounded-lg border border-purple-500/30">
        <h4 className="text-purple-300 font-bold mb-2 text-center">
          Wizualizacja: {bias.title}
        </h4>
        {renderVisualization()}
        <div className="mt-4 text-xs text-gray-500 text-center">
          Faza: {animationPhase}/3
        </div>
      </div>
    </div>
  );
};