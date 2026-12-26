import { LessonBody, l, r } from '../../core/models';

export const LESSON: LessonBody = {
  plain: [
    l('The model catalog is a menu. A deployment is your order, with a name your app can call.', 'Danh mục model là thực đơn. Deployment là món bạn gọi, có tên để ứng dụng gọi tới.'),
    l('Deployment types are like transport: pay per trip (Standard), rent a car (Provisioned), slow bus (Batch).', 'Kiểu triển khai giống đi lại: trả theo chuyến (Standard), thuê xe (Provisioned), xe buýt chậm mà rẻ (Batch).'),
  ],
  sections: [
    {
      heading: l('The model catalog', 'Danh mục model'),
      facts: [
        r('Sold by Azure', 'Sold by Azure', 'Billed and supported by Microsoft. Includes Azure OpenAI models', 'Microsoft tính tiền và hỗ trợ. Có các model Azure OpenAI'),
        r('Partners and community', 'Partners and community', 'From other providers, such as Hugging Face', 'Từ nhà cung cấp khác, như Hugging Face'),
        r('To compare', 'Để so sánh', 'Model cards, benchmarks, leaderboards', 'Model card, benchmark, leaderboard'),
      ],
    },
    {
      heading: l('Pick a model by need', 'Chọn model theo nhu cầu'),
      illo: 'model',
      table: {
        head: [l('You need', 'Bạn cần'), l('Model type', 'Loại model'), l('Example', 'Ví dụ')],
        rows: [
          [l('Chat and writing', 'Chat và viết'), l('Chat model', 'Model chat'), l('GPT-4.1, GPT-5', 'GPT-4.1, GPT-5')],
          [l('Maths, logic, planning', 'Toán, logic, lập kế hoạch'), l('Reasoning model', 'Model suy luận'), l('GPT-5, o-series', 'GPT-5, dòng o')],
          [l('Low cost, on a device', 'Rẻ, chạy trên thiết bị'), l('Small language model', 'Model ngôn ngữ nhỏ'), l('Phi-4', 'Phi-4')],
          [l('Understand images', 'Hiểu hình ảnh'), l('Multimodal model', 'Model đa phương thức'), l('GPT-4.1, GPT-5', 'GPT-4.1, GPT-5')],
          [l('Create images', 'Tạo hình ảnh'), l('Image model', 'Model tạo ảnh'), l('gpt-image-2', 'gpt-image-2')],
          [l('Speech to text', 'Giọng nói thành chữ'), l('Transcription model', 'Model phiên âm'), l('whisper, gpt-4o-transcribe', 'whisper, gpt-4o-transcribe')],
          [l('Text to speech', 'Chữ thành giọng nói'), l('TTS model', 'Model TTS'), l('gpt-4o-mini-tts', 'gpt-4o-mini-tts')],
          [l('Live voice chat', 'Trò chuyện giọng nói trực tiếp'), l('Realtime model', 'Model realtime'), l('gpt-realtime', 'gpt-realtime')],
          [l('Search by meaning, RAG', 'Tìm theo nghĩa, RAG'), l('Embedding model', 'Model embedding'), l('text-embedding-3-small', 'text-embedding-3-small')],
        ],
      },
      note: l('Model versions change often. Learn the type, not the version.', 'Phiên bản model thay đổi liên tục. Hãy nhớ loại model, không cần nhớ phiên bản.'),
    },
    {
      heading: l('What to compare', 'So sánh những gì'),
      facts: [
        r('Task fit', 'Phù hợp nhiệm vụ', 'Right input and output?', 'Đúng loại đầu vào và đầu ra?'),
        r('Quality', 'Chất lượng', 'Benchmark for your task', 'Benchmark cho nhiệm vụ của bạn'),
        r('Cost', 'Chi phí', 'Price per million tokens', 'Giá mỗi triệu token'),
        r('Latency', 'Độ trễ', 'How fast it answers', 'Trả lời nhanh đến đâu'),
        r('Context window', 'Cửa sổ ngữ cảnh', 'How much it reads at once', 'Đọc được bao nhiêu một lần'),
        r('Region', 'Khu vực', 'Where the data may be processed', 'Dữ liệu được phép xử lý ở đâu'),
      ],
    },
    {
      heading: l('Deployment types', 'Các kiểu triển khai'),
      terms: [
        r('Global Standard', 'Global Standard', 'Pay per token. Any Azure region. Highest default quota', 'Trả theo token. Mọi vùng Azure. Hạn mức mặc định cao nhất'),
        r('Data Zone Standard', 'Data Zone Standard', 'Pay per token. Data stays in one zone: US, EU or Asia Pacific', 'Trả theo token. Dữ liệu ở trong một vùng: Mỹ, EU hoặc châu Á – Thái Bình Dương'),
        r('Standard (regional)', 'Standard (theo vùng)', 'Pay per token. Processed in the region of your resource', 'Trả theo token. Xử lý tại vùng của resource'),
        r('Provisioned (PTU)', 'Provisioned (PTU)', 'Buy capacity in advance. For high, steady traffic', 'Mua trước công suất. Cho lưu lượng lớn, đều đặn'),
        r('Batch', 'Batch', 'Not urgent: 24-hour target, 50% cheaper', 'Không gấp: mục tiêu 24 giờ, rẻ hơn 50%'),
        r('Developer', 'Developer', 'Only to test fine-tuned models', 'Chỉ để thử model đã fine-tune'),
        r('Managed compute', 'Managed compute', 'Host an open model on virtual machines. Pay for machine time', 'Chạy model mở trên máy ảo. Trả theo thời gian máy chạy'),
      ],
    },
    {
      heading: l('Settings that change the answer', 'Tham số làm thay đổi câu trả lời'),
      diagram: 'temperature',
      terms: [
        r('Temperature', 'Temperature', 'Randomness, 0 to 2. Low = stable. High = creative', 'Độ ngẫu nhiên, từ 0 đến 2. Thấp = ổn định. Cao = sáng tạo'),
        r('Top P', 'Top P', 'Only choose from the most likely tokens', 'Chỉ chọn trong các token có xác suất cao nhất'),
        r('Max tokens', 'Max tokens', 'Longest allowed answer', 'Độ dài tối đa của câu trả lời'),
        r('Stop sequences', 'Stop sequences', 'Text that ends the answer', 'Chuỗi ký tự làm câu trả lời dừng lại'),
        r('Frequency penalty', 'Frequency penalty', 'Fewer repeated words', 'Bớt lặp từ'),
        r('Presence penalty', 'Presence penalty', 'More new topics', 'Thêm chủ đề mới'),
      ],
      note: l('Change temperature or top_p, not both. Reasoning models support neither.', 'Chỉnh temperature hoặc top_p, không chỉnh cả hai. Model suy luận không hỗ trợ cả hai tham số này.'),
    },
    {
      heading: l('Quota', 'Hạn mức'),
      facts: [
        r('TPM', 'TPM', 'Tokens per minute. The main limit', 'Token mỗi phút. Giới hạn chính'),
        r('RPM', 'RPM', 'Requests per minute. Set from TPM', 'Số yêu cầu mỗi phút. Tính theo TPM'),
        r('HTTP 429', 'HTTP 429', 'You sent too many requests', 'Bạn gửi quá nhiều yêu cầu'),
      ],
    },
  ],
  keyPoints: [
    l('Hard logic → reasoning model', 'Logic khó → model suy luận'),
    l('Cheap or on a device → SLM such as Phi', 'Rẻ hoặc chạy trên thiết bị → SLM như Phi'),
    l('Search by meaning → embedding model', 'Tìm theo nghĩa → model embedding'),
    l('High, steady traffic → Provisioned (PTU)', 'Lưu lượng lớn, đều → Provisioned (PTU)'),
    l('Not urgent, lowest price → Batch', 'Không gấp, rẻ nhất → Batch'),
    l('Data must stay in the EU → Data Zone', 'Dữ liệu phải ở EU → Data Zone'),
  ],
  examTips: [
    l('Bot must be consistent → lower temperature', 'Bot cần ổn định → giảm temperature'),
    l('Answer is cut off → raise max tokens', 'Câu trả lời bị cắt → tăng max tokens'),
  ],
  refs: [
    { title: 'Foundry Models sold directly by Azure', url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/foundry-models/concepts/models-sold-directly-by-azure' },
    { title: 'Foundry Models from partners and community', url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/foundry-models/concepts/models-from-partners' },
    { title: 'Deployment types for Foundry Models', url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/foundry-models/concepts/deployment-types' },
    { title: 'Manage quota (TPM and RPM)', url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/openai/how-to/quota' },
    { title: 'Model retirement schedule', url: 'https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirement-schedule' },
  ],
};
