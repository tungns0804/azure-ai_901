import { LessonBody, l, r } from '../../core/models';

export const LESSON: LessonBody = {
  plain: [
    l('Each AI workload is a job title for software: writer, assistant, reader, listener, eyes, data clerk.', 'Mỗi workload AI là một chức danh của phần mềm: người viết, trợ lý, người đọc, người nghe, đôi mắt, nhân viên nhập liệu.'),
    l('Ask first: what job does the software do?', 'Hỏi trước: phần mềm này làm việc gì?'),
  ],
  sections: [
    {
      heading: l('Basic words', 'Từ vựng cơ bản'),
      terms: [
        r('Artificial intelligence (AI)', 'Trí tuệ nhân tạo (AI)', 'Software that imitates human skills: see, hear, read, decide', 'Phần mềm bắt chước khả năng con người: nhìn, nghe, đọc, quyết định'),
        r('Machine learning (ML)', 'Học máy (ML)', 'Teach software with data, not hand-written rules', 'Dạy phần mềm bằng dữ liệu, không viết luật bằng tay'),
        r('Model', 'Mô hình (model)', 'The result of training. Turns an input into a prediction', 'Kết quả của huấn luyện. Biến đầu vào thành dự đoán'),
        r('Inference', 'Suy luận (inference)', 'Using a trained model to get an answer', 'Dùng model đã huấn luyện để lấy câu trả lời'),
      ],
    },
    {
      heading: l('The six workloads', 'Sáu workload'),
      illo: 'workloads',
      table: {
        head: [l('Workload', 'Workload'), l('What it does', 'Làm gì'), l('Example', 'Ví dụ')],
        rows: [
          [l('Generative AI', 'AI tạo sinh'), l('Creates text, images, code, audio', 'Tạo chữ, ảnh, code, âm thanh'), l('Draft a marketing email', 'Viết nháp email marketing')],
          [l('Agentic AI', 'AI tác tử (agent)'), l('Plans and uses tools to finish a task', 'Lập kế hoạch và dùng công cụ để xong việc'), l('Check stock, then place an order', 'Kiểm tra tồn kho rồi đặt hàng')],
          [l('Text analysis', 'Phân tích văn bản'), l('Finds meaning in text', 'Tìm ý nghĩa trong văn bản'), l('Spot angry reviews', 'Phát hiện review tiêu cực')],
          [l('Speech', 'Giọng nói'), l('Speech ↔ text', 'Giọng nói ↔ chữ'), l('Live meeting captions', 'Phụ đề cuộc họp trực tiếp')],
          [l('Computer vision', 'Thị giác máy tính'), l('Understands images and video', 'Hiểu ảnh và video'), l('Count cars in a parking lot', 'Đếm xe trong bãi đỗ')],
          [l('Information extraction', 'Trích xuất thông tin'), l('Turns content into fields', 'Biến nội dung thành các trường'), l('Read totals from invoices', 'Đọc tổng tiền trên hoá đơn')],
        ],
      },
    },
    {
      heading: l('Generative AI vs agent', 'AI tạo sinh và agent'),
      facts: [
        r('Generative AI', 'AI tạo sinh', 'Answers a prompt with new content. Does not act', 'Trả lời prompt bằng nội dung mới. Không hành động'),
        r('Agent', 'Agent', 'Generative model + instructions + tools', 'Model tạo sinh + chỉ dẫn + công cụ'),
        r('Who picks the tool?', 'Ai chọn công cụ?', 'The agent decides by itself', 'Agent tự quyết định'),
      ],
    },
    {
      heading: l('Which service in Foundry', 'Dùng dịch vụ nào trong Foundry'),
      facts: [
        r('Generative AI', 'AI tạo sinh', 'Foundry Models (GPT and others)', 'Foundry Models (GPT và các model khác)'),
        r('Agentic AI', 'AI tác tử', 'Foundry Agent Service', 'Foundry Agent Service'),
        r('Text analysis', 'Phân tích văn bản', 'Azure Language', 'Azure Language'),
        r('Speech', 'Giọng nói', 'Azure Speech', 'Azure Speech'),
        r('Computer vision', 'Thị giác máy tính', 'Azure Vision, or a multimodal model', 'Azure Vision, hoặc model đa phương thức'),
        r('Information extraction', 'Trích xuất thông tin', 'Azure Content Understanding', 'Azure Content Understanding'),
      ],
      note: l('"Foundry Tools" is the new name of Azure AI services.', '"Foundry Tools" là tên mới của Azure AI services.'),
    },
  ],
  keyPoints: [
    l('Create new content → generative AI', 'Tạo nội dung mới → AI tạo sinh'),
    l('Act with tools → agentic AI', 'Hành động bằng công cụ → AI tác tử'),
    l('Meaning of text → text analysis', 'Ý nghĩa của văn bản → phân tích văn bản'),
    l('Hear or speak → speech', 'Nghe hoặc nói → giọng nói'),
    l('Understand images → computer vision', 'Hiểu hình ảnh → thị giác máy tính'),
    l('Fields from forms, calls, videos → information extraction', 'Lấy trường từ biểu mẫu, cuộc gọi, video → trích xuất thông tin'),
  ],
  examTips: [
    l('Look for the verb: create, act, hear, see, extract.', 'Tìm động từ: tạo, hành động, nghe, nhìn, trích xuất.'),
    l('"Uses tools" or "completes tasks" → agent', '"Dùng công cụ" hoặc "hoàn thành nhiệm vụ" → agent'),
  ],
  refs: [
    { title: 'Study guide for Exam AI-901', url: 'https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-901' },
    { title: 'What is Microsoft Foundry?', url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/what-is-foundry' },
    { title: 'Course AI-901T00: Introduction to AI in Azure', url: 'https://learn.microsoft.com/en-us/training/courses/ai-901t00' },
  ],
};
