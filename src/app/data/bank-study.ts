import { Lesson, Ref } from '../core/models';
import { LESSONS } from './content';

const LEARN = 'https://learn.microsoft.com/en-us';

/**
 * Microsoft Learn pages for single features, so a question links to the page about
 * exactly what it asks. Every URL was opened and checked to cover the feature (12/2026).
 */
const REFS: Record<string, Ref> = {
  // Concepts
  rai: { title: 'What is Responsible AI?', url: `${LEARN}/azure/machine-learning/concept-responsible-ai` },
  studyGuide: { title: 'Study guide for Exam AI-901', url: `${LEARN}/credentials/certifications/resources/study-guides/ai-901` },
  prompts: { title: 'Prompt engineering techniques', url: `${LEARN}/azure/foundry/openai/concepts/prompt-engineering` },
  // Foundry models and deployments
  modelsOverview: { title: 'Microsoft Foundry Models overview', url: `${LEARN}/azure/foundry/concepts/foundry-models-overview` },
  modelsByAzure: { title: 'Foundry Models sold by Azure (models and regions)', url: `${LEARN}/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure` },
  benchmarks: { title: 'Model benchmarks and leaderboards', url: `${LEARN}/azure/foundry/concepts/model-benchmarks` },
  provisioned: { title: 'Provisioned throughput for Foundry Models', url: `${LEARN}/azure/foundry/openai/concepts/provisioned-throughput` },
  quota: { title: 'Manage quota (TPM and RPM)', url: `${LEARN}/azure/foundry/openai/how-to/quota` },
  chat: { title: 'Work with chat completion models (temperature, max tokens)', url: `${LEARN}/azure/foundry/openai/how-to/chatgpt` },
  embeddings: { title: 'Understand embeddings', url: `${LEARN}/azure/foundry-classic/openai/concepts/understand-embeddings` },
  whisper: { title: 'Speech to text with transcription models (Whisper)', url: `${LEARN}/azure/foundry/openai/whisper-quickstart` },
  imageGen: { title: 'How to use image generation models', url: `${LEARN}/azure/foundry/openai/how-to/dall-e` },
  observability: { title: 'Observability and evaluators in generative AI', url: `${LEARN}/azure/foundry/concepts/observability` },
  playgrounds: { title: 'Microsoft Foundry playgrounds', url: `${LEARN}/azure/foundry/concepts/concept-playgrounds` },
  // SDK and APIs
  sdk: { title: 'Get started with Microsoft Foundry SDKs and endpoints', url: `${LEARN}/azure/foundry/how-to/develop/sdk-overview` },
  quickstart: { title: 'Quickstart: Get started with Microsoft Foundry SDK', url: `${LEARN}/azure/foundry/quickstarts/get-started-code` },
  responses: { title: 'Use the Azure OpenAI Responses API', url: `${LEARN}/azure/foundry/openai/how-to/responses` },
  vision: { title: 'Use vision-enabled chat models', url: `${LEARN}/azure/foundry/openai/how-to/gpt-with-vision` },
  audioChat: { title: 'Quickstart: Audio input and output with chat completions', url: `${LEARN}/azure/foundry/openai/audio-completions-quickstart` },
  // Agents
  agents: { title: 'What is Microsoft Foundry Agent Service?', url: `${LEARN}/azure/foundry/agents/overview` },
  toolChoice: { title: 'Tool best practices (tool_choice)', url: `${LEARN}/azure/foundry/agents/concepts/tool-best-practice` },
  publish: { title: 'Agent applications: publish an agent', url: `${LEARN}/azure/foundry/agents/how-to/agent-applications` },
  languageMcp: { title: 'Azure Language tools and agents (MCP server)', url: `${LEARN}/azure/ai-services/language-service/concepts/foundry-tools-agents` },
  // Azure Language and Translator
  ner: { title: 'Named entity recognition (NER)', url: `${LEARN}/azure/ai-services/language-service/named-entity-recognition/overview` },
  keyPhrases: { title: 'Key phrase extraction', url: `${LEARN}/azure/ai-services/language-service/key-phrase-extraction/overview` },
  pii: { title: 'Personally Identifiable Information (PII) detection', url: `${LEARN}/azure/ai-services/language-service/personally-identifiable-information/overview` },
  clu: { title: 'Conversational language understanding', url: `${LEARN}/azure/ai-services/language-service/conversational-language-understanding/overview` },
  translator: { title: 'What is Azure Translator?', url: `${LEARN}/azure/ai-services/translator/overview` },
  textAnalyticsSdk: { title: 'Azure Text Analytics client library for Python', url: `${LEARN}/python/api/overview/azure/ai-textanalytics-readme` },
  // Azure Speech
  speech: { title: 'What is Azure Speech?', url: `${LEARN}/azure/ai-services/speech-service/overview` },
  speechConfig: { title: 'SpeechConfig class (Python)', url: `${LEARN}/python/api/azure-cognitiveservices-speech/azure.cognitiveservices.speech.speechconfig` },
  stt: { title: 'Speech to text overview', url: `${LEARN}/azure/ai-services/speech-service/speech-to-text` },
  recognize: { title: 'How to recognize speech', url: `${LEARN}/azure/ai-services/speech-service/how-to-recognize-speech` },
  tts: { title: 'Text to speech overview', url: `${LEARN}/azure/ai-services/speech-service/text-to-speech` },
  synthesize: { title: 'How to synthesize speech from text', url: `${LEARN}/azure/ai-services/speech-service/how-to-speech-synthesis` },
  batch: { title: 'Batch transcription overview', url: `${LEARN}/azure/ai-services/speech-service/batch-transcription` },
  captions: { title: 'Captioning with speech to text', url: `${LEARN}/azure/ai-services/speech-service/captioning-concepts` },
  speechTranslation: { title: 'Speech translation overview', url: `${LEARN}/azure/ai-services/speech-service/speech-translation` },
  voiceLive: { title: 'Voice Live API overview', url: `${LEARN}/azure/ai-services/speech-service/voice-live` },
  // Azure Vision
  cv: { title: 'What is Azure Vision?', url: `${LEARN}/azure/ai-services/computer-vision/overview` },
  ocr: { title: 'OCR: optical character recognition', url: `${LEARN}/azure/ai-services/computer-vision/overview-ocr` },
  captionsImg: { title: 'Image captions (Image Analysis 4.0)', url: `${LEARN}/azure/ai-services/computer-vision/concept-describe-images-40` },
  tags: { title: 'Content tags (Image Analysis 4.0)', url: `${LEARN}/azure/ai-services/computer-vision/concept-tag-images-40` },
  // Content Understanding
  cu: { title: 'What is Azure Content Understanding?', url: `${LEARN}/azure/ai-services/content-understanding/overview` },
  cuSchema: { title: 'Analyzer reference: field schema', url: `${LEARN}/azure/ai-services/content-understanding/concepts/analyzer-reference` },
  cuQuickstart: { title: 'Quickstart: Content Understanding (analyze and poll for results)', url: `${LEARN}/azure/ai-services/content-understanding/quickstart/use-rest-api` },
  cuPrebuilt: { title: 'Prebuilt analyzers', url: `${LEARN}/azure/ai-services/content-understanding/concepts/prebuilt-analyzers` },
  cuAudio: { title: 'Content Understanding audio overview', url: `${LEARN}/azure/ai-services/content-understanding/audio/overview` },
  cuVideo: { title: 'Content Understanding video overview', url: `${LEARN}/azure/ai-services/content-understanding/video/overview` },
};

/**
 * Where to study each key question: a lesson of this app and the Microsoft Learn page
 * for the exact feature. Format: "lesson-id ref-key: question numbers".
 */
const SPEC = `
ai-workloads studyGuide: 22 27 127 128 142 143 155
ai-workloads cv: 110 150
responsible-ai rai: 14 19 21 24 25 26 28 79 80 83 88 89 90 91 103 105 106 108 109 113 119 121 126 130 132 139 141 144 146 147 154 156 157 158 159
genai-basics prompts: 4 8 15 86
genai-basics chat: 93
genai-basics modelsByAzure: 94
models-deploy modelsOverview: 43 50 97
models-deploy benchmarks: 52
models-deploy modelsByAzure: 81 123 148
models-deploy provisioned: 104
models-deploy quota: 87
models-deploy chat: 18 23
models-deploy embeddings: 78
models-deploy whisper: 116
text-analysis ner: 20 99 129 134 151 153
text-analysis keyPhrases: 59 102
text-analysis pii: 131 149
text-analysis clu: 95
text-analysis translator: 136
speech speech: 107
speech stt: 77 122 124
speech captions: 117 140
speech tts: 48 118
speech batch: 51 84
speech speechTranslation: 137
speech voiceLive: 6
vision cv: 114
vision ocr: 17 101 112 120
vision captionsImg: 82
vision tags: 152
vision imageGen: 16 76 96 111
info-extraction cuAudio: 37 58
foundry-prompts observability: 49
foundry-prompts prompts: 64
foundry-sdk sdk: 30 41 56 61 85
foundry-sdk quickstart: 63 100
foundry-sdk responses: 12
agents agents: 3 10 13 115
agents toolChoice: 32 33
agents publish: 53 138
agents playgrounds: 55 74
agents languageMcp: 66 68
text-speech-apps textAnalyticsSdk: 75
text-speech-apps speechConfig: 1 133
text-speech-apps recognize: 7 62
text-speech-apps synthesize: 9
text-speech-apps audioChat: 60 145
vision-apps vision: 2 35 36 40 47 67 71 92 98 125
vision-apps responses: 38 44 65 73
vision-apps imageGen: 54
content-understanding cu: 31 46 70
content-understanding cuSchema: 5 34 72
content-understanding cuQuickstart: 11 29 42 69
content-understanding cuPrebuilt: 45
content-understanding cuAudio: 39 135
content-understanding cuVideo: 57
`;

export interface Study {
  lesson: Lesson;
  ref?: Ref;
}

const MAP = new Map<number, Study>();
for (const line of SPEC.trim().split('\n')) {
  const [head, nums] = line.split(':');
  const [id, key] = head.trim().split(' ');
  const lesson = LESSONS.find((x) => x.id === id);
  const ref = REFS[key];
  if (!lesson || !ref) throw new Error(`bank-study: unknown lesson or ref in "${line}"`);
  for (const n of nums.trim().split(/\s+/)) MAP.set(Number(n), { lesson, ref });
}

/** Study links for a key question number. */
export const studyFor = (n: number): Study | undefined => MAP.get(n);

/** Study links for a regular question: its lesson and that lesson's first source. */
export function studyForLesson(id: string): Study | undefined {
  const lesson = LESSONS.find((x) => x.id === id);
  return lesson ? { lesson, ref: lesson.refs?.[0] } : undefined;
}
