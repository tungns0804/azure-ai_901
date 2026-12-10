import { Lesson, Question } from '../core/models';
import { LESSONS_D1 } from './lessons-d1';
import { LESSONS_D2 } from './lessons-d2';
import { QUESTIONS_D1 } from './questions-d1';
import { QUESTIONS_D2 } from './questions-d2';
import { QUESTIONS_D1_EXTRA } from './questions-d1-extra';
import { QUESTIONS_D2_EXTRA } from './questions-d2-extra';

export const LESSONS: Lesson[] = [...LESSONS_D1, ...LESSONS_D2].sort((a, b) => a.order - b.order);
export const QUESTIONS: Question[] = [...QUESTIONS_D1, ...QUESTIONS_D1_EXTRA, ...QUESTIONS_D2, ...QUESTIONS_D2_EXTRA];

const lessonById = new Map(LESSONS.map((x) => [x.id, x]));
export const getLesson = (id: string | undefined) => (id ? lessonById.get(id) : undefined);
export const domainOf = (q: Question): 1 | 2 => lessonById.get(q.lesson)?.domain ?? 1;
export const questionsFor = (lessonId: string) => QUESTIONS.filter((x) => x.lesson === lessonId);
