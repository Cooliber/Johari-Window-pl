import React, { useState } from 'react';
import { FounderPersona } from '../types';
import { FOUNDER_PERSONAS } from '../constants';
import { dataManager } from '../dataManager';

interface FounderPersonaSelectionProps {
  onPersonaSelected: (personaId: string) => void;
}

const FounderPersonaSelection: React.FC<FounderPersonaSelectionProps> = ({ onPersonaSelected }) => {
  const [selectedPersona, setSelectedPersona] = useState<string | null>(null);

  const handlePersonaSelect = (personaId: string) => {
    setSelectedPersona(personaId);
  };

  const handleConfirm = () => {
    if (selectedPersona) {
      // Update user progress with selected persona
      const progress = dataManager.getUserProgress();
      progress.selectedFounderPersona = selectedPersona;
      dataManager.saveUserProgress(progress);

      onPersonaSelected(selectedPersona);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex items-center justify-center p-4">
      {/* Cosmic background */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>
        <div className="absolute top-1/2 right-1/4 w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/3 w-1 h-1 bg-white rounded-full"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-cyan-300 rounded-full animate-pulse delay-500"></div>
        <div className="absolute bottom-1/3 left-1/2 w-2 h-2 bg-white rounded-full"></div>
        <div className="absolute top-20 right-10 w-1 h-1 bg-purple-300 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-10 w-1 h-1 bg-cyan-300 rounded-full animate-pulse delay-1500"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            Wybierz Swoją Kosmiczną Osobowość
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Jako założyciel, Twoja podróż przez okno Johariego będzie dostosowana do Twoich unikalnych wyzwań.
            Wybierz osobowość, która najbardziej do Ciebie pasuje, aby otrzymać spersonalizowane scenariusze i refleksje.
          </p>
        </div>

        {/* Persona Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {FOUNDER_PERSONAS.map((persona) => (
            <div
              key={persona.id}
              onClick={() => handlePersonaSelect(persona.id)}
              className={`relative cursor-pointer transform transition-all duration-300 hover:scale-105 ${
                selectedPersona === persona.id
                  ? 'ring-4 ring-cyan-400 shadow-2xl shadow-cyan-400/50'
                  : 'hover:shadow-xl hover:shadow-purple-400/30'
              }`}
            >
              <div className={`bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border-2 ${
                selectedPersona === persona.id ? 'border-cyan-400' : 'border-gray-700'
              }`}>
                {/* Icon */}
                <div className={`w-16 h-16 mx-auto mb-4 ${persona.color} rounded-full flex items-center justify-center`}>
                  {persona.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-center mb-3 text-white">
                  {persona.name}
                </h3>

                {/* Description */}
                <p className="text-gray-300 text-center mb-4 leading-relaxed">
                  {persona.description}
                </p>

                {/* Blind Spot Focus */}
                <div className="mt-4">
                  <h4 className="text-sm font-semibold text-cyan-400 mb-2 text-center">
                    Kluczowe Ślepe Plamki:
                  </h4>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {persona.blindSpotFocus.map((focus, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-700/50 text-xs text-gray-300 rounded-full"
                      >
                        {focus}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Selection Indicator */}
                {selectedPersona === persona.id && (
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-cyan-400 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Confirm Button */}
        <div className="text-center">
          <button
            onClick={handleConfirm}
            disabled={!selectedPersona}
            className={`px-12 py-4 rounded-xl font-bold text-lg transition-all duration-300 ${
              selectedPersona
                ? 'bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white shadow-lg shadow-cyan-500/25 hover:shadow-xl hover:shadow-cyan-500/40 transform hover:scale-105'
                : 'bg-gray-700 text-gray-500 cursor-not-allowed'
            }`}
          >
            Rozpocznij Kosmiczną Podróż
          </button>
          {!selectedPersona && (
            <p className="text-gray-400 mt-2">Wybierz osobowość, aby kontynuować</p>
          )}
        </div>

        {/* Footer Note */}
        <div className="text-center mt-8 text-gray-400 text-sm">
          <p>Możesz zmienić swoją osobowość w ustawieniach w dowolnym momencie.</p>
        </div>
      </div>
    </div>
  );
};

export default FounderPersonaSelection;