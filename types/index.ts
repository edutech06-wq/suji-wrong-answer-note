export type Subject = 'korean' | 'english' | 'math' | 'science' | 'history';

export interface SubjectInfo {
  id: Subject;
  label: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

export interface AnalysisResult {
  topic: string;
  concepts: string[];
  problemType: string;
  difficulty: string;
  rawText: string;
}

export interface GeneratedProblem {
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
}

export interface FillInBlank {
  sentence: string;
  answer: string;
  hint?: string;
}

export interface GenerateResult {
  unitSummary: string;
  problems: GeneratedProblem[];
  fillInBlanks: FillInBlank[];
}

export type Step = 'subject' | 'upload' | 'analyzing' | 'generating' | 'result';
