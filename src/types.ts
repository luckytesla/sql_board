export interface TableSchema {
  name: string;
  columns: { name: string; type: string; description: string }[];
  description: string;
}

export interface Question {
  id: string;
  title: string;
  category: 'window_functions' | 'ctes' | 'joins' | 'optimization';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  xp: number; // Experience points
  description: string;
  prompt: string; // The explicit question instructions
  schema: string[]; // List of tables relevant to this question
  initialQuery: string; // Query placeholder in the editor
  solutionQuery: string; // Reference solution
  explanation: string; // Why this solution works and tips
  hints: string[]; // Progression of hints
  expectedTables: string[]; // Tables we need to seed for this question
  tags: string[]; // LeetCode or PracticeWindowFunctions tags
}

export interface QueryResult {
  success: boolean;
  columns: string[];
  rows: any[];
  error?: string;
  rowCount: number;
}

export interface ValidationResult {
  passed: boolean;
  message: string;
  userResult?: any[];
  expectedResult?: any[];
}

export interface ProgressState {
  completedIds: string[];
  starredIds: string[];
  draftQueries: Record<string, string>; // questionId -> user's draft query
  totalXp: number;
}
