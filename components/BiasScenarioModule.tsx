import React, { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { dataManager } from '../dataManager';
import { BiasVisualizationEngine } from './BiasVisualizationEngine';
import { FOUNDER_SCENARIOS, FOUNDER_PERSONAS } from '../constants';
import type { CognitiveBias, Quadrant, FounderPersona, FounderScenario } from '../types';

interface Scenario {
  id: string;
  title: string;
  description: string;
  context: string;
  bias: CognitiveBias;
  quadrant: Quadrant;
  choices: {
    text: string;
    isBiased: boolean;
    explanation: string;
    outcome: string;
  }[];
  correctChoice: number;
}

interface BiasScenarioModuleProps {
  scenarios?: Scenario[];
  onComplete?: (scenarioId: string, choice: number, wasCorrect: boolean) => void;
}

export const BiasScenarioModule: React.FC<BiasScenarioModuleProps> = ({
  scenarios = [],
  onComplete
}) => {
  const [currentScenario, setCurrentScenario] = useState<Scenario | null>(null);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [selectedPersona, setSelectedPersona] = useState<FounderPersona | null>(null);

  // Default scenarios if none provided
  const defaultScenarios: Scenario[] = [
    {
      id: 'confirmation-bias-meeting',
      title: 'Efekt Potwierdzenia w Zebraniu',
      description: 'Jesteś na zebraniu zespołu, gdzie dyskutujecie o nowej strategii marketingowej.',
      context: 'Twój ulubiony pomysł na kampanię reklamową nie spotkał się z entuzjazmem. Szef właśnie wspomniał, że "tradycyjne kampanie są zbyt ryzykowne".',
      bias: {
        title: 'Efekt Potwierdzenia',
        description: 'Tendencja do szukania informacji potwierdzających nasze przekonania.',
        example: 'Po decyzji o kupnie samochodu, widzisz same pozytywne recenzje.',
        mitigation: 'Aktywnie szukaj informacji przeciwnych Twoim przekonaniom.',
        icon: <span>🔍</span>
      },
      quadrant: {
        title: 'Strefa Otwarta',
        known: 'Znane sobie i znane innym',
        description: 'Obszar efektywnej komunikacji',
        bgColor: 'bg-cyan-500/10',
        borderColor: 'hover:border-cyan-400',
        icon: <span>👁️</span>
      },
      choices: [
        {
          text: 'Zgromadzić dowody potwierdzające, że tradycyjne kampanie są ryzykowne',
          isBiased: true,
          explanation: 'To efekt potwierdzenia - szukasz tylko informacji wspierających Twoją opinię.',
          outcome: 'Zespół nie słyszy pełnego obrazu, decyzja jest oparta na niekompletnych danych.'
        },
        {
          text: 'Zbadać zarówno argumenty za, jak i przeciw tradycyjnym kampaniom',
          isBiased: false,
          explanation: 'To obiektywne podejście, które pozwala na zrównoważoną decyzję.',
          outcome: 'Zespół podejmuje świadomą decyzję opartą na pełnym obrazie sytuacji.'
        },
        {
          text: 'Zapytać innych o ich doświadczenia z tradycyjnymi kampaniami',
          isBiased: false,
          explanation: 'Zbieranie różnorodnych perspektyw pomaga uniknąć jednostronnego myślenia.',
          outcome: 'Otrzymujesz cenne insights z różnych punktów widzenia.'
        }
      ],
      correctChoice: 1
    },
    {
      id: 'anchoring-bias-negotiation',
      title: 'Efekt Zakotwiczenia w Negocjacjach',
      description: 'Negocjujesz wynagrodzenie dla nowego pracownika.',
      context: 'Kandydat zapytał o widełki płacowe. Poprzedni pracownik na tym stanowisku zarabiał 8000 zł miesięcznie.',
      bias: {
        title: 'Efekt Zakotwiczenia',
        description: 'Pierwsza informacja staje się punktem odniesienia dla wszystkich decyzji.',
        example: 'Cena w sklepie wpływa na percepcję wartości innych produktów.',
        mitigation: 'Ustal własny punkt odniesienia przed negocjacjami.',
        icon: <span>⚓</span>
      },
      quadrant: {
        title: 'Strefa Ukryta',
        known: 'Znane sobie, ale nieznane innym',
        description: 'Prywatne myśli i tajemnice',
        bgColor: 'bg-blue-500/10',
        borderColor: 'hover:border-blue-400',
        icon: <span>🔒</span>
      },
      choices: [
        {
          text: 'Zacząć negocjacje od 8000 zł jako punktu wyjścia',
          isBiased: true,
          explanation: 'Efekt zakotwiczenia - pozwalasz, by pierwsza liczba określiła cały zakres negocjacji.',
          outcome: 'Negocjacje zaczynają się od zbyt niskiego poziomu, tracisz na wartości oferty.'
        },
        {
          text: 'Zbadać rynek i ustalić fair widełki przed negocjacjami',
          isBiased: false,
          explanation: 'Ustanawiasz własny punkt odniesienia oparty na danych rynkowych.',
          outcome: 'Podejmujesz negocjacje z pozycji siły, opierając się na obiektywnych danych.'
        },
        {
          text: 'Zapytać kandydata o jego oczekiwania finansowe',
          isBiased: false,
          explanation: 'Pozwalasz kandydatowi określić punkt wyjścia, co może być korzystne.',
          outcome: 'Otrzymujesz lepsze zrozumienie oczekiwań kandydata.'
        }
      ],
      correctChoice: 1
    }
  ];

  // Get active scenarios based on selected persona
  const getActiveScenarios = (): Scenario[] => {
    if (scenarios.length > 0) return scenarios;

    // If founder persona is selected, use founder scenarios
    if (selectedPersona) {
      return FOUNDER_SCENARIOS.map(founderScenario => ({
        id: `founder-${founderScenario.bias.title.toLowerCase().replace(/\s+/g, '-')}`,
        title: `${founderScenario.bias.title} - ${selectedPersona.name}`,
        description: founderScenario.scenario,
        context: founderScenario.founderContext,
        bias: founderScenario.bias,
        quadrant: founderScenario.quadrant,
        choices: founderScenario.outcomes.map((outcome, index) => ({
          text: outcome.choice,
          isBiased: outcome.biasActivated,
          explanation: outcome.reflectionPrompt,
          outcome: outcome.result
        })),
        correctChoice: founderScenario.outcomes.findIndex(outcome => !outcome.biasActivated)
      }));
    }

    return defaultScenarios;
  };

  const activeScenarios = getActiveScenarios();

  useEffect(() => {
    // Load selected founder persona
    const progress = dataManager.getUserProgress();
    if (progress.selectedFounderPersona) {
      const persona = FOUNDER_PERSONAS.find(p => p.id === progress.selectedFounderPersona);
      setSelectedPersona(persona || null);
    }

    // Animate progress bars on mount
    gsap.fromTo('.progress-bar',
      { width: 0 },
      { width: '100%', duration: 1.5, ease: 'power2.out', delay: 0.5 }
    );
  }, []);

  useEffect(() => {
    if (activeScenarios.length > 0) {
      setCurrentScenario(activeScenarios[scenarioIndex]);
    }
  }, [scenarioIndex, activeScenarios]);

  const handleChoiceSelect = (choiceIndex: number) => {
    setSelectedChoice(choiceIndex);
    setShowResult(true);

    // Animate result reveal
    gsap.fromTo('.result-reveal',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, delay: 0.2 }
    );

    const wasCorrect = choiceIndex === currentScenario?.correctChoice;
    onComplete?.(currentScenario!.id, choiceIndex, wasCorrect);

    // Track progress
    if (wasCorrect) {
      dataManager.addReflection({
        quadrant: currentScenario!.quadrant.title,
        bias: currentScenario!.bias.title,
        content: `Udało się rozpoznać bias w scenariuszu: ${currentScenario!.title}`
      });
    }
  };

  const nextScenario = () => {
    setSelectedChoice(null);
    setShowResult(false);
    setScenarioIndex((prev) => (prev + 1) % activeScenarios.length);
  };

  if (!currentScenario) return null;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-800/50 rounded-xl">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-white mb-2">
          Scenariusz Interaktywny: {currentScenario.title}
        </h3>
        <p className="text-gray-300">{currentScenario.description}</p>
        {selectedPersona && (
          <p className="text-cyan-400 text-sm mt-2">
            Dostosowane dla: <span className="font-semibold">{selectedPersona.name}</span>
          </p>
        )}
      </div>

      {/* Context */}
      <div className="bg-gray-700/50 p-4 rounded-lg mb-6">
        <h4 className="text-cyan-300 font-semibold mb-2">Kontekst sytuacyjny:</h4>
        <p className="text-gray-200">{currentScenario.context}</p>
      </div>

      {/* Bias Info */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div className="bg-orange-900/20 p-4 rounded-lg border border-orange-500/30">
          <h4 className="text-orange-300 font-semibold mb-2">Powiązany błąd poznawczy:</h4>
          <p className="text-orange-200 font-bold">{currentScenario.bias.title}</p>
          <p className="text-orange-100 text-sm mt-1">{currentScenario.bias.description}</p>
        </div>

        <div className="bg-blue-900/20 p-4 rounded-lg border border-blue-500/30">
          <h4 className="text-blue-300 font-semibold mb-2">Strefa Johariego:</h4>
          <p className="text-blue-200 font-bold">{currentScenario.quadrant.title}</p>
          <p className="text-blue-100 text-sm mt-1">{currentScenario.quadrant.known}</p>
        </div>
      </div>

      {/* Choices */}
      {!showResult && (
        <div className="space-y-3 mb-6">
          <h4 className="text-white font-semibold mb-3">Co robisz w tej sytuacji?</h4>
          {currentScenario.choices.map((choice, index) => (
            <button
              key={index}
              onClick={() => handleChoiceSelect(index)}
              className="w-full text-left p-4 bg-gray-700/50 hover:bg-gray-600/50 border border-gray-600 rounded-lg transition-all duration-200 hover:border-cyan-400"
            >
              <span className="text-cyan-300 font-semibold mr-3">{index + 1}.</span>
              <span className="text-gray-200">{choice.text}</span>
            </button>
          ))}
        </div>
      )}

      {/* Result */}
      {showResult && selectedChoice !== null && (
        <div className="result-reveal bg-gray-700/50 p-6 rounded-lg border border-purple-500/30">
          <div className="flex items-center mb-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${
              selectedChoice === currentScenario.correctChoice
                ? 'bg-green-500 text-white'
                : 'bg-red-500 text-white'
            }`}>
              {selectedChoice === currentScenario.correctChoice ? '✓' : '✗'}
            </div>
            <h4 className="text-xl font-bold text-white">
              {selectedChoice === currentScenario.correctChoice ? 'Świetnie!' : 'Warto przeanalizować'}
            </h4>
          </div>

          <div className="mb-4">
            <h5 className="text-purple-300 font-semibold mb-2">Wyjaśnienie:</h5>
            <p className="text-gray-200">{currentScenario.choices[selectedChoice].explanation}</p>
          </div>

          <div className="mb-4">
            <h5 className="text-purple-300 font-semibold mb-2">Rezultat decyzji:</h5>
            <p className="text-gray-200">{currentScenario.choices[selectedChoice].outcome}</p>
          </div>

          {/* Visualization */}
          <div className="mb-4">
            <BiasVisualizationEngine
              bias={currentScenario.bias}
              quadrant={currentScenario.quadrant}
              isActive={true}
            />
          </div>

          <button
            onClick={nextScenario}
            className="px-6 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg transition-colors duration-200"
          >
            Następny scenariusz
          </button>
        </div>
      )}
    </div>
  );
};