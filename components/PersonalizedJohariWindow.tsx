import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import type { AssessmentResult, Quadrant } from '../types';

interface PersonalizedJohariWindowProps {
  assessmentResult: AssessmentResult;
  onQuadrantClick: (quadrant: string) => void;
  culturalContext: string;
  onRetakeAssessment?: () => void;
}

const PersonalizedJohariWindow: React.FC<PersonalizedJohariWindowProps> = ({
  assessmentResult,
  onQuadrantClick,
  culturalContext
}) => {
  const [hoveredQuadrant, setHoveredQuadrant] = useState<string | null>(null);
  const [selectedQuadrant, setSelectedQuadrant] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Animacje wejścia
  useGSAP(() => {
    if (containerRef.current) {
      gsap.fromTo(containerRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' }
      );

      // Animacja kwadrantów
      const quadrants = gsap.utils.toArray('.quadrant-card');
      quadrants.forEach((quadrant: any, index) => {
        gsap.fromTo(quadrant,
          { opacity: 0, y: 30 },
          { 
            opacity: 1, 
            y: 0, 
            duration: 0.6, 
            delay: index * 0.1,
            ease: 'power3.out'
          }
        );
      });
    }
  }, []);

  const quadrantData = [
    {
      id: 'open',
      title: 'Strefa Otwarta',
      percentage: assessmentResult.quadrantSizes.open,
      color: 'from-cyan-400 to-cyan-600',
      icon: '👁️',
      description: 'To, co wiesz o sobie i pokazujesz innym'
    },
    {
      id: 'blind',
      title: 'Strefa Ślepa',
      percentage: assessmentResult.quadrantSizes.blind,
      color: 'from-yellow-400 to-yellow-600',
      icon: '🔍',
      description: 'To, co inni widzą w Tobie, ale Ty nie'
    },
    {
      id: 'hidden',
      title: 'Strefa Ukryta',
      percentage: assessmentResult.quadrantSizes.hidden,
      color: 'from-blue-400 to-blue-600',
      icon: '🔒',
      description: 'To, co wiesz o sobie, ale ukrywasz przed innymi'
    },
    {
      id: 'unknown',
      title: 'Strefa Nieznana',
      percentage: assessmentResult.quadrantSizes.unknown,
      color: 'from-green-400 to-green-600',
      icon: '❓',
      description: 'Twój ukryty potencjał i możliwości'
    }
  ];

  const handleQuadrantClick = (quadrantId: string) => {
    setSelectedQuadrant(quadrantId);
    onQuadrantClick(quadrantId);
    
    // Animacja kliknięcia
    gsap.to(`.quadrant-${quadrantId}`, {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1
    });
  };

  return (
    <div ref={containerRef} className="bg-gray-800/30 rounded-lg p-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-cyan-300 mb-4">
          🪞 Twoje Personalizowane Okno Johari
        </h2>
        <p className="text-gray-300 max-w-2xl mx-auto">
          To jest Twoja unikalna mapa samoświadomości. Każdy kwadrant reprezentuje inny obszar Twojej osobowości.
          Kliknij na dowolny kwadrant, aby go głębiej poznać.
        </p>
      </div>

      {/* Okno Johari */}
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-2 gap-6">
          {quadrantData.map((quadrant) => (
            <div
              key={quadrant.id}
              className={`quadrant-card quadrant-${quadrant.id} relative bg-gradient-to-br ${quadrant.color} bg-opacity-20 rounded-lg p-6 border-2 border-gray-600 hover:border-gray-400 cursor-pointer transition-all duration-300 hover:shadow-2xl`}
              style={{
                minHeight: `${200 + quadrant.percentage * 2}px`
              }}
              onClick={() => handleQuadrantClick(quadrant.id)}
              onMouseEnter={() => setHoveredQuadrant(quadrant.id)}
              onMouseLeave={() => setHoveredQuadrant(null)}
            >
              {/* Header kwadrantu */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <span className="text-3xl mr-3">{quadrant.icon}</span>
                  <h3 className="text-xl font-bold text-white">{quadrant.title}</h3>
                </div>
                <div className="text-white font-bold text-lg">
                  {quadrant.percentage}%
                </div>
              </div>

              {/* Opis */}
              <p className="text-gray-200 text-sm mb-4">
                {quadrant.description}
              </p>

              {/* Wizualizacja procentowa */}
              <div className="mt-auto">
                <div className="bg-gray-700/50 rounded-full h-3 mb-2">
                  <div
                    className="bg-gradient-to-r from-white to-gray-300 h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${quadrant.percentage}%` }}
                  />
                </div>
                <p className="text-xs text-gray-300">
                  Rozmiar kwadrantu: {quadrant.percentage}% Twojej osobowości
                </p>
              </div>

              {/* Hover effect */}
              {hoveredQuadrant === quadrant.id && (
                <div className="absolute inset-0 bg-black bg-opacity-20 rounded-lg flex items-center justify-center">
                  <span className="text-white font-semibold text-lg">
                    Kliknij, aby odkryć więcej
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Sekcja insightów */}
      <div className="mt-8 bg-gray-900/50 rounded-lg p-6">
        <h3 className="text-xl font-bold text-cyan-300 mb-4">
          💡 Twoje Personalizowane Wnioski
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {assessmentResult.insights.map((insight, index) => (
            <div
              key={index}
              className="bg-gray-800/50 rounded-lg p-4 border border-gray-700"
            >
              <p className="text-gray-200 text-sm">{insight}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Sekcja rekomendacji */}
      <div className="mt-6 bg-gray-900/50 rounded-lg p-6">
        <h3 className="text-xl font-bold text-purple-300 mb-4">
          🎯 Rekomendacje dla Ciebie
        </h3>
        <div className="space-y-3">
          {assessmentResult.recommendations.map((recommendation, index) => (
            <div
              key={index}
              className="flex items-start bg-gray-800/50 rounded-lg p-4 border border-gray-700"
            >
              <span className="text-purple-300 mr-3">→</span>
              <p className="text-gray-200 text-sm">{recommendation}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Sekcja kolejnych kroków */}
      <div className="mt-6 bg-gray-900/50 rounded-lg p-6">
        <h3 className="text-xl font-bold text-green-300 mb-4">
          🚀 Twoje Kolejne Kroki
        </h3>
        <div className="space-y-3">
          {assessmentResult.nextSteps.map((step, index) => (
            <div
              key={index}
              className="flex items-start bg-gray-800/50 rounded-lg p-4 border border-gray-700"
            >
              <span className="text-green-300 mr-3">{index + 1}.</span>
              <p className="text-gray-200 text-sm">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export { PersonalizedJohariWindow };