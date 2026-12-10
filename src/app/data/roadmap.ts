import { PlanDay, l } from '../core/models';

/**
 * A compressed 21-day sprint (~44 hours) so the exam can be taken in January.
 * Week 1: Domain 1 concepts. Week 2: Domain 2 Foundry hands-on. Week 3: exam mode.
 */
export const PLAN: PlanDay[] = [
  // ── Week 1
  {
    day: 1, hours: 1.5, focus: 'learn',
    title: l('Kick-off and AI workloads', 'Khởi động và các workload AI'),
    tasks: [
      { text: l('Book your exam slot now. A fixed date keeps you moving.', 'Đặt lịch thi ngay. Có ngày cố định sẽ giữ bạn đúng tiến độ.') },
      { text: l('Create a free Azure account or sandbox for the labs.', 'Tạo tài khoản Azure miễn phí hoặc sandbox để làm lab.') },
      { text: l('Lesson 1: Common AI workloads.', 'Bài 1: Các loại workload AI phổ biến.'), lesson: 'ai-workloads' },
      { text: l('Quiz on lesson 1.', 'Làm quiz bài 1.'), lesson: 'ai-workloads', quiz: 'lesson' },
    ],
  },
  {
    day: 2, hours: 1.5, focus: 'learn',
    title: l('Responsible AI', 'AI có trách nhiệm'),
    tasks: [
      { text: l('Lesson 2: Responsible AI principles.', 'Bài 2: Các nguyên tắc AI có trách nhiệm.'), lesson: 'responsible-ai' },
      { text: l('Write the six principles from memory.', 'Viết lại sáu nguyên tắc mà không nhìn tài liệu.') },
      { text: l('Quiz on lesson 2. Target: 100%.', 'Làm quiz bài 2. Mục tiêu: 100%.'), lesson: 'responsible-ai', quiz: 'lesson' },
    ],
  },
  {
    day: 3, hours: 2, focus: 'learn',
    title: l('How generative AI works', 'AI tạo sinh hoạt động thế nào'),
    tasks: [
      { text: l('Lesson 3: Tokens, embeddings, transformers, RAG.', 'Bài 3: Token, embedding, transformer, RAG.'), lesson: 'genai-basics' },
      { text: l('Explain RAG in 3 steps out loud.', 'Nói to 3 bước của RAG.') },
      { text: l('Quiz on lesson 3.', 'Làm quiz bài 3.'), lesson: 'genai-basics', quiz: 'lesson' },
    ],
  },
  {
    day: 4, hours: 2, focus: 'learn',
    title: l('Models, deployments and parameters', 'Model, triển khai và tham số'),
    tasks: [
      { text: l('Lesson 4: Choosing and deploying models.', 'Bài 4: Chọn và triển khai model.'), lesson: 'models-deploy' },
      { text: l('Browse the model catalog in the Foundry portal for 15 minutes.', 'Duyệt danh mục model trong Foundry portal 15 phút.') },
      { text: l('Quiz on lesson 4.', 'Làm quiz bài 4.'), lesson: 'models-deploy', quiz: 'lesson' },
    ],
  },
  {
    day: 5, hours: 2, focus: 'learn',
    title: l('Text analysis and speech', 'Phân tích văn bản và giọng nói'),
    tasks: [
      { text: l('Lesson 5: Text analysis techniques.', 'Bài 5: Kỹ thuật phân tích văn bản.'), lesson: 'text-analysis' },
      { text: l('Lesson 6: Speech recognition and synthesis.', 'Bài 6: Nhận dạng và tổng hợp giọng nói.'), lesson: 'speech' },
      { text: l('Quiz on lessons 5 and 6.', 'Làm quiz bài 5 và 6.'), lesson: 'speech', quiz: 'lesson' },
    ],
  },
  {
    day: 6, hours: 2, focus: 'learn',
    title: l('Vision and information extraction', 'Thị giác và trích xuất thông tin'),
    tasks: [
      { text: l('Lesson 7: Computer vision and image generation.', 'Bài 7: Thị giác máy tính và tạo ảnh.'), lesson: 'vision' },
      { text: l('Lesson 8: Information extraction.', 'Bài 8: Trích xuất thông tin.'), lesson: 'info-extraction' },
      { text: l('Quiz on lessons 7 and 8.', 'Làm quiz bài 7 và 8.'), lesson: 'info-extraction', quiz: 'lesson' },
    ],
  },
  {
    day: 7, hours: 2.5, focus: 'review',
    title: l('Domain 1 checkpoint', 'Kiểm tra Phần 1'),
    tasks: [
      { text: l('Read the summary sheet for Domain 1.', 'Đọc bảng tóm tắt Phần 1.') },
      { text: l('Domain 1 drill. Target: 80% or more.', 'Luyện Phần 1. Mục tiêu: từ 80% trở lên.'), quiz: 'd1' },
      { text: l('Redo every wrong answer until it is correct.', 'Làm lại mọi câu sai cho đến khi đúng.'), quiz: 'wrong' },
    ],
  },
  // ── Week 2
  {
    day: 8, hours: 2, focus: 'learn',
    title: l('Foundry portal and prompts', 'Foundry portal và prompt'),
    tasks: [
      { text: l('Lesson 9: Foundry portal, deployments and prompts.', 'Bài 9: Foundry portal, triển khai và prompt.'), lesson: 'foundry-prompts' },
      { text: l('Lab: create a project, deploy gpt-4.1-mini and test it in the chat playground.', 'Lab: tạo project, triển khai gpt-4.1-mini và thử trong chat playground.') },
      { text: l('Quiz on lesson 9.', 'Làm quiz bài 9.'), lesson: 'foundry-prompts', quiz: 'lesson' },
    ],
  },
  {
    day: 9, hours: 2, focus: 'learn',
    title: l('Chat client with the SDK', 'Chat client bằng SDK'),
    tasks: [
      { text: l('Lesson 10: Build a chat client with the Foundry SDK.', 'Bài 10: Xây dựng chat client bằng Foundry SDK.'), lesson: 'foundry-sdk' },
      { text: l('Lab: run the Python chat loop against your deployment.', 'Lab: chạy vòng lặp chat Python với deployment của bạn.') },
      { text: l('Quiz on lesson 10.', 'Làm quiz bài 10.'), lesson: 'foundry-sdk', quiz: 'lesson' },
    ],
  },
  {
    day: 10, hours: 2.5, focus: 'learn',
    title: l('Agents', 'Agent'),
    tasks: [
      { text: l('Lesson 11: Build a single agent in Foundry.', 'Bài 11: Xây dựng một agent trong Foundry.'), lesson: 'agents' },
      { text: l('Lab: create an agent with file search and code interpreter.', 'Lab: tạo agent có file search và code interpreter.') },
      { text: l('Quiz on lesson 11.', 'Làm quiz bài 11.'), lesson: 'agents', quiz: 'lesson' },
    ],
  },
  {
    day: 11, hours: 2, focus: 'learn',
    title: l('Text and speech apps', 'Ứng dụng văn bản và giọng nói'),
    tasks: [
      { text: l('Lesson 12: Text and speech apps in Foundry.', 'Bài 12: Ứng dụng văn bản và giọng nói trong Foundry.'), lesson: 'text-speech-apps' },
      { text: l('Lab: try speech to text and text to speech in the portal.', 'Lab: thử giọng nói thành chữ và chữ thành giọng nói trong portal.') },
      { text: l('Quiz on lesson 12.', 'Làm quiz bài 12.'), lesson: 'text-speech-apps', quiz: 'lesson' },
    ],
  },
  {
    day: 12, hours: 2, focus: 'learn',
    title: l('Vision and image generation apps', 'Ứng dụng thị giác và tạo ảnh'),
    tasks: [
      { text: l('Lesson 13: Vision and image generation apps.', 'Bài 13: Ứng dụng thị giác và tạo ảnh.'), lesson: 'vision-apps' },
      { text: l('Open the Architecture page and watch the four scenarios.', 'Mở trang Kiến trúc và xem bốn tình huống.') },
      { text: l('Lab: attach an image in the chat playground, then generate one image with gpt-image-2.', 'Lab: đính kèm ảnh trong chat playground, rồi tạo một ảnh bằng gpt-image-2.') },
      { text: l('Quiz on lesson 13.', 'Làm quiz bài 13.'), lesson: 'vision-apps', quiz: 'lesson' },
    ],
  },
  {
    day: 13, hours: 2.5, focus: 'learn',
    title: l('Content Understanding', 'Content Understanding'),
    tasks: [
      { text: l('Lesson 14: Azure Content Understanding.', 'Bài 14: Azure Content Understanding.'), lesson: 'content-understanding' },
      { text: l('Lab: build an analyzer for an invoice with 3 fields.', 'Lab: tạo analyzer cho hoá đơn với 3 trường.') },
      { text: l('Quiz on lesson 14.', 'Làm quiz bài 14.'), lesson: 'content-understanding', quiz: 'lesson' },
    ],
  },
  {
    day: 14, hours: 2.5, focus: 'review',
    title: l('Domain 2 checkpoint', 'Kiểm tra Phần 2'),
    tasks: [
      { text: l('Read the summary sheet for Domain 2.', 'Đọc bảng tóm tắt Phần 2.') },
      { text: l('Domain 2 drill. Target: 80% or more.', 'Luyện Phần 2. Mục tiêu: từ 80% trở lên.'), quiz: 'd2' },
      { text: l('Redo every wrong answer.', 'Làm lại mọi câu sai.'), quiz: 'wrong' },
    ],
  },
  // ── Week 3
  {
    day: 15, hours: 2.5, focus: 'exam',
    title: l('Mock exam #1', 'Thi thử lần 1'),
    tasks: [
      { text: l('Full timed mock exam. No notes.', 'Thi thử đầy đủ có tính giờ. Không xem tài liệu.'), quiz: 'mock' },
      { text: l('Read every explanation, including the ones you got right.', 'Đọc mọi lời giải thích, kể cả câu đã làm đúng.') },
    ],
  },
  {
    day: 16, hours: 2, focus: 'review',
    title: l('Fix weak areas', 'Khắc phục điểm yếu'),
    tasks: [
      { text: l('Re-read the lessons of your weakest domain.', 'Đọc lại các bài thuộc phần yếu nhất.') },
      { text: l('Review mistakes until the list is empty.', 'Ôn câu sai cho đến khi danh sách trống.'), quiz: 'wrong' },
      { text: l('Flashcards: one full round.', 'Thẻ ghi nhớ: một vòng đầy đủ.') },
    ],
  },
  {
    day: 17, hours: 2.5, focus: 'exam',
    title: l('Mock exam #2', 'Thi thử lần 2'),
    tasks: [
      { text: l('Full timed mock exam. Target: 80% or more.', 'Thi thử đầy đủ có tính giờ. Mục tiêu: từ 80% trở lên.'), quiz: 'mock' },
      { text: l('Review mistakes.', 'Ôn câu sai.'), quiz: 'wrong' },
    ],
  },
  {
    day: 18, hours: 2, focus: 'practice',
    title: l('Official practice assessment', 'Bài đánh giá luyện tập chính thức'),
    tasks: [
      { text: l('Take the free Microsoft practice assessment for AI-901 (aka.ms/AI901-PA).', 'Làm bài đánh giá luyện tập miễn phí của Microsoft cho AI-901 (aka.ms/AI901-PA).') },
      { text: l('Repeat one lab you found difficult.', 'Làm lại một lab bạn thấy khó.') },
    ],
  },
  {
    day: 19, hours: 2.5, focus: 'exam',
    title: l('Mock exam #3', 'Thi thử lần 3'),
    tasks: [
      { text: l('Full timed mock exam. Target: 85% or more.', 'Thi thử đầy đủ có tính giờ. Mục tiêu: từ 85% trở lên.'), quiz: 'mock' },
      { text: l('Review mistakes.', 'Ôn câu sai.'), quiz: 'wrong' },
    ],
  },
  {
    day: 20, hours: 1.5, focus: 'review',
    title: l('Light review', 'Ôn nhẹ'),
    tasks: [
      { text: l('Read the whole summary sheet once.', 'Đọc toàn bộ bảng tóm tắt một lần.') },
      { text: l('Do the "Which service?" table without looking at the answers.', 'Làm bảng "Chọn dịch vụ nào?" mà không nhìn đáp án.') },
      { text: l('Quick 10 warm-up.', 'Khởi động với Nhanh 10 câu.'), quiz: 'quick' },
      { text: l('Sleep early.', 'Ngủ sớm.') },
    ],
  },
  {
    day: 21, hours: 1, focus: 'exam',
    title: l('Ready for exam day', 'Sẵn sàng ngày thi'),
    tasks: [
      { text: l('Quick 10 warm-up. Do not learn new topics today.', 'Khởi động Nhanh 10 câu. Hôm nay không học chủ đề mới.'), quiz: 'quick' },
      { text: l('Check ID, room and system test for an online exam.', 'Kiểm tra giấy tờ, phòng và system test nếu thi online.') },
      { text: l('Read each question twice. Flag hard ones and come back.', 'Đọc mỗi câu hai lần. Đánh dấu câu khó rồi quay lại.') },
    ],
  },
];

export const TOTAL_HOURS = PLAN.reduce((s, d) => s + d.hours, 0);
