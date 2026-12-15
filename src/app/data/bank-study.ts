import { Lesson, Ref } from '../core/models';
import { LESSONS } from './content';

/**
 * Where to study each key question: a lesson of this app and one of that lesson's
 * Microsoft Learn sources (by index in lesson.refs, already checked against the docs).
 * Format: "lesson-id ref-index: question numbers".
 */
const SPEC = `
ai-workloads 0: 22 27 110 127 128 142 143 150 155
responsible-ai 0: 14 19 21 24 25 26 28 79 80 83 88 89 90 91 103 105 106 108 109 113 119 121 126 130 132 139 141 144 146 147 154 156 157 158 159
genai-basics 0: 4 8 15 86
genai-basics 1: 93 94
models-deploy 0: 43 50 52 78 97 116 148
models-deploy 2: 81 104 123
models-deploy 3: 87
models-deploy 4: 18 23
text-analysis 0: 20 59 95 99 102 129 131 134 136 149 151 153
speech 0: 51 77 84 107 117 122 124 137 140
speech 1: 48 118
speech 3: 6
vision 0: 17 82 101 112 114 120 152
vision 2: 16 76 96 111
info-extraction 0: 37 58
foundry-prompts 0: 49
foundry-prompts 1: 64
foundry-sdk 0: 56 61
foundry-sdk 1: 30 63 85 100
foundry-sdk 2: 12
agents 0: 3 10 13 32 33 53 66 68 74 115 138
agents 1: 55
text-speech-apps 0: 75
text-speech-apps 1: 1 7 62 133
text-speech-apps 2: 9
text-speech-apps 3: 60 145
vision-apps 0: 2 35 36 38 40 41 44 47 65 67 71 73 92 98 125
vision-apps 1: 54
content-understanding 0: 5 31 34 46 57 70
content-understanding 1: 11 29 42 69 72
content-understanding 2: 39 45 135
`;

export interface Study {
  lesson: Lesson;
  ref?: Ref;
}

const MAP = new Map<number, Study>();
for (const line of SPEC.trim().split('\n')) {
  const [head, nums] = line.split(':');
  const [id, ref] = head.trim().split(' ');
  const lesson = LESSONS.find((x) => x.id === id);
  if (!lesson) throw new Error(`bank-study: unknown lesson ${id}`);
  for (const n of nums.trim().split(/\s+/)) MAP.set(Number(n), { lesson, ref: lesson.refs?.[Number(ref)] });
}

/** Study links for a key question number. */
export const studyFor = (n: number): Study | undefined => MAP.get(n);

/** Study links for a regular question: its lesson and that lesson's first source. */
export function studyForLesson(id: string): Study | undefined {
  const lesson = LESSONS.find((x) => x.id === id);
  return lesson ? { lesson, ref: lesson.refs?.[0] } : undefined;
}
