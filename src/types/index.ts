export type DifficultyType = 'Easy' | 'Medium' | 'Hard';

export type LanguageType = 'python' | 'javascript' | 'typescript' | 'cpp' | 'java' | 'go';

export interface Solution {
  id: string;
  title: string;
  language: LanguageType;
  code: string;
  timeComplexity: string;
  spaceComplexity: string;
}

export interface Problem {
  id: string;
  title: string;
  difficulty: DifficultyType;
  leetcodeLink: string;
  tags?: string[];
  createdAt: any; // Firestore Timestamp
  solutions: Solution[];
}

export interface ProblemList {
  id: string;
  name: string;
  description?: string;
  createdAt: any; // Firestore Timestamp
  problemCount: number;
}

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}
