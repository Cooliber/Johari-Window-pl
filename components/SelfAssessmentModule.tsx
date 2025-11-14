import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import type { SelfAssessmentTool, AssessmentQuestion, AssessmentResult, UserProgress } from '../types';
import { dataManager } from '../dataManager';

interface SelfAssessmentModuleProps {
  onAssessmentComplete: (result: AssessmentResult) => void;
  culturalContext: string;
  userProgress?: UserProgress;
  previousResults?: AssessmentResult;
}

const SelfAssessmentModule: React.FC<SelfAssessmentModuleProps> = ({
  onAssessmentComplete,
  culturalContext,
  userProgress,
  previousResults
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: any }>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [assessmentTool, setAssessmentTool] = useState<SelfAssessmentTool | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const questionRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Dynamiczne generowanie narzędzia oceny na podstawie kontekstu
  useEffect(() => {
    const tool = generatePersonalizedAssessment(culturalContext, userProgress);
    setAssessmentTool(tool);
  }, [culturalContext, userProgress]);

  // Animacje GSAP dla przejść między pytaniami
  useGSAP(() => {
    if (questionRefs.current[currentStep]) {
      gsap.fromTo(questionRefs.current[currentStep],
        { opacity: 0, x: 50 },
        { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }
      );
    }
  }, [currentStep]);

  const generatePersonalizedAssessment = (context: string, progress?: UserProgress): SelfAssessmentTool => {
    const baseQuestions: AssessmentQuestion[] = [
      {
        id: 'open-self-awareness',
        text: 'Jak dobrze rozumiesz swoje mocne strony i jak często je pokazujesz innym?',
        type: 'scale',
        quadrant: 'open',
        options: ['Bardzo rzadko', 'Rzadko', 'Czasami', 'Często', 'Bardzo często']
      },
      {
        id: 'blind-spot-awareness',
        text: 'Jak często prosisz innych o szczery feedback na temat swoich zachowań?',
        type: 'scale',
        quadrant: 'blind',
        options: ['Nigdy', 'Rzadko', 'Czasami', 'Często', 'Bardzo często']
      },
      {
        id: 'hidden-self-sharing',
        text: 'Jak wiele swoich myśli, uczuć i obaw dzielisz z zaufanymi osobami?',
        type: 'scale',
        quadrant: 'hidden',
        options: ['Bardzo mało', 'Mało', 'Umiarkowanie', 'Dużo', 'Bardzo dużo']
      },
      {
        id: 'unknown-exploration',
        text: 'Jak często podejmujesz nowe wyzwania, które mogą odkryć Twoje ukryte talenty?',
        type: 'scale',
        quadrant: 'unknown',
        options: ['Nigdy', 'Rzadko', 'Czasami', 'Często', 'Bardzo często']
      }
    ];

    // Dodatkowe pytania kontekstowe
    const contextualQuestions = getContextualQuestions(context, progress);
    
    return {
      id: 'personalized-johari-assessment',
      title: 'Twoja Kosmiczna Mapa Samoświadomości',
      questions: [...baseQuestions, ...contextualQuestions],
      resultInterpreter: interpretAssessmentResults,
      personalizedInsights: generatePersonalizedInsights(context)
    };
  };

  const getContextualQuestions = (context: string, progress?: UserProgress): AssessmentQuestion[] => {
    const contextual: AssessmentQuestion[] = [];

    // Pytania dla założycieli startupów
    if (progress?.selectedFounderPersona) {
      contextual.push(
        {
          id: 'founder-leadership-style',
          text: 'Jako założyciel, jak radzisz sobie z delegowaniem zadań i ufaniem zespołowi?',
          type: 'scenario',
          quadrant: 'blind',
          options: [
            'Trudno mi jest delegować - wolę robić wszystko sam',
            'Deleguję tylko proste zadania',
            'Deleguję większość zadań, ale sprawdzam każdy krok',
            'Deleguję i ufam zespołowi, ale jestem dostępny wsparcia',
            'Pełnie deleguję i empowuję zespół do samodzielności'
          ]
        },
        {
          id: 'founder-vulnerability',
          text: 'Jak otwarcie dzielisz się swoimi wątpliwościami i słabościami z zespołem?',
          type: 'scale',
          quadrant: 'hidden',
          options: ['Wcale nie dzielę się', 'Bardzo rzadko', 'Czasami', 'Często', 'Bardzo otwarcie']
        }
      );
    }

    // Pytania adaptowane kulturowo
    if (context === 'polska') {
      contextual.push(
        {
          id: 'cultural-communication',
          text: 'Jak radzisz sobie z bezpośrednią komunikacją w polskim kontekście kulturowym?',
          type: 'scenario',
          quadrant: 'open',
          options: [
            'Unikam bezpośredniej komunikacji, nawet gdy jest potrzebna',
            'Używam pośrednich sposobów wyrażania opinii',
            'Staram się być bezpośredni, ale z uwzględnieniem norm kulturowych',
            'Jestem bezpośredni, nawet jeśli to czasem wywołuje napięcia',
            'Adaptuję styl komunikacji do sytuacji i osoby'
          ]
        }
      );
    }

    return contextual;
  };

  const interpretAssessmentResults = (answers: { [key: string]: any }): AssessmentResult => {
    // Obliczanie rozmiarów kwadrantów na podstawie odpowiedzi
    const quadrantScores = {
      open: calculateQuadrantScore(answers, 'open'),
      blind: calculateQuadrantScore(answers, 'blind'),
      hidden: calculateQuadrantScore(answers, 'hidden'),
      unknown: calculateQuadrantScore(answers, 'unknown')
    };

    // Normalizacja do 100%
    const total = Object.values(quadrantScores).reduce((sum, score) => sum + score, 0);
    const quadrantSizes = {
      open: Math.round((quadrantScores.open / total) * 100),
      blind: Math.round((quadrantScores.blind / total) * 100),
      hidden: Math.round((quadrantScores.hidden / total) * 100),
      unknown: Math.round((quadrantScores.unknown / total) * 100)
    };

    // Generowanie insightów
    const insights = generateInsights(quadrantSizes, answers);
    const recommendations = generateRecommendations(quadrantSizes, answers);
    const nextSteps = generateNextSteps(quadrantSizes, answers);

    return {
      quadrantSizes,
      insights,
      recommendations,
      nextSteps
    };
  };

  const calculateQuadrantScore = (answers: { [key: string]: any }, quadrant: string): number => {
    const quadrantQuestions = assessmentTool?.questions.filter(q => q.quadrant === quadrant) || [];
    
    return quadrantQuestions.reduce((score, question) => {
      const answer = answers[question.id];
      if (answer === undefined) return score;
      
      if (question.type === 'scale') {
        // Skala 1-5, gdzie 5 to najwyższy wynik
        return score + (typeof answer === 'number' ? answer : 0);
      } else if (question.type === 'scenario') {
        // Scenario answers: 0-4, where 4 is best
        return score + (typeof answer === 'number' ? answer + 1 : 0);
      }
      
      return score;
    }, 0);
  };

  const generateInsights = (quadrantSizes: { [key: string]: number }, answers: { [key: string]: any }): string[] => {
    const insights: string[] = [];

    // Insight dla strefy otwartej
    if (quadrantSizes.open > 35) {
      insights.push('🌟 Masz dobrze rozwiniętą strefę otwartą - świetnie komunikujesz swoje mocne strony i budujesz zaufanie.');
    } else if (quadrantSizes.open < 20) {
      insights.push('💡 Twoja strefa otwarta jest mniejsza - rozważ częstsze dzielenie się swoimi mocnymi stronami z innymi.');
    }

    // Insight dla strefy ślepej
    if (quadrantSizes.blind > 30) {
      insights.push('🔍 Twoja strefa ślepa jest stosunkowo duża - to świetna okazja do rozwoju poprzez feedback od innych.');
    } else if (quadrantSizes.blind < 15) {
      insights.push('✨ Masz małą strefę ślepą - prawdopodobnie aktywnie zbierasz feedback i jesteś świadomy siebie.');
    }

    // Insight dla strefy ukrytej
    if (quadrantSizes.hidden > 35) {
      insights.push('🔒 Twoja strefa ukryta jest znacząca - rozważ stopniowe otwieranie się przed zaufanymi osobami.');
    } else if (quadrantSizes.hidden < 20) {
      insights.push('🌸 Masz otwartą naturę - prawdopodobnie czujesz się komfortowo dzieląc się swoimi myślami i uczuciami.');
    }

    // Insight dla strefy nieznanej
    if (quadrantSizes.unknown > 30) {
      insights.push('🚀 Masz duży potencjał w strefie nieznanej - czekają na Ciebie niesamowite odkrycia!');
    } else if (quadrantSizes.unknown < 15) {
      insights.push('🎯 Aktywnie eksplorujesz siebie - kontynuuj odkrywanie nowych obszarów swojego potencjału.');
    }

    return insights;
  };

  const generateRecommendations = (quadrantSizes: { [key: string]: number }, answers: { [key: string]: any }): string[] => {
    const recommendations: string[] = [];

    if (quadrantSizes.open < 25) {
      recommendations.push('📝 Praktykuj regularne dzielenie się swoimi sukcesami z zespołem');
      recommendations.push('🎤 Rozważ wystąpienia publiczne lub prowadzenie warsztatów');
    }

    if (quadrantSizes.blind > 25) {
      recommendations.push('👂 Zorganizuj sesję 360° feedbacku z zespołem i mentorami');
      recommendations.push('📹 Nagrywaj swoje prezentacje i analizuj je');
    }

    if (quadrantSizes.hidden > 30) {
      recommendations.push('🤝 Zacznij dzielić się jedną "słabością" z zaufaną osobą tygodniowo');
      recommendations.push('📖 Prowadź dziennik i dziel się wybranymi wpisami z mentorem');
    }

    if (quadrantSizes.unknown > 25) {
      recommendations.push('🎨 Wypróbuj nową aktywność poza swoją strefą komfortu');
      recommendations.push('🧘‍♂️ Rozważ praktyki mindfulness lub medytację');
    }

    return recommendations;
  };

  const generateNextSteps = (quadrantSizes: { [key: string]: number }, answers: { [key: string]: any }): string[] => {
    const nextSteps: string[] = [];

    // Priorytetyzacja na podstawie największych wyzwań
    const sortedQuadrants = Object.entries(quadrantSizes)
      .sort(([,a], [,b]) => b - a)
      .map(([quadrant]) => quadrant);

    if (sortedQuadrants[0] === 'blind') {
      nextSteps.push('🔍 Rozpocznij od eksploracji swojej strefy ślepej przez interaktywne scenariusze');
    } else if (sortedQuadrants[0] === 'hidden') {
      nextSteps.push('🔓 Pracuj nad stopniowym otwieraniem swojej strefy ukrytej');
    } else if (sortedQuadrants[0] === 'unknown') {
      nextSteps.push('🌌 Odkrywaj swój potencjał w strefie nieznanej');
    } else {
      nextSteps.push('🌟 Kontynuuj rozwijanie swojej strefy otwartej');
    }

    nextSteps.push('📊 Śledź swoje postępy w dzienniczku samoświadomości');
    nextSteps.push('🤝 Zaangażuj się w interaktywne ćwiczenia z zespołem');

    return nextSteps;
  };

  const generatePersonalizedInsights = (context: string): string[] => {
    const insights = [
      'Twoja podróż samoświadomości jest unikalna jak odcisk palca',
      'Każdy odkryty kwadrant otwiera nowe możliwości rozwoju',
      'Regularna refleksja kluczem do głębszego zrozumienia siebie'
    ];

    if (context === 'polska') {
      insights.push('W polskim kontekście kulturowym, równowaga między otwartością a dyskrecją jest kluczowa');
    }

    return insights;
  };

  const handleAnswer = (questionId: string, answer: any) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
    
    // Animacja dla odpowiedzi
    gsap.to(`[data-question="${questionId}"]`, {
      scale: 1.02,
      duration: 0.2,
      yoyo: true,
      repeat: 1
    });
  };

  const handleNext = () => {
    if (currentStep < (assessmentTool?.questions.length || 0) - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Zakończenie oceny
      const result = assessmentTool?.resultInterpreter(answers);
      if (result) {
        setIsCompleted(true);
        dataManager.saveAssessmentResult(result);
        onAssessmentComplete(result);
      }
    }
  };

  const handlePrevious = () => {
    setCurrentStep(Math.max(0, currentStep - 1));
  };

  const renderQuestion = (question: AssessmentQuestion, index: number) => {
    const currentAnswer = answers[question.id];
    const isCurrentQuestion = index === currentStep;

    return (
      <div
        key={question.id}
        ref={el => { if (el) questionRefs.current[index] = el; }}
        data-question={question.id}
        className={`transition-all duration-300 ${isCurrentQuestion ? 'block' : 'hidden'}`}
      >
        <div className="bg-gray-800/50 rounded-lg p-6 max-w-2xl mx-auto">
          {/* Header pytania */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-cyan-300 font-semibold">
                Pytanie {index + 1} z {assessmentTool?.questions.length}
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                question.quadrant === 'open' ? 'bg-cyan-500/20 text-cyan-300' :
                question.quadrant === 'blind' ? 'bg-yellow-500/20 text-yellow-300' :
                question.quadrant === 'hidden' ? 'bg-blue-500/20 text-blue-300' :
                'bg-green-500/20 text-green-300'
              }`}>
                {question.quadrant === 'open' ? 'Strefa Otwarta' :
                 question.quadrant === 'blind' ? 'Strefa Ślepa' :
                 question.quadrant === 'hidden' ? 'Strefa Ukryta' : 'Strefa Nieznana'}
              </span>
            </div>
            
            <h3 className="text-xl font-semibold text-white mb-2">
              {question.text}
            </h3>
          </div>

          {/* Opcje odpowiedzi */}
          <div className="space-y-3">
            {question.type === 'scale' && question.options && (
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">Nigdy/Rzadko</span>
                <div className="flex space-x-2">
                  {question.options.map((option, optionIndex) => (
                    <button
                      key={optionIndex}
                      onClick={() => handleAnswer(question.id, optionIndex + 1)}
                      className={`w-12 h-12 rounded-full border-2 transition-all duration-200 ${
                        currentAnswer === optionIndex + 1
                          ? 'bg-cyan-500/30 border-cyan-400'
                          : 'bg-gray-700/50 border-gray-600 hover:border-cyan-400'
                      }`}
                    >
                      {optionIndex + 1}
                    </button>
                  ))}
                </div>
                <span className="text-gray-400 text-sm">Bardzo często</span>
              </div>
            )}

            {question.type === 'multiple-choice' && question.options && (
              <div className="space-y-2">
                {question.options.map((option, optionIndex) => (
                  <button
                    key={optionIndex}
                    onClick={() => handleAnswer(question.id, optionIndex)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all duration-200 ${
                      currentAnswer === optionIndex
                        ? 'bg-cyan-500/30 border-cyan-400'
                        : 'bg-gray-700/50 border-gray-600 hover:border-cyan-400'
                    }`}
                  >
                    <span className="text-cyan-300 font-semibold mr-3">
                      {String.fromCharCode(65 + optionIndex)}.
                    </span>
                    {option}
                  </button>
                ))}
              </div>
            )}

            {question.type === 'scenario' && question.options && (
              <div className="space-y-3">
                {question.options.map((option, optionIndex) => (
                  <button
                    key={optionIndex}
                    onClick={() => handleAnswer(question.id, optionIndex)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all duration-200 ${
                      currentAnswer === optionIndex
                        ? 'bg-cyan-500/30 border-cyan-400'
                        : 'bg-gray-700/50 border-gray-600 hover:border-cyan-400'
                    }`}
                  >
                    <span className="text-cyan-300 font-semibold mr-3">
                      {optionIndex + 1}.
                    </span>
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Przyciski nawigacji */}
          <div className="flex justify-between mt-8">
            <button
              onClick={handlePrevious}
              disabled={index === 0}
              className="px-6 py-2 bg-gray-700/50 hover:bg-gray-600/50 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ← Wstecz
            </button>
            
            <button
              onClick={handleNext}
              disabled={currentAnswer === undefined}
              className="px-6 py-2 bg-cyan-600/50 hover:bg-cyan-500/50 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {index === (assessmentTool?.questions.length || 0) - 1 ? 'Zakończ' : 'Dalej →'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  if (!assessmentTool) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-cyan-300">Ładowanie narzędzia oceny...</div>
      </div>
    );
  }

  if (isCompleted) {
    return (
      <div className="bg-gray-800/50 rounded-lg p-8 max-w-2xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-cyan-300 mb-4">
          🎉 Ocena zakończona!
        </h2>
        <p className="text-gray-300 mb-6">
          Twoja osobista mapa samoświadomości jest gotowa. Czas rozpocząć kosmiczną podróż odkrywania!
        </p>
        <button
          onClick={() => onAssessmentComplete(assessmentTool.resultInterpreter(answers))}
          className="px-8 py-3 bg-cyan-600/50 hover:bg-cyan-500/50 rounded-lg text-cyan-100 font-semibold"
        >
          Zobacz swoje wyniki →
        </button>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="min-h-screen py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-cyan-300 mb-4">
          🚀 {assessmentTool.title}
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Odpowiedz szczerze na poniższe pytania, aby stworzyć swoją spersonalizowaną mapę samoświadomości.
          Twoje odpowiedzi pomogą Ci zrozumieć, które obszary Twojej osobowości wymagają uwagi.
        </p>
      </div>

      {/* Progress bar */}
      <div className="max-w-2xl mx-auto mb-8">
        <div className="bg-gray-700/50 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-cyan-400 to-purple-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${((currentStep + 1) / assessmentTool.questions.length) * 100}%` }}
          />
        </div>
        <p className="text-center text-gray-400 text-sm mt-2">
          Postęp: {currentStep + 1} z {assessmentTool.questions.length}
        </p>
      </div>

      {/* Pytania */}
      {assessmentTool.questions.map((question, index) => renderQuestion(question, index))}
    </div>
  );
};

export { SelfAssessmentModule };