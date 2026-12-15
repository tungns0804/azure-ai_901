import { Lesson, Question, Ref } from '../core/models';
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
  // Added for the regular quiz questions
  whatIsFoundry: { title: 'What is Microsoft Foundry?', url: `${LEARN}/azure/foundry/what-is-foundry` },
  architecture: { title: 'Microsoft Foundry architecture (resource, project)', url: `${LEARN}/azure/foundry/concepts/architecture` },
  raiFoundry: { title: 'Responsible AI practices for Foundry Models (identify, measure, mitigate, operate)', url: `${LEARN}/azure/foundry/responsible-ai/openai/overview` },
  contentFilter: { title: 'Content filtering (guardrails) for Foundry Models', url: `${LEARN}/azure/foundry-classic/foundry-models/concepts/content-filter` },
  promptShields: { title: 'Prompt Shields (jailbreak and indirect attacks)', url: `${LEARN}/azure/ai-services/content-safety/concepts/jailbreak-detection` },
  redTeam: { title: 'AI Red Teaming Agent', url: `${LEARN}/azure/foundry/concepts/ai-red-teaming-agent` },
  llmUnit: { title: 'Training: Large language models (tokens, embeddings, attention)', url: `${LEARN}/training/modules/fundamentals-generative-ai/3-language-models` },
  rag: { title: 'Retrieval augmented generation (RAG) and indexes', url: `${LEARN}/azure/foundry/concepts/retrieval-augmented-generation` },
  ragEval: { title: 'RAG evaluators (groundedness)', url: `${LEARN}/azure/foundry/concepts/evaluation-evaluators/rag-evaluators` },
  fineTuning: { title: 'Training (fine-tuning) in Microsoft Foundry', url: `${LEARN}/azure/foundry/fine-tuning/overview` },
  systemMessage: { title: 'System message design', url: `${LEARN}/azure/foundry/openai/concepts/advanced-prompt-engineering` },
  structured: { title: 'Structured outputs (JSON)', url: `${LEARN}/azure/foundry/openai/how-to/structured-outputs` },
  chatRest: { title: 'REST reference: chat (temperature, stop, frequency_penalty)', url: `${LEARN}/rest/api/microsoft-foundry/azureopenai/chat` },
  deploymentTypes: { title: 'Deployment types for Foundry Models', url: `${LEARN}/azure/foundry/foundry-models/concepts/deployment-types` },
  reasoning: { title: 'Reasoning models', url: `${LEARN}/azure/foundry/openai/how-to/reasoning` },
  managedCompute: { title: 'Deploy open-source models with managed compute', url: `${LEARN}/azure/foundry/how-to/deploy-models-managed` },
  dac: { title: 'DefaultAzureCredential class (Python)', url: `${LEARN}/python/api/azure-identity/azure.identity.defaultazurecredential` },
  runtime: { title: 'Agent runtime components (conversations, responses)', url: `${LEARN}/azure/foundry/agents/concepts/runtime-components` },
  codeInterpreter: { title: 'Code Interpreter tool', url: `${LEARN}/azure/foundry/agents/how-to/tools/code-interpreter` },
  fileSearch: { title: 'File search tool (vector store)', url: `${LEARN}/azure/foundry/agents/how-to/tools/file-search` },
  bing: { title: 'Grounding with Bing Search tools', url: `${LEARN}/azure/foundry/agents/how-to/tools/bing-tools` },
  functionCalling: { title: 'Function calling with agents', url: `${LEARN}/azure/foundry/agents/how-to/tools/function-calling` },
  aiSearchTool: { title: 'Connect an Azure AI Search index to agents', url: `${LEARN}/azure/foundry/agents/how-to/tools/ai-search` },
  openapi: { title: 'OpenAPI tools for agents', url: `${LEARN}/azure/foundry/agents/how-to/tools/openapi` },
  tracing: { title: 'Set up tracing for AI agents', url: `${LEARN}/azure/foundry/observability/how-to/trace-agent-setup` },
  sentiment: { title: 'Sentiment analysis and opinion mining', url: `${LEARN}/azure/ai-services/language-service/sentiment-opinion-mining/overview` },
  summarization: { title: 'Summarization (extractive and abstractive)', url: `${LEARN}/azure/ai-services/language-service/summarization/overview` },
  entityLinking: { title: 'Entity linking', url: `${LEARN}/azure/ai-services/language-service/entity-linking/overview` },
  qna: { title: 'Custom question answering', url: `${LEARN}/azure/ai-services/language-service/question-answering/overview` },
  langDetect: { title: 'Language detection', url: `${LEARN}/azure/ai-services/language-service/language-detection/overview` },
  speechUnit: { title: 'Training: Speech recognition (acoustic model, phonemes)', url: `${LEARN}/training/modules/introduction-ai-speech/3-speech-recognition` },
  ssml: { title: 'Speech Synthesis Markup Language (SSML)', url: `${LEARN}/azure/ai-services/speech-service/speech-synthesis-markup` },
  diarization: { title: 'Diarization quickstart', url: `${LEARN}/azure/ai-services/speech-service/get-started-stt-diarization` },
  customSpeech: { title: 'Custom speech overview', url: `${LEARN}/azure/ai-services/speech-service/custom-speech-overview` },
  keyword: { title: 'Keyword recognition overview', url: `${LEARN}/azure/ai-services/speech-service/keyword-recognition-overview` },
  pronunciation: { title: 'Pronunciation assessment', url: `${LEARN}/azure/ai-services/speech-service/how-to-pronunciation-assessment` },
  cvTasks: { title: 'Training: Computer vision tasks and techniques', url: `${LEARN}/training/modules/introduction-computer-vision/2-overview` },
  cnn: { title: 'Training: Convolutional neural networks', url: `${LEARN}/training/modules/introduction-computer-vision/4-computer-vision-models` },
  objectDetection: { title: 'Object detection (Image Analysis 4.0)', url: `${LEARN}/azure/ai-services/computer-vision/concept-object-detection-40` },
  thumbnails: { title: 'Smart-cropped thumbnails', url: `${LEARN}/azure/ai-services/computer-vision/concept-generate-thumbnails-40` },
  face: { title: 'Azure Face service and Limited Access', url: `${LEARN}/azure/ai-services/face/overview-identity` },
  imageAnalysisPy: { title: 'Quickstart: Image Analysis 4.0 (Python)', url: `${LEARN}/azure/ai-services/computer-vision/quickstarts-sdk/image-analysis-client-library-40?pivots=programming-language-python` },
  docIntel: { title: 'What is Azure Document Intelligence?', url: `${LEARN}/azure/ai-services/document-intelligence/overview` },
  layout: { title: 'Document Intelligence layout (tables, checkboxes)', url: `${LEARN}/azure/ai-services/document-intelligence/prebuilt/layout` },
  ieModule: { title: 'Training: Introduction to AI-powered information extraction', url: `${LEARN}/training/modules/introduction-information-extraction/` },
  cuDoc: { title: 'Content Understanding document overview (markdown)', url: `${LEARN}/azure/ai-services/content-understanding/document/overview` },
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

/**
 * The same for the regular quiz questions, by question id. Format: "ref-key: ids".
 * The lesson link comes from the question itself.
 */
const QUIZ_SPEC = `
studyGuide: w1
llmUnit: w6 g1 g2 g5 g6 g7 g9 g11 g12 g13
agents: w2 w4 w10 a1 a8 a15
cu: w3 e1 e6 e10 c14
cv: w5
stt: w7
sentiment: w8 t2 t6 t12 p14
imageGen: w9 v4 v11 i3 i6 i8
whatIsFoundry: w11 f9
rai: r1 r2 r3 r4 r5 r8 r9 r10
promptShields: r6 r14
raiFoundry: r7 r11 r15
contentFilter: r12
redTeam: r13
rag: g3 g4 g10 g14 f7
fineTuning: g8
chat: m1 m2 k2 k4 k7 k11 k14
deploymentTypes: m3 m5 m12 f14
provisioned: m4
reasoning: m6
quota: m7 m14
benchmarks: m8
chatRest: m9 m10 m11
managedCompute: m13
embeddings: m15
keyPhrases: t1
pii: t3
ner: t4
summarization: t5 t10
clu: t7
langDetect: t8
entityLinking: t9
qna: t11
translator: t13
captions: s1
tts: s2
ssml: s3 p13
diarization: s4
customSpeech: s5
speechTranslation: s6
keyword: s7
pronunciation: s8
speechUnit: s9
batch: s10
voiceLive: s11
objectDetection: v1 v12 i5
cvTasks: v2
ocr: v3 e4
captionsImg: v5 v10
cnn: v6 v8
face: v7
thumbnails: v9
cuSchema: e2 e3 c1 c3 c6 c8 c9 c10 c13
ieModule: e5
docIntel: e7
layout: e8
cuVideo: e9 c7
systemMessage: f2 f15
prompts: f3 f6 f11 f12
playgrounds: f4 f10 i11
architecture: f5
ragEval: f8
structured: f13
observability: f16
sdk: f1 k3 k5 k8 k13
dac: k1 k9
quickstart: k6 k10
responses: k12
runtime: a6 a7 a9
codeInterpreter: a2
fileSearch: a3 a12
bing: a4
functionCalling: a5
aiSearchTool: a10
tracing: a11
toolChoice: a13
openapi: a14
textAnalyticsSdk: p1 p8 p9
synthesize: p2 p3 p7
audioChat: p4 p12
recognize: p5 p10 p11
speechConfig: p6
vision: i1 i2 i7 i12
imageAnalysisPy: i4 i9 i10
cuQuickstart: c2 c11
cuPrebuilt: c4
cuAudio: c5
cuDoc: c12
`;

const QUIZ_REF = new Map<string, Ref>();
for (const line of QUIZ_SPEC.trim().split('\n')) {
  const [key, ids] = line.split(':');
  const ref = REFS[key.trim()];
  if (!ref) throw new Error(`bank-study: unknown ref in "${line}"`);
  for (const id of ids.trim().split(/\s+/)) QUIZ_REF.set(id, ref);
}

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

/** Study links for a regular question: its lesson and the Learn page for its feature. */
export function studyForQuestion(q: Question): Study | undefined {
  const lesson = LESSONS.find((x) => x.id === q.lesson);
  return lesson ? { lesson, ref: QUIZ_REF.get(q.id) ?? lesson.refs?.[0] } : undefined;
}
