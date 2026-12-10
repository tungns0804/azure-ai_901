import { l } from '../core/models';

/** "Which service?" drill used on the summary page. */
export const PICK_TABLE = [
  [l('Write a product description', 'Viết mô tả sản phẩm'), l('Generative model (GPT) in Foundry Models', 'Model tạo sinh (GPT) trong Foundry Models')],
  [l('Answer from internal documents', 'Trả lời từ tài liệu nội bộ'), l('RAG: Azure AI Search + chat model', 'RAG: Azure AI Search + model chat')],
  [l('Bot that uses tools to finish tasks', 'Bot dùng công cụ để hoàn thành việc'), l('Foundry Agent Service', 'Foundry Agent Service')],
  [l('Positive or negative review', 'Review tích cực hay tiêu cực'), l('Azure Language: sentiment analysis', 'Azure Language: phân tích cảm xúc')],
  [l('Hide personal data in text', 'Che dữ liệu cá nhân trong văn bản'), l('Azure Language: PII detection', 'Azure Language: phát hiện PII')],
  [l('Understand a voice command intent', 'Hiểu ý định của lệnh giọng nói'), l('Azure Language: CLU', 'Azure Language: CLU')],
  [l('Live meeting captions', 'Phụ đề cuộc họp trực tiếp'), l('Azure Speech: speech to text', 'Azure Speech: giọng nói thành chữ')],
  [l('Read text aloud', 'Đọc to văn bản'), l('Azure Speech: text to speech (+ SSML)', 'Azure Speech: chữ thành giọng nói (+ SSML)')],
  [l('Translate live speech', 'Dịch lời nói trực tiếp'), l('Azure Speech: speech translation', 'Azure Speech: dịch giọng nói')],
  [l('Translate documents or text', 'Dịch tài liệu hoặc văn bản'), l('Azure Translator', 'Azure Translator')],
  [l('Ask questions about a photo', 'Hỏi đáp về một bức ảnh'), l('Multimodal model (GPT-4.1 / GPT-4o)', 'Model đa phương thức (GPT-4.1 / GPT-4o)')],
  [l('Boxes around objects / OCR at scale', 'Khung bao đối tượng / OCR quy mô lớn'), l('Azure Vision Image Analysis', 'Azure Vision Image Analysis')],
  [l('Create an image from text', 'Tạo ảnh từ văn bản'), l('gpt-image-2 / gpt-image-1', 'gpt-image-2 / gpt-image-1')],
  [l('Fields from invoices, calls and videos', 'Trường dữ liệu từ hoá đơn, cuộc gọi và video'), l('Azure Content Understanding', 'Azure Content Understanding')],
  [l('Semantic search by meaning', 'Tìm kiếm theo ngữ nghĩa'), l('Embedding model (text-embedding-3)', 'Model embedding (text-embedding-3)')],
  [l('Block jailbreak attempts', 'Chặn tấn công jailbreak'), l('Content safety: Prompt Shields', 'Content safety: Prompt Shields')],
];
