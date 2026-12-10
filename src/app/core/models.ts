/** A bilingual string. Every piece of learner-facing content has both languages. */
export interface L {
  en: string;
  vi: string;
}

export const l = (en: string, vi: string): L => ({ en, vi });

export type Lang = 'en' | 'vi';
export type Theme = 'light' | 'dark' | 'night';

export type IlloName =
  | 'hero'
  | 'workloads'
  | 'responsible'
  | 'genai'
  | 'model'
  | 'text'
  | 'speech'
  | 'vision'
  | 'extract'
  | 'foundry'
  | 'code'
  | 'agent'
  | 'roadmap'
  | 'trophy'
  | 'quiz'
  | 'summary';

export type DiagramName =
  | 'next-token'
  | 'rag'
  | 'rai-stages'
  | 'temperature'
  | 'text-pipeline'
  | 'speech-pipeline'
  | 'vision-tasks'
  | 'diffusion'
  | 'extraction'
  | 'foundry-flow'
  | 'chat-history'
  | 'agent-loop'
  | 'cu-flow';

export interface Ref {
  title: string;
  url: string;
}

export interface Term {
  term: L;
  def: L;
}

export interface Section {
  heading: L;
  /** One idea per item. Rendered one per line. */
  points?: L[];
  terms?: Term[];
  table?: { head: L[]; rows: L[][] };
  code?: { lang: string; src: string; caption?: L };
  note?: L;
  illo?: IlloName;
  /** Animated, step-by-step concept diagram shown under the section. */
  diagram?: DiagramName;
}

export interface Lesson {
  id: string;
  domain: 1 | 2;
  order: number;
  title: L;
  subtitle: L;
  minutes: number;
  illo: IlloName;
  objectives: L[];
  /** "In plain words": an everyday explanation shown before the details. One idea per line. */
  plain?: L[];
  sections: Section[];
  keyPoints: L[];
  examTips: L[];
  /** Official Microsoft Learn sources for this lesson. */
  refs?: Ref[];
}

export interface Question {
  id: string;
  lesson: string;
  q: L;
  options: L[];
  /** Indexes of the correct options. More than one means "choose N". */
  answer: number[];
  explain: L;
}

export interface PlanTask {
  text: L;
  lesson?: string;
  quiz?: 'quick' | 'lesson' | 'd1' | 'd2' | 'mock' | 'wrong';
}

export interface PlanDay {
  day: number;
  hours: number;
  title: L;
  focus: 'learn' | 'practice' | 'review' | 'exam';
  tasks: PlanTask[];
}

export interface Attempt {
  at: string;
  mode: string;
  label: string;
  total: number;
  correct: number;
  d1: [number, number];
  d2: [number, number];
  seconds: number;
}
