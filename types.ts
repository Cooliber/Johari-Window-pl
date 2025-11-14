import type React from 'react';

export interface Quadrant {
  title: string;
  known: string;
  description: string;
  bgColor: string;
  borderColor: string;
  icon: React.ReactNode;
}

export interface ExplorationTool {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface CognitiveBias {
  title: string;
  description: string;
  example: string;
  mitigation: string;
  icon: React.ReactNode;
}

export interface QuizQuestion {
  question: string;
  options: { text: string; biasTitle: string | null }[];
  correctAnswer: number;
  explanation: string;
}

// Enhanced data structures for improved functionality
export interface AnalogySystem {
  id: string;
  quadrant: string; // 'open', 'blind', 'hidden', 'unknown'
  complexDescription: string;
  simplifiedAnalogy: string;
  visualMetaphor: string;
  interactiveExample: InteractiveExample;
  culturalAdaptations?: CulturalAdaptation[];
}

export interface InteractiveExample {
  scenario: string;
  choices: string[];
  correctChoice: number;
  explanation: string;
  visualAid?: string;
}

export interface CulturalAdaptation {
  culture: string;
  adaptedAnalogy: string;
  context: string;
}

export interface SelfAssessmentTool {
  id: string;
  title: string;
  questions: AssessmentQuestion[];
  resultInterpreter: (answers: { [key: string]: any }) => AssessmentResult;
  personalizedInsights: string[];
}

export interface AssessmentQuestion {
  id: string;
  text: string;
  type: 'multiple-choice' | 'scale' | 'scenario';
  options?: string[];
  quadrant: string;
}

export interface AssessmentResult {
  quadrantSizes: { [key: string]: number };
  insights: string[];
  recommendations: string[];
  nextSteps: string[];
}

// New data structures for enhanced functionality
export interface UserProgress {
  userId: string;
  completedSections: string[];
  quizScores: { [biasTitle: string]: number };
  reflections: Reflection[];
  milestones: Milestone[];
  journeyPhase: JourneyPhase;
  lastActivity: Date;
  preferences: UserPreferences;
  selectedFounderPersona?: string; // ID of selected founder persona
  assessmentResults?: AssessmentResult[];
  assessmentProgress?: { [questionId: string]: { answer: any; timestamp: Date } };
  completedChallenges: string[]; // Dodane pole dla wyzwań
  experiencePoints?: number; // Dodane pole dla punktów doświadczenia
  currentLevel?: number; // Dodane pole dla aktualnego poziomu
  unlockedAchievements?: string[]; // Dodane pole dla odblokowanych osiągnięć
}

export interface Reflection {
  id: string;
  quadrant: string;
  bias?: string;
  content: string;
  timestamp: Date;
  aiInsights?: string;
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  achieved: boolean;
  achievedDate?: Date;
  reward?: string;
}

export enum JourneyPhase {
  DISCOVERY = 'discovery',
  EXPLORATION = 'exploration',
  TRANSFORMATION = 'transformation',
  MASTERY = 'mastery'
}

export interface UserPreferences {
  theme: 'cosmic' | 'minimal' | 'vibrant';
  soundEnabled: boolean;
  notificationsEnabled: boolean;
  language: string;
  culturalContext: string;
}

export interface FounderPersona {
  id: string;
  name: string;
  description: string;
  blindSpotFocus: string[];
  icon: React.ReactNode;
  color: string;
}

export interface FounderScenario {
  bias: CognitiveBias;
  quadrant: Quadrant;
  scenario: string;
  founderContext: string;
  visualization: ScenarioVisualization;
  questions: string[];
  outcomes: ScenarioOutcome[];
}

export interface BiasScenario {
  bias: CognitiveBias;
  quadrant: Quadrant;
  scenario: string;
  visualization: ScenarioVisualization;
  questions: string[];
  outcomes: ScenarioOutcome[];
}

export interface ScenarioVisualization {
  type: 'animation' | 'chart' | 'simulation';
  data: any; // Chart data, animation config, etc.
}

export interface ScenarioOutcome {
  choice: string;
  result: string;
  biasActivated: boolean;
  reflectionPrompt: string;
}

export interface CosmicPlanet {
  id: string;
  name: string;
  quadrant: string;
  description: string;
  unlocked: boolean;
  position: { x: number; y: number };
  size: number;
  color: string;
  challenges: Challenge[];
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'analogy' | 'scenario' | 'reflection';
  completed: boolean;
  reward: string;
}

export interface GamificationElement {
  id: string;
  type: 'badge' | 'achievement' | 'milestone';
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedDate?: Date;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface CaseStudy {
  id: string;
  title: string;
  industry: string;
  scenario: string;
  johariAnalysis: JohariAnalysis;
  outcomes: CaseStudyOutcome[];
  interactiveElements: InteractiveElement[];
}

export interface JohariAnalysis {
  initialQuadrantSizes: { [key: string]: number };
  transformationProcess: string[];
  finalQuadrantSizes: { [key: string]: number };
  keyInsights: string[];
}

export interface CaseStudyOutcome {
  decision: string;
  quadrantImpact: { [key: string]: number };
  result: string;
  lesson: string;
}

export interface InteractiveElement {
  id: string;
  type: 'choice' | 'simulation' | 'reflection';
  content: string;
  options?: string[];
  feedback: string;
}