import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { dataManager } from '../dataManager';
import { Reflection, Quadrant, FounderPersona } from '../types';
import { QUADRANT_DATA, FOUNDER_PERSONAS } from '../constants';
import ReactMarkdown from 'react-markdown';
import BlurText from './BlurText';
const ReflectionJournal: React.FC = () => {
  const [reflections, setReflections] = useState<Reflection[]>([]);
  const [selectedQuadrant, setSelectedQuadrant] = useState<Quadrant | null>(null);
  const [newReflection, setNewReflection] = useState('');
  const [showSelfOwnership, setShowSelfOwnership] = useState(false);
  const [selfOwnershipContent, setSelfOwnershipContent] = useState<string | null>(null);
  const [isWriting, setIsWriting] = useState(false);
  const journalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const userReflections = dataManager.getReflections();
    setReflections(userReflections);
  }, []);

  const handleQuadrantSelect = (quadrant: Quadrant) => {
    setSelectedQuadrant(quadrant);
    // Load self-ownership content for the quadrant
    const content = `# ${quadrant.title}\n\n${quadrant.description}\n\n**Kluczowe pytania do refleksji:**\n- Co wiem o sobie w tym obszarze?\n- Czego inni mogą wiedzieć o mnie?\n- Jak mogę lepiej poznać siebie w tej strefie?`;
    setSelfOwnershipContent(content);
    setShowSelfOwnership(true);
  };

  const handleSaveReflection = () => {
    if (!selectedQuadrant || !newReflection.trim()) return;

    const reflection: Omit<Reflection, 'id' | 'timestamp'> = {
      quadrant: selectedQuadrant.title,
      content: newReflection,
    };

    dataManager.addReflection(reflection);
    setReflections(prev => [...prev, {
      ...reflection,
      id: `reflection_${Date.now()}`,
      timestamp: new Date()
    }]);
    setNewReflection('');
    setIsWriting(false);
  };

  // Enhanced animations for content reveals and expansions
  useGSAP(() => {
    // Animate self-ownership content reveal
    if (showSelfOwnership && selfOwnershipContent) {
      gsap.fromTo('.self-ownership-content',
        { opacity: 0, y: 30, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'back.out(1.5)' }
      );

      // Animate markdown content with staggered reveals
      gsap.fromTo('.self-ownership-content p, .self-ownership-content h1, .self-ownership-content h2, .self-ownership-content h3',
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.4, stagger: 0.1, delay: 0.3 }
      );
    }

    // Animate form expansion when writing mode is activated
    gsap.fromTo('.writing-form',
      { opacity: 0, height: 0, paddingTop: 0, paddingBottom: 0 },
      {
        opacity: 1,
        height: 'auto',
        paddingTop: 24,
        paddingBottom: 24,
        duration: 0.5,
        ease: 'power2.out'
      }
    );

  }, { dependencies: [showSelfOwnership, selfOwnershipContent, isWriting], scope: journalRef });

  return (
    <section ref={journalRef} className="py-16 bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            <BlurText
              text="Dziennik Refleksji Kosmicznej"
              delay={100}
              className="text-4xl font-bold text-white"
              animateBy="words"
              direction="top"
            />
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Eksploruj swoje strefy samoświadomości poprzez pisanie i refleksję
          </p>
        </div>

        {/* Quadrant Selection with RotatingText */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {QUADRANT_DATA.map((quadrant, index) => (
            <div
              key={quadrant.title}
              onClick={() => handleQuadrantSelect(quadrant)}
              className={`cursor-pointer p-6 rounded-xl border-2 transition-all duration-300 hover:scale-105 ${
                selectedQuadrant?.title === quadrant.title
                  ? 'border-cyan-400 bg-cyan-900/30'
                  : 'border-gray-600 bg-gray-800/50 hover:border-cyan-500/50'
              }`}
            >
              <div className="text-center">
                <div className="text-3xl mb-3">{quadrant.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  <RotatingText
                    texts={[quadrant.title, quadrant.known]}
                    className="text-xl font-semibold text-white"
                    rotationInterval={3000}
                    staggerDuration={0.1}
                  />
                </h3>
                <p className="text-gray-400 text-sm">{quadrant.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Self-Ownership Content Reveal */}
        {showSelfOwnership && selfOwnershipContent && (
          <div className="self-ownership-content bg-gray-800/50 rounded-xl p-8 mb-8 border border-gray-700">
            <div className="prose prose-invert max-w-none">
              <ReactMarkdown>
                {selfOwnershipContent}
              </ReactMarkdown>
            </div>
          </div>
        )}

        {/* Writing Interface */}
        {selectedQuadrant && (
          <div className="bg-gray-800/50 rounded-xl p-8 border border-gray-700">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-semibold text-white">
                Refleksja nad {selectedQuadrant.title}
              </h3>
              <button
                onClick={() => setIsWriting(!isWriting)}
                className="px-6 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg transition-colors"
              >
                {isWriting ? 'Anuluj' : 'Napisz Refleksję'}
              </button>
            </div>

            {isWriting && (
              <div className="writing-form">
                <textarea
                  value={newReflection}
                  onChange={(e) => setNewReflection(e.target.value)}
                  placeholder="Napisz swoją refleksję..."
                  className="w-full h-32 p-4 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-cyan-500 focus:outline-none resize-none"
                />
                <div className="flex justify-end mt-4">
                  <button
                    onClick={handleSaveReflection}
                    disabled={!newReflection.trim()}
                    className="px-6 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white rounded-lg transition-colors"
                  >
                    Zapisz
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Previous Reflections */}
        <div className="mt-12">
          <h3 className="text-2xl font-semibold text-white mb-6">Poprzednie Refleksje</h3>
          <div className="space-y-4">
            {reflections.map((reflection) => (
              <div key={reflection.id} className="bg-gray-800/50 rounded-lg p-6 border border-gray-700">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-cyan-400 font-medium">{reflection.quadrant}</span>
                  <span className="text-gray-400 text-sm">
                    {reflection.timestamp.toLocaleDateString('pl-PL')}
                  </span>
                </div>
                <p className="text-gray-300">{reflection.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReflectionJournal;
import RotatingText from './RotatingText';