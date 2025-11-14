import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { dataManager } from '../dataManager';
import { FOUNDER_PERSONAS } from '../constants';
import type { FounderPersona } from '../types';
import Aurora from './Aurora';
import SpotlightCard from './SpotlightCard';

interface JourneyOnboardingProps {
  onComplete?: () => void;
}

const JourneyOnboarding: React.FC<JourneyOnboardingProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedPersona, setSelectedPersona] = useState<FounderPersona | null>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);
  const planetsRef = useRef<HTMLDivElement>(null);
  const auroraRef = useRef<HTMLDivElement>(null);

  const onboardingSteps = [
    {
      title: "Witaj w Kosmicznej Podróży",
      description: "Odkryj tajniki okna Johariego w fascynującej podróży przez wszechświat samoświadomości.",
      icon: "🚀"
    },
    {
      title: "Poznaj Swoje Strefy",
      description: "Naucz się rozpoznawać cztery fundamentalne strefy: Otwartą, Ślepą Plamkę, Ukrytą i Nieznaną.",
      icon: "🔭"
    },
    {
      title: "Wybierz Swoją Osobowość Założyciela",
      description: "Odkryj, który typ założyciela najbardziej do Ciebie pasuje i jak to wpływa na Twoją samoświadomość.",
      icon: "👤"
    },
    {
      title: "Rozpocznij Eksplorację",
      description: "Zanurz się w interaktywne scenariusze, quizy i narzędzia rozwoju osobistego.",
      icon: "⭐"
    }
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Animate cosmic elements
    if (starsRef.current) {
      gsap.to('.cosmic-element', {
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: 'none'
      });
    }

    // Aurora animation
    if (auroraRef.current) {
      gsap.fromTo(auroraRef.current,
        { opacity: 0 },
        { opacity: 0.3, duration: 3, ease: 'power2.out' }
      );
    }
  }, []);

  useGSAP(() => {
    // Step transition animations
    gsap.fromTo('.step-content',
      { opacity: 0, y: 50, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'back.out(1.7)' }
    );

    // Spotlight effect on step cards
    gsap.fromTo('.step-card',
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 0.6, stagger: 0.1, delay: 0.3 }
    );
  }, { dependencies: [currentStep] });

  const handleNextStep = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handlePersonaSelect = (persona: FounderPersona) => {
    setSelectedPersona(persona);
    dataManager.updateProgress({ selectedFounderPersona: persona.id });
  };

  const handleCompleteOnboarding = () => {
    dataManager.markSectionComplete('journey-onboarding');
    if (onComplete) onComplete();
  };

  return (
    <div ref={backgroundRef} className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/20 flex flex-col relative overflow-hidden">
      {/* Aurora Background */}
      <div ref={auroraRef} className="absolute inset-0 pointer-events-none">
        <Aurora
          colorStops={['#1e1b4b', '#7c3aed', '#06b6d4']}
          amplitude={1.2}
          blend={0.7}
          speed={0.5}
        />
      </div>

      {/* Cosmic Background Elements */}
      <div ref={starsRef} className="absolute inset-0 pointer-events-none">
        <div className="cosmic-element absolute top-20 left-10 text-yellow-300 text-2xl">⭐</div>
        <div className="cosmic-element absolute top-40 right-20 text-blue-300 text-xl">✨</div>
        <div className="cosmic-element absolute bottom-40 left-20 text-purple-300 text-lg">🌟</div>
        <div className="cosmic-element absolute top-60 left-1/2 text-cyan-300 text-xl">💫</div>
      </div>

      <div ref={planetsRef} className="absolute inset-0 pointer-events-none">
        <div className="cosmic-element absolute top-32 right-10 text-orange-400 text-3xl">🪐</div>
        <div className="cosmic-element absolute bottom-60 right-40 text-green-400 text-2xl">🌍</div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-16">
        {/* Progress Indicator */}
        <div className="mb-8 flex space-x-2">
          {onboardingSteps.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full transition-colors ${
                index <= currentStep ? 'bg-cyan-400' : 'bg-gray-600'
              }`}
            />
          ))}
        </div>

        {/* Current Step Content */}
        <div className="step-content max-w-4xl mx-auto text-center">
          <div className="text-6xl mb-6">{onboardingSteps[currentStep].icon}</div>
          <h1 className="text-4xl font-bold text-white mb-4">
            {onboardingSteps[currentStep].title}
          </h1>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            {onboardingSteps[currentStep].description}
          </p>
        </div>

        {/* Step-specific content */}
        {currentStep === 2 && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl">
            {FOUNDER_PERSONAS.map((persona, index) => (
              <SpotlightCard
                key={persona.id}
                className={`step-card cursor-pointer transition-all duration-300 hover:scale-105 ${
                  selectedPersona?.id === persona.id
                    ? 'ring-2 ring-cyan-400'
                    : ''
                }`}
                spotlightColor="rgba(6, 182, 212, 0.3)"
                onClick={() => handlePersonaSelect(persona)}
              >
                <div className="text-center">
                  <div className="text-4xl mb-4">{persona.icon}</div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {persona.name}
                  </h3>
                  <p className="text-gray-300 text-sm">
                    {persona.description}
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        )}

        {/* Navigation */}
        <div className="mt-12 flex space-x-4">
          {currentStep > 0 && (
            <button
              onClick={handlePrevStep}
              className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
            >
              ← Wstecz
            </button>
          )}

          {currentStep < onboardingSteps.length - 1 ? (
            <button
              onClick={handleNextStep}
              className="px-6 py-3 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg transition-colors"
            >
              Dalej →
            </button>
          ) : (
            <button
              onClick={handleCompleteOnboarding}
              className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
            >
              Rozpocznij Podróż! 🚀
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default JourneyOnboarding;