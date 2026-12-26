/** A bilingual string. Every piece of learner-facing content has both languages. */
export interface L {
  en: string;
  vi: string;
}

export const l = (en: string, vi: string): L => ({ en, vi });

/** One idea: a short name and a short hint, both bilingual. */
export const r = (termEn: string, termVi: string, en: string, vi: string): Term => ({ term: l(termEn, termVi), def: l(en, vi) });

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
  /** An example sentence the section talks about. */
  quote?: L;
  /** Vocabulary. Shown like facts, and also used as flashcards. */
  terms?: Term[];
  /** One idea per row: name + hint. */
  facts?: Term[];
  table?: { head: L[]; rows: L[][] };
  code?: { lang: string; src: string; caption?: L };
  note?: L;
  illo?: IlloName;
  /** Animated, step-by-step concept diagram shown under the section. */
  diagram?: DiagramName;
}

/** What lists and menus need. Kept apart from the content so they stay small. */
export interface LessonMeta {
  id: string;
  domain: 1 | 2;
  order: number;
  title: L;
  subtitle: L;
  minutes: number;
  /** How many practice questions the lesson has (checked by scripts/check-content.mjs). */
  questions: number;
  illo: IlloName;
}

/** The content of one lesson. Each lesson is its own file, downloaded when it is opened. */
export interface LessonBody {
  /** "In plain words": an everyday picture, at most two lines. */
  plain: L[];
  sections: Section[];
  /** The lesson summary: "need → answer", one per line. */
  keyPoints: L[];
  examTips: L[];
  /** Official Microsoft Learn sources for this lesson. */
  refs: Ref[];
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
