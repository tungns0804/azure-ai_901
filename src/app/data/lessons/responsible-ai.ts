import { LessonBody, l, r } from '../../core/models';

export const LESSON: LessonBody = {
  plain: [
    l('Treat AI like a new employee who talks to millions of customers.', 'Hãy coi AI như nhân viên mới nói chuyện với hàng triệu khách hàng.'),
    l('It must be fair, safe, discreet and honest. A real person answers for its mistakes.', 'Nó phải công bằng, an toàn, kín đáo và trung thực. Một người thật chịu trách nhiệm khi nó sai.'),
  ],
  sections: [
    {
      heading: l('The six principles', 'Sáu nguyên tắc'),
      terms: [
        r('Fairness', 'Công bằng (Fairness)', 'Treat everyone equally. No bias', 'Đối xử như nhau. Không thiên vị'),
        r('Reliability and safety', 'Tin cậy và an toàn (Reliability and safety)', 'Works as expected, even in unusual cases. Causes no harm', 'Chạy đúng cả khi gặp tình huống lạ. Không gây hại'),
        r('Privacy and security', 'Riêng tư và bảo mật (Privacy and security)', 'Protects personal data. Resists attacks', 'Bảo vệ dữ liệu cá nhân. Chống tấn công'),
        r('Inclusiveness', 'Toàn diện (Inclusiveness)', 'Everyone can use it, including people with disabilities', 'Ai cũng dùng được, kể cả người khuyết tật'),
        r('Transparency', 'Minh bạch (Transparency)', 'People know how it works and where its limits are', 'Mọi người biết nó hoạt động thế nào và giới hạn ở đâu'),
        r('Accountability', 'Trách nhiệm giải trình (Accountability)', 'People, not the AI, are responsible', 'Con người chịu trách nhiệm, không phải AI'),
      ],
    },
    {
      heading: l('Keywords in the question', 'Từ khoá trong câu hỏi'),
      illo: 'responsible',
      facts: [
        r('Bias by gender or age, loan approval', 'Thiên vị giới tính, tuổi, duyệt vay', 'Fairness', 'Công bằng'),
        r('Testing, edge cases, self-driving car', 'Kiểm thử, trường hợp biên, xe tự lái', 'Reliability and safety', 'Tin cậy và an toàn'),
        r('PII, consent, encryption', 'PII, sự đồng ý, mã hoá', 'Privacy and security', 'Riêng tư và bảo mật'),
        r('Screen reader, captions', 'Trình đọc màn hình, phụ đề', 'Inclusiveness', 'Toàn diện'),
        r('Explain a decision, say "this is an AI"', 'Giải thích quyết định, báo "đây là AI"', 'Transparency', 'Minh bạch'),
        r('Governance, human oversight', 'Quản trị, con người giám sát', 'Accountability', 'Trách nhiệm giải trình'),
      ],
    },
    {
      heading: l('Four stages for generative AI', 'Bốn giai đoạn cho AI tạo sinh'),
      diagram: 'rai-stages',
      facts: [
        r('1. Identify', '1. Identify (xác định)', 'List the possible harms', 'Liệt kê tác hại có thể xảy ra'),
        r('2. Measure', '2. Measure (đo lường)', 'Test how often they happen', 'Kiểm tra chúng xảy ra thường xuyên đến đâu'),
        r('3. Mitigate', '3. Mitigate (giảm thiểu)', 'Reduce them in several layers', 'Giảm chúng bằng nhiều lớp'),
        r('4. Operate', '4. Operate (vận hành)', 'Follow a deployment and operations plan', 'Làm theo kế hoạch triển khai và vận hành'),
      ],
      note: l('Microsoft training calls the same stages Map, Measure, Mitigate, Manage.', 'Khoá học của Microsoft gọi bốn giai đoạn này là Map, Measure, Mitigate, Manage.'),
    },
    {
      heading: l('Four layers of mitigation', 'Bốn lớp giảm thiểu'),
      facts: [
        r('Model', 'Model', 'Pick a model that fits the task', 'Chọn model phù hợp nhiệm vụ'),
        r('Safety system', 'Hệ thống an toàn', 'Guardrails (formerly content filters)', 'Guardrails (trước đây là content filters)'),
        r('Application', 'Ứng dụng', 'System message, grounding, safe interface', 'System message, grounding, giao diện an toàn'),
        r('Positioning', 'Định vị', 'Tell users what the AI can and cannot do', 'Cho người dùng biết AI làm được gì và không làm được gì'),
      ],
      note: l('Microsoft training names the last two layers "system message and grounding" and "user experience".', 'Khoá học của Microsoft gọi hai lớp cuối là "system message and grounding" và "user experience".'),
    },
    {
      heading: l('Content safety', 'An toàn nội dung'),
      facts: [
        r('Guardrails', 'Guardrails', 'Check both the prompt and the answer', 'Kiểm tra cả prompt và câu trả lời'),
        r('Four harm categories', 'Bốn nhóm tác hại', 'Hate and fairness, sexual, violence, self-harm', 'Thù ghét và công bằng, tình dục, bạo lực, tự hại'),
        r('Severity levels', 'Mức độ', 'Safe, low, medium, high', 'An toàn, thấp, trung bình, cao'),
        r('Prompt Shields', 'Prompt Shields', 'Stop jailbreaks and attacks hidden in documents', 'Chặn jailbreak và tấn công giấu trong tài liệu'),
        r('Groundedness detection', 'Groundedness detection', 'Finds answers the source does not support', 'Tìm câu trả lời không có trong nguồn'),
        r('Protected material', 'Protected material', 'Finds copyrighted text or code', 'Tìm văn bản hoặc code có bản quyền'),
      ],
    },
  ],
  keyPoints: [
    l('Bias → Fairness', 'Thiên vị → Công bằng'),
    l('Works in unusual cases → Reliability and safety', 'Chạy đúng khi gặp tình huống lạ → Tin cậy và an toàn'),
    l('Personal data → Privacy and security', 'Dữ liệu cá nhân → Riêng tư và bảo mật'),
    l('People with disabilities → Inclusiveness', 'Người khuyết tật → Toàn diện'),
    l('Explain how it works → Transparency', 'Giải thích cách hoạt động → Minh bạch'),
    l('Who is responsible → Accountability', 'Ai chịu trách nhiệm → Trách nhiệm giải trình'),
    l('Stages: Identify, Measure, Mitigate, Operate', 'Giai đoạn: Identify, Measure, Mitigate, Operate'),
  ],
  examTips: [
    l('Transparency = understand it. Accountability = answer for it.', 'Minh bạch = hiểu được nó. Trách nhiệm giải trình = chịu trách nhiệm về nó.'),
    l('Inclusiveness = everyone can use it. Fairness = everyone is treated the same.', 'Toàn diện = ai cũng dùng được. Công bằng = ai cũng được đối xử như nhau.'),
  ],
  refs: [
    { title: 'Responsible AI overview for Foundry (Azure OpenAI)', url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/responsible-ai/openai/overview' },
    { title: 'Content filtering (guardrails)', url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/openai/concepts/content-filter' },
    { title: 'What is Azure AI Content Safety?', url: 'https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview' },
  ],
};
