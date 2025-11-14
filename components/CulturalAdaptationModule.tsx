import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import type { CulturalAdaptation, AnalogySystem, UserPreferences } from '../types';
import { dataManager } from '../dataManager';

interface CulturalAdaptationModuleProps {
  userPreferences: UserPreferences;
  onCulturalChange: (context: string) => void;
}

const CulturalAdaptationModule: React.FC<CulturalAdaptationModuleProps> = ({
  userPreferences,
  onCulturalChange
}) => {
  const [selectedCulture, setSelectedCulture] = useState<string>(userPreferences.culturalContext || 'western');
  const [showComparison, setShowComparison] = useState(false);
  const [selectedQuadrant, setSelectedQuadrant] = useState<string>('open');
  const containerRef = useRef<HTMLDivElement>(null);
  const comparisonRef = useRef<HTMLDivElement>(null);

  // Dane o adaptacjach kulturowych
  const culturalContexts = {
    western: {
      name: 'Zachodnia (Indywidualistyczna)',
      description: 'Klucz na bezpośrednią komunikację, indywidualne osiągnięcia i ekspresję osobistą',
      icon: '🌍',
      color: '#3b82f6',
      characteristics: [
        'Bezpośrednia komunikacja',
        'Indywidualizm',
        'Niski kontekst kulturowy',
        'Równość w relacjach',
        'Nacisk na osiągnięcia osobiste'
      ]
    },
    eastern: {
      name: 'Wschodnia (Kolektywistyczna)',
      description: 'Wartościowanie harmonii grupowej, szacunku dla hierarchii i niebezpośredniej komunikacji',
      icon: '🏮',
      color: '#eab308',
      characteristics: [
        'Niebezpośrednia komunikacja',
        'Kolektywizm',
        'Wysoki kontekst kulturowy',
        'Hierarchia i szacunek',
        'Harmonia grupowa'
      ]
    },
    latin: {
      name: 'Łacińska (Relacyjna)',
      description: 'Podkreślanie relacji osobistych, emocjonalnej ekspresji i elastyczności czasowej',
      icon: '🌺',
      color: '#ef4444',
      characteristics: [
        'Emocjonalna ekspresja',
        'Silne więzi rodzinne',
        'Elastyczność czasowa',
        'Relacje ponad zadania',
        'Osobiste zaufanie'
      ]
    },
    nordic: {
      name: 'Nordycka (Konsensualna)',
      description: 'Kładzenie nacisku na konsensus, równość i pracę zespołową',
      icon: '❄️',
      color: '#06b6d4',
      characteristics: [
        'Konsensus decyzyjny',
        'Wysoka równość',
        'Praca zespołowa',
        'Balans życia prywatnego i zawodowego',
        'Transparentność'
      ]
    },
    middle_eastern: {
      name: 'Bliskowschodnia (Hierarchiczna)',
      description: 'Głęboki szacunek dla tradycji, autorytetu i relacji opartych na zaufaniu',
      icon: '🕌',
      color: '#10b981',
      characteristics: [
        'Silna hierarchia',
        'Szacunek dla starszych',
        'Relacje oparte na zaufaniu',
        'Tradycja i religia',
        'Gościnność'
      ]
    },
    african: {
      name: 'Afrykańska (Wspólnotowa)',
      description: 'Wartościowanie wspólnoty, starszeństwa i duchowości w życiu codziennym',
      icon: '🌍',
      color: '#a855f7',
      characteristics: [
        'Wspólnota ponad jednostkę',
        'Szacunek dla starszeństwa',
        'Duchowość i tradycja',
        'Opowieści i mądrość',
        'Wzajemne wsparcie'
      ]
    }
  };

  // Generowanie adaptacji analogii dla różnych kultur
  const generateCulturalAdaptations = (quadrant: string): CulturalAdaptation[] => {
    const baseAdaptations = {
      open: {
        western: {
          culture: 'western',
          adaptedAnalogy: 'Strefa otwarta jak Twoja wizytówka LinkedIn - profesjonalny profil, który świadomie budujesz i prezentujesz światu',
          context: 'W kulturze zachodniej strefa otwarta to narzędzie budowania marki osobistej i networking'
        },
        eastern: {
          culture: 'eastern',
          adaptedAnalogy: 'Strefa otwarta jak twarz rodziny - to, co pokazujesz światu, odzwierciedla honor Twojej grupy',
          context: 'W kulturze wschodniej strefa otwarta służy budowaniu twarzy (face) i harmonii grupowej'
        },
        latin: {
          culture: 'latin',
          adaptedAnalogy: 'Strefa otwarta jak przyjęcie rodziny - miejsce, gdzie serdecznie witasz innych i dzielisz się radością',
          context: 'W kulturze łacińskiej strefa otwarta to przestrzeń ciepłych relacji i osobistych więzi'
        },
        nordic: {
          culture: 'nordic',
          adaptedAnalogy: 'Strefa otwarta jak spotkanie zespołowe - transparentna przestrzeń, gdzie wszyscy mają równy głos',
          context: 'W kulturze nordyckiej strefa otwarta promuje równość i szczerość w grupie'
        },
        middle_eastern: {
          culture: 'middle_eastern',
          adaptedAnalogy: 'Strefa otwarta jak sala gościnna - przestrzeń, gdzie honorowo przyjmujesz gości i dzielisz się tym, co właściwe',
          context: 'W kulturze bliskowschodniej strefa otwarta odzwierciedla szacunek dla tradycji i gościnności'
        },
        african: {
          culture: 'african',
          adaptedAnalogy: 'Strefa otwarta like krąg wspólnoty - przestrzeń, gdzie dzielisz się mądrością dla dobra grupy',
          context: 'W kulturze afrykańskiej strefa otwarta służy budowaniu wspólnoty i przekazywaniu wiedzy'
        }
      },
      blind: {
        western: {
          culture: 'western',
          adaptedAnalogy: 'Strefa ślepa jak spinach w zębach - coś, co wszyscy widzą, ale Ty nie, aż ktoś Ci bezpośrednio powie',
          context: 'W kulturze zachodniej strefa ślepa jest odkrywana przez bezpośredni feedback i coaching'
        },
        eastern: {
          culture: 'eastern',
          adaptedAnalogy: 'Strefa ślepa jak cień za plecami - istnieje, ale nikt nie mówi o niej otwarcie, by nie stracić twarzy',
          context: 'W kulturze wschodniej strefa ślepa jest delikatnie sygnalizowana przez niebezpośrednie wskazówki'
        },
        latin: {
          culture: 'latin',
          adaptedAnalogy: 'Strefa ślepa jak plotka w rodzinie - wszyscy wiedzą, ale nikt nie mówi tego prosto w twarz',
          context: 'W kulturze łacińskiej strefa ślepa jest odkrywana przez emocjonalne reakcje bliskich'
        },
        nordic: {
          culture: 'nordic',
          adaptedAnalogy: 'Strefa ślepa jak śnieg na dachu - widoczna dla innych, ale nie dla Ciebie, aż ktoś Ci szczerze powie',
          context: 'W kulturze nordyckiej strefa ślepa jest odkrywana przez szczery i konstruktywny feedback'
        },
        middle_eastern: {
          culture: 'middle_eastern',
          adaptedAnalogy: 'Strefa ślepa jak zapach, którego nie czujesz - inni go wyczuwają, ale szanują Cię zbyt, by powiedzieć',
          context: 'W kulturze bliskowschodniej strefa ślepa jest odkrywana przez zaufanych mediatorów'
        },
        african: {
          culture: 'african',
          adaptedAnalogy: 'Strefa ślepa jak ryba w wodzie - inni ją widzą, ale starsi wiedzą, kiedy i jak Ci o niej powiedzieć',
          context: 'W kulturze afrykańskiej strefa ślepa jest odkrywana przez mądrość starszych i wspólnoty'
        }
      },
      hidden: {
        western: {
          culture: 'western',
          adaptedAnalogy: 'Strefa ukryta jak sejf bankowy - Twoje prywatne tajemnice, które świadomie chronisz',
          context: 'W kulturze zachodniej strefa ukryta to prawo do prywatności i osobistych granic'
        },
        eastern: {
          culture: 'eastern',
          adaptedAnalogy: 'Strefa ukryta jak ogród wewnętrzny - przestrzeń, którą pielęgnujesz w ciszy dla wewnętrznego spokoju',
          context: 'W kulturze wschodniej strefa ukryta chroni harmonię wewnętrzną i grupową'
        },
        latin: {
          culture: 'latin',
          adaptedAnalogy: 'Strefa ukryta jak skrzynia z pamiątkami rodzinnymi - skarby, które dzielisz tylko z najbliższymi',
          context: 'W kulturze łacińskiej strefa ukryta zawiera emocje i sekrety rodzinne'
        },
        nordic: {
          culture: 'nordic',
          adaptedAnalogy: 'Strefa ukryta jak domek w lesie - Twoja prywatna przestrzeń, do której zapraszasz wybranych',
          context: 'W kulturze nordyckiej strefa ukryta szanuje potrzebę prywatności i autonomii'
        },
        middle_eastern: {
          culture: 'middle_eastern',
          adaptedAnalogy: 'Strefa ukryta jak pokój modlitwy - święta przestrzeń, którą dzielisz tylko z Bogiem i najbliższymi',
          context: 'W kulturze bliskowschodniej strefa ukryta chroni honor i rodzinne tajemnice'
        },
        african: {
          culture: 'african',
          adaptedAnalogy: 'Strefa ukryta jak koszyk z tajemnicami - miejsce, gdzie przechowujesz mądrość przodków',
          context: 'W kulturze afrykańskiej strefa ukryta zawiera duchowe i rodowe tajemnice'
        }
      },
      unknown: {
        western: {
          culture: 'western',
          adaptedAnalogy: 'Strefa nieznana jak skrzynia skarbów - niewykorzystany potencjał czekający na odkrycie',
          context: 'W kulturze zachodniej strefa nieznana to pole dla innowacji i samorozwoju'
        },
        eastern: {
          culture: 'eastern',
          adaptedAnalogy: 'Strefa nieznana jak ziarna w ziemi - potencjał, który rozwinie się we właściwym czasie',
          context: 'W kulturze wschodniej strefa nieznana objawia się przez cierpliwość i mądrość'
        },
        latin: {
          culture: 'latin',
          adaptedAnalogy: 'Strefa nieznana like taniec - ruchy, których jeszcze nie odkryłeś, ale czują się w rytmie serca',
          context: 'W kulturze łacińskiej strefa nieznana odkrywa się przez pasję i intuicję'
        },
        nordic: {
          culture: 'nordic',
          adaptedAnalogy: 'Strefa nieznana jak zorza polarna - piękno i potencjał, które pojawiają się w odpowiednich warunkach',
          context: 'W kulturze nordyckiej strefa nieznana rozwija się przez eksplorację i przygodę'
        },
        middle_eastern: {
          culture: 'middle_eastern',
          adaptedAnalogy: 'Strefa nieznana jak pustynia po deszczu - życie i możliwości, które pojawią się w odpowiednim czasie',
          context: 'W kulturze bliskowschodniej strefa nieznana objawia się przez wiarę i przeznaczenie'
        },
        african: {
          culture: 'african',
          adaptedAnalogy: 'Strefa nieznana jak nasiona baobabu - potencjał, który wyrośnie w coś wielkiego dla wspólnoty',
          context: 'W kulturze afrykańskiej strefa nieznana rozwija się dla dobra całej grupy'
        }
      }
    };

    return Object.values(baseAdaptations[quadrant as keyof typeof baseAdaptations]);
  };

  // Animacje GSAP
  useGSAP(() => {
    if (containerRef.current) {
      // Animacja kart kulturowych
      const cards = gsap.utils.toArray('.culture-card');
      gsap.fromTo(cards,
        { 
          opacity: 0, 
          y: 30,
          rotationY: 15
        },
        { 
          opacity: 1, 
          y: 0,
          rotationY: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out'
        }
      );

      // Animacja tła kulturowego
      gsap.to('.cultural-bg', {
        backgroundPosition: '100% 100%',
        duration: 30,
        repeat: -1,
        ease: 'none'
      });
    }
    
    if (comparisonRef.current && showComparison) {
      // Animacja panelu porównawczego
      gsap.fromTo(comparisonRef.current,
        { 
          opacity: 0, 
          scale: 0.9,
          y: 20
        },
        { 
          opacity: 1, 
          scale: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out'
        }
      );
    }
  }, [showComparison]);

  const handleCultureSelect = (culture: string) => {
    setSelectedCulture(culture);
    onCulturalChange(culture);
    
    // Animacja przejścia
    gsap.to('.culture-card', {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1
    });
  };

  const handleQuadrantSelect = (quadrant: string) => {
    setSelectedQuadrant(quadrant);
    setShowComparison(true);
  };

  const renderCultureCard = (key: string, culture: any) => {
    const isSelected = selectedCulture === key;
    
    return (
      <div
        key={key}
        className={`culture-card bg-gray-800/80 backdrop-blur-md rounded-xl p-6 border-2 transition-all duration-300 cursor-pointer transform hover:scale-105 hover:shadow-2xl ${
          isSelected ? `border-${culture.color} shadow-lg` : 'border-gray-600 hover:border-gray-500'
        }`}
        onClick={() => handleCultureSelect(key)}
      >
        <div className="flex items-center mb-4">
          <div className="text-4xl mr-4">{culture.icon}</div>
          <div>
            <h3 className="text-lg font-bold text-white">{culture.name}</h3>
            <div className={`w-3 h-3 rounded-full bg-${culture.color} ${isSelected ? 'animate-pulse' : ''}`}></div>
          </div>
        </div>
        
        <p className="text-gray-300 text-sm mb-4">{culture.description}</p>
        
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-white">Charakterystyki:</h4>
          <ul className="space-y-1">
            {culture.characteristics.map((char: string, index: number) => (
              <li key={index} className="text-xs text-gray-400 flex items-center">
                <span className={`w-2 h-2 rounded-full bg-${culture.color} mr-2`}></span>
                {char}
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  };

  const renderQuadrantSelector = () => {
    const quadrants = [
      { id: 'open', name: 'Strefa Otwarta', icon: '👁️', color: 'cyan' },
      { id: 'blind', name: 'Strefa Ślepa', icon: '🔍', color: 'yellow' },
      { id: 'hidden', name: 'Strefa Ukryta', icon: '🔒', color: 'blue' },
      { id: 'unknown', name: 'Strefa Nieznana', icon: '❓', color: 'green' }
    ];

    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {quadrants.map(quadrant => (
          <button
            key={quadrant.id}
            onClick={() => handleQuadrantSelect(quadrant.id)}
            className={`p-4 rounded-lg border-2 transition-all duration-300 ${
              selectedQuadrant === quadrant.id
                ? `border-${quadrant.color}-500 bg-${quadrant.color}-500/20`
                : 'border-gray-600 hover:border-gray-500 bg-gray-800/50'
            }`}
          >
            <div className="text-2xl mb-2">{quadrant.icon}</div>
            <div className="text-sm font-semibold text-white">{quadrant.name}</div>
          </button>
        ))}
      </div>
    );
  };

  const renderCulturalComparison = () => {
    const adaptations = generateCulturalAdaptations(selectedQuadrant);
    const selectedCultureData = culturalContexts[selectedCulture as keyof typeof culturalContexts];
    
    return (
      <div
        ref={comparisonRef}
        className="bg-gray-900/95 backdrop-blur-lg rounded-xl p-8 border border-gray-600 max-w-4xl mx-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-white">
            Porównanie kulturowe: Strefa {selectedQuadrant === 'open' ? 'Otwarta' :
                                         selectedQuadrant === 'blind' ? 'Ślepa' :
                                         selectedQuadrant === 'hidden' ? 'Ukryta' : 'Nieznana'}
          </h3>
          <button
            onClick={() => setShowComparison(false)}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white transition-colors"
          >
            ✕
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {adaptations.map((adaptation) => {
            const cultureData = culturalContexts[adaptation.culture as keyof typeof culturalContexts];
            const isCurrentCulture = adaptation.culture === selectedCulture;
            
            return (
              <div
                key={adaptation.culture}
                className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                  isCurrentCulture
                    ? `border-${cultureData.color} bg-${cultureData.color}/10`
                    : 'border-gray-600 bg-gray-800/50'
                }`}
              >
                <div className="flex items-center mb-3">
                  <div className="text-2xl mr-3">{cultureData.icon}</div>
                  <div>
                    <h4 className="font-semibold text-white">{cultureData.name}</h4>
                    {isCurrentCulture && (
                      <span className="text-xs text-cyan-300">Twój kontekst</span>
                    )}
                  </div>
                </div>
                
                <div className="mb-3">
                  <p className="text-sm text-gray-300 italic mb-2">"{adaptation.adaptedAnalogy}"</p>
                </div>
                
                <p className="text-xs text-gray-400">{adaptation.context}</p>
              </div>
            );
          })}
        </div>
        
        <div className="mt-6 p-4 bg-purple-900/30 rounded-lg border border-purple-600">
          <h4 className="text-lg font-semibold text-white mb-2">Wnioski kulturowe</h4>
          <p className="text-gray-300 text-sm leading-relaxed">
            W kulturze {selectedCultureData.name.toLowerCase()} strefa {selectedQuadrant === 'open' ? 'otwarta' :
                                                      selectedQuadrant === 'blind' ? 'ślepa' :
                                                      selectedQuadrant === 'hidden' ? 'ukryta' : 'nieznana'} 
            {' '}jest rozumiana jako "{adaptations.find(a => a.culture === selectedCulture)?.adaptedAnalogy.split('"')[1]}".
            To pokazuje, jak różne kultury postrzegają te same aspekty samoświadomości przez pryzmat swoich wartości i tradycji.
          </p>
        </div>
      </div>
    );
  };

  return (
    <div 
      ref={containerRef}
      className="min-h-screen cultural-bg bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 bg-[length:200%_200%]"
    >
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-cyan-300 mb-4">
            🌍 Adaptacje Kulturowe
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Odkryj, jak różne kultury rozumieją i interpretują cztery strefy Okna Johariego
          </p>
        </div>
        
        {/* Selektor kwadrantów */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4 text-center">
            Wybierz strefę do porównania
          </h2>
          {renderQuadrantSelector()}
        </div>
        
        {!showComparison ? (
          <div>
            <h2 className="text-2xl font-bold text-white mb-6 text-center">
              Wybierz swój kontekst kulturowy
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(culturalContexts).map(([key, culture]) => 
                renderCultureCard(key, culture)
              )}
            </div>
            
            <div className="mt-12 bg-gray-800/50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">Dlaczego kontekst kulturowy jest ważny?</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-lg font-semibold text-cyan-300 mb-2">Komunikacja</h4>
                  <p className="text-gray-300 text-sm">
                    Różne kultury mają różne normy komunikacji - od bezpośredniej po bardzo niebezpośrednią,
                    co wpływa na to, co jest uważane za odpowiednie w strefie otwartej.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Hierarchia</h4>
                  <p className="text-gray-300 text-sm">
                    Stosunek do autorytetu i hierarchii wpływa na to, jak odbieramy feedback i 
                    jakie informacje dzielimy się z innymi.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-green-300 mb-2">Prywatność</h4>
                  <p className="text-gray-300 text-sm">
                    Koncepcja prywatności różni się między kulturami, co definiuje granice strefy ukrytej.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-yellow-300 mb-2">Rozwój</h4>
                  <p className="text-gray-300 text-sm">
                    Podejście do samorozwoju i odkrywania siebie jest kształtowane przez kulturowe wartości i przekonania.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          renderCulturalComparison()
        )}
      </div>
    </div>
  );
};

export { CulturalAdaptationModule };