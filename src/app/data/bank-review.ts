import { L, l } from '../core/models';
import { IconName } from '../shared/icon';

/**
 * A fast theory review of the 159 key questions (exam-bank.ts), grouped by topic.
 * One row = one idea: the name to remember, then the shortest hint that points to it.
 * Every row lists the bank question numbers it comes from, so the learner can open them.
 */
export interface ReviewPoint {
  /** The term, service, parameter or answer to remember. */
  key: L;
  text: L;
  qs: number[];
}

export interface ReviewTopic {
  id: string;
  icon: IconName;
  title: L;
  points: ReviewPoint[];
  traps?: ReviewPoint[];
}

/** The key is one string when it is the same in both languages, or [English, Vietnamese]. */
const p = (key: string | [string, string], en: string, vi: string, qs: number[]): ReviewPoint => ({
  key: typeof key === 'string' ? l(key, key) : l(key[0], key[1]),
  text: l(en, vi),
  qs,
});

export const REVIEW_TOPICS: ReviewTopic[] = [
  {
    id: 'rai',
    icon: 'shield',
    title: l('Responsible AI: 6 principles', 'Responsible AI: 6 nguyên tắc'),
    points: [
      p('Fairness', 'No bias by gender, race or age', 'Không thiên vị giới tính, chủng tộc, tuổi', [14, 24, 28, 106, 109, 121]),
      p('Reliability and safety', 'Stays stable with failures or missing values', 'Vẫn chạy ổn định khi có lỗi hoặc thiếu dữ liệu', [14, 83, 108, 132, 146, 159]),
      p('Privacy and security', 'Encrypt data, limit who can see it', 'Mã hoá dữ liệu, giới hạn người xem', [14, 80, 90, 109, 130, 132, 144]),
      p('Inclusiveness', 'Everyone can use it: screen readers, many languages', 'Ai cũng dùng được: trình đọc màn hình, nhiều ngôn ngữ', [26, 79, 126, 139, 144, 154]),
      p('Transparency', 'Users understand how it works and its limits', 'Người dùng hiểu cách hoạt động và giới hạn', [14, 25, 88, 89, 103, 105, 109, 119, 141, 144, 147, 158]),
      p('Accountability', 'People oversee it and own the final decision', 'Con người giám sát và chịu trách nhiệm cuối cùng', [19, 21, 91, 113, 156]),
    ],
    traps: [
      p(['High accuracy', 'Độ chính xác cao'], 'Does not prove fairness', 'Không chứng minh được fairness', [28]),
      p(['Same output for everyone', 'Ai cũng nhận kết quả giống nhau'], 'Is not what fairness means', 'Không phải ý nghĩa của fairness', [28]),
      p(['Reduce bias', 'Giảm thiên vị'], 'Use a representative sample; dropping sensitive fields is not enough', 'Dùng mẫu dữ liệu đại diện; chỉ xoá trường nhạy cảm là chưa đủ', [157]),
      p(['More users', 'Nhiều người dùng'], 'Does not mean more inclusive', 'Không có nghĩa là inclusive hơn', [79, 139]),
      p(['Publishing team names', 'Công bố tên nhóm'], 'Is not accountability', 'Không phải accountability', [19, 156]),
      p(['In production', 'Đã lên production'], 'Monitoring is still needed', 'Vẫn phải giám sát', [19, 146, 156]),
      p(['Recording why a decision was made', 'Ghi lại lý do quyết định'], 'Transparency, not accountability', 'Transparency, không phải accountability', [105, 109, 144]),
      p(['Performance, throughput', 'Hiệu năng, thông lượng'], 'Nothing to do with transparency', 'Không liên quan đến transparency', [89]),
    ],
  },
  {
    id: 'workloads',
    icon: 'layers',
    title: l('Picking the workload', 'Chọn đúng workload'),
    points: [
      p('Generative AI', 'Creates new text, images or emails', 'Tạo mới văn bản, ảnh, email', [16, 22, 27, 111]),
      p('Computer vision', 'Finds objects in images, video or cameras', 'Nhận diện vật thể trong ảnh, video, camera', [110, 114, 150, 155]),
      p('OCR', 'Reads text in images; part of computer vision', 'Đọc chữ trong ảnh; thuộc computer vision', [17, 112, 120]),
      p('NLP', 'Answers typed questions, classifies emails, finds sentiment', 'Trả lời câu hỏi, phân loại email, phân tích cảm xúc', [127, 128, 142, 143, 155]),
      p('Agent', 'A bot that answers from a knowledge base', 'Bot trả lời từ knowledge base', [115, 128]),
      p(['Forecasting', 'Dự báo'], 'Predicts sales from old data; not generative AI', 'Đoán doanh số từ dữ liệu cũ; không phải generative AI', [155]),
    ],
    traps: [
      p('Multimodal model', 'The key says: creates visual content from text prompts', 'Đáp án đề: tạo nội dung hình ảnh từ prompt văn bản', [76, 114]),
    ],
  },
  {
    id: 'language',
    icon: 'file',
    title: l('Azure Language', 'Azure Language'),
    points: [
      p('NER', 'People, places, organizations, dates, quantities', 'Người, địa điểm, tổ chức, ngày, số lượng', [20, 99, 134, 151, 153]),
      p('Key phrase extraction', 'Main topics and talking points', 'Chủ đề, ý chính', [59, 102]),
      p('extract_key_phrases()', 'The Python method for key phrases', 'Phương thức Python lấy key phrases', [59]),
      p('PII detection', 'Masks names and phone numbers', 'Che tên, số điện thoại', [131, 149]),
      p('Language understanding', 'Finds the intent: place an order, check a status', 'Hiểu ý định: đặt hàng, tra trạng thái', [95]),
      p('Translation', 'Shows reviews in each user’s language', 'Hiển thị review theo ngôn ngữ người dùng', [136]),
      p('Language detection', 'Tells which language a text is in', 'Nhận ra văn bản viết bằng tiếng gì', [153]),
      p('Azure Language MCP server', 'Lets an agent call Azure Language', 'Cho agent gọi Azure Language', [66, 68]),
      p('azure-ai-textanalytics', 'The Python package to install', 'Gói Python cần cài', [75]),
    ],
    traps: [
      p(['Handwritten signatures', 'Chữ ký tay'], 'Azure Language cannot detect them', 'Azure Language không phát hiện được', [153]),
    ],
  },
  {
    id: 'speech',
    icon: 'mic',
    title: l('Azure Speech', 'Azure Speech'),
    points: [
      p('Speech recognition', 'Speech → text: transcripts, captions', 'Giọng nói → chữ: biên bản, phụ đề', [77, 107, 117, 122, 124, 137, 140]),
      p('Speech synthesis', 'Text → speech: narration, phone notifications', 'Chữ → giọng nói: thuyết minh, thông báo điện thoại', [48, 107, 118, 122]),
      p('Batch transcription', 'Thousands of stored recordings', 'Hàng nghìn bản ghi có sẵn', [51, 84]),
      p('Speech translation', 'Outputs text or speech', 'Xuất ra chữ hoặc giọng nói', [84, 137]),
      p('Voice Live', 'Speech in, speech out; one service does it all', 'Nói vào, nói ra; một dịch vụ lo tất cả', [6]),
      p('SpeechConfig', 'The connection: key + endpoint', 'Kết nối: key + endpoint', [1, 133]),
      p('SpeechRecognizer', 'Class for speech → text', 'Class cho giọng nói → chữ', [62]),
      p('recognize_once()', 'Listens to one utterance', 'Nghe một câu nói', [7]),
      p('SpeechSynthesizer', 'Class for text → speech', 'Class cho chữ → giọng nói', [9]),
      p('AudioOutputConfig', 'Saves the speech to a file: filename="output.wav"', 'Lưu giọng nói ra file: filename="output.wav"', [9]),
    ],
    traps: [
      p('AudioConfig', 'Audio input, not output', 'Âm thanh vào, không phải ra', [1]),
      p('Text to speech', 'Does not translate', 'Không dịch sang ngôn ngữ khác', [107]),
      p(['Video frames', 'Khung hình video'], 'Azure Speech does not analyze them', 'Azure Speech không phân tích', [84]),
      p(['Voice-activated security key', 'Khoá mở bằng giọng nói'], 'Speaker recognition, not speech recognition', 'Speaker recognition, không phải speech recognition', [140]),
    ],
  },
  {
    id: 'cu',
    icon: 'database',
    title: l('Azure Content Understanding', 'Azure Content Understanding'),
    points: [
      p('Analyzer', 'Extracts fields by a schema, including nested ones', 'Trích xuất trường theo schema, kể cả trường lồng nhau', [5]),
      p('Schema', 'Defines which fields to extract', 'Quy định lấy trường nào', [34]),
      p(['Input', 'Đầu vào'], 'Documents, images, audio, video', 'Tài liệu, ảnh, âm thanh, video', [31, 70]),
      p(['Output', 'Đầu ra'], 'JSON', 'JSON', [31, 70]),
      p('Document analyzer', 'PDFs, scanned invoices', 'PDF, hoá đơn scan', [45]),
      p('Audio analyzer', 'Voicemail, WAV files', 'Voicemail, file WAV', [39, 45, 135]),
      p('Transcription', 'Turns audio or video into text', 'Chuyển âm thanh, video thành chữ', [37, 58]),
      p('Analyze API', 'Gets structured information from video', 'Lấy thông tin có cấu trúc từ video', [57]),
      p('begin_analyze()', 'Starts the job; pass analyzer_id', 'Bắt đầu phân tích; truyền analyzer_id', [42, 72]),
      p('poller.result()', 'Waits, then returns the result', 'Chờ xong rồi trả kết quả', [11, 42, 69]),
      p('Microsoft Foundry resource', 'What you must provision first', 'Thứ phải tạo trước', [46]),
    ],
    traps: [
      p(['Asynchronous', 'Bất đồng bộ'], 'The result is never in the same response', 'Kết quả không có ngay trong response đầu', [29, 69, 70]),
    ],
  },
  {
    id: 'models',
    icon: 'cloud',
    title: l('Foundry: choose and deploy a model', 'Foundry: chọn và deploy model'),
    points: [
      p('Model catalog', 'Find and deploy models', 'Tìm và deploy model', [50, 97]),
      p('Model leaderboard', 'Compare cost and quality', 'So sánh chi phí, chất lượng', [52]),
      p(['Region', 'Region'], 'Check model availability first', 'Kiểm tra trước: model có ở region đó không', [81, 123]),
      p('Provisioned', 'Fixed, reserved throughput', 'Thông lượng cố định, dành riêng', [104]),
      p('TPM', 'Processing speed and scale', 'Tốc độ và quy mô xử lý', [87]),
      p('Evaluators', 'Score quality and safety', 'Chấm chất lượng và an toàn', [49]),
      p('GPT', 'Writes and summarizes text', 'Viết và tóm tắt văn bản', [93, 94, 148]),
      p('DALL-E', 'Creates images. Retired March 4, 2026, now gpt-image', 'Tạo ảnh. Đã ngừng 04/03/2026, nay là gpt-image', [94, 96]),
      p('Whisper', 'Speech → text', 'Giọng nói → chữ', [116]),
      p('Embedding', 'Text → numeric vectors', 'Văn bản → vector số', [78, 116]),
    ],
    traps: [
      p('Fine-tuning', 'Not needed before deploying', 'Không cần trước khi deploy', [43, 97]),
      p('Playground', 'Tests a deployment, does not create it', 'Để thử deployment, không tạo ra deployment', [43, 97]),
      p('Evaluators', 'Do not retrain models or set token limits', 'Không huấn luyện lại model, không đặt giới hạn token', [49]),
      p('Transformer', 'An architecture, not a generative model type', 'Là kiến trúc, không phải loại model tạo sinh', [94]),
    ],
  },
  {
    id: 'api',
    icon: 'code',
    title: l('Foundry: call the model', 'Foundry: gọi model'),
    points: [
      p(['3 things the code needs', '3 thứ code cần'], 'Endpoint, credential, deployment name', 'Endpoint, credential, tên deployment', [30, 63, 100]),
      p('Endpoint', 'Where apps send requests', 'Nơi ứng dụng gửi request', [30, 41, 85]),
      p('model=', 'The deployment name, not the model name', 'Tên deployment, không phải tên model', [12, 23]),
      p('base_url', 'Starts with the resource name', 'Bắt đầu bằng tên resource', [12]),
      p('AIProjectClient', 'Access to deployments, agents, indexes', 'Truy cập deployments, agents, indexes', [56, 61]),
      p('Max Completion Tokens', 'Limits answer length and cost', 'Giới hạn độ dài và chi phí', [18]),
      p('Temperature', 'High = random, low = consistent', 'Cao = ngẫu nhiên, thấp = ổn định', [86]),
      p('Inference', 'The model predicts the next token', 'Model đoán token tiếp theo', [15, 86]),
    ],
    traps: [
      p('Temperature', 'Sent with each request, not set before deployment', 'Gửi theo từng request, không đặt trước khi deploy', [23]),
      p(['Generative model', 'Model tạo sinh'], 'Not retrained per request, does not copy documents', 'Không huấn luyện lại mỗi request, không chép tài liệu', [13, 15]),
      p('Foundry SDK', 'No hand-written HTTP, no extra web service', 'Không cần tự viết HTTP, không cần web service riêng', [56]),
    ],
  },
  {
    id: 'vision',
    icon: 'sparkles',
    title: l('Images and audio in prompts', 'Ảnh và âm thanh trong prompt'),
    points: [
      p('Multimodal model', 'Needed for any prompt with images', 'Bắt buộc khi prompt có ảnh', [36, 67, 71, 92, 125]),
      p('client.responses.create()', 'Sends text and image in one request', 'Gửi chữ và ảnh trong một request', [65, 73]),
      p('input_text', 'Content type for text', 'Loại nội dung cho chữ', [38]),
      p('input_image', 'Content type for images', 'Loại nội dung cho ảnh', [38, 44]),
      p('input_audio', 'Content type for audio', 'Loại nội dung cho âm thanh', [60, 145]),
      p(['2 ways to send an image', '2 cách gửi ảnh'], 'Public URL or base64', 'URL công khai hoặc base64', [2, 36, 40, 71]),
      p(['Local JPEG', 'Ảnh JPEG trên máy'], 'data:image/jpeg;base64,...', 'data:image/jpeg;base64,...', [47, 98]),
      p(['Fastest', 'Nhanh nhất'], 'One user message with both text and image', 'Một user message chứa cả chữ và ảnh', [35]),
      p('Image analysis', 'OCR, captions, tags', 'OCR, caption, tag', [82, 152]),
      p('Azure Vision', 'Reads handwritten letters', 'Đọc được thư viết tay', [101]),
      p(['Good prompt', 'Prompt tốt'], 'Describes the task', 'Mô tả rõ nhiệm vụ', [64]),
    ],
    traps: [
      p('Image analysis', 'Does not create images', 'Không tạo ảnh mới', [82]),
      p('C:\\, file:///', 'The service cannot read local paths', 'Dịch vụ không đọc được đường dẫn trên máy', [47, 98]),
      p('Embeddings endpoint', 'Not for sending audio', 'Không dùng để gửi âm thanh', [145]),
    ],
  },
  {
    id: 'agents',
    icon: 'cpu',
    title: l('Agents', 'Agents'),
    points: [
      p('System prompt / instructions', 'Role, behavior and limits', 'Vai trò, hành vi, giới hạn', [3, 4, 8, 10, 86]),
      p('tool_choice = auto', 'The model decides', 'Model tự quyết', [32]),
      p('tool_choice = none', 'Never calls a tool', 'Không gọi công cụ', [32]),
      p('tool_choice = required', 'Must call a tool', 'Bắt buộc gọi công cụ', [32, 33]),
      p(['Save', 'Lưu'], 'Creates a version to test', 'Tạo một phiên bản để thử', [138]),
      p('Publish', 'Gives a stable endpoint or channel', 'Cho endpoint ổn định hoặc kênh', [53, 138]),
      p(['Agent ID', 'Agent ID'], 'Playground, Code, .env variables', 'Playground, Code, biến .env', [55]),
      p('Playground', 'Uses the agent’s own configuration', 'Dùng đúng cấu hình của agent', [74]),
    ],
    traps: [
      p('System prompt', 'Does not authorize users or change TPM', 'Không phân quyền người dùng, không đổi TPM', [4]),
      p(['Testing in the playground', 'Thử trong playground'], 'No need to publish first', 'Không cần publish trước', [138]),
    ],
  },
];

/** Where the source answer and the current Microsoft docs differ: know both. */
export const REVIEW_DOUBTS: ReviewPoint[] = [
  p(['Q53, statement 3', 'Câu 53, ý 3'], 'The key says saving publishes the agent; Question 138 says publishing is separate', 'Đáp án đề: lưu là tự publish; Câu 138: publish là bước riêng', [53, 138]),
  p(['Publish today', 'Publish hiện nay'], 'New docs: creating an agent already gives an endpoint; publish sends it to Teams / M365', 'Tài liệu mới: tạo agent là có endpoint; publish để đưa lên Teams / M365', [53, 138]),
  p(['Q54', 'Câu 54'], 'Key: responses.create. Microsoft Learn: images.generate', 'Đáp án đề: responses.create. Microsoft Learn: images.generate', [54]),
  p(['Q47', 'Câu 47'], 'The key writes binary data; the real value is base64, as in Question 98', 'Đáp án đề ghi dữ liệu binary; thực tế là base64 như Câu 98', [47, 98]),
  p(['Q11, Q72', 'Câu 11, 72'], 'The code uses input_url; the current SDK uses inputs=[AnalysisInput(url=...)]', 'Code trong đề dùng input_url; SDK hiện tại dùng inputs=[AnalysisInput(url=...)]', [11, 72]),
  p(['Q129', 'Câu 129'], 'Broken question; the real answer is NER, as in Question 134', 'Câu bị lỗi; đáp án thật là NER như Câu 134', [129, 134]),
  p('Speaker recognition', 'Retired on September 30, 2025; still appears as an option', 'Đã ngừng từ 30/9/2025; vẫn xuất hiện trong lựa chọn', [140]),
];
