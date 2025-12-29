export enum QuestionType {
  MultipleChoice = 'MC',
  BuildCitation = 'BUILD',
  Redlining = 'REDLINE'
}

export interface BaseQuestion {
  id: string;
  type: QuestionType;
  prompt: string;
  explanation: string; // The "Rule"
  points: number;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: QuestionType.MultipleChoice;
  options: string[];
  correctOptionIndex: number;
}

export interface BuildCitationQuestion extends BaseQuestion {
  type: QuestionType.BuildCitation;
  segments: string[]; // shuffled parts
  correctOrder: string[]; // Correct sequence of segments
}

export interface RedlineToken {
  id: number;
  text: string;
  isError: boolean;
  correction?: string; // If it's an error, this is the right text. If null, it shouldn't be there or is correct.
  type: 'static' | 'interactive';
}

export interface RedliningQuestion extends BaseQuestion {
  type: QuestionType.Redlining;
  context: string; // "A Junior associate handed you this brief..."
  tokens: RedlineToken[];
}

export type Question = MultipleChoiceQuestion | BuildCitationQuestion | RedliningQuestion;

export interface Level {
  id: number;
  title: string;
  description: string;
  questions: Question[];
  xpReward: number;
}

export interface UserProgress {
  xp: number;
  levelCompleted: number; // 0 means haven't finished level 1
  rank: string;
}

export enum RankTitle {
  Candidate = "Candidate",
  Associate = "Associate",
  SeniorAssociate = "Senior Associate",
  JuniorPartner = "Junior Partner",
  SeniorPartner = "Senior Partner",
  NamePartner = "Name Partner"
}