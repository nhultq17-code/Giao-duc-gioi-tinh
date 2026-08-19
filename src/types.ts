export type GradeLevel = 6 | 7 | 8 | 9;
export type Gender = "nam" | "nu" | "khac";
export type NavigationTab = "home" | "topics" | "games" | "leaderboard" | "mailbox" | "teacher";

export interface StudentProfile {
  name: string;
  grade: GradeLevel;
  className: string;
  gender: Gender;
  avatar: string;
  exp: number;
  level: number;
  streak: number;
  unlockedBadges: string[];
  completedTopics: string[];
  gameHighScores: Record<string, number>;
  soundEnabled: boolean;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  requiredExp: number;
  category: "anatomy" | "safety" | "psychology" | "digital" | "master" | "relationship";
}

export interface TopicItem {
  id: string;
  grade: GradeLevel;
  title: string;
  shortDesc: string;
  category: "body" | "hygiene" | "emotion" | "relationship" | "boundary" | "safety" | "cyber";
  icon: string;
  readTime: string;
  expReward: number;
  bannerColor: string;
  overview: string;
  keyPoints: {
    title: string;
    description: string;
    tip?: string;
  }[];
  scientificMythVsFact: {
    myth: string;
    fact: string;
    explanation: string;
  };
  safetyRule: {
    title: string;
    action: string;
  };
  recommendedGameId: string;
}

// Mini Game Types
export type GameType = "quiz" | "true_false" | "match" | "scenario" | "runner" | "memory";

export interface QuizQuestion {
  id: string;
  grade: GradeLevel;
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  tip: string;
}

export interface TrueFalseCard {
  id: string;
  grade: GradeLevel;
  statement: string;
  isTrue: boolean;
  explanation: string;
  category: string;
}

export interface MatchPair {
  id: string;
  left: string;
  right: string;
  category: string;
}

export interface ScenarioChoice {
  text: string;
  isSafe: boolean;
  feedback: string;
  points: number;
}

export interface ScenarioItem {
  id: string;
  grade: GradeLevel;
  title: string;
  context: string;
  situation: string;
  character: string;
  choices: ScenarioChoice[];
  expertTakeaway: string;
}

export interface RunnerItem {
  id: string;
  type: "item_good" | "item_bad" | "checkpoint_quiz";
  label: string;
  points: number;
  description: string;
}

export interface MemoryFactCard {
  id: string;
  pairId: string;
  title: string;
  detail: string;
  icon: string;
}

export interface TeacherClassStats {
  className: string;
  grade: GradeLevel;
  totalStudents: number;
  activeThisWeek: number;
  avgExp: number;
  completionRate: number;
  weakTopics: {
    topicId: string;
    topicName: string;
    errorRate: number;
  }[];
  topStrengths: string[];
  recentQuestionsCount: number;
}

export interface AnonymousQuestion {
  id: string;
  grade: GradeLevel;
  gender: string;
  question: string;
  reply?: string;
  timestamp: string;
  likes: number;
  topicTag: string;
}
