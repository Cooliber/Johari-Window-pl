import React, { useLayoutEffect, useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Header } from './components/Header';
import { JohariWindowDiagram } from './components/JohariWindowDiagram';
import { ExpansionProcess } from './components/ExpansionProcess';
import { UnknownExploration } from './components/UnknownExploration';
import { MovementAndGenes } from './components/MovementAndGenes';
import { CognitiveBiases } from './components/CognitiveBiases';
import { CognitiveBiasesQuiz } from './components/CognitiveBiasesQuiz';
import { MetaphorConclusion } from './components/MetaphorConclusion';
import { Footer } from './components/Footer';
import ProgressTracker from './components/ProgressTracker';
import ReflectionJournal from './components/ReflectionJournal';
import { BiasScenarioModule } from './components/BiasScenarioModule';
import MultimediaStories from './components/MultimediaStories';
import JourneyOnboarding from './components/JourneyOnboarding';
import { dataManager } from './dataManager';

// Nowe komponenty
import { SelfAssessmentModule } from './components/SelfAssessmentModule';
import { PersonalizedJohariWindow } from './components/PersonalizedJohariWindow';
import { CosmicJourneyMapper } from './components/CosmicJourneyMapper';
import { CaseStudiesModule } from './components/CaseStudiesModule';
import { GamificationEngine } from './components/GamificationEngine';
import { CulturalAdaptationModule } from './components/CulturalAdaptationModule';
import { MarkdownViewer } from './components/MarkdownViewer';

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const mainRef = useRef<HTMLElement>(null);
  const [selectedPersona, setSelectedPersona] = useState<string | null>(null);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [currentSection, setCurrentSection] = useState<string>('main');
  const [userProgress, setUserProgress] = useState<any>(null);
  const [assessmentResult, setAssessmentResult] = useState<any>(null);
  const [showMaterials, setShowMaterials] = useState<boolean>(false);

  useEffect(() => {
    const progress = dataManager.getUserProgress();
    setUserProgress(progress);
    if (progress.completedSections.includes('onboarding')) {
      setSelectedPersona(progress.selectedFounderPersona || null);
      setShowOnboarding(false);
    } else {
      setShowOnboarding(true);
    }
  }, []);

  const handlePersonaSelected = (personaId: string) => {
    setSelectedPersona(personaId);
    setShowOnboarding(false);
    dataManager.updateProgress({ selectedFounderPersona: personaId });
  };

  const handleAssessmentComplete = (result: any) => {
    setAssessmentResult(result);
    dataManager.saveAssessmentResult(result);
  };

  const handleCaseComplete = (caseId: string) => {
    const completedChallenges = [...(userProgress?.completedChallenges || []), `case-${caseId}`];
    dataManager.updateProgress({ completedChallenges });
    setUserProgress(prev => prev ? { ...prev, completedChallenges } : null);
  };

  const handleAchievementUnlock = (achievement: any) => {
    console.log('Achievement unlocked:', achievement);
  };

  const handleCulturalChange = (context: string) => {
    dataManager.updateProgress({
      preferences: { ...userProgress?.preferences, culturalContext: context }
    });
    setUserProgress(prev => prev ? {
      ...prev,
      preferences: { ...prev.preferences, culturalContext: context }
    } : null);
  };

  const navigateToSection = (section: string) => {
    setCurrentSection(section);
  };

  const toggleMaterials = () => {
    setShowMaterials(!showMaterials);
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray('section');
      sections.forEach((section: any) => {
        gsap.fromTo(section,
          { autoAlpha: 0, y: 50 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              toggleActions: 'play none none none',
            }
          }
        );
      });
    }, mainRef);
    return () => ctx.revert();
  }, []);

  if (showOnboarding) {
    return <JourneyOnboarding onComplete={() => setShowOnboarding(false)} />;
  }

  // Renderowanie różnych sekcji w zależności od wyboru
  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'assessment':
        return (
          <SelfAssessmentModule
            onAssessmentComplete={handleAssessmentComplete}
            culturalContext={userProgress?.preferences?.culturalContext || 'western'}
          />
        );
      case 'personalized':
        return assessmentResult ? (
          <PersonalizedJohariWindow
            assessmentResult={assessmentResult}
            onQuadrantClick={(quadrant) => console.log('Quadrant clicked:', quadrant)}
            culturalContext={userProgress?.preferences?.culturalContext || 'western'}
            onRetakeAssessment={() => setCurrentSection('assessment')}
          />
        ) : (
          <div className="text-center py-20">
            <h2 className="text-3xl font-bold text-white mb-4">Najpierw wykonaj ocenę</h2>
            <button
              onClick={() => setCurrentSection('assessment')}
              className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 rounded-lg text-white font-semibold"
            >
              Rozpocznij ocenę
            </button>
          </div>
        );
      case 'cosmic':
        return (
          <CosmicJourneyMapper
            userProgress={userProgress}
            assessmentResult={assessmentResult}
            onPlanetSelect={(planetId) => console.log('Planet selected:', planetId)}
          />
        );
      case 'cases':
        return (
          <CaseStudiesModule
            userProgress={userProgress}
            onCaseComplete={handleCaseComplete}
          />
        );
      case 'gamification':
        return (
          <GamificationEngine
            userProgress={userProgress}
            onAchievementUnlock={handleAchievementUnlock}
          />
        );
      case 'cultural':
        return (
          <CulturalAdaptationModule
            userPreferences={userProgress?.preferences || {
              theme: 'cosmic',
              soundEnabled: true,
              notificationsEnabled: true,
              language: 'pl',
              culturalContext: 'western'
            }}
            onCulturalChange={handleCulturalChange}
          />
        );
      case 'materials':
        return (
          <div className="min-h-screen bg-gray-900 text-gray-200 p-8">
            <div className="max-w-6xl mx-auto">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-cyan-300 mb-4">
                  📚 Materiały Edukacyjne
                </h2>
                <p className="text-gray-300 mb-6">
                  Poniżej znajdziesz wszystkie materiały edukacyjne związane z Oknem Johariego i samoświadomością.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-gray-800/50 backdrop-blur-md rounded-lg p-6 border border-gray-600 hover:border-cyan-500 transition-all duration-300">
                  <h3 className="text-xl font-bold text-white mb-3">
                    📖 Wprowadzenie do Okna Johariego
                  </h3>
                  <MarkdownViewer
                    filePath="wiedza-podstawowa/wprowadzenie-do-okna-johari.md"
                    title="Wprowadzenie do Okna Johariego"
                  />
                </div>
                
                <div className="bg-gray-800/50 backdrop-blur-md rounded-lg p-6 border border-gray-600 hover:border-cyan-500 transition-all duration-300">
                  <h3 className="text-xl font-bold text-white mb-3">
                    🔍 Cztery Kwadranty Samoświadomości
                  </h3>
                  <MarkdownViewer
                    filePath="wiedza-podstawowa/cztery-kwadranty-samoświadomości.md"
                    title="Cztery Kwadranty Samoświadomości"
                  />
                </div>
                
                <div className="bg-gray-800/50 backdrop-blur-md rounded-lg p-6 border border-gray-600 hover:border-cyan-500 transition-all duration-300">
                  <h3 className="text-xl font-bold text-white mb-3">
                    🧠 Psychologia Poznawcza - Podstawy
                  </h3>
                  <MarkdownViewer
                    filePath="wiedza-podstawowa/psychologia-poznawcza-podstawy.md"
                    title="Psychologia Poznawcza - Podstawy"
                  />
                </div>
                
                <div className="bg-gray-800/50 backdrop-blur-md rounded-lg p-6 border border-gray-600 hover:border-cyan-500 transition-all duration-300">
                  <h3 className="text-xl font-bold text-white mb-3">
                    🧭 Teoria Umysłu i Relacje Społeczne
                  </h3>
                  <MarkdownViewer
                    filePath="wiedza-podstawowa/teoria-umysłu-i-relacje-społeczne.md"
                    title="Teoria Umysłu i Relacje Społeczne"
                  />
                </div>
                
                <div className="bg-gray-800/50 backdrop-blur-md rounded-lg p-6 border border-gray-600 hover:border-cyan-500 transition-all duration-300">
                  <h3 className="text-xl font-bold text-white mb-3">
                    🎯 Inteligencja Emocjonalna w Biznesie
                  </h3>
                  <MarkdownViewer
                    filePath="wiedza-podstawowa/inteligencja-emocjonalna-w-biznesie.md"
                    title="Inteligencja Emocjonalna w Biznesie"
                  />
                </div>
                
                <div className="bg-gray-800/50 backdrop-blur-md rounded-lg p-6 border border-gray-600 hover:border-cyan-500 transition-all duration-300">
                  <h3 className="text-xl font-bold text-white mb-3">
                    🏆 Fundamenty Transformacji Osobistej
                  </h3>
                  <MarkdownViewer
                    filePath="wiedza-podstawowa/fundamenty-transformacji-osobistej.md"
                    title="Fundamenty Transformacji Osobistej"
                  />
                </div>
                
                <div className="bg-gray-800/50 backdrop-blur-md rounded-lg p-6 border border-gray-600 hover:border-cyan-500 transition-all duration-300">
                  <h3 className="text-xl font-bold text-white mb-3">
                    🗺️ Mapa Drogowa Samorozwoju
                  </h3>
                  <MarkdownViewer
                    filePath="wiedza-podstawowa/mapa-drogowa-samorozwoju.md"
                    title="Mapa Drogowa Samorozwoju"
                  />
                </div>
                
                <div className="bg-gray-800/50 backdrop-blur-md rounded-lg p-6 border border-gray-600 hover:border-cyan-500 transition-all duration-300">
                  <h3 className="text-xl font-bold text-white mb-3">
                    🌌 Ewolucja Świadomości w Czasach Kosmicznych
                  </h3>
                  <MarkdownViewer
                    filePath="wiedza-podstawowa/ewolucja-świadomości-w-czasach-kosmicznych.md"
                    title="Ewolucja Świadomości w Czasach Kosmicznych"
                  />
                </div>
              </div>
              
              <div className="mt-8 text-center">
                <button
                  onClick={() => setCurrentSection('main')}
                  className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 rounded-lg text-white font-semibold"
                >
                  ← Powrót do Głównej
                </button>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <>
            <Header />
            <ProgressTracker />
            <JohariWindowDiagram />
            <ExpansionProcess />
            <UnknownExploration />
            <MovementAndGenes />
            <CognitiveBiases />
            <MultimediaStories />
            <BiasScenarioModule />
            <CognitiveBiasesQuiz />
            <ReflectionJournal />
            <MetaphorConclusion />
            <Footer />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 overflow-hidden relative">
      <div className="absolute inset-0 z-0 opacity-20">
        {/* Background stars */}
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white rounded-full animate-ping"></div>
        <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-cyan-400 rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/3 w-0.5 h-0.5 bg-white rounded-full"></div>
        <div className="absolute top-1/3 right-1/3 w-0.5 h-0.5 bg-purple-400 rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/3 left-1/2 w-1 h-1 bg-white rounded-full"></div>
         <div className="absolute top-20 right-10 w-0.5 h-0.5 bg-cyan-300 rounded-full animate-pulse delay-500"></div>
        <div className="absolute bottom-20 left-10 w-0.5 h-0.5 bg-purple-300 rounded-full animate-pulse delay-1000"></div>
      </div>
      
      {/* Nawigacja między sekcjami */}
      <nav className="sticky top-0 z-20 bg-gray-800/90 backdrop-blur-md border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-bold text-cyan-300">Okno Johariego</h1>
              <div className="hidden md:flex space-x-2">
                <button
                  onClick={() => setCurrentSection('main')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentSection === 'main'
                      ? 'bg-gray-700 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  Główna
                </button>
                <button
                  onClick={() => setCurrentSection('assessment')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentSection === 'assessment'
                      ? 'bg-gray-700 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  Ocena
                </button>
                <button
                  onClick={() => setCurrentSection('personalized')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentSection === 'personalized'
                      ? 'bg-gray-700 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  Personalizacja
                </button>
                <button
                  onClick={() => setCurrentSection('cosmic')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentSection === 'cosmic'
                      ? 'bg-gray-700 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  Podróż Kosmiczna
                </button>
                <button
                  onClick={() => setCurrentSection('cases')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentSection === 'cases'
                      ? 'bg-gray-700 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  Studia Przypadków
                </button>
                <button
                  onClick={() => setCurrentSection('gamification')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentSection === 'gamification'
                      ? 'bg-gray-700 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  Osiągnięcia
                </button>
                <button
                  onClick={() => setCurrentSection('cultural')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentSection === 'cultural'
                      ? 'bg-gray-700 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  Adaptacje
                </button>
                <button
                  onClick={toggleMaterials}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    showMaterials
                      ? 'bg-purple-700 text-white'
                      : 'text-gray-300 hover:bg-purple-700 hover:text-white'
                  }`}
                >
                  Materiały
                </button>
              </div>
            </div>
            
            {/* Mobilne menu */}
            <div className="md:hidden">
              <select
                value={currentSection}
                onChange={(e) => setCurrentSection(e.target.value)}
                className="bg-gray-700 text-white px-3 py-2 rounded-md text-sm"
              >
                <option value="main">Główna</option>
                <option value="assessment">Ocena</option>
                <option value="personalized">Personalizacja</option>
                <option value="cosmic">Podróż Kosmiczna</option>
                <option value="cases">Studia Przypadków</option>
                <option value="gamification">Osiągnięcia</option>
                <option value="cultural">Adaptacje</option>
              </select>
            </div>
          </div>
        </div>
      </nav>
      
      <main ref={mainRef} className="relative z-10">
        {renderCurrentSection()}
      </main>
    </div>
  );
};

export default App;