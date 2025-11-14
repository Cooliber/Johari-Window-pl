import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import type { CaseStudy, CaseStudyOutcome, InteractiveElement, JohariAnalysis } from '../types';
import { dataManager } from '../dataManager';

interface CaseStudiesModuleProps {
  userProgress: any;
  onCaseComplete: (caseId: string) => void;
}

const CaseStudiesModule: React.FC<CaseStudiesModuleProps> = ({
  userProgress,
  onCaseComplete
}) => {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [userChoices, setUserChoices] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [completedCases, setCompletedCases] = useState<Set<string>>(new Set());
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  // Animacje GSAP
  useGSAP(() => {
    if (containerRef.current) {
      // Animacja wejścia kart studiów przypadków
      const cards = gsap.utils.toArray('.case-card');
      gsap.fromTo(cards,
        { 
          opacity: 0, 
          y: 50,
          scale: 0.9
        },
        { 
          opacity: 1, 
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out'
        }
      );

      // Animacja tła
      gsap.to('.case-studies-bg', {
        backgroundPosition: '100% 100%',
        duration: 20,
        repeat: -1,
        ease: 'none'
      });
    }
  }, []);

  // Generowanie studiów przypadków
  const generateCaseStudies = (): CaseStudy[] => [
    {
      id: 'workplace-conflict',
      title: 'Konflikt w Zespole Projektowym',
      industry: 'Technologia',
      scenario: 'Anna, liderka zespołu deweloperskiego, zauważa, że jej zespół ma problemy z komunikacją. Członkowie zespołu unikają trudnych rozmów, a projekty się opóźniają. Anna myśli, że wszystko jest w porządku, ale reszta zespoła czuje się sfrustrowana.',
      johariAnalysis: {
        initialQuadrantSizes: {
          open: 25,
          blind: 35,
          hidden: 25,
          unknown: 15
        },
        transformationProcess: [
          'Anna otrzymuje feedback od zespołu',
          'Zaczyna rozumieć swoje ślepe punkty',
          'Otwiera się na trudne rozmowy',
          'Buduje zaufanie w zespole'
        ],
        finalQuadrantSizes: {
          open: 45,
          blind: 15,
          hidden: 20,
          unknown: 20
        },
        keyInsights: [
          'Feedback od zespołu jest kluczowy dla liderów',
          'Unikanie trudnych rozmów pogłębia problemy',
          'Autentyczność buduje zaufanie'
        ]
      },
      outcomes: [
        {
          decision: 'Ignorowanie problemów',
          quadrantImpact: {
            open: -5,
            blind: 10,
            hidden: 5,
            unknown: 0
          },
          result: 'Konflikty eskalują, projekty dalej się opóźniają',
          lesson: 'Unikanie problemów nigdy nie jest rozwiązaniem'
        },
        {
          decision: 'Prośba o feedback 360°',
          quadrantImpact: {
            open: 15,
            blind: -15,
            hidden: 0,
            unknown: 0
          },
          result: 'Anna odkrywa swoje ślepe punkty i zaczyna działać',
          lesson: 'Konstruktywny feedback jest darem, nie krytyką'
        },
        {
          decision: 'Indywidualne rozmowy z członkami zespołu',
          quadrantImpact: {
            open: 10,
            blind: -5,
            hidden: -5,
            unknown: 0
          },
          result: 'Lepsze zrozumienie, ale brak systematycznych zmian',
          lesson: 'Rozmowy indywidualne są ważne, ale niewystarczające'
        }
      ],
      interactiveElements: [
        {
          id: 'feedback-analysis',
          type: 'choice',
          content: 'Jaki rodzaj feedbacku byłby najcenniejszy dla Anny?',
          options: [
            'Feedback od przełożonego',
            'Feedback od zespołu',
            'Feedback od klientów',
            'Wszystkie powyższe'
          ],
          feedback: 'Kompleksowy feedback 360° daje najpełniejszy obraz sytuacji'
        },
        {
          id: 'communication-strategy',
          type: 'simulation',
          content: 'Wybierz strategię komunikacji dla Anny',
          feedback: 'Najlepsze strategie łączą szczerość z empatią'
        }
      ]
    },
    {
      id: 'startup-founder',
      title: 'Założyciel Startupu w Kryzysie',
      industry: 'Startupy',
      scenario: 'Marcin, założyciel startupu, ma problem z delegowaniem zadań. Myśli, że tylko on potrafi robić wszystko dobrze. Jego zespół czuje się niedoceniony i niezmotywowany. Marcin nie widzi, że jego brak zaufania niszczy kulturę firmy.',
      johariAnalysis: {
        initialQuadrantSizes: {
          open: 20,
          blind: 40,
          hidden: 20,
          unknown: 20
        },
        transformationProcess: [
          'Marcin doświadcza wypalenia',
          'Zmuszony jest delegować krytyczne zadania',
          'Odkrywa, że zespół radzi sobie świetnie',
          'Zaczyna budować kulturę zaufania'
        ],
        finalQuadrantSizes: {
          open: 40,
          blind: 10,
          hidden: 25,
          unknown: 25
        },
        keyInsights: [
          'Mikrozarządzanie zabija innowacyjność',
          'Zaufanie jest fundamentem skalowania',
          'Wypalenie jest sygnałem do zmiany stylu przywództwa'
        ]
      },
      outcomes: [
        {
          decision: 'Kontynuowanie mikrozarządzania',
          quadrantImpact: {
            open: -10,
            blind: 15,
            hidden: 5,
            unknown: 0
          },
          result: 'Wypalenie, utrata talentów, stagnacja firmy',
          lesson: 'Kontrola kosztem rozwoju nie jest warta zachodu'
        },
        {
          decision: 'Stopniowe delegowanie z mentoringiem',
          quadrantImpact: {
            open: 20,
            blind: -20,
            hidden: 0,
            unknown: 0
          },
          result: 'Rozwój zespołu, wzrost innowacyjności',
          lesson: 'Delegowanie z zaufaniem przynosi najlepsze rezultaty'
        },
        {
          decision: 'Zatrudnienie COO',
          quadrantImpact: {
            open: 15,
            blind: -10,
            hidden: -5,
            unknown: 0
          },
          result: 'Profesjonalizacja zarządzania, ale ryzyko kulturowe',
          lesson: 'Zewnętrzna pomoc może być potrzebna, ale wymaga integracji'
        }
      ],
      interactiveElements: [
        {
          id: 'delegation-matrix',
          type: 'choice',
          content: 'Które zadania powinien Marcin delegować jako pierwsze?',
          options: [
            'Zadania operacyjne',
            'Strategiczne decyzje',
            'Kontakt z inwestorami',
            'Rekrutację'
          ],
          feedback: 'Zacznij od zadań operacyjnych, aby budować zaufanie'
        },
        {
          id: 'trust-building',
          type: 'reflection',
          content: 'Opisz sytuację, w której zaufałeś komuś ważnemu zadaniu',
          feedback: 'Zaufanie to mięsień, który rośnie z praktyką'
        }
      ]
    },
    {
      id: 'family-business',
      title: 'Sukcesja w Firmie Rodzinnej',
      industry: 'Biznes rodzinny',
      scenario: 'Janusz prowadzi firmę rodzinną od 30 lat. Jego córka Kasia chce przejąć biznes, ale Janusz nie wierzy w jej kompetencje. Kasia ma świetne pomysły, ale boi się konfrontacji. Tata nie wie, że jego brak zaufania rani córkę i ogranicza rozwój firmy.',
      johariAnalysis: {
        initialQuadrantSizes: {
          open: 15,
          blind: 35,
          hidden: 30,
          unknown: 20
        },
        transformationProcess: [
          'Konsultacja rodzinna z mediatorem',
          'Janusz odkrywa swoje uprzedzenia',
          'Kasia wyraża swoje uczucia i aspiracje',
          'Wspólne planowanie sukcesji'
        ],
        finalQuadrantSizes: {
          open: 35,
          blind: 15,
          hidden: 15,
          unknown: 35
        },
        keyInsights: [
          'Dynamika rodzinna wpływa na biznes',
          'Sukcesja wymaga przygotowania obu stron',
          'Mediacja zewnętrzna może być kluczowa'
        ]
      },
      outcomes: [
        {
          decision: 'Unikanie tematu sukcesji',
          quadrantImpact: {
            open: -5,
            blind: 10,
            hidden: 10,
            unknown: 0
          },
          result: 'Kryzys przy nieoczekiwanej zmianie, konflikt rodzinny',
          lesson: 'Czas nie rozwiązuje problemów sukcesji'
        },
        {
          decision: 'Profesjonalne planowanie sukcesji',
          quadrantImpact: {
            open: 25,
            blind: -15,
            hidden: -10,
            unknown: 0
          },
          result: 'Płynne przejście, rozwój firmy, silne relacje',
          lesson: 'Planowanie sukcesji to proces, nie wydarzenie'
        },
        {
          decision: 'Sprzedaż firmy zamiast sukcesji',
          quadrantImpact: {
            open: 5,
            blind: -5,
            hidden: -5,
            unknown: 5
          },
          result: 'Bezpieczne finansowo, ale strata dziedzictwa',
          lesson: 'Czasem najlepsze rozwiązanie nie jest oczywiste'
        }
      ],
      interactiveElements: [
        {
          id: 'succession-timeline',
          type: 'simulation',
          content: 'Zaplanuj harmonogram sukcesji',
          feedback: 'Sukcesja to maraton, nie sprint'
        },
        {
          id: 'family-dynamics',
          type: 'reflection',
          content: 'Jakie są Twoje obawy związane z przekazywaniem odpowiedzialności?',
          feedback: 'Obawy są naturalne, ale nie powinny blokować rozwoju'
        }
      ]
    }
  ];

  useEffect(() => {
    const completed = userProgress.completedChallenges?.filter(
      (challenge: string) => challenge.includes('case-')
    ).map((challenge: string) => challenge.replace('case-', '')) || [];
    
    setCompletedCases(new Set(completed));
  }, [userProgress]);

  const handleCaseSelect = (caseStudy: CaseStudy) => {
    setSelectedCase(caseStudy);
    setCurrentStep(0);
    setUserChoices([]);
    setShowResults(false);
    
    // Animacja przejścia do szczegółów przypadku
    gsap.to('.case-details', {
      opacity: 1,
      y: 0,
      duration: 0.5,
      ease: 'power2.out'
    });
  };

  const handleChoice = (choice: string) => {
    const newChoices = [...userChoices, choice];
    setUserChoices(newChoices);
    
    if (currentStep < (selectedCase?.outcomes.length || 0) - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResults(true);
      if (selectedCase) {
        onCaseComplete(selectedCase.id);
        setCompletedCases(prev => new Set([...prev, selectedCase.id]));
      }
    }
  };

  const calculateQuadrantImpact = () => {
    if (!selectedCase || userChoices.length === 0) return null;
    
    const impact = {
      open: 0,
      blind: 0,
      hidden: 0,
      unknown: 0
    };
    
    userChoices.forEach((choice, index) => {
      const outcome = selectedCase.outcomes[index];
      if (outcome && outcome.decision === choice) {
        Object.keys(impact).forEach(key => {
          impact[key as keyof typeof impact] += outcome.quadrantImpact[key];
        });
      }
    });
    
    return impact;
  };

  const renderCaseCard = (caseStudy: CaseStudy) => {
    const isCompleted = completedCases.has(caseStudy.id);
    
    return (
      <div
        key={caseStudy.id}
        className="case-card bg-gray-800/80 backdrop-blur-md rounded-xl p-6 border border-gray-600 hover:border-cyan-500 transition-all duration-300 cursor-pointer transform hover:scale-105 hover:shadow-2xl"
        onClick={() => handleCaseSelect(caseStudy)}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-white">{caseStudy.title}</h3>
          {isCompleted && (
            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
              <span className="text-white text-sm">✓</span>
            </div>
          )}
        </div>
        
        <div className="mb-3">
          <span className="inline-block px-3 py-1 bg-purple-600/30 text-purple-300 rounded-full text-sm">
            {caseStudy.industry}
          </span>
        </div>
        
        <p className="text-gray-300 mb-4 line-clamp-3">{caseStudy.scenario}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex space-x-2">
            <span className="text-xs text-gray-400">
              {caseStudy.outcomes.length} decyzji
            </span>
            <span className="text-xs text-gray-400">
              {caseStudy.interactiveElements.length} interakcji
            </span>
          </div>
          <button className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 rounded-lg text-white font-semibold text-sm transition-all duration-200">
            {isCompleted ? 'Przejrzyj' : 'Rozpocznij'}
          </button>
        </div>
      </div>
    );
  };

  const renderCaseDetails = () => {
    if (!selectedCase) return null;
    
    const quadrantImpact = calculateQuadrantImpact();
    const currentOutcome = selectedCase.outcomes[currentStep];
    
    return (
      <div className="case-details bg-gray-900/95 backdrop-blur-lg rounded-xl p-8 border border-gray-600 max-w-4xl mx-auto">
        <button
          onClick={() => setSelectedCase(null)}
          className="mb-6 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white transition-colors"
        >
          ← Powrót do studiów przypadków
        </button>
        
        <h2 className="text-3xl font-bold text-white mb-4">{selectedCase.title}</h2>
        
        <div className="mb-6">
          <span className="inline-block px-3 py-1 bg-purple-600/30 text-purple-300 rounded-full">
            {selectedCase.industry}
          </span>
        </div>
        
        <div className="bg-gray-800/50 rounded-lg p-6 mb-6">
          <h3 className="text-xl font-semibold text-white mb-3">Scenariusz</h3>
          <p className="text-gray-300 leading-relaxed">{selectedCase.scenario}</p>
        </div>
        
        {!showResults ? (
          <div>
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-white mb-3">
                Krok {currentStep + 1} z {selectedCase.outcomes.length}
              </h3>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-cyan-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentStep + 1) / selectedCase.outcomes.length) * 100}%` }}
                />
              </div>
            </div>
            
            <div className="bg-gray-800/50 rounded-lg p-6 mb-6">
              <h4 className="text-lg font-semibold text-white mb-4">Wybierz swoją decyzję:</h4>
              <div className="space-y-3">
                {selectedCase.outcomes.map((outcome, index) => (
                  <button
                    key={index}
                    onClick={() => handleChoice(outcome.decision)}
                    className="w-full text-left p-4 bg-gray-700/50 hover:bg-gray-700 rounded-lg border border-gray-600 hover:border-cyan-500 transition-all duration-200"
                  >
                    <div className="font-medium text-white mb-2">{outcome.decision}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Wyniki Twoich decyzji</h3>
            
            {quadrantImpact && (
              <div className="bg-gray-800/50 rounded-lg p-6 mb-6">
                <h4 className="text-lg font-semibold text-white mb-4">Wpływ na Twoje Okno Johariego</h4>
                <div className="grid grid-cols-2 gap-4">
                  {Object.entries(quadrantImpact).map(([quadrant, impact]) => (
                    <div key={quadrant} className="flex items-center justify-between">
                      <span className="text-gray-300 capitalize">{quadrant}:</span>
                      <span className={`font-semibold ${impact >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {impact >= 0 ? '+' : ''}{impact}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            <div className="space-y-4">
              {userChoices.map((choice, index) => {
                const outcome = selectedCase.outcomes[index];
                return (
                  <div key={index} className="bg-gray-800/50 rounded-lg p-4">
                    <div className="font-semibold text-white mb-2">Twoja decyzja: {choice}</div>
                    <div className="text-gray-300 mb-2">Wynik: {outcome.result}</div>
                    <div className="text-cyan-300 text-sm">Lekcja: {outcome.lesson}</div>
                  </div>
                );
              })}
            </div>
            
            <div className="mt-6 p-4 bg-purple-900/30 rounded-lg border border-purple-600">
              <h4 className="text-lg font-semibold text-white mb-3">Kluczowe wnioski</h4>
              <ul className="space-y-2">
                {selectedCase.johariAnalysis.keyInsights.map((insight, index) => (
                  <li key={index} className="text-gray-300 flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    {insight}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div 
      ref={containerRef}
      className="min-h-screen case-studies-bg bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 bg-[length:200%_200%]"
    >
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-cyan-300 mb-4">
            📚 Studia Przypadków
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Przeanalizuj prawdziwe scenariusze biznesowe i zobacz, jak Okno Johariego pomaga rozumieć dynamikę interpersonalną
          </p>
        </div>
        
        {!selectedCase ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {generateCaseStudies().map(renderCaseCard)}
          </div>
        ) : (
          renderCaseDetails()
        )}
      </div>
    </div>
  );
};

export { CaseStudiesModule };