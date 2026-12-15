import { L, l } from '../core/models';
import { IconName } from '../shared/icon';

/**
 * A fast theory review of the 159 key questions (exam-bank.ts), grouped by topic.
 * Every point lists the bank question numbers it comes from, so the learner can open them.
 */
export interface ReviewPoint {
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

const p = (en: string, vi: string, qs: number[]): ReviewPoint => ({ text: l(en, vi), qs });

export const REVIEW_TOPICS: ReviewTopic[] = [
  {
    id: 'rai',
    icon: 'shield',
    title: l('Responsible AI: the 6 principles', 'Responsible AI: 6 nguyên tắc'),
    points: [
      p('Fairness: bias, demographic groups, gender / race / age, discriminate → compare results per group; use training data that represents the real population',
        'Fairness: bias, nhóm nhân khẩu học, giới tính / chủng tộc / tuổi, phân biệt đối xử → so sánh kết quả theo nhóm; dữ liệu huấn luyện đại diện cho người dùng thật',
        [14, 24, 28, 106, 109, 121, 157]),
      p('Reliability and safety: consistently, unexpected conditions, failures, unusual or missing values, self-driving cars → ongoing monitoring, feedback and evaluation',
        'Reliability and safety: hoạt động ổn định, điều kiện bất ngờ, lỗi, giá trị bất thường hoặc thiếu, xe tự lái → giám sát liên tục, phản hồi và đánh giá',
        [14, 83, 108, 132, 146, 159]),
      p('Privacy and security: encrypt, restrict access, role-based control, personal data visible only to approved users',
        'Privacy and security: mã hoá, giới hạn truy cập, phân quyền theo vai trò, dữ liệu cá nhân chỉ người được duyệt mới xem',
        [14, 80, 90, 109, 130, 132, 144]),
      p('Inclusiveness: everyone, impairments, screen readers, multiple languages, barriers that leave groups out',
        'Inclusiveness: mọi người, người khuyết tật, trình đọc màn hình, nhiều ngôn ngữ, rào cản khiến một nhóm bị bỏ lại',
        [26, 79, 126, 139, 144, 154]),
      p('Transparency: explainable, understandable, purpose and limitations, source of training data, documentation, recording why a decision was made',
        'Transparency: giải thích được, dễ hiểu, mục đích và giới hạn, nguồn dữ liệu huấn luyện, tài liệu, ghi lại lý do của quyết định',
        [14, 25, 88, 89, 103, 105, 109, 119, 141, 144, 147, 158]),
      p('Accountability: human oversight, human-in-the-loop, people remain responsible for the final decision',
        'Accountability: con người giám sát, human-in-the-loop, con người chịu trách nhiệm quyết định cuối cùng',
        [19, 21, 91, 156]),
      p('The 6 principles: fairness, reliability and safety, privacy and security, inclusiveness, transparency, accountability',
        'Sáu nguyên tắc: fairness, reliability and safety, privacy and security, inclusiveness, transparency, accountability',
        [113]),
    ],
    traps: [
      p('High overall accuracy does not prove fairness, and fairness does not mean everyone gets the same output.',
        'Độ chính xác tổng thể cao không chứng minh hệ thống công bằng, và fairness không có nghĩa là ai cũng nhận cùng một kết quả.', [28]),
      p('Removing protected fields does not remove bias: other fields act as proxies. Use a representative sample instead.',
        'Xoá các trường nhạy cảm không xoá được thiên vị vì trường khác có thể thay thế chúng. Hãy dùng mẫu dữ liệu đại diện.', [157]),
      p('More users does not mean more inclusive, and designing for the "typical" user is wrong.',
        'Nhiều người dùng không có nghĩa là toàn diện hơn, và thiết kế cho "người dùng điển hình" là sai.', [79, 139]),
      p('Publishing team names is not accountability. A system in production still needs monitoring.',
        'Chỉ công bố tên nhóm phát triển không tạo ra accountability. Hệ thống đã lên production vẫn cần giám sát.', [19, 156]),
      p('Recording the reasoning behind a decision → Transparency (not Accountability)',
        'Ghi lại lý do của quyết định → Transparency (không phải Accountability)', [109, 144]),
      p('Transparency is about understanding the system, not performance or throughput.',
        'Transparency là giúp hiểu hệ thống, không liên quan đến hiệu năng hay thông lượng.', [89]),
    ],
  },
  {
    id: 'workloads',
    icon: 'layers',
    title: l('Picking the workload', 'Chọn đúng loại workload'),
    points: [
      p('New content (text, images, emails, illustrations) → generative AI', 'Tạo nội dung mới (văn bản, ảnh, email, hình minh hoạ) → generative AI', [16, 22, 27, 111]),
      p('Reading text in images → OCR, part of computer vision', 'Đọc chữ trong ảnh → OCR, thuộc computer vision', [17, 112, 120]),
      p('Counting animals in video, recognizing bottles with a camera → computer vision', 'Đếm con vật trong video, nhận diện chai bằng camera → computer vision', [110, 150]),
      p('Understanding and answering questions, chatbots, classifying emails → NLP', 'Hiểu và trả lời câu hỏi, chatbot, phân loại email → NLP', [127, 128, 142, 143]),
      p('Predicting sales or car rentals from history → forecasting (classic ML), not generative AI', 'Dự đoán doanh số hoặc lượt thuê xe từ dữ liệu cũ → dự báo (ML truyền thống), không phải generative AI', [143, 155]),
      p('A bot that answers from a knowledge base → an agent', 'Bot trả lời từ knowledge base → an agent', [115]),
      p('Computer vision analyzes existing images (detect objects). The source says a multimodal model creates visual content from text prompts.',
        'Computer vision phân tích ảnh có sẵn (phát hiện vật thể). Tài liệu nói model đa phương thức tạo nội dung hình ảnh từ prompt văn bản.', [76, 114]),
    ],
  },
  {
    id: 'language',
    icon: 'file',
    title: l('Azure Language (azure-ai-textanalytics)', 'Azure Language (azure-ai-textanalytics)'),
    points: [
      p('NER: people, organizations, locations, dates, quantities, events, each with a category such as [Person] or [DateTime]',
        'NER: người, tổ chức, địa điểm, ngày, số lượng, sự kiện, mỗi mục có loại như [Person] hay [DateTime]', [20, 99, 134, 151, 153]),
      p('Key phrases: main topics and talking points, with no category; method extract_key_phrases()',
        'Key phrases: chủ đề và ý chính, không có loại; phương thức extract_key_phrases()', [59, 102]),
      p('Mask names and phone numbers → PII detection', 'Che tên và số điện thoại → PII detection', [131, 149]),
      p('Work out the intent to take orders or check status → language understanding', 'Nhận diện ý định để đặt hàng hay tra trạng thái → language understanding', [95]),
      p('Show English reviews in each user’s language → translation', 'Hiển thị đánh giá tiếng Anh theo ngôn ngữ của từng người → translation', [136]),
      p('Language detects which language a text is in, but cannot detect handwritten signatures (that is Vision / Document Intelligence).',
        'Language nhận diện được ngôn ngữ của văn bản, nhưng không phát hiện được chữ ký tay (đó là việc của Vision / Document Intelligence).', [153]),
      p('Let an agent call Language text analysis → Azure Language MCP server (Model Context Protocol)', 'Cho agent gọi phân tích văn bản của Language → Azure Language MCP server (Model Context Protocol)', [66, 68]),
      p('Python package for the Azure Language SDK → azure-ai-textanalytics', 'Gói Python của Azure Language SDK → azure-ai-textanalytics', [75]),
    ],
  },
  {
    id: 'speech',
    icon: 'mic',
    title: l('Azure Speech', 'Azure Speech'),
    points: [
      p('SpeechConfig: the connection, built from the resource key and endpoint (or region)', 'SpeechConfig: cấu hình kết nối, tạo từ key và endpoint (hoặc region) của resource', [1, 133]),
      p('SpeechRecognizer: speech to text; recognize_once() captures one utterance', 'SpeechRecognizer: giọng nói → văn bản; recognize_once() nghe một câu nói', [7, 62]),
      p('SpeechSynthesizer: text to speech; save to a file with AudioOutputConfig(filename="output.wav")', 'SpeechSynthesizer: văn bản → giọng nói; lưu ra file bằng AudioOutputConfig(filename="output.wav")', [9]),
      p('AudioConfig is audio input, AudioOutputConfig is audio output.', 'AudioConfig là âm thanh vào, AudioOutputConfig là âm thanh ra.', [1, 9]),
      p('Transcripts of calls or meetings, captions for videos → speech recognition', 'Biên bản cuộc gọi hoặc cuộc họp, phụ đề video → speech recognition', [117, 122, 140]),
      p('Read messages aloud, station announcements, video narration, phone notifications → speech synthesis', 'Đọc tin nhắn, thông báo ở ga, thuyết minh video, thông báo qua điện thoại → speech synthesis', [48, 107, 117, 118]),
      p('Thousands of stored recordings → batch transcription (no microphone needed)', 'Hàng nghìn bản ghi đã lưu → batch transcription (không cần micro)', [51, 84]),
      p('Speech translation can output text or speech. Speech does not analyze video frames.', 'Speech translation xuất ra được văn bản hoặc giọng nói. Speech không phân tích khung hình video.', [84, 137]),
      p('A voice-activated security key → speaker recognition, not speech recognition', 'Khoá bảo mật bằng giọng nói → speaker recognition, không phải speech recognition', [140]),
      p('Voice Live: speech to speech; combines speech to text, model reasoning and text to speech, and returns audio',
        'Voice Live: giọng nói sang giọng nói; gộp sẵn speech to text, suy luận của model và text to speech, trả về âm thanh', [6]),
      p('Spoken audio → text is Azure Speech; the Whisper model also does speech to text.', 'Giọng nói → văn bản là Azure Speech; model Whisper cũng làm speech to text.', [77, 116, 124]),
    ],
  },
  {
    id: 'cu',
    icon: 'database',
    title: l('Azure Content Understanding', 'Azure Content Understanding'),
    points: [
      p('Structured fields, including nested ones, by a schema → an analyzer; the schema defines which fields to extract',
        'Trường có cấu trúc, kể cả trường lồng nhau, theo schema → analyzer; schema quy định trường nào cần trích xuất', [5, 34]),
      p('Content: documents, images, audio and video, not only PDF. Output: JSON, not HTML or plain text.',
        'Nội dung: tài liệu, ảnh, âm thanh, video, không chỉ PDF. Kết quả: JSON, không phải HTML hay văn bản thuần.', [31, 70]),
      p('Asynchronous: client.begin_analyze(analyzer_id=..., input_url=url), then poller.result()',
        'Bất đồng bộ: client.begin_analyze(analyzer_id=..., input_url=url), rồi poller.result()', [11, 29, 42, 69, 72]),
      p('PDF or scanned invoices → document analyzer', 'PDF hoặc hoá đơn scan → document analyzer', [45]),
      p('Voicemail or WAV → audio analyzer', 'Voicemail hoặc WAV → audio analyzer', [39, 45, 135]),
      p('Audio or video to text → transcription (diarization only separates speakers)', 'Âm thanh hoặc video thành văn bản → transcription (diarization chỉ tách người nói)', [37, 58]),
      p('What to provision → a Microsoft Foundry resource (a project lives inside a resource)', 'Cần tạo gì → Microsoft Foundry resource (project nằm bên trong resource)', [46]),
      p('Structured information from video → the Analyze API in Content Understanding', 'Thông tin có cấu trúc từ video → Analyze API của Content Understanding', [57]),
    ],
  },
  {
    id: 'foundry',
    icon: 'cloud',
    title: l('Foundry: models, deployments, calling the API', 'Foundry: model, deployment, gọi API'),
    points: [
      p('Find, compare and deploy models → model catalog; compare cost, quality and throughput → model leaderboard',
        'Tìm, so sánh và deploy model → model catalog; so sánh chi phí, chất lượng, thông lượng → model leaderboard', [50, 52]),
      p('Base models deploy directly, no fine-tuning needed. Deploy first, then test in the playground; the playground does not create the deployment.',
        'Model gốc deploy được ngay, không cần fine-tune. Deploy trước rồi thử trong playground; playground không tạo deployment.', [43, 97]),
      p('First thing to check before deploying → model availability in the Azure region', 'Điều cần kiểm tra đầu tiên trước khi deploy → model có sẵn ở region đó không', [81, 123]),
      p('A fixed, reserved amount of throughput → provisioned deployment (PTU)', 'Thông lượng cố định, dành riêng → provisioned deployment (PTU)', [104]),
      p('TPM: speed and scale of processing, not the length or content of answers', 'TPM: tốc độ và lượng xử lý, không đổi độ dài hay nội dung câu trả lời', [87]),
      p('Limit answer length and cost → Max Completion Tokens', 'Giới hạn độ dài câu trả lời và chi phí → Max Completion Tokens', [18]),
      p('Temperature: higher = more random, lower = more consistent; it is sent with each request, not set at deployment',
        'Temperature: cao = ngẫu nhiên hơn, thấp = ổn định hơn; được gửi kèm mỗi request, không đặt lúc deploy', [23, 86]),
      p('An app calls the endpoint of the deployment, with credentials.', 'Ứng dụng gọi endpoint của deployment, kèm thông tin xác thực.', [30, 41, 85]),
      p('Code needs 3 things → endpoint URL, Entra ID credential, deployment name', 'Code cần 3 thứ → endpoint URL, Entra ID credential, tên deployment', [63, 100]),
      p('On Azure, model= is the deployment name (my-mini-gpt); the host is the resource name (resource1.openai.azure.com)',
        'Trên Azure, model= là tên deployment (my-mini-gpt); host là tên resource (resource1.openai.azure.com)', [12, 23]),
      p('AIProjectClient: entry point to deployments, agents and indexes; the SDK builds the HTTP calls for you',
        'AIProjectClient: điểm vào cho deployments, agents, indexes; SDK tự tạo các lệnh HTTP', [56, 61]),
      p('Generative AI predicts the next token at inference time; it is not retrained per request and does not copy stored documents.',
        'Generative AI dự đoán token tiếp theo ở giai đoạn inference; không huấn luyện lại mỗi request và không sao chép tài liệu có sẵn.', [13, 15, 86]),
      p('Evaluators: score quality and safety; they do not retrain models or set token limits', 'Evaluator: chấm điểm chất lượng và an toàn; không huấn luyện lại model, không đặt giới hạn token', [49]),
      p('Models: GPT writes and summarizes text, DALL-E / gpt-image creates images (prompt + size + n + style), Whisper does speech to text, embeddings make vectors',
        'Model: GPT viết và tóm tắt văn bản, DALL-E / gpt-image tạo ảnh (prompt + size + n + style), Whisper chuyển giọng nói thành văn bản, embedding tạo vector', [78, 93, 96, 116, 148]),
      p('GPT and DALL-E are generative models; transformer is an architecture; NLP and computer vision are fields.',
        'GPT và DALL-E là model tạo sinh; transformer là kiến trúc; NLP và computer vision là lĩnh vực.', [94]),
    ],
  },
  {
    id: 'vision',
    icon: 'sparkles',
    title: l('Multimodal and vision (Responses API)', 'Multimodal / vision (Responses API)'),
    points: [
      p('Text and image in one request → client.responses.create(model=..., input=...)', 'Văn bản và ảnh trong một request → client.responses.create(model=..., input=...)', [65, 73]),
      p('Fastest structure → one user message with both a text item and an image item', 'Cấu trúc nhanh nhất → một user message chứa cả mục văn bản và mục ảnh', [35]),
      p('Content types: "input_text" for text, "input_image" with image_url for images', 'Loại nội dung: "input_text" cho văn bản, "input_image" kèm image_url cho ảnh', [38, 44]),
      p('Two image formats → a public URL or base64 data', 'Hai cách gửi ảnh → URL công khai hoặc dữ liệu base64', [2, 36, 40]),
      p('A local JPEG → data:image/jpeg;base64,... (not C:\\ or file:/// paths)', 'Ảnh JPEG trên máy → data:image/jpeg;base64,... (không dùng đường dẫn C:\\ hay file:///)', [47, 98]),
      p('Images in prompts need a multimodal model; one prompt can hold several images; the playground takes an upload or a URL',
        'Prompt có ảnh cần model đa phương thức; một prompt chứa được nhiều ảnh; playground nhận ảnh tải lên hoặc URL', [36, 67, 71, 92, 125]),
      p('Image analysis does OCR, captions and tags; it does not create images.', 'Image analysis làm OCR, tạo caption và tag; không tạo ảnh mới.', [82, 152]),
      p('Azure Vision OCR (Read) reads handwritten letters.', 'OCR (Read) của Azure Vision đọc được thư viết tay.', [101]),
      p('Audio in a chat request → an input_audio item in the user message (not the embeddings endpoint)', 'Âm thanh trong chat request → mục input_audio trong user message (không qua endpoint embeddings)', [60, 145]),
      p('A good prompt clearly describes the task.', 'Prompt tốt mô tả rõ nhiệm vụ.', [64]),
    ],
  },
  {
    id: 'agents',
    icon: 'cpu',
    title: l('Agents', 'Agents'),
    points: [
      p('Role, behavior and constraints → system prompt / instructions', 'Vai trò, hành vi và ràng buộc → system prompt / instructions', [3, 8, 10]),
      p('A system prompt does not authorize users, pick the model or region, or change TPM.', 'System prompt không phân quyền người dùng, không chọn model hay region, không đổi TPM.', [4, 8]),
      p('tool_choice: auto = the model decides, none = no tools, required = must call a tool', 'tool_choice: auto = model tự quyết, none = không gọi công cụ, required = bắt buộc gọi công cụ', [32, 33]),
      p('Saving an agent creates a version you can test in the playground; publishing gives a stable endpoint or channel.',
        'Lưu agent tạo một phiên bản thử được trong playground; publish cho endpoint ổn định hoặc kênh.', [53, 138]),
      p('Find the agent ID → Playground → Code → .env variables', 'Tìm agent ID → Playground → Code → biến .env', [55]),
      p('The playground tests the agent with its own configuration (instructions, model, tools).', 'Playground thử agent với chính cấu hình của nó (instructions, model, tools).', [74]),
    ],
  },
];

/** Source answers that are doubtful: know both versions. */
export const REVIEW_DOUBTS: ReviewPoint[] = [
  p('Question 53, statement 3: the source says saving publishes the agent (Yes), but Question 138 and the official docs say publishing is a separate step.',
    'Câu 53, ý 3: tài liệu gốc nói lưu là tự publish (Yes), nhưng Câu 138 và tài liệu chính thức nói publish là bước riêng.', [53, 138]),
  p('Question 54: the source answer is responses.create, but in the OpenAI SDK the Images API call is images.generate.',
    'Câu 54: đáp án tài liệu là responses.create, nhưng trong OpenAI SDK, Images API là images.generate.', [54]),
  p('Question 129 is broken in the source; the real answer for people, places and events is NER, as in Question 134.',
    'Câu 129 bị lỗi trong tài liệu; đáp án thật cho người, địa điểm, sự kiện là NER, giống Câu 134.', [129, 134]),
];
