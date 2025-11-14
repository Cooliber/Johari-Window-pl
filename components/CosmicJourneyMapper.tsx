import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import type { CosmicPlanet, Challenge, UserProgress, AssessmentResult } from '../types';
import { dataManager } from '../dataManager';

interface CosmicJourneyMapperProps {
  userProgress: UserProgress;
  assessmentResult: AssessmentResult;
  onPlanetSelect: (planetId: string) => void;
}

const CosmicJourneyMapper: React.FC<CosmicJourneyMapperProps> = ({
  userProgress,
  assessmentResult,
  onPlanetSelect
}) => {
  const [selectedPlanet, setSelectedPlanet] = useState<string | null>(null);
  const [hoveredPlanet, setHoveredPlanet] = useState<string | null>(null);
  const [unlockedPlanets, setUnlockedPlanets] = useState<Set<string>>(new Set(['open']));
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Generowanie planet na podstawie wyników oceny
  useEffect(() => {
    const planets = generateCosmicPlanets(assessmentResult);
    setUnlockedPlanets(new Set(['open'])); // Zawsze odblokowana strefa otwarta
  }, [assessmentResult]);

  // Animacje GSAP dla wejścia i interakcji
  useGSAP(() => {
    if (svgRef.current) {
      // Animacja tła kosmicznego
      const stars = gsap.utils.toArray('.star');
      gsap.fromTo(stars,
        { opacity: 0, scale: 0 },
        { 
          opacity: 1, 
          scale: 1, 
          duration: 2,
          stagger: 0.1,
          ease: 'power2.out'
        }
      );

      // Animacja orbit
      const orbits = gsap.utils.toArray('.orbit');
      gsap.fromTo(orbits,
        { 
          rotation: 0,
          opacity: 0
        },
        { 
          rotation: 360,
          opacity: 0.3,
          duration: 20 + Math.random() * 10,
          repeat: -1,
          ease: 'none'
        }
      );
    }
  }, []);

  const generateCosmicPlanets = (result: AssessmentResult): CosmicPlanet[] => {
    const basePlanets: CosmicPlanet[] = [
      {
        id: 'open',
        name: 'Planeta Otwartości',
        quadrant: 'open',
        description: 'Twoje mocne strony i otwarta komunikacja z innymi',
        unlocked: true,
        position: { x: 150, y: 200 },
        size: 60 + result.quadrantSizes.open * 0.4,
        color: '#06b6d4',
        challenges: [
          {
            id: 'open-share',
            title: 'Dziel się sukcesami',
            description: 'Podziel się swoimi ostatnimi sukcesami z zespołem',
            type: 'reflection',
            completed: false,
            reward: 'Odblokowano ćwiczenia komunikacji'
          },
          {
            id: 'open-present',
            title: 'Prezentacja publiczna',
            description: 'Przygotuj krótką prezentację na temat swoich mocnych stron',
            type: 'scenario',
            completed: false,
            reward: 'Odblokowano narzędzia prezentacji'
          }
        ]
      },
      {
        id: 'blind',
        name: 'Planeta Ślepego Punktu',
        quadrant: 'blind',
        description: 'To, co inni widzą w Tobie, ale Ty nie',
        unlocked: result.quadrantSizes.blind > 20,
        position: { x: 400, y: 150 },
        size: 50 + result.quadrantSizes.blind * 0.5,
        color: '#eab308',
        challenges: [
          {
            id: 'blind-feedback',
            title: 'Feedback 360°',
            description: 'Zorganizuj sesję feedbacku od zespołu i mentorów',
            type: 'scenario',
            completed: false,
            reward: 'Odblokowano lustro samoświadomości'
          },
          {
            id: 'blind-observation',
            title: 'Obserwacja siebie',
            description: 'Nagraj swoje spotkania i analizuj język ciała',
            type: 'reflection',
            completed: false,
            reward: 'Odblokowano analizę behawioralną'
          }
        ]
      },
      {
        id: 'hidden',
        name: 'Planeta Ukrytych Sekretów',
        quadrant: 'hidden',
        description: 'Twoje prywatne myśli i uczucia',
        unlocked: result.quadrantSizes.hidden > 25,
        position: { x: 250, y: 350 },
        size: 55 + result.quadrantSizes.hidden * 0.45,
        color: '#3b82f6',
        challenges: [
          {
            id: 'hidden-trust',
            title: 'Budowanie zaufania',
            description: 'Podziel się jedną osobistą historią z zaufaną osobą',
            type: 'scenario',
            completed: false,
            reward: 'Odblokowano ćwiczenia zaufania'
          },
          {
            id: 'hidden-vulnerability',
            title: 'Pokazanie słabości',
            description: 'Opisz sytuację, w której pokazałeś swoją słabość',
            type: 'reflection',
            completed: false,
            reward: 'Odblokowano siłę autentyczności'
          }
        ]
      },
      {
        id: 'unknown',
        name: 'Planeta Nieznanego Potencjału',
        quadrant: 'unknown',
        description: 'Twój ukryty potencjał i możliwości',
        unlocked: result.quadrantSizes.unknown > 30,
        position: { x: 500, y: 300 },
        size: 45 + result.quadrantSizes.unknown * 0.6,
        color: '#10b981',
        challenges: [
          {
            id: 'unknown-experiment',
            title: 'Eksperymentowanie',
            description: 'Spróbuj zupełnie nową aktywność poza swoją strefą komfortu',
            type: 'scenario',
            completed: false,
            reward: 'Odblokowano laboratorium potencjału'
          },
          {
            id: 'unknown-meditation',
            title: 'Medytacja odkrywcza',
            description: 'Praktykuj 10-minutową medytację z intencją odkrywania',
            type: 'reflection',
            completed: false,
            reward: 'Odblokowano ścieżkę intuicji'
          }
        ]
      }
    ];

    return basePlanets;
  };

  const handlePlanetClick = (planet: CosmicPlanet) => {
    if (!planet.unlocked) {
      // Pokaż informację o wymaganiach
      gsap.to(`.planet-${planet.id}`, {
        scale: 1.1,
        duration: 0.2,
        yoyo: true,
        repeat: 2
      });
      return;
    }

    setSelectedPlanet(planet.id);
    onPlanetSelect(planet.id);
    
    // Animacja podróży do planety
    gsap.to(`.journey-path`, {
      strokeDashoffset: 0,
      duration: 2,
      ease: 'power2.inOut'
    });
  };

  const handleChallengeComplete = (planetId: string, challengeId: string) => {
    // Aktualizacja stanu wyzwania
    const progress = dataManager.getUserProgress();
    const completedChallenges = progress.completedChallenges || [];
    
    if (!completedChallenges.includes(`${planetId}-${challengeId}`)) {
      completedChallenges.push(`${planetId}-${challengeId}`);
      dataManager.updateProgress({ completedChallenges });
      
      // Animacja ukończenia wyzwania
      gsap.to(`.challenge-${challengeId}`, {
        scale: 1.2,
        backgroundColor: '#10b981',
        duration: 0.3,
        yoyo: true,
        repeat: 1
      });
    }
  };

  const renderPlanet = (planet: CosmicPlanet) => {
    const isUnlocked = unlockedPlanets.has(planet.id);
    const isSelected = selectedPlanet === planet.id;
    const isHovered = hoveredPlanet === planet.id;

    return (
      <g className="cursor-pointer">
        {/* Ścieżka podróży */}
        {isUnlocked && (
          <path
            className="journey-path"
            d={`M 400 250 Q ${(planet.position.x - 400) / 2} ${(planet.position.y - 250) / 2} T ${planet.position.x} ${planet.position.y}`}
            stroke="url(#gradient-path)"
            strokeWidth="2"
            fill="none"
            strokeDasharray="5,5"
            strokeDashoffset="100"
            opacity="0.3"
          />
        )}

        {/* Orbita planety */}
        {isUnlocked ? (
          <circle
            cx={planet.position.x}
            cy={planet.position.y}
            r={planet.size + 20}
            fill="none"
            stroke={planet.color}
            strokeWidth="1"
            opacity="0.2"
            className="orbit"
          />
        ) : (
          <circle
            cx={planet.position.x}
            cy={planet.position.y}
            r={planet.size + 20}
            fill="none"
            stroke="#666"
            strokeWidth="1"
            strokeDasharray="5,5"
            opacity="0.3"
          />
        )}

        {/* Planeta */}
        <g
          className={`planet-${planet.id} transition-all duration-300`}
          onClick={() => handlePlanetClick(planet)}
          onMouseEnter={() => setHoveredPlanet(planet.id)}
          onMouseLeave={() => setHoveredPlanet(null)}
          transform={`translate(${planet.position.x}, ${planet.position.y})`}
        >
          {/* Cień planety */}
          <circle
            r={planet.size}
            fill={isUnlocked ? planet.color : '#666'}
            stroke={isSelected ? '#fff' : isHovered ? planet.color : '#999'}
            strokeWidth={isSelected ? 3 : 2}
            className="transition-all duration-200"
            style={{
              filter: isUnlocked ? 'drop-shadow(0 0 10px rgba(0,0,0,0.3))' : 'none'
            }}
          />
          
          {/* Ikona planety */}
          <text
            textAnchor="middle"
            dy=".3em"
            fill={isUnlocked ? '#fff' : '#999'}
            fontSize={planet.size * 0.4}
            className="pointer-events-none select-none"
          >
            {planet.quadrant === 'open' ? '👁️' :
             planet.quadrant === 'blind' ? '🔍' :
             planet.quadrant === 'hidden' ? '🔒' : '❓'}
          </text>

          {/* Nazwa planety */}
          {isUnlocked && (
            <text
              textAnchor="middle"
              dy={planet.size + 20}
              fill="#fff"
              fontSize="12"
              className="pointer-events-none select-none font-semibold"
            >
              {planet.name}
            </text>
          )}

          {/* Wskaźnik wyzwań */}
          {isUnlocked && (
            <circle
              r="8"
              fill="#10b981"
              stroke="#fff"
              strokeWidth="2"
              cy={-planet.size - 10}
              className="animate-pulse"
            >
              <text
                textAnchor="middle"
                dy=".3em"
                fill="#fff"
                fontSize="10"
                fontWeight="bold"
              >
                !
              </text>
            </circle>
          )}
        </g>

        {/* Opis planety po najechaniu */}
        {isHovered && (
          <g transform={`translate(${planet.position.x}, ${planet.position.y + planet.size + 40})`}>
            <rect
              x="-60"
              y="0"
              width="120"
              height="60"
              rx="8"
              fill="#1a1a2a"
              stroke={planet.color}
              strokeWidth="2"
            />
            <text
              textAnchor="middle"
              x="0"
              y="20"
              fill="#fff"
              fontSize="12"
              fontWeight="bold"
            >
              {planet.name}
            </text>
            <text
              textAnchor="middle"
              x="0"
              y="35"
              fill="#ccc"
              fontSize="10"
            >
              {planet.description}
            </text>
          </g>
        )}
      </g>
    );
  };

  const renderChallengesPanel = (planet: CosmicPlanet) => {
    const isUnlocked = unlockedPlanets.has(planet.id);

    if (!isUnlocked) return null;

    return (
      <div className="bg-gray-800/50 rounded-lg p-6 max-w-md">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center">
          <span className="mr-2">{planet.quadrant === 'open' ? '👁️' :
               planet.quadrant === 'blind' ? '🔍' :
               planet.quadrant === 'hidden' ? '🔒' : '❓'}</span>
          {planet.name}
        </h3>
        
        <div className="space-y-3">
          {planet.challenges.map((challenge) => (
            <div
              key={challenge.id}
              className={`challenge-${challenge.id} bg-gray-700/50 rounded-lg p-4 border border-gray-600 transition-all duration-200`}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-white font-semibold">{challenge.title}</h4>
                <div className="w-6 h-6 rounded-full bg-gray-600 border-2 border-gray-500 flex items-center justify-center">
                  <span className="text-gray-400 text-sm">
                    {challenge.type === 'reflection' ? '📝' :
                     challenge.type === 'scenario' ? '🎭' : '🎯'}
                  </span>
                </div>
              </div>
              
              <p className="text-gray-300 text-sm mb-3">{challenge.description}</p>
              
              <button
                onClick={() => handleChallengeComplete(planet.id, challenge.id)}
                className="w-full px-4 py-2 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 rounded-lg text-white font-semibold transition-all duration-200"
              >
                Rozpocznij wyzwanie
              </button>
              
              <p className="text-xs text-cyan-300 mt-2">
                🎁 Nagroda: {challenge.reward}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900">
      {/* Header */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-cyan-300 mb-4">
          🌌 Kosmiczna Mapa Podróży
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Twoja osobista podróż przez galaktyki samoświadomości. Kliknij na planety, aby odkrywać nowe obszary siebie.
        </p>
      </div>

      {/* Mapa kosmiczna */}
      <div className="relative max-w-6xl mx-auto">
        <svg
          ref={svgRef}
          width="600"
          height="500"
          viewBox="0 0 600 500"
          className="w-full h-auto"
        >
          {/* Definicje gradientów */}
          <defs>
            <linearGradient id="gradient-path" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.6" />
            </linearGradient>
            <radialGradient id="gradient-stars">
              <stop offset="0%" stopColor="#fff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Tło z gwiazdami */}
          {Array.from({ length: 50 }).map((_, i) => (
            <circle
              key={i}
              className="star"
              cx={Math.random() * 600}
              cy={Math.random() * 500}
              r={Math.random() * 2 + 0.5}
              fill="url(#gradient-stars)"
              opacity={Math.random() * 0.8 + 0.2}
            />
          ))}

          {/* Planety */}
          {generateCosmicPlanets(assessmentResult).map(renderPlanet)}

          {/* Centralne słońce */}
          <circle
            cx="300"
            cy="250"
            r="30"
            fill="#fbbf24"
            opacity="0.8"
            className="animate-pulse"
          />
          <circle
            cx="300"
            cy="250"
            r="25"
            fill="#f59e0b"
          />
        </svg>
      </div>

      {/* Panel wyzwań */}
      {selectedPlanet && (
        <div className="fixed bottom-8 right-8 w-80 max-w-sm bg-gray-800/90 rounded-lg shadow-2xl border border-gray-600 p-4 transform transition-all duration-300">
          <button
            onClick={() => setSelectedPlanet(null)}
            className="absolute top-2 right-2 text-gray-400 hover:text-white"
          >
            ✕
          </button>
          {renderChallengesPanel(generateCosmicPlanets(assessmentResult).find(p => p.id === selectedPlanet)!)}
        </div>
      )}

      {/* Legenda */}
      <div className="fixed bottom-8 left-8 bg-gray-800/90 rounded-lg shadow-2xl border border-gray-600 p-4 max-w-xs">
        <h3 className="text-white font-semibold mb-3">Legenda</h3>
        <div className="space-y-2 text-sm">
          <div className="flex items-center">
            <div className="w-4 h-4 rounded-full bg-cyan-500 mr-2"></div>
            <span className="text-gray-300">Strefa Otwarta</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 rounded-full bg-yellow-500 mr-2"></div>
            <span className="text-gray-300">Strefa Ślepa</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 rounded-full bg-blue-500 mr-2"></div>
            <span className="text-gray-300">Strefa Ukryta</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 rounded-full bg-green-500 mr-2"></div>
            <span className="text-gray-300">Strefa Nieznana</span>
          </div>
        </div>
      </div>

      {/* Statystyki postępu */}
      <div className="fixed top-8 right-8 bg-gray-800/90 rounded-lg shadow-2xl border border-gray-600 p-4 max-w-xs">
        <h3 className="text-white font-semibold mb-3">Twój Postęp</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">Odblokowane planety:</span>
            <span className="text-cyan-300">{unlockedPlanets.size}/4</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Ukończone wyzwania:</span>
            <span className="text-green-300">
              {userProgress.completedChallenges?.length || 0}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export { CosmicJourneyMapper };