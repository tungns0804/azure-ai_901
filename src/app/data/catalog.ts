import { LessonMeta, l } from '../core/models';

/**
 * The small list every page can afford to load. The heavy data (lesson text, questions,
 * explanations) is downloaded only by the page that shows it.
 * scripts/check-content.mjs checks the counts below against the real data.
 */
export const LESSONS: LessonMeta[] = [
  {
    id: 'ai-workloads', domain: 1, order: 1, illo: 'workloads', minutes: 35, questions: 11,
    title: l('Common AI workloads', 'Các loại workload AI phổ biến'),
    subtitle: l('Recognise the six workloads the exam asks about', 'Nhận diện 6 loại workload mà đề thi hay hỏi'),
  },
  {
    id: 'responsible-ai', domain: 1, order: 2, illo: 'responsible', minutes: 40, questions: 15,
    title: l('Responsible AI principles', 'Các nguyên tắc AI có trách nhiệm'),
    subtitle: l('Six principles Microsoft uses to build trustworthy AI', 'Sáu nguyên tắc Microsoft dùng để xây dựng AI đáng tin cậy'),
  },
  {
    id: 'genai-basics', domain: 1, order: 3, illo: 'genai', minutes: 45, questions: 14,
    title: l('How generative AI models work', 'Model AI tạo sinh hoạt động thế nào'),
    subtitle: l('Tokens, embeddings, transformers and grounding', 'Token, embedding, transformer và grounding'),
  },
  {
    id: 'models-deploy', domain: 1, order: 4, illo: 'model', minutes: 45, questions: 15,
    title: l('Choosing and deploying models', 'Chọn và triển khai model'),
    subtitle: l('Model catalog, deployment types and parameters', 'Danh mục model, kiểu triển khai và tham số'),
  },
  {
    id: 'text-analysis', domain: 1, order: 5, illo: 'text', minutes: 35, questions: 13,
    title: l('Text analysis techniques', 'Kỹ thuật phân tích văn bản'),
    subtitle: l('Key phrases, entities, sentiment and summaries', 'Cụm từ khoá, thực thể, cảm xúc và tóm tắt'),
  },
  {
    id: 'speech', domain: 1, order: 6, illo: 'speech', minutes: 30, questions: 11,
    title: l('Speech recognition and synthesis', 'Nhận dạng và tổng hợp giọng nói'),
    subtitle: l('Speech to text, text to speech and translation', 'Giọng nói thành chữ, chữ thành giọng nói và dịch'),
  },
  {
    id: 'vision', domain: 1, order: 7, illo: 'vision', minutes: 40, questions: 12,
    title: l('Computer vision and image generation', 'Thị giác máy tính và tạo ảnh'),
    subtitle: l('From classification to diffusion models', 'Từ phân loại ảnh đến model khuếch tán'),
  },
  {
    id: 'info-extraction', domain: 1, order: 8, illo: 'extract', minutes: 30, questions: 10,
    title: l('Information extraction', 'Trích xuất thông tin'),
    subtitle: l('Turning documents, images, audio and video into data', 'Biến tài liệu, ảnh, audio và video thành dữ liệu'),
  },
  {
    id: 'foundry-prompts', domain: 2, order: 9, illo: 'foundry', minutes: 50, questions: 16,
    title: l('Foundry portal, deployments and prompts', 'Foundry portal, triển khai và prompt'),
    subtitle: l('Deploy a model, test it in the playground and write good prompts', 'Triển khai model, thử trong playground và viết prompt tốt'),
  },
  {
    id: 'foundry-sdk', domain: 2, order: 10, illo: 'code', minutes: 50, questions: 14,
    title: l('Build a chat client with the Foundry SDK', 'Xây dựng chat client bằng Foundry SDK'),
    subtitle: l('Connect to a project and call a deployed model from Python', 'Kết nối project và gọi model đã triển khai từ Python'),
  },
  {
    id: 'agents', domain: 2, order: 11, illo: 'agent', minutes: 50, questions: 15,
    title: l('Build a single agent in Foundry', 'Xây dựng một agent trong Foundry'),
    subtitle: l('Instructions, tools, conversations and a client app', 'Chỉ dẫn, công cụ, conversation và ứng dụng client'),
  },
  {
    id: 'text-speech-apps', domain: 2, order: 12, illo: 'speech', minutes: 50, questions: 14,
    title: l('Text and speech apps in Foundry', 'Ứng dụng văn bản và giọng nói trong Foundry'),
    subtitle: l('Azure Language, Azure Speech and spoken prompts', 'Azure Language, Azure Speech và prompt bằng giọng nói'),
  },
  {
    id: 'vision-apps', domain: 2, order: 13, illo: 'vision', minutes: 45, questions: 12,
    title: l('Vision and image generation apps', 'Ứng dụng thị giác và tạo ảnh'),
    subtitle: l('Images in prompts, generating images and Azure Vision', 'Ảnh trong prompt, tạo ảnh và Azure Vision'),
  },
  {
    id: 'content-understanding', domain: 2, order: 14, illo: 'extract', minutes: 55, questions: 14,
    title: l('Azure Content Understanding', 'Azure Content Understanding'),
    subtitle: l('Extract fields from documents, images, audio and video', 'Trích xuất trường từ tài liệu, ảnh, audio và video'),
  },
];

export const QUESTION_TOTAL = LESSONS.reduce((n, x) => n + x.questions, 0);
export const questionsIn = (domain: 1 | 2) => LESSONS.reduce((n, x) => n + (x.domain === domain ? x.questions : 0), 0);
/** Questions in the key question bank (exam-bank.ts). */
export const BANK_TOTAL = 159;
/** Days in the study plan (roadmap.ts). */
export const PLAN_DAYS = 21;

const byId = new Map(LESSONS.map((x) => [x.id, x]));
export const getLesson = (id: string | undefined) => (id ? byId.get(id) : undefined);
