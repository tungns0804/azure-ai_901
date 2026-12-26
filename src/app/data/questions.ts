import { Question } from '../core/models';
import { getLesson } from './catalog';
import { QUESTIONS_D1 } from './questions-d1';
import { QUESTIONS_D1_EXTRA } from './questions-d1-extra';
import { QUESTIONS_D2 } from './questions-d2';
import { QUESTIONS_D2_EXTRA } from './questions-d2-extra';

export const QUESTIONS: Question[] = [...QUESTIONS_D1, ...QUESTIONS_D1_EXTRA, ...QUESTIONS_D2, ...QUESTIONS_D2_EXTRA];
export const domainOf = (q: Question): 1 | 2 => getLesson(q.lesson)?.domain ?? 1;
export const questionsFor = (lessonId: string) => QUESTIONS.filter((x) => x.lesson === lessonId);
