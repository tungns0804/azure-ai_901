import { LessonBody, l, r } from '../../core/models';

export const LESSON: LessonBody = {
  plain: [
    l('Foundry is a workshop: the resource is the building, a project is your bench, a deployment is a labelled tool.', 'Foundry là một xưởng: resource là toà nhà, project là bàn làm việc, deployment là dụng cụ đã dán nhãn.'),
    l('A system prompt is the briefing for a new employee. The user prompt is what the customer says.', 'System prompt là lời dặn nhân viên mới. User prompt là điều khách hàng nói.'),
  ],
  sections: [
    {
      heading: l('The parts of Foundry', 'Các thành phần của Foundry'),
      terms: [
        r('Microsoft Foundry', 'Microsoft Foundry', 'Azure platform for AI apps and agents. Portal: ai.azure.com', 'Nền tảng Azure cho ứng dụng AI và agent. Portal: ai.azure.com'),
        r('Foundry resource', 'Foundry resource', 'Holds models, security and billing', 'Chứa model, bảo mật và thanh toán'),
        r('Project', 'Project', 'Workspace for one solution. Has its own endpoint', 'Không gian cho một giải pháp. Có endpoint riêng'),
        r('Deployment', 'Deployment', 'A model with a name your app calls', 'Một model có tên để ứng dụng gọi'),
        r('Playground', 'Playground', 'Test models and agents without code', 'Thử model và agent không cần code'),
      ],
    },
    {
      heading: l('Deploy and test a model', 'Triển khai và thử model'),
      diagram: 'foundry-flow',
      facts: [
        r('1. Project', '1. Project', 'Create or open one in the portal', 'Tạo hoặc mở trong portal'),
        r('2. Catalog', '2. Danh mục', 'Choose a model', 'Chọn một model'),
        r('3. Deploy', '3. Deploy', 'Set a name and a deployment type', 'Đặt tên và chọn kiểu triển khai'),
        r('4. Playground', '4. Playground', 'Write the system message, then chat', 'Viết system message, rồi chat'),
        r('5. Adjust', '5. Tinh chỉnh', 'Change temperature or max tokens', 'Đổi temperature hoặc max tokens'),
        r('6. Code tab', '6. Tab Code', 'Copy sample code. The classic portal says "View code"', 'Chép code mẫu. Portal cũ (classic) ghi là "View code"'),
      ],
    },
    {
      heading: l('Message roles', 'Vai trò tin nhắn'),
      terms: [
        r('System', 'System', 'Rules: role, tone, format, limits. Sent first', 'Quy tắc: vai trò, giọng điệu, định dạng, giới hạn. Gửi đầu tiên'),
        r('User', 'User', 'What the person asks', 'Điều người dùng hỏi'),
        r('Assistant', 'Assistant', 'Earlier answers, sent back to keep the history', 'Các câu trả lời trước, gửi lại để giữ lịch sử'),
      ],
    },
    {
      heading: l('Write a good prompt', 'Viết prompt tốt'),
      illo: 'foundry',
      facts: [
        r('Be specific', 'Cụ thể', 'Say the task and the limits', 'Nêu nhiệm vụ và giới hạn'),
        r('Give a role', 'Gán vai trò', '"You are a travel advisor"', '"Bạn là tư vấn viên du lịch"'),
        r('Set the format', 'Chọn định dạng', 'List, table or JSON', 'Danh sách, bảng hoặc JSON'),
        r('Add context', 'Thêm ngữ cảnh', 'Data the model should use', 'Dữ liệu model cần dùng'),
        r('Use delimiters', 'Dùng dấu phân cách', '### or """ separates data from instructions', '### hoặc """ tách dữ liệu khỏi chỉ dẫn'),
        r('Plan for "I do not know"', 'Dặn khi không biết', 'Say what to do when unsure', 'Nói rõ phải làm gì khi không chắc'),
      ],
    },
    {
      heading: l('Named techniques', 'Kỹ thuật có tên riêng'),
      facts: [
        r('Zero-shot', 'Zero-shot', 'Instructions only, no example', 'Chỉ có chỉ dẫn, không ví dụ'),
        r('Few-shot', 'Few-shot', 'A few examples in the prompt', 'Vài ví dụ trong prompt'),
        r('Chain of thought', 'Chain of thought', 'Ask for step-by-step reasoning', 'Yêu cầu suy luận từng bước'),
      ],
    },
    {
      heading: l('Example system prompt', 'Ví dụ system prompt'),
      code: {
        lang: 'text',
        src: `You are a friendly assistant for Margie's Travel.
Only answer questions about travel and bookings.
Answer in no more than 3 short sentences.
If you do not know the answer, say "I don't know" and suggest contacting support.
Return prices in USD.`,
        caption: l('One rule per line: role, scope, length, fallback, format.', 'Mỗi dòng một quy tắc: vai trò, phạm vi, độ dài, khi không biết, định dạng.'),
      },
    },
    {
      heading: l('Use your data and check quality', 'Dùng dữ liệu riêng và đo chất lượng'),
      facts: [
        r('Answer from your files', 'Trả lời từ file của bạn', 'File search, or Foundry IQ (Azure AI Search)', 'File search, hoặc Foundry IQ (Azure AI Search)'),
        r('Groundedness', 'Groundedness', 'Is the answer supported by the source?', 'Câu trả lời có dựa trên nguồn không?'),
        r('Relevance', 'Relevance', 'Does it answer the question?', 'Có trả lời đúng câu hỏi không?'),
        r('Coherence', 'Coherence', 'Do the ideas fit together?', 'Các ý có mạch lạc không?'),
        r('Fluency', 'Fluency', 'Is the language natural?', 'Câu chữ có tự nhiên không?'),
      ],
      note: l('The old feature "On Your Data" retired on October 14, 2026.', 'Tính năng cũ "On Your Data" đã ngừng ngày 14/10/2026.'),
    },
  ],
  keyPoints: [
    l('Order: Foundry resource, then project, then agents. Projects share the model deployments', 'Thứ tự: Foundry resource, rồi project, rồi agent. Các project dùng chung model deployment'),
    l('Apps call → the deployment name', 'Ứng dụng gọi → tên deployment'),
    l('Behaviour rules → system message', 'Quy tắc hành vi → system message'),
    l('Examples in the prompt → few-shot', 'Có ví dụ trong prompt → few-shot'),
    l('Supported by the source? → groundedness', 'Có dựa trên nguồn không? → groundedness'),
  ],
  examTips: [
    l('"Always reply formally" → change the system message', '"Luôn trả lời trang trọng" → sửa system message'),
    l('"The bot forgets earlier questions" → send the history', '"Bot quên câu hỏi trước" → gửi kèm lịch sử'),
  ],
  refs: [
    { title: 'What is Microsoft Foundry?', url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/what-is-foundry' },
    { title: 'Prompt engineering techniques', url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/openai/concepts/prompt-engineering' },
    { title: 'Observability and evaluators in generative AI', url: 'https://learn.microsoft.com/en-us/azure/foundry/concepts/observability' },
  ],
};
