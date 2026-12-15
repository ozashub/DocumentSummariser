import type { DiagramIconName } from './diagram/icons.ts';

export type TextComponent = {
  type: 'text';
  content: string;
};

export type CalloutComponent = {
  type: 'callout';
  variant: 'key_idea' | 'warning' | 'misconception' | 'tip' | 'context';
  title: string;
  content: string;
};

export type QuestionComponent = {
  type: 'question';
  mode:
    | 'recall'
    | 'explain'
    | 'predict'
    | 'apply'
    | 'diagnose'
    | 'compare'
    | 'spot_error';
  prompt: string;
  expectedAnswer: string;
  explanation: string;
  hints: string[];
};

export type FlashcardComponent = {
  type: 'flashcard';
  front: string;
  back: string;
  explanation: string;
};

export type DryRunComponent = {
  type: 'dry_run';
  title: string;
  scenario: string;
  task: string;
  hints: string[];
  solution: string;
  reasoning: string;
};

export type ComparisonComponent = {
  type: 'comparison';
  title: string;
  items: Array<{
    name: string;
    description: string;
  }>;
  takeaway: string;
};

export type DiagramComponent = {
  type: 'diagram';
  diagramType:
    | 'flowchart'
    | 'timeline'
    | 'cycle'
    | 'hierarchy'
    | 'relationship'
    | 'cause_effect';
  mode: 'static' | 'steps' | 'order';
  title: string;
  description: string;
  nodes: Array<{
    id: string;
    label: string;
    detail: string;
    shape: 'box' | 'pill' | 'circle' | 'diamond';
    icon: DiagramIconName | 'none';
    tone: 'neutral' | 'key' | 'warn' | 'good';
  }>;
  connections: Array<{
    from: string;
    to: string;
    label: string;
  }>;
};

export type MatchComponent = {
  type: 'match';
  title: string;
  pairs: Array<{
    term: string;
    meaning: string;
  }>;
};

export type LearningComponent =
  | TextComponent
  | CalloutComponent
  | QuestionComponent
  | FlashcardComponent
  | DryRunComponent
  | ComparisonComponent
  | DiagramComponent
  | MatchComponent;

export interface StudySection {
  title: string;
  purpose: string;
  components: LearningComponent[];
}

export interface StudyGuide {
  schemaVersion: 1;
  title: string;
  subtitle: string;
  overview: string;
  learningObjectives: string[];
  sections: StudySection[];
  finalChallenge: DryRunComponent | null;
  glossary: Array<{
    term: string;
    definition: string;
  }>;
  revisionPlan: Array<{
    checkpoint: string;
    task: string;
  }>;
  sourceLimitations: string[];
}
