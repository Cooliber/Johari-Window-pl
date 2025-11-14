import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { dataManager } from '../dataManager';
import { FOUNDER_PERSONAS } from '../constants';
import type { FounderPersona, CognitiveBias } from '../types';
import Magnet from './Magnet';
import RotatingText from './RotatingText';

const MultimediaStories: React.FC = () => {
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const storyRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  // Sample multimedia stories data
  const MULTIMEDIA_STORIES = [
    {
      title: "Podróż przez Strefy Samoświadomości",
      animationSequence: [
        {
          type: 'text',
          content: "Witaj w fascynującej podróży przez wszechświat Twojej samoświadomości.",
          duration: 3000
        },
        {
          type: 'svg',
          svg: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="#06b6d4" stroke-width="2"/><path d="M30 50 L45 35 L70 35 L55 50 L70 65 L45 65 Z" fill="#7c3aed"/></svg>`,
          content: "To jest Twoja strefa otwarta - miejsce, gdzie wszystko jest jasne i zrozumiałe."
        },
        {
          type: 'text',
          content: "Ale czy wiesz, co inni widzą w Tobie, a czego Ty nie jesteś świadomy?",
          duration: 2500
        }
      ]
    },
    {
      title: "Tajemnica Ślepej Plamki",
      animationSequence: [
        {
          type: 'text',
          content: "Ślepa plamka to obszar, który inni widzą w Tobie, ale Ty nie.",
          duration: 3000
        },
        {
          type: 'svg',
          svg: `<svg viewBox="0 0 100 100"><rect x="20" y="20" width="60" height="60" fill="none" stroke="#f59e0b" stroke-width="2"/><circle cx="70" cy="30" r="8" fill="#f59e0b"/><text x="50" y="55" text-anchor="middle" fill="#f59e0b" font-size="8">???</text></svg>`,
          content: "To może być nawyk, który Cię ogranicza, albo talent, który nie wykorzystujesz."
        }
      ]
    }
  ];

  const currentStory = MULTIMEDIA_STORIES[currentStoryIndex];
  const currentStep = currentStory?.animationSequence[currentStepIndex];

  // Enhanced animations with morphing SVGs and complex sequences
  useGSAP(() => {
    if (!currentStep) return;

    const tl = gsap.timeline();

    if (currentStep.type === 'text') {
      // Staggered text reveal animation
      tl.fromTo(textRef.current,
        { opacity: 0, y: 30, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'back.out(1.7)' }
      );

      // Add letter-by-letter animation for dramatic effect
      if (textRef.current) {
        const letters = textRef.current.textContent?.split('') || [];
        textRef.current.innerHTML = letters.map(letter =>
          letter === ' ' ? ' ' : `<span class="letter">${letter}</span>`
        ).join('');

        tl.fromTo('.letter',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.05, stagger: 0.02, ease: 'power2.out' },
          '-=0.3'
        );
      }
    } else if (currentStep.type === 'svg' && svgRef.current) {
      // Morphing SVG animation with multiple transformations
      const path = svgRef.current.querySelector('path');
      if (path) {
        tl.fromTo(svgRef.current,
          { scale: 0, rotation: -180 },
          { scale: 1, rotation: 0, duration: 1, ease: 'back.out(1.7)' }
        )
        .fromTo(path,
          { fillOpacity: 0, strokeDasharray: '100%', strokeDashoffset: '100%' },
          { fillOpacity: 1, strokeDashoffset: '0%', duration: 2, ease: 'power2.inOut' },
          '-=0.5'
        )
        .to(svgRef.current,
          { scale: 1.1, duration: 0.3, yoyo: true, repeat: 1, ease: 'power2.inOut' },
          '-=0.5'
        );
      }

      // Animate accompanying text with stagger
      if (textRef.current) {
        const words = textRef.current.textContent?.split(' ') || [];
        textRef.current.innerHTML = words.map(word =>
          `<span class="word">${word}</span>`
        ).join(' ');

        tl.fromTo('.word',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.3, stagger: 0.1, ease: 'power2.out' },
          '-=1'
        );
      }
    }

  }, { dependencies: [currentStep], scope: animationRef });

  const handleNextStep = () => {
    if (currentStepIndex < currentStory.animationSequence.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    } else if (currentStoryIndex < MULTIMEDIA_STORIES.length - 1) {
      setCurrentStoryIndex(currentStoryIndex + 1);
      setCurrentStepIndex(0);
    }
  };

  const handlePrevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    } else if (currentStoryIndex > 0) {
      setCurrentStoryIndex(currentStoryIndex - 1);
      setCurrentStepIndex(MULTIMEDIA_STORIES[currentStoryIndex - 1].animationSequence.length - 1);
    }
  };

  return (
    <section ref={storyRef} className="py-16 bg-gradient-to-br from-gray-900 via-purple-900/20 to-blue-900/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            <RotatingText
              texts={[currentStory?.title || "Multimedia Stories", "Interaktywne Opowieści", "Podróż Wizualna"]}
              className="text-4xl font-bold text-white"
              rotationInterval={4000}
              staggerDuration={0.1}
            />
          </h2>
          <p className="text-gray-300 text-lg">
            Zanurz się w interaktywne historie, które ożywią koncepcje okna Johariego
          </p>
        </div>

        {/* Story Navigation */}
        <div className="flex justify-center mb-8 space-x-4">
          <Magnet padding={50} magnetStrength={1.5}>
            <button
              onClick={handlePrevStep}
              disabled={currentStoryIndex === 0 && currentStepIndex === 0}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 text-white rounded-lg transition-colors"
            >
              ← Poprzedni
            </button>
          </Magnet>

          <div className="flex items-center space-x-2">
            {MULTIMEDIA_STORIES.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentStoryIndex ? 'bg-cyan-400' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>

          <Magnet padding={50} magnetStrength={1.5}>
            <button
              onClick={handleNextStep}
              disabled={currentStoryIndex === MULTIMEDIA_STORIES.length - 1 && currentStepIndex === currentStory.animationSequence.length - 1}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 text-white rounded-lg transition-colors"
            >
              Następny →
            </button>
          </Magnet>
        </div>

        {/* Animation Container */}
        <div ref={animationRef} className="bg-gray-800/50 rounded-xl p-8 border border-gray-700 min-h-[400px] flex items-center justify-center">
          {currentStep?.type === 'text' && (
            <div ref={textRef} className="text-center">
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                {currentStep.content}
              </p>
            </div>
          )}

          {currentStep?.type === 'svg' && (
            <div className="text-center">
              <div className="mb-6">
                <div
                  ref={svgRef}
                  className="inline-block"
                  dangerouslySetInnerHTML={{ __html: currentStep.svg }}
                />
              </div>
              <div ref={textRef} className="text-lg text-gray-300 max-w-2xl mx-auto">
                {currentStep.content}
              </div>
            </div>
          )}
        </div>

        {/* Progress Indicator */}
        <div className="mt-8 text-center">
          <div className="text-gray-400 text-sm">
            Historia {currentStoryIndex + 1} z {MULTIMEDIA_STORIES.length} • Krok {currentStepIndex + 1} z {currentStory.animationSequence.length}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MultimediaStories;