import { UserProgress, Reflection, Milestone, JourneyPhase, UserPreferences, AssessmentResult } from './types';

const STORAGE_KEYS = {
  USER_PROGRESS: 'johari_user_progress',
  USER_PREFERENCES: 'johari_user_preferences',
  REFLECTIONS: 'johari_reflections',
  MILESTONES: 'johari_milestones'
};

class DataManager {
  private static instance: DataManager;
  private userId: string;

  private constructor() {
    this.userId = this.generateUserId();
  }

  static getInstance(): DataManager {
    if (!DataManager.instance) {
      DataManager.instance = new DataManager();
    }
    return DataManager.instance;
  }

  private generateUserId(): string {
    const stored = localStorage.getItem(STORAGE_KEYS.USER_PROGRESS);
    if (stored) {
      const progress: UserProgress = JSON.parse(stored);
      return progress.userId;
    }
    return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // User Progress Management
  getUserProgress(): UserProgress {
    const stored = localStorage.getItem(STORAGE_KEYS.USER_PROGRESS);
    if (stored) {
      const progress = JSON.parse(stored);
      // Convert date strings back to Date objects
      progress.lastActivity = new Date(progress.lastActivity);
      progress.reflections = progress.reflections.map((r: any) => ({
        ...r,
        timestamp: new Date(r.timestamp)
      }));
      progress.milestones = progress.milestones.map((m: any) => ({
        ...m,
        achievedDate: m.achievedDate ? new Date(m.achievedDate) : undefined
      }));
      return progress;
    }

    // Return default progress
    return {
      userId: this.userId,
      completedSections: [],
      quizScores: {},
      reflections: [],
      milestones: this.getDefaultMilestones(),
      journeyPhase: JourneyPhase.DISCOVERY,
      lastActivity: new Date(),
      preferences: this.getDefaultPreferences(),
      completedChallenges: [] // Dodane pole dla wyzwań
    };
  }

  saveUserProgress(progress: UserProgress): void {
    progress.lastActivity = new Date();
    localStorage.setItem(STORAGE_KEYS.USER_PROGRESS, JSON.stringify(progress));
  }

  updateProgress(updates: Partial<UserProgress>): void {
    const current = this.getUserProgress();
    const updated = { ...current, ...updates };
    this.saveUserProgress(updated);
  }

  // Reflections Management
  addReflection(reflection: Omit<Reflection, 'id' | 'timestamp'>): void {
    const progress = this.getUserProgress();
    const newReflection: Reflection = {
      ...reflection,
      id: `reflection_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date()
    };
    progress.reflections.push(newReflection);
    this.saveUserProgress(progress);
  }

  getReflections(): Reflection[] {
    return this.getUserProgress().reflections;
  }

  // Milestones Management
  getDefaultMilestones(): Milestone[] {
    return [
      {
        id: 'first_quadrant',
        title: 'Pierwsze Odkrycie',
        description: 'Przeszukałeś pierwszą strefę okna Johariego',
        achieved: false,
        reward: 'Odblokowano sekcję refleksji'
      },
      {
        id: 'bias_quiz_complete',
        title: 'Mistrz Błędów Poznawczych',
        description: 'Ukończono quiz na temat błędów poznawczych',
        achieved: false,
        reward: 'Dostęp do scenariuszy interaktywnych'
      },
      {
        id: 'first_reflection',
        title: 'Pierwsza Refleksja',
        description: 'Dodano pierwszą refleksję do dziennika',
        achieved: false,
        reward: 'Odblokowano wskazówki AI'
      },
      {
        id: 'exploration_complete',
        title: 'Eksplorator',
        description: 'Przeszukano wszystkie strefy okna Johariego',
        achieved: false,
        reward: 'Dostęp do mapy podróży'
      },
      {
        id: 'mastery_achieved',
        title: 'Mistrz Samopoznania',
        description: 'Osiągnięto poziom mistrzostwa w podróży Johariego',
        achieved: false,
        reward: 'Pełny dostęp do wszystkich funkcji'
      }
    ];
  }

  updateMilestone(milestoneId: string, achieved: boolean): void {
    const progress = this.getUserProgress();
    const milestone = progress.milestones.find(m => m.id === milestoneId);
    if (milestone && !milestone.achieved && achieved) {
      milestone.achieved = true;
      milestone.achievedDate = new Date();
      this.saveUserProgress(progress);
    }
  }

  // Preferences Management
  getDefaultPreferences(): UserPreferences {
    return {
      theme: 'cosmic',
      soundEnabled: true,
      notificationsEnabled: true,
      language: 'pl',
      culturalContext: 'polska'
    };
  }

  getUserPreferences(): UserPreferences {
    const stored = localStorage.getItem(STORAGE_KEYS.USER_PREFERENCES);
    return stored ? JSON.parse(stored) : this.getDefaultPreferences();
  }

  saveUserPreferences(preferences: UserPreferences): void {
    localStorage.setItem(STORAGE_KEYS.USER_PREFERENCES, JSON.stringify(preferences));
  }

  // Quiz Scores
  updateQuizScore(biasTitle: string, score: number): void {
    const progress = this.getUserProgress();
    progress.quizScores[biasTitle] = score;
    this.saveUserProgress(progress);
  }

  // Section Completion
  markSectionComplete(sectionId: string): void {
    const progress = this.getUserProgress();
    if (!progress.completedSections.includes(sectionId)) {
      progress.completedSections.push(sectionId);
      this.saveUserProgress(progress);
    }
  }

  // Journey Phase Management
  updateJourneyPhase(phase: JourneyPhase): void {
    const progress = this.getUserProgress();
    progress.journeyPhase = phase;
    this.saveUserProgress(progress);
  }

  // Assessment Results Management
  saveAssessmentResult(result: any): void {
    const progress = this.getUserProgress();
    progress.assessmentResults = progress.assessmentResults || [];
    progress.assessmentResults.push({
      ...result,
      timestamp: new Date(),
      id: `assessment_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    });
    this.saveUserProgress(progress);
  }

  getAssessmentHistory(): any[] {
    const progress = this.getUserProgress();
    return progress.assessmentResults || [];
  }

  getLatestAssessmentResult(): any | null {
    const history = this.getAssessmentHistory();
    return history.length > 0 ? history[history.length - 1] : null;
  }

  trackAssessmentProgress(questionId: string, answer: any): void {
    const progress = this.getUserProgress();
    progress.assessmentProgress = progress.assessmentProgress || {};
    progress.assessmentProgress[questionId] = {
      answer,
      timestamp: new Date()
    };
    this.saveUserProgress(progress);
  }

  // Data Export/Import for backup
  exportData(): string {
    const data = {
      userProgress: this.getUserProgress(),
      preferences: this.getUserPreferences(),
      exportDate: new Date().toISOString()
    };
    return JSON.stringify(data, null, 2);
  }

  importData(jsonData: string): boolean {
    try {
      const data = JSON.parse(jsonData);
      if (data.userProgress) {
        this.saveUserProgress(data.userProgress);
      }
      if (data.preferences) {
        this.saveUserPreferences(data.preferences);
      }
      return true;
    } catch (error) {
      console.error('Failed to import data:', error);
      return false;
    }
  }

  // Clear all data (for reset functionality)
  clearAllData(): void {
    localStorage.removeItem(STORAGE_KEYS.USER_PROGRESS);
    localStorage.removeItem(STORAGE_KEYS.USER_PREFERENCES);
    localStorage.removeItem(STORAGE_KEYS.REFLECTIONS);
    localStorage.removeItem(STORAGE_KEYS.MILESTONES);
  }
}

export const dataManager = DataManager.getInstance();