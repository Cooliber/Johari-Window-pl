import React, { useState } from 'react';
import { COGNITIVE_BIASES_DATA, QUADRANT_DATA } from '../constants';
import { BiasVisualizationEngine } from './BiasVisualizationEngine';
import type { CognitiveBias, Quadrant } from '../types';

const BiasCard: React.FC<{ bias: CognitiveBias; index: number }> = ({ bias, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showVisualization, setShowVisualization] = useState(false);

  // Map biases to quadrants based on their nature
  const getRelatedQuadrants = (biasTitle: string): Quadrant[] => {
    const quadrantMapping: { [key: string]: number[] } = {
      'Efekt Potwierdzenia': [0, 1], // Open + Blind
      'Efekt Zakotwiczenia': [0, 2], // Open + Hidden
      'Heurystyka Dostępności': [1, 3], // Blind + Unknown
      'Efekt Dunninga-Krugera': [1, 2], // Blind + Hidden
      'Błąd Przeżywalności': [3], // Unknown
      'Efekt Podczepienia': [0, 1], // Open + Blind
      'Podstawowy Błąd Atrybucji': [1], // Blind
      'Efekt Aureoli': [0, 1], // Open + Blind
      'Błąd Utopionych Kosztów': [2], // Hidden
      'Efekt Negatywności': [1, 2], // Blind + Hidden
      'Błąd Optymizmu': [3], // Unknown
      'Błąd Wstecznej Pewności': [0, 1], // Open + Blind
      'Błąd Ślepej Plamki': [1], // Blind
      'Efekt Fałszywego Konsensusu': [0, 1], // Open + Blind
      'Błąd Planowania': [2, 3], // Hidden + Unknown
      'Efekt Ramki (Framing)': [0, 2], // Open + Hidden
      'Myślenie Grupowe': [0, 1], // Open + Blind
      'Efekt Autorytetu': [0, 1], // Open + Blind
      'Klątwa Wiedzy': [1, 2], // Blind + Hidden
      'Iluzja Kontroli': [3], // Unknown
      'Efekt Posiadania': [2], // Hidden
      'Efekt Skupienia': [0, 2], // Open + Hidden
      'Złudzenie Prawdy Iluzorycznej': [0, 1], // Open + Blind
      'Efekt Czystej Ekspozycji': [0, 1], // Open + Blind
      'Heurystyka Afektu': [0, 2], // Open + Hidden
      'Błąd Koniunkcji': [0, 1], // Open + Blind
      'Efekt Kontrastu': [0, 2], // Open + Hidden
      'Efekt Zerowego Ryzyka': [0, 1], // Open + Blind
      'Efekt Forera (Horoskopowy)': [0, 1], // Open + Blind
      'Błąd Aktora-Obserwatora': [1], // Blind
      'Iluzja Grupowania': [3], // Unknown
      'Pareidolia': [3], // Unknown
      'Błąd Projekcji': [2, 3], // Hidden + Unknown
      'Dewaluacja Reaktywna': [1, 2], // Blind + Hidden
      'Racjonalizacja Post-Factum': [2], // Hidden
      'Błąd Konformizmu': [0, 1], // Open + Blind
      'Błąd Informacji': [0, 2], // Open + Hidden
      'Self-Serving Bias': [1, 2], // Blind + Hidden
      'Social Comparison Bias': [1, 2], // Blind + Hidden
      'Status Quo Bias': [2], // Hidden
      'Overconfidence Effect': [1, 3], // Blind + Unknown
      'Impact Bias': [3], // Unknown
      'Empathy Gap': [1, 2], // Blind + Hidden
      'Present Bias': [2, 3], // Hidden + Unknown
      'Loss Aversion': [2], // Hidden
      'Regret Aversion': [2, 3], // Hidden + Unknown
      'Functional Fixedness': [3], // Unknown
      'Hyperbolic Discounting': [2, 3], // Hidden + Unknown
      'Normalcy Bias': [2, 3], // Hidden + Unknown
    };

    const indices = quadrantMapping[biasTitle] || [0];
    return indices.map(i => QUADRANT_DATA[i]);
  };

  const relatedQuadrants = getRelatedQuadrants(bias.title);

  return (
    <div
      className={`bg-gray-800/60 p-6 rounded-xl border border-orange-500/30 shadow-lg hover:shadow-orange-500/20 hover:border-orange-500 transition-all duration-300 transform hover:-translate-y-2 flex flex-col items-center cursor-pointer`}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div className="flex flex-col items-center text-center w-full">
        <div className="p-4 bg-orange-900/50 rounded-full mb-4 border border-orange-700">
          {bias.icon}
        </div>
        <h3 className="text-xl font-bold text-orange-300 mb-2">{bias.title}</h3>
        <p className="text-gray-400 text-sm">{bias.description}</p>

        {/* Quadrant indicators */}
        <div className="flex flex-wrap gap-1 mt-3 justify-center">
          {relatedQuadrants.map((quadrant, idx) => (
            <span
              key={idx}
              className="px-2 py-1 text-xs rounded-full bg-gray-700 text-gray-300 border border-gray-600"
            >
              {quadrant.title}
            </span>
          ))}
        </div>
      </div>

      <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isExpanded ? 'max-h-96 mt-4 pt-4 border-t border-orange-500/30' : 'max-h-0'}`}>
        <div className="text-left w-full">
          <h4 className="font-bold text-orange-200 mb-1 text-sm">Przykład:</h4>
          <p className="text-sm text-gray-400 mb-3 italic">{bias.example}</p>
          <h4 className="font-bold text-orange-200 mb-1 text-sm">Jak sobie radzić:</h4>
          <p className="text-sm text-gray-400 mb-3">{bias.mitigation}</p>

          {/* Visualization trigger */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowVisualization(!showVisualization);
            }}
            className="mt-3 px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white text-xs rounded-lg transition-colors duration-200"
          >
            {showVisualization ? 'Ukryj wizualizację' : 'Pokaż wizualizację'}
          </button>
        </div>
      </div>

      {/* Visualization */}
      {showVisualization && (
        <div className="mt-4 w-full">
          <BiasVisualizationEngine
            bias={bias}
            quadrant={relatedQuadrants[0]}
            isActive={showVisualization}
            onComplete={() => {
              // Could trigger milestone or progress tracking here
            }}
          />
        </div>
      )}
    </div>
  );
};


export const CognitiveBiases: React.FC = () => {
  return (
    <section className="my-16 md:my-24 text-center">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-orange-400 via-red-500 to-pink-500">
        Anomalie Percepcyjne: Kompletna Mapa Błędów Poznawczych
      </h2>
      <p className="max-w-4xl mx-auto text-gray-400 mb-12">
        Nasz umysł to potężne narzędzie, ale posiada wbudowane "skróty myślowe", które mogą prowadzić do systematycznych błędów w ocenie. Poznanie ich jest jak kalibracja instrumentów nawigacyjnych – pozwala unikać kosmicznych pułapek i podejmować bardziej świadome decyzje. Kliknij kartę, aby ją rozwinąć.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {COGNITIVE_BIASES_DATA.map((bias, index) => (
          <BiasCard key={bias.title} bias={bias} index={index} />
        ))}
      </div>
    </section>
  );
};