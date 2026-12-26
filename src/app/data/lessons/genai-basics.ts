import { LessonBody, l, r } from '../../core/models';

export const LESSON: LessonBody = {
  plain: [
    l('A language model is a phone keyboard that suggests the next word, only far better.', 'Model ngôn ngữ giống bàn phím gợi ý từ tiếp theo, chỉ là giỏi hơn rất nhiều.'),
    l('It predicts text. It does not look facts up, so it can sound sure and be wrong.', 'Nó đoán chữ, không tra cứu sự thật, nên có thể nói chắc chắn mà vẫn sai.'),
  ],
  sections: [
    {
      heading: l('How it writes an answer', 'Cách nó viết câu trả lời'),
      diagram: 'next-token',
      facts: [
        r('1. Read', '1. Đọc', 'Split the prompt into tokens', 'Tách prompt thành token'),
        r('2. Predict', '2. Dự đoán', 'Pick one likely next token', 'Chọn một token có khả năng đi tiếp'),
        r('3. Repeat', '3. Lặp lại', 'Add it to the input and predict again', 'Thêm vào đầu vào rồi đoán tiếp'),
        r('Completion', 'Completion', 'The finished answer', 'Câu trả lời hoàn chỉnh'),
      ],
    },
    {
      heading: l('Key words', 'Từ khoá chính'),
      terms: [
        r('Token', 'Token', 'A small piece of text: a word, part of a word or punctuation. About 4 English characters', 'Một mẩu văn bản nhỏ: một từ, một phần của từ hoặc dấu câu. Khoảng 4 ký tự tiếng Anh'),
        r('Context window', 'Cửa sổ ngữ cảnh', 'Most tokens a model handles at once: input + output', 'Số token tối đa model xử lý một lần: đầu vào + đầu ra'),
        r('Embedding', 'Embedding', 'Meaning as a list of numbers. Similar meaning = close numbers', 'Ý nghĩa dưới dạng dãy số. Nghĩa giống nhau = số gần nhau'),
        r('Transformer', 'Transformer', 'The neural network design behind modern language models', 'Kiến trúc mạng nơ-ron của các model ngôn ngữ hiện đại'),
        r('Attention', 'Attention', 'Weighs how much each token relates to the others', 'Cân nhắc mỗi token liên quan đến các token khác bao nhiêu'),
      ],
    },
    {
      heading: l('How it is trained', 'Cách huấn luyện'),
      facts: [
        r('Pre-training', 'Pre-training', 'Learn language from huge data', 'Học ngôn ngữ từ dữ liệu khổng lồ'),
        r('Fine-tuning', 'Fine-tuning', 'Train more on examples of one task or style', 'Huấn luyện thêm bằng ví dụ của một nhiệm vụ hoặc phong cách'),
        r('Alignment (RLHF)', 'Alignment (RLHF)', 'Teach it to be helpful and safe', 'Dạy nó hữu ích và an toàn'),
      ],
    },
    {
      heading: l('Hallucination and RAG', 'Hallucination và RAG'),
      diagram: 'rag',
      facts: [
        r('Hallucination', 'Hallucination', 'A confident answer that is wrong', 'Câu trả lời tự tin nhưng sai'),
        r('Grounding', 'Grounding', 'Put trusted data in the prompt', 'Đưa dữ liệu tin cậy vào prompt'),
        r('RAG', 'RAG', 'Retrieval Augmented Generation: search → add to prompt → answer', 'Retrieval Augmented Generation: tìm → thêm vào prompt → trả lời'),
        r('The search step', 'Bước tìm kiếm', 'Often uses embeddings and vector search', 'Thường dùng embedding và vector search'),
      ],
    },
    {
      heading: l('Improve answers: easiest first', 'Cải thiện câu trả lời: dễ trước, khó sau'),
      facts: [
        r('1. Prompt engineering', '1. Prompt engineering', 'Write better instructions', 'Viết chỉ dẫn tốt hơn'),
        r('2. RAG', '2. RAG', 'Use it for new or private facts', 'Dùng khi cần dữ kiện mới hoặc dữ liệu riêng'),
        r('3. Fine-tuning', '3. Fine-tuning', 'Use it to change style or format', 'Dùng khi muốn đổi phong cách hoặc định dạng'),
      ],
    },
    {
      heading: l('Kinds of models', 'Các loại model'),
      facts: [
        r('Large (LLM)', 'Lớn (LLM)', 'Broad knowledge, complex reasoning. Example: GPT-5', 'Kiến thức rộng, suy luận phức tạp. Ví dụ: GPT-5'),
        r('Small (SLM)', 'Nhỏ (SLM)', 'Fast, cheap, can run on a device. Example: Microsoft Phi', 'Nhanh, rẻ, chạy được trên thiết bị. Ví dụ: Microsoft Phi'),
        r('Multimodal', 'Đa phương thức', 'Accepts more than text, such as images or audio', 'Nhận nhiều hơn văn bản, như ảnh hoặc âm thanh'),
      ],
    },
  ],
  keyPoints: [
    l('Models predict the next token.', 'Model dự đoán token tiếp theo.'),
    l('Tokens decide cost and limits.', 'Token quyết định chi phí và giới hạn.'),
    l('Meaning as numbers → embedding', 'Ý nghĩa dưới dạng số → embedding'),
    l('How tokens relate → attention', 'Các token liên quan thế nào → attention'),
    l('Fix hallucination → grounding / RAG', 'Khắc phục hallucination → grounding / RAG'),
    l('Effort: prompt, then RAG, then fine-tuning', 'Công sức: prompt, rồi RAG, rồi fine-tuning'),
  ],
  examTips: [
    l('"Answer from company documents" → RAG, not fine-tuning', '"Trả lời từ tài liệu công ty" → RAG, không phải fine-tuning'),
    l('"Compare the meaning of two sentences" → embeddings', '"So sánh ý nghĩa hai câu" → embedding'),
  ],
  refs: [
    { title: 'Prompt engineering techniques', url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/openai/concepts/prompt-engineering' },
    { title: 'Foundry Models sold directly by Azure', url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/foundry-models/concepts/models-sold-directly-by-azure' },
    { title: 'What is Microsoft Foundry?', url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/what-is-foundry' },
  ],
};
