import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import type { GamificationElement, UserProgress, Milestone } from '../types';
import { dataManager } from '../dataManager';

interface GamificationEngineProps {
  userProgress: UserProgress;
  onAchievementUnlock: (achievement: GamificationElement) => void;
}

const GamificationEngine: React.FC<GamificationEngineProps> = ({
  userProgress,
  onAchievementUnlock
}) => {
  const [unlockedAchievements, setUnlockedAchievements] = useState<Set<string>>(new Set());
  const [showAchievementPopup, setShowAchievementPopup] = useState<GamificationElement | null>(null);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [experiencePoints, setExperiencePoints] = useState(0);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  // Generowanie elementów grywalizacji
  const generateGamificationElements = (): GamificationElement[] => [
    // Osiągnięcia podstawowe
    {
      id: 'first_discovery',
      type: 'achievement',
      title: 'Odkrywca',
      description: 'Odkryłeś swoją pierwszą strefę Okna Johariego',
      icon: '🔍',
      unlocked: false,
      rarity: 'common'
    },
    {
      id: 'blind_spot_master',
      type: 'achievement',
      title: 'Mistrz Ślepych Punktów',
      description: 'Zidentyfikowałeś 5 swoich ślepych punktów',
      icon: '👁️',
      unlocked: false,
      rarity: 'rare'
    },
    {
      id: 'feedback_collector',
      type: 'achievement',
      title: 'Kolekcjoner Feedbacku',
      description: 'Otrzymałeś feedback od 10 różnych osób',
      icon: '💬',
      unlocked: false,
      rarity: 'rare'
    },
    {
      id: 'vulnerability_explorer',
      type: 'achievement',
      title: 'Odkrywca Wrażliwości',
      description: 'Podzieliłeś się 3 ukrytymi aspektami siebie',
      icon: '🔓',
      unlocked: false,
      rarity: 'epic'
    },
    {
      id: 'unknown_adventurer',
      type: 'achievement',
      title: 'Podróżnik Nieznanego',
      description: 'Wypróbowałeś 5 nowych aktywności poza strefą komfortu',
      icon: '🚀',
      unlocked: false,
      rarity: 'epic'
    },
    
    // Odznaki specjalistyczne
    {
      id: 'johari_master',
      type: 'badge',
      title: 'Mistrz Johariego',
      description: 'Ukończyłeś wszystkie moduły Okna Johariego',
      icon: '🏆',
      unlocked: false,
      rarity: 'legendary'
    },
    {
      id: 'self_awareness_guru',
      type: 'badge',
      title: 'Guru Samoświadomości',
      description: 'Twój obszar otwarty przekroczył 50%',
      icon: '🧘',
      unlocked: false,
      rarity: 'epic'
    },
    {
      id: 'bias_destroyer',
      type: 'badge',
      title: 'Niszczyciel Błędów',
      description: 'Rozpoznałeś i przezwyciężyłeś 10 błędów poznawczych',
      icon: '🎯',
      unlocked: false,
      rarity: 'rare'
    },
    
    // Kamienie milowe
    {
      id: 'first_reflection',
      type: 'milestone',
      title: 'Pierwsza Refleksja',
      description: 'Napisałeś swoją pierwszą refleksję',
      icon: '📝',
      unlocked: false,
      rarity: 'common'
    },
    {
      id: 'case_study_complete',
      type: 'milestone',
      title: 'Analityk Przypadków',
      description: 'Ukończyłeś pierwszy studium przypadku',
      icon: '📊',
      unlocked: false,
      rarity: 'common'
    },
    {
      id: 'quiz_champion',
      type: 'milestone',
      title: 'Mistrz Quizów',
      description: 'Osiągnąłeś 100% w quizie błędów poznawczych',
      icon: '🎓',
      unlocked: false,
      rarity: 'rare'
    },
    {
      id: 'cosmic_traveler',
      type: 'milestone',
      title: 'Kosmiczny Podróżnik',
      description: 'Odwiedziłeś wszystkie planety samoświadomości',
      icon: '🌌',
      unlocked: false,
      rarity: 'epic'
    },
    
    // Osiągnięcia zaangażowania
    {
      id: 'daily_streak_7',
      type: 'achievement',
      title: 'Tygodniowa Dyscyplina',
      description: 'Używałeś aplikacji przez 7 dni z rzędu',
      icon: '🔥',
      unlocked: false,
      rarity: 'common'
    },
    {
      id: 'daily_streak_30',
      type: 'achievement',
      title: 'Miesięczna Konsekwencja',
      description: 'Używałeś aplikacji przez 30 dni z rzędu',
      icon: '💎',
      unlocked: false,
      rarity: 'epic'
    },
    {
      id: 'reflection_master',
      type: 'achievement',
      title: 'Mistrz Refleksji',
      description: 'Napisałeś 25 refleksji',
      icon: '📚',
      unlocked: false,
      rarity: 'rare'
    }
  ];

  // System poziomów i doświadczenia
  const calculateLevel = (xp: number): { level: number; currentXp: number; nextLevelXp: number } => {
    const level = Math.floor(Math.sqrt(xp / 100)) + 1;
    const currentLevelXp = Math.pow(level - 1, 2) * 100;
    const nextLevelXp = Math.pow(level, 2) * 100;
    
    return {
      level,
      currentXp: xp - currentLevelXp,
      nextLevelXp: nextLevelXp - currentLevelXp
    };
  };

  // Przyznawanie punktów doświadczenia za różne akcje
  const awardExperience = (action: string, amount: number = 10) => {
    const newXp = experiencePoints + amount;
    setExperiencePoints(newXp);
    
    const { level, currentXp, nextLevelXp } = calculateLevel(newXp);
    
    if (level > currentLevel) {
      setCurrentLevel(level);
      setShowLevelUp(true);
      setTimeout(() => setShowLevelUp(false), 3000);
    }
    
    // Zapis do localStorage
    dataManager.saveUserProgress({
      ...userProgress,
      experiencePoints: newXp,
      currentLevel: level
    });
  };

  // Sprawdzanie i odblokowywanie osiągnięć
  const checkAchievements = () => {
    const achievements = generateGamificationElements();
    const newlyUnlocked: GamificationElement[] = [];
    
    achievements.forEach(achievement => {
      if (!unlockedAchievements.has(achievement.id)) {
        let shouldUnlock = false;
        
        // Logika sprawdzania warunków dla każdego osiągnięcia
        switch (achievement.id) {
          case 'first_discovery':
            shouldUnlock = userProgress.completedSections.length > 0;
            break;
          case 'blind_spot_master':
            shouldUnlock = userProgress.quizScores['blind_spot'] >= 5;
            break;
          case 'feedback_collector':
            shouldUnlock = userProgress.completedChallenges?.filter(c => c.includes('feedback')).length >= 10;
            break;
          case 'vulnerability_explorer':
            shouldUnlock = userProgress.completedChallenges?.filter(c => c.includes('hidden')).length >= 3;
            break;
          case 'unknown_adventurer':
            shouldUnlock = userProgress.completedChallenges?.filter(c => c.includes('unknown')).length >= 5;
            break;
          case 'johari_master':
            shouldUnlock = userProgress.completedSections.length >= 4;
            break;
          case 'self_awareness_guru':
            shouldUnlock = userProgress.assessmentResults?.some(r => r.quadrantSizes.open > 50);
            break;
          case 'bias_destroyer':
            shouldUnlock = Object.keys(userProgress.quizScores).length >= 10;
            break;
          case 'first_reflection':
            shouldUnlock = userProgress.reflections.length > 0;
            break;
          case 'case_study_complete':
            shouldUnlock = userProgress.completedChallenges?.some(c => c.includes('case-'));
            break;
          case 'quiz_champion':
            shouldUnlock = Object.values(userProgress.quizScores).some(score => score === 100);
            break;
          case 'cosmic_traveler':
            shouldUnlock = userProgress.completedChallenges?.filter(c => c.includes('planet')).length >= 4;
            break;
          case 'daily_streak_7':
            shouldUnlock = calculateDailyStreak() >= 7;
            break;
          case 'daily_streak_30':
            shouldUnlock = calculateDailyStreak() >= 30;
            break;
          case 'reflection_master':
            shouldUnlock = userProgress.reflections.length >= 25;
            break;
        }
        
        if (shouldUnlock) {
          newlyUnlocked.push(achievement);
          setUnlockedAchievements(prev => new Set([...prev, achievement.id]));
        }
      }
    });
    
    // Pokaż powiadomienia o nowych osiągnięciach
    newlyUnlocked.forEach((achievement, index) => {
      setTimeout(() => {
        setShowAchievementPopup(achievement);
        onAchievementUnlock(achievement);
        awardExperience('achievement', achievement.rarity === 'legendary' ? 100 : 
                                     achievement.rarity === 'epic' ? 50 : 
                                     achievement.rarity === 'rare' ? 25 : 10);
      }, index * 1000);
    });
  };

  // Obliczanie dniowej serii
  const calculateDailyStreak = (): number => {
    // Uproszczona logika - w rzeczywistej aplikacji byłaby bardziej złożona
    const today = new Date();
    const lastActivity = new Date(userProgress.lastActivity);
    const daysDiff = Math.floor((today.getTime() - lastActivity.getTime()) / (1000 * 60 * 60 * 24));
    
    return daysDiff <= 1 ? (userProgress.completedChallenges?.length || 0) : 0;
  };

  // Animacje GSAP
  useGSAP(() => {
    if (containerRef.current) {
      // Animacja kart osiągnięć
      const cards = gsap.utils.toArray('.achievement-card');
      gsap.fromTo(cards,
        { 
          opacity: 0, 
          scale: 0.8,
          rotation: 5
        },
        { 
          opacity: 1, 
          scale: 1,
          rotation: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'back.out(1.7)'
        }
      );
    }
    
    if (popupRef.current && showAchievementPopup) {
      // Animacja popupu osiągnięcia
      gsap.fromTo(popupRef.current,
        { 
          opacity: 0, 
          y: -50,
          scale: 0.8
        },
        { 
          opacity: 1, 
          y: 0,
          scale: 1,
          duration: 0.5,
          ease: 'elastic.out(1, 0.3)'
        }
      );
    }
  }, [showAchievementPopup]);

  useEffect(() => {
    checkAchievements();
    
    // Ładowanie zapisanych danych
    const savedXp = userProgress.experiencePoints || 0;
    const savedLevel = userProgress.currentLevel || 1;
    
    setExperiencePoints(savedXp);
    setCurrentLevel(savedLevel);
    
    const savedAchievements = userProgress.unlockedAchievements || [];
    setUnlockedAchievements(new Set(savedAchievements));
  }, [userProgress]);

  const getRarityColor = (rarity: string): string => {
    switch (rarity) {
      case 'legendary': return 'from-yellow-500 to-orange-500';
      case 'epic': return 'from-purple-500 to-pink-500';
      case 'rare': return 'from-blue-500 to-cyan-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getRarityBorder = (rarity: string): string => {
    switch (rarity) {
      case 'legendary': return 'border-yellow-500';
      case 'epic': return 'border-purple-500';
      case 'rare': return 'border-blue-500';
      default: return 'border-gray-500';
    }
  };

  const renderAchievementPopup = () => {
    if (!showAchievementPopup) return null;
    
    return (
      <div
        ref={popupRef}
        className="fixed top-20 right-8 z-50 bg-gradient-to-r from-purple-900 to-indigo-900 rounded-lg shadow-2xl border-2 border-yellow-400 p-6 max-w-sm"
      >
        <div className="flex items-center mb-4">
          <div className="text-4xl mr-4">{showAchievementPopup.icon}</div>
          <div>
            <h3 className="text-xl font-bold text-white">Odblokowano!</h3>
            <p className="text-yellow-300 font-semibold">{showAchievementPopup.title}</p>
          </div>
        </div>
        <p className="text-gray-300 text-sm mb-4">{showAchievementPopup.description}</p>
        <div className="flex items-center justify-between">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${getRarityColor(showAchievementPopup.rarity)}`}>
            {showAchievementPopup.rarity.toUpperCase()}
          </span>
          <span className="text-green-300 font-semibold">+{showAchievementPopup.rarity === 'legendary' ? 100 : showAchievementPopup.rarity === 'epic' ? 50 : showAchievementPopup.rarity === 'rare' ? 25 : 10} XP</span>
        </div>
      </div>
    );
  };

  const renderLevelUpNotification = () => {
    if (!showLevelUp) return null;
    
    return (
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 bg-gradient-to-r from-yellow-600 to-orange-600 rounded-lg shadow-2xl p-8 max-w-md">
        <div className="text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-3xl font-bold text-white mb-2">Poziom {currentLevel}!</h2>
          <p className="text-yellow-100">Gratulacje! Awansowałeś na wyższy poziom!</p>
        </div>
      </div>
    );
  };

  const renderProgressBar = () => {
    const { currentXp, nextLevelXp } = calculateLevel(experiencePoints);
    const progress = (currentXp / nextLevelXp) * 100;
    
    return (
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-white font-semibold">Poziom {currentLevel}</span>
          <span className="text-gray-300">{currentXp}/{nextLevelXp} XP</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-4">
          <div
            className="bg-gradient-to-r from-cyan-500 to-purple-500 h-4 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    );
  };

  const renderAchievementCard = (achievement: GamificationElement) => {
    const isUnlocked = unlockedAchievements.has(achievement.id);
    
    return (
      <div
        key={achievement.id}
        className={`achievement-card bg-gray-800/80 backdrop-blur-md rounded-xl p-6 border-2 transition-all duration-300 transform hover:scale-105 ${
          isUnlocked 
            ? `${getRarityBorder(achievement.rarity)} hover:shadow-2xl` 
            : 'border-gray-600 opacity-60'
        }`}
      >
        <div className="flex items-center mb-4">
          <div className={`text-4xl mr-4 ${isUnlocked ? '' : 'grayscale'}`}>
            {achievement.icon}
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-white mb-1">{achievement.title}</h3>
            <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${getRarityColor(achievement.rarity)}`}>
              {achievement.rarity.toUpperCase()}
            </span>
          </div>
          {isUnlocked && (
            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
              <span className="text-white text-sm">✓</span>
            </div>
          )}
        </div>
        
        <p className="text-gray-300 text-sm mb-3">{achievement.description}</p>
        
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400">
            {achievement.type === 'achievement' ? 'Osiągnięcie' :
             achievement.type === 'badge' ? 'Odznaka' : 'Kamień milowy'}
          </span>
          {!isUnlocked && (
            <div className="w-6 h-6 rounded-full bg-gray-600 border-2 border-gray-500 flex items-center justify-center">
              <span className="text-gray-400 text-xs">?</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  const achievements = generateGamificationElements();
  const unlockedCount = unlockedAchievements.size;
  const totalCount = achievements.length;
  const completionRate = (unlockedCount / totalCount) * 100;

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      {/* Powiadomienia */}
      {renderAchievementPopup()}
      {renderLevelUpNotification()}
      
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-cyan-300 mb-4">
            🏆 Centrum Osiągnięć
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Odblokowuj osiągnięcia, zdobywaj odznaki i rozwijaj się na wyższe poziomy w podróży samoświadomości
          </p>
        </div>
        
        {/* Pasek postępu i poziom */}
        <div className="max-w-2xl mx-auto mb-12">
          {renderProgressBar()}
          
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-gray-800/50 rounded-lg p-4">
              <div className="text-2xl font-bold text-cyan-300">{unlockedCount}</div>
              <div className="text-sm text-gray-400">Odblokowane</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-4">
              <div className="text-2xl font-bold text-purple-300">{completionRate.toFixed(1)}%</div>
              <div className="text-sm text-gray-400">Ukończenie</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-4">
              <div className="text-2xl font-bold text-green-300">{experiencePoints}</div>
              <div className="text-sm text-gray-400">Całkowite XP</div>
            </div>
          </div>
        </div>
        
        {/* Osiągnięcia */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Wszystkie Osiągnięcia</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map(renderAchievementCard)}
          </div>
        </div>
        
        {/* Statystyki */}
        <div className="bg-gray-800/50 rounded-xl p-6">
          <h2 className="text-2xl font-bold text-white mb-4">Twoje Statystyki</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-300">{userProgress.reflections.length}</div>
              <div className="text-sm text-gray-400">Refleksje</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-300">{userProgress.completedSections.length}</div>
              <div className="text-sm text-gray-400">Sekcje</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-300">{userProgress.completedChallenges?.length || 0}</div>
              <div className="text-sm text-gray-400">Wyzwania</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-300">{Object.keys(userProgress.quizScores).length}</div>
              <div className="text-sm text-gray-400">Quizy</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export { GamificationEngine };