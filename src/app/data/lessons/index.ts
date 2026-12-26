import { LessonBody } from '../../core/models';

/** One download per lesson, only when it is needed. */
const LOADERS: Record<string, () => Promise<{ LESSON: LessonBody }>> = {
  'ai-workloads': () => import('./ai-workloads'),
  'responsible-ai': () => import('./responsible-ai'),
  'genai-basics': () => import('./genai-basics'),
  'models-deploy': () => import('./models-deploy'),
  'text-analysis': () => import('./text-analysis'),
  'speech': () => import('./speech'),
  'vision': () => import('./vision'),
  'info-extraction': () => import('./info-extraction'),
  'foundry-prompts': () => import('./foundry-prompts'),
  'foundry-sdk': () => import('./foundry-sdk'),
  'agents': () => import('./agents'),
  'text-speech-apps': () => import('./text-speech-apps'),
  'vision-apps': () => import('./vision-apps'),
  'content-understanding': () => import('./content-understanding'),
};

export const loadLesson = async (id: string): Promise<LessonBody | undefined> => (await LOADERS[id]?.())?.LESSON;

/** Every lesson, for the summary page and its flashcards. */
export async function loadAllLessons(): Promise<Record<string, LessonBody>> {
  const all = await Promise.all(Object.entries(LOADERS).map(async ([id, load]) => [id, (await load()).LESSON] as const));
  return Object.fromEntries(all);
}
