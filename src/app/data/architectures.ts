import { L, l } from '../core/models';
import { IconName } from '../shared/icon';

export type Zone = 'user' | 'app' | 'ai' | 'data' | 'ops';

export interface ArchComponent {
  id: string;
  icon: IconName;
  /** Azure product names are not translated. */
  name: string;
  role: L;
  zone: Zone;
  /** Highlights the AI parts, which are what AI-901 tests. */
  ai?: boolean;
}

export interface ArchStep {
  active: string[];
  text: L;
}

export interface Architecture {
  id: string;
  title: L;
  scenario: L;
  lesson: string;
  components: ArchComponent[];
  flow: ArchStep[];
  exam: L[];
}

export const ZONES: { id: Zone; label: L }[] = [
  { id: 'user', label: l('Users & identity', 'Người dùng & danh tính') },
  { id: 'app', label: l('Application', 'Ứng dụng') },
  { id: 'ai', label: l('AI in Microsoft Foundry', 'AI trong Microsoft Foundry') },
  { id: 'data', label: l('Data & storage', 'Dữ liệu & lưu trữ') },
  { id: 'ops', label: l('Security & operations', 'Bảo mật & vận hành') },
];

/** Production pieces that a playground demo does not have. Used in the "just AI vs Azure" comparison. */
export const AI_VS_AZURE: { ai: L; azure: L }[] = [
  { ai: l('You type a prompt in the playground.', 'Bạn gõ prompt trong playground.'), azure: l('Thousands of users sign in with Microsoft Entra ID.', 'Hàng nghìn người dùng đăng nhập bằng Microsoft Entra ID.') },
  { ai: l('The model only knows its training data.', 'Model chỉ biết dữ liệu nó đã được huấn luyện.'), azure: l('Azure AI Search and Blob Storage feed it your company data.', 'Azure AI Search và Blob Storage cung cấp dữ liệu công ty cho nó.') },
  { ai: l('You copy an API key into a script.', 'Bạn chép API key vào một đoạn script.'), azure: l('A managed identity calls Foundry. No keys in code.', 'Managed identity gọi Foundry. Không có khoá trong code.') },
  { ai: l('You check answers by eye.', 'Bạn kiểm tra câu trả lời bằng mắt.'), azure: l('Guardrails filter harmful content on every request.', 'Guardrails lọc nội dung độc hại ở mọi yêu cầu.') },
  { ai: l('If it breaks, you notice later.', 'Nếu hỏng, bạn phát hiện sau.'), azure: l('Azure Monitor and tracing show errors, latency and cost.', 'Azure Monitor và tracing hiển thị lỗi, độ trễ và chi phí.') },
  { ai: l('It runs once on your laptop.', 'Nó chạy một lần trên laptop.'), azure: l('App Service or Functions run it 24/7 and scale.', 'App Service hoặc Functions chạy liên tục và tự mở rộng.') },
];

export const ARCHITECTURES: Architecture[] = [
  // ─────────────────────────────────────────────── RAG chat
  {
    id: 'rag-chat',
    lesson: 'genai-basics',
    title: l('Internal knowledge chatbot (RAG)', 'Chatbot tra cứu tài liệu nội bộ (RAG)'),
    scenario: l(
      'Employees ask questions about HR policies. Answers must come from company documents and show the source.',
      'Nhân viên hỏi về quy chế nhân sự. Câu trả lời phải lấy từ tài liệu công ty và ghi rõ nguồn.',
    ),
    components: [
      { id: 'user', icon: 'user', name: 'Employee', role: l('Asks in a web page or Teams', 'Hỏi trên trang web hoặc Teams'), zone: 'user' },
      { id: 'entra', icon: 'shield', name: 'Microsoft Entra ID', role: l('Sign-in and managed identity', 'Đăng nhập và managed identity'), zone: 'user' },
      { id: 'app', icon: 'server', name: 'Azure App Service', role: l('Hosts the chat UI and backend', 'Chạy giao diện chat và backend'), zone: 'app' },
      { id: 'embed', icon: 'cpu', name: 'text-embedding-3-large', role: l('Turns text into vectors', 'Biến văn bản thành vector'), zone: 'ai', ai: true },
      { id: 'model', icon: 'sparkles', name: 'gpt-4.1-mini deployment', role: l('Writes the answer', 'Viết câu trả lời'), zone: 'ai', ai: true },
      { id: 'guard', icon: 'shield', name: 'Guardrails', role: l('Filter harmful input and output', 'Lọc đầu vào và đầu ra độc hại'), zone: 'ai', ai: true },
      { id: 'search', icon: 'target', name: 'Azure AI Search', role: l('Vector + keyword index of the documents', 'Chỉ mục vector + từ khoá của tài liệu'), zone: 'data' },
      { id: 'blob', icon: 'file', name: 'Azure Blob Storage', role: l('Original PDFs and Word files', 'File PDF và Word gốc'), zone: 'data' },
      { id: 'kv', icon: 'key', name: 'Azure Key Vault', role: l('Any remaining secrets', 'Các bí mật còn lại (nếu có)'), zone: 'ops' },
      { id: 'mon', icon: 'activity', name: 'Application Insights', role: l('Logs, traces, latency, cost', 'Log, tracing, độ trễ, chi phí'), zone: 'ops' },
    ],
    flow: [
      { active: ['blob', 'embed', 'search'], text: l('Before anyone asks: documents in Blob Storage are split into chunks, embedded and indexed in Azure AI Search.', 'Trước khi có ai hỏi: tài liệu trong Blob Storage được chia nhỏ, tạo embedding và đưa vào chỉ mục Azure AI Search.') },
      { active: ['user', 'entra', 'app'], text: l('An employee signs in with Entra ID and types a question in the app.', 'Nhân viên đăng nhập bằng Entra ID và gõ câu hỏi trong ứng dụng.') },
      { active: ['app', 'embed', 'search'], text: l('The app turns the question into a vector and searches the index for the closest chunks.', 'Ứng dụng biến câu hỏi thành vector và tìm các đoạn gần nghĩa nhất trong chỉ mục.') },
      { active: ['app', 'model', 'entra'], text: l('The app sends question + chunks to the model, using its managed identity instead of a key.', 'Ứng dụng gửi câu hỏi + các đoạn tài liệu cho model, dùng managed identity thay cho khoá.') },
      { active: ['guard', 'model'], text: l('Guardrails check both the prompt and the answer for harmful content and jailbreaks.', 'Guardrails kiểm tra cả prompt và câu trả lời để chặn nội dung độc hại và jailbreak.') },
      { active: ['app', 'user'], text: l('The employee gets an answer with links to the source documents.', 'Nhân viên nhận câu trả lời kèm liên kết tới tài liệu nguồn.') },
      { active: ['mon', 'kv'], text: l('Every call is traced, so the team can see slow answers, errors and token cost.', 'Mọi lần gọi đều được ghi lại, nên đội ngũ thấy được câu trả lời chậm, lỗi và chi phí token.') },
    ],
    exam: [
      l('"Answer from company documents" → RAG with Azure AI Search, not fine-tuning.', '"Trả lời từ tài liệu công ty" → RAG với Azure AI Search, không phải fine-tuning.'),
      l('Embedding model = search by meaning. Chat model = write the answer.', 'Model embedding = tìm theo nghĩa. Model chat = viết câu trả lời.'),
      l('Keyless access with Entra ID is the most secure option.', 'Truy cập không dùng khoá với Entra ID là cách an toàn nhất.'),
    ],
  },

  // ─────────────────────────────────────────────── Support agent
  {
    id: 'support-agent',
    lesson: 'agents',
    title: l('Customer support agent', 'Agent chăm sóc khách hàng'),
    scenario: l(
      'Customers ask about orders on a website. The agent answers FAQs and looks up real order data.',
      'Khách hàng hỏi về đơn hàng trên website. Agent trả lời câu hỏi thường gặp và tra cứu dữ liệu đơn hàng thật.',
    ),
    components: [
      { id: 'user', icon: 'user', name: 'Customer', role: l('Chats on the website', 'Chat trên website'), zone: 'user' },
      { id: 'web', icon: 'server', name: 'Azure App Service', role: l('Website and chat widget', 'Website và khung chat'), zone: 'app' },
      { id: 'agent', icon: 'cpu', name: 'Foundry Agent Service', role: l('Agent = model + instructions + tools', 'Agent = model + chỉ dẫn + công cụ'), zone: 'ai', ai: true },
      { id: 'model', icon: 'sparkles', name: 'gpt-4.1 deployment', role: l('Reasons and decides which tool to use', 'Suy luận và chọn công cụ'), zone: 'ai', ai: true },
      { id: 'conv', icon: 'list', name: 'Conversation', role: l('Stores messages and tool calls', 'Lưu tin nhắn và các lần gọi công cụ'), zone: 'ai', ai: true },
      { id: 'func', icon: 'zap', name: 'Azure Functions', role: l('get_order_status tool (your code)', 'Công cụ get_order_status (code của bạn)'), zone: 'app' },
      { id: 'search', icon: 'target', name: 'Azure AI Search', role: l('FAQ and return policy index', 'Chỉ mục FAQ và chính sách đổi trả'), zone: 'data' },
      { id: 'db', icon: 'database', name: 'Azure SQL Database', role: l('Orders and shipping status', 'Đơn hàng và trạng thái giao hàng'), zone: 'data' },
      { id: 'entra', icon: 'shield', name: 'Microsoft Entra ID', role: l('Identity for the app and agent', 'Danh tính cho ứng dụng và agent'), zone: 'ops' },
      { id: 'mon', icon: 'activity', name: 'Tracing (Azure Monitor)', role: l('See every step the agent took', 'Xem từng bước agent đã làm'), zone: 'ops' },
    ],
    flow: [
      { active: ['user', 'web'], text: l('A customer asks: "Can I return order 1042?"', 'Khách hỏi: "Tôi có thể trả đơn 1042 không?"') },
      { active: ['web', 'agent', 'conv'], text: l('The website sends the message to the agent, inside the customer\'s conversation.', 'Website gửi tin nhắn tới agent, trong conversation của khách hàng đó.') },
      { active: ['agent', 'model'], text: l('The model reads the instructions and decides it needs two facts: the policy and the order date.', 'Model đọc chỉ dẫn và nhận ra cần hai thông tin: chính sách và ngày đặt hàng.') },
      { active: ['agent', 'search'], text: l('Tool 1: Azure AI Search returns the return policy: 30 days.', 'Công cụ 1: Azure AI Search trả về chính sách đổi trả: 30 ngày.') },
      { active: ['agent', 'func', 'db'], text: l('Tool 2: a function calls your order database: ordered 12 days ago.', 'Công cụ 2: một function gọi cơ sở dữ liệu đơn hàng: đặt cách đây 12 ngày.') },
      { active: ['model', 'web', 'user', 'conv'], text: l('The agent replies "Yes, you have 18 days left" and the conversation saves every step.', 'Agent trả lời "Được, bạn còn 18 ngày" và conversation lưu lại mọi bước.') },
      { active: ['mon', 'entra'], text: l('Tracing shows which tools ran. Risky actions such as refunds can require human approval.', 'Tracing cho thấy công cụ nào đã chạy. Hành động rủi ro như hoàn tiền có thể cần người duyệt.') },
    ],
    exam: [
      l('Agent = model + instructions + tools. The conversation keeps history.', 'Agent = model + chỉ dẫn + công cụ. Conversation giữ lịch sử.'),
      l('Your own API → function calling or OpenAPI tool. Your documents → file search or Azure AI Search.', 'API của bạn → function calling hoặc OpenAPI tool. Tài liệu của bạn → file search hoặc Azure AI Search.'),
      l('Change behaviour → edit the instructions.', 'Muốn đổi hành vi → sửa chỉ dẫn.'),
    ],
  },

  // ─────────────────────────────────────────────── Invoice processing
  {
    id: 'invoices',
    lesson: 'content-understanding',
    title: l('Automatic invoice processing', 'Xử lý hoá đơn tự động'),
    scenario: l(
      'Suppliers email PDF invoices. Finance wants the vendor, date and total in the accounting system, with a person checking unclear ones.',
      'Nhà cung cấp gửi hoá đơn PDF qua email. Phòng kế toán muốn có nhà cung cấp, ngày và tổng tiền trong hệ thống, và có người kiểm tra các hoá đơn không rõ.',
    ),
    components: [
      { id: 'mail', icon: 'mail', name: 'Outlook mailbox', role: l('Invoices arrive as attachments', 'Hoá đơn đến dưới dạng file đính kèm'), zone: 'user' },
      { id: 'reviewer', icon: 'user', name: 'Finance reviewer', role: l('Checks low-confidence results', 'Kiểm tra kết quả có độ tin cậy thấp'), zone: 'user' },
      { id: 'logic', icon: 'refresh', name: 'Azure Logic Apps', role: l('Saves attachments, routes approvals', 'Lưu file đính kèm, chuyển duyệt'), zone: 'app' },
      { id: 'func', icon: 'zap', name: 'Azure Functions', role: l('Calls the analyzer and checks confidence', 'Gọi analyzer và kiểm tra độ tin cậy'), zone: 'app' },
      { id: 'cu', icon: 'file', name: 'Content Understanding', role: l('prebuilt-invoice analyzer', 'Analyzer prebuilt-invoice'), zone: 'ai', ai: true },
      { id: 'models', icon: 'sparkles', name: 'gpt-4.1 + embedding deployments', role: l('Models Content Understanding uses behind the scenes', 'Model mà Content Understanding dùng phía sau'), zone: 'ai', ai: true },
      { id: 'blob', icon: 'file', name: 'Azure Blob Storage', role: l('Stores every original PDF', 'Lưu mọi file PDF gốc'), zone: 'data' },
      { id: 'sql', icon: 'database', name: 'Azure SQL Database', role: l('Clean invoice records', 'Bản ghi hoá đơn đã chuẩn hoá'), zone: 'data' },
      { id: 'mon', icon: 'activity', name: 'Azure Monitor', role: l('Alerts if processing fails', 'Cảnh báo khi xử lý lỗi'), zone: 'ops' },
    ],
    flow: [
      { active: ['mail', 'logic', 'blob'], text: l('An invoice arrives by email. Logic Apps saves the PDF to Blob Storage.', 'Hoá đơn đến qua email. Logic Apps lưu file PDF vào Blob Storage.') },
      { active: ['blob', 'func'], text: l('The new file triggers a Function.', 'File mới kích hoạt một Function.') },
      { active: ['func', 'cu', 'models'], text: l('The Function sends the file to the invoice analyzer and polls until it succeeds.', 'Function gửi file tới analyzer hoá đơn và poll cho đến khi thành công.') },
      { active: ['cu', 'func'], text: l('Fields come back: VendorName, InvoiceDate, InvoiceTotal, each with a confidence score.', 'Các trường trả về: VendorName, InvoiceDate, InvoiceTotal, mỗi trường kèm điểm tin cậy.') },
      { active: ['func', 'sql'], text: l('High confidence: the record goes straight into the database.', 'Độ tin cậy cao: bản ghi đi thẳng vào cơ sở dữ liệu.') },
      { active: ['func', 'logic', 'reviewer'], text: l('Low confidence: Logic Apps asks a person to confirm before saving. A human stays in the loop.', 'Độ tin cậy thấp: Logic Apps nhờ một người xác nhận trước khi lưu. Con người vẫn kiểm soát.') },
      { active: ['mon'], text: l('Azure Monitor alerts the team if any step fails.', 'Azure Monitor báo cho đội ngũ nếu có bước nào lỗi.') },
    ],
    exam: [
      l('Fields from documents, audio or video → Content Understanding.', 'Lấy trường từ tài liệu, audio hoặc video → Content Understanding.'),
      l('Analyze is asynchronous: POST, then poll Operation-Location.', 'Analyze chạy bất đồng bộ: POST rồi poll Operation-Location.'),
      l('Use the confidence score to decide when a human should review.', 'Dùng điểm tin cậy để quyết định khi nào cần người kiểm tra.'),
    ],
  },

  // ─────────────────────────────────────────────── Call center
  {
    id: 'call-center',
    lesson: 'speech',
    title: l('Call center analytics', 'Phân tích cuộc gọi tổng đài'),
    scenario: l(
      'A support team records thousands of calls. Managers want a summary, the topic and the customer mood of every call, without exposing personal data.',
      'Tổng đài ghi âm hàng nghìn cuộc gọi. Quản lý muốn có tóm tắt, chủ đề và tâm trạng khách hàng của từng cuộc gọi, mà không lộ dữ liệu cá nhân.',
    ),
    components: [
      { id: 'agent', icon: 'mic', name: 'Call recordings', role: l('WAV files from the phone system', 'File WAV từ tổng đài'), zone: 'user' },
      { id: 'manager', icon: 'user', name: 'Support manager', role: l('Reads the dashboard', 'Xem dashboard'), zone: 'user' },
      { id: 'func', icon: 'zap', name: 'Azure Functions', role: l('Starts analysis for each new file', 'Bắt đầu phân tích cho mỗi file mới'), zone: 'app' },
      { id: 'cu', icon: 'mic', name: 'Content Understanding', role: l('prebuilt-callCenter: transcript, summary, topics, sentiment', 'prebuilt-callCenter: phiên âm, tóm tắt, chủ đề, cảm xúc'), zone: 'ai', ai: true },
      { id: 'lang', icon: 'shield', name: 'Azure Language (PII)', role: l('Redacts names, phone numbers, card numbers', 'Che tên, số điện thoại, số thẻ'), zone: 'ai', ai: true },
      { id: 'blob', icon: 'file', name: 'Azure Blob Storage', role: l('Raw audio files', 'File âm thanh gốc'), zone: 'data' },
      { id: 'cosmos', icon: 'database', name: 'Azure Cosmos DB', role: l('One JSON document per call', 'Mỗi cuộc gọi một tài liệu JSON'), zone: 'data' },
      { id: 'bi', icon: 'chart', name: 'Power BI', role: l('Trends: topics, mood, call volume', 'Xu hướng: chủ đề, tâm trạng, số cuộc gọi'), zone: 'app' },
      { id: 'mon', icon: 'activity', name: 'Azure Monitor', role: l('Pipeline health', 'Theo dõi tình trạng pipeline'), zone: 'ops' },
    ],
    flow: [
      { active: ['agent', 'blob'], text: l('After each call, the recording is uploaded to Blob Storage.', 'Sau mỗi cuộc gọi, bản ghi âm được tải lên Blob Storage.') },
      { active: ['blob', 'func'], text: l('A Function picks up the new file.', 'Một Function nhận file mới.') },
      { active: ['func', 'cu'], text: l('Content Understanding transcribes it with speakers and timestamps, then generates a summary, topic and sentiment.', 'Content Understanding phiên âm có phân biệt người nói và mốc thời gian, rồi sinh tóm tắt, chủ đề và cảm xúc.') },
      { active: ['func', 'lang'], text: l('Before storing, PII detection hides names and phone numbers in the transcript.', 'Trước khi lưu, tính năng phát hiện PII che tên và số điện thoại trong bản phiên âm.') },
      { active: ['func', 'cosmos'], text: l('The clean result is saved as one JSON document per call.', 'Kết quả đã làm sạch được lưu thành một tài liệu JSON cho mỗi cuộc gọi.') },
      { active: ['cosmos', 'bi', 'manager'], text: l('The manager sees which topics make customers unhappy this week.', 'Quản lý thấy chủ đề nào khiến khách hàng không hài lòng trong tuần này.') },
    ],
    exam: [
      l('Audio to text → speech recognition. "Who said what" → diarization.', 'Âm thanh thành chữ → nhận dạng giọng nói. "Ai nói gì" → diarization.'),
      l('Summary of a call is a generated field. Topic from a fixed list is a classify field.', 'Tóm tắt cuộc gọi là trường generate. Chủ đề trong danh sách cố định là trường classify.'),
      l('Hide personal data → PII detection (privacy and security principle).', 'Che dữ liệu cá nhân → phát hiện PII (nguyên tắc quyền riêng tư và bảo mật).'),
    ],
  },
];
