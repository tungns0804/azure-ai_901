import { LessonBody, l, r } from '../../core/models';

export const LESSON: LessonBody = {
  plain: [
    l('A chatbot answers. An agent gets things done.', 'Chatbot thì trả lời. Agent thì làm việc.'),
    l('The model is the brain, the instructions are the job description, the tools are the phone and computer.', 'Model là bộ não, chỉ dẫn là bản mô tả công việc, công cụ là điện thoại và máy tính.'),
  ],
  sections: [
    {
      heading: l('What is an agent?', 'Agent là gì?'),
      diagram: 'agent-loop',
      facts: [
        r('Model', 'Model', 'Thinks and decides', 'Suy nghĩ và quyết định'),
        r('Instructions', 'Chỉ dẫn', 'Goal and behaviour', 'Mục tiêu và hành vi'),
        r('Tools', 'Công cụ', 'Look up data or take actions', 'Tra dữ liệu hoặc hành động'),
        r('When to call a tool', 'Khi nào gọi công cụ', 'The agent decides', 'Agent tự quyết định'),
      ],
    },
    {
      heading: l('Words in Foundry Agent Service', 'Từ dùng trong Foundry Agent Service'),
      terms: [
        r('Agent version', 'Agent version', 'Model + instructions + tools. Each change makes a new version', 'Model + chỉ dẫn + công cụ. Mỗi lần sửa tạo version mới'),
        r('Conversation', 'Conversation', 'Keeps the chat history', 'Lưu lịch sử trò chuyện'),
        r('Item', 'Item', 'One entry: a message, a tool call or its output', 'Một mục: tin nhắn, lần gọi công cụ hoặc kết quả của nó'),
        r('Response', 'Response', 'One run: read, use tools, reply', 'Một lần chạy: đọc, dùng công cụ, trả lời'),
      ],
      note: l('Old (classic) names: thread = conversation, message = item, run = response.', 'Tên cũ (classic): thread = conversation, message = item, run = response.'),
    },
    {
      heading: l('Which tool?', 'Chọn công cụ nào?'),
      illo: 'agent',
      facts: [
        r('File search', 'File search', 'Answer from uploaded files', 'Trả lời từ file đã tải lên'),
        r('Foundry IQ (Azure AI Search)', 'Foundry IQ (Azure AI Search)', 'Answer from a search index', 'Trả lời từ chỉ mục tìm kiếm'),
        r('Web search, Bing grounding', 'Web search, Bing grounding', 'Fresh public information', 'Thông tin công khai mới nhất'),
        r('Code interpreter', 'Code interpreter', 'Runs Python: calculate, analyse, draw charts', 'Chạy Python: tính toán, phân tích, vẽ biểu đồ'),
        r('Function calling', 'Function calling', 'Your own code, such as "get order status"', 'Code của bạn, như "lấy trạng thái đơn hàng"'),
        r('OpenAPI, MCP', 'OpenAPI, MCP', 'External APIs and MCP servers', 'API bên ngoài và MCP server'),
        r('Agent-to-agent (A2A)', 'Agent-to-agent (A2A)', 'Hand work to another agent', 'Giao việc cho agent khác'),
      ],
    },
    {
      heading: l('Build it in the portal', 'Tạo trong portal'),
      facts: [
        r('1. Create agent', '1. Create agent', 'In the portal: Build, then Agents', 'Trong portal: Build, rồi Agents'),
        r('2. Name and model', '2. Tên và model', 'Choose a deployment', 'Chọn một deployment'),
        r('3. Instructions', '3. Chỉ dẫn', 'Write clear rules', 'Viết quy tắc rõ ràng'),
        r('4. Tools', '4. Công cụ', 'Add files, search or actions', 'Thêm file, search hoặc action'),
        r('5. Playground', '5. Playground', 'Chat to test it', 'Chat để thử'),
        r('6. Traces', '6. Trace', 'See which tools it called', 'Xem nó đã gọi công cụ nào'),
      ],
    },
    {
      heading: l('Call it from code', 'Gọi từ code'),
      facts: [
        r('1. create_version', '1. create_version', 'Create the agent', 'Tạo agent'),
        r('2. conversations.create', '2. conversations.create', 'Start a chat', 'Bắt đầu cuộc trò chuyện'),
        r('3. responses.create', '3. responses.create', 'Send a question', 'Gửi câu hỏi'),
        r('4. output_text', '4. output_text', 'Read the answer', 'Đọc câu trả lời'),
      ],
      code: {
        lang: 'python',
        src: `from azure.identity import DefaultAzureCredential
from azure.ai.projects import AIProjectClient
from azure.ai.projects.models import PromptAgentDefinition

project = AIProjectClient(
    endpoint=FOUNDRY_PROJECT_ENDPOINT,
    credential=DefaultAzureCredential(),
)

# 1. Create the agent: model + instructions
project.agents.create_version(
    agent_name="travel-helper",
    definition=PromptAgentDefinition(
        model="gpt-5-mini",
        instructions="You help customers with flight bookings.",
    ),
)

# 2-4. Chat with it in a conversation
openai = project.get_openai_client(agent_name="travel-helper")
conversation = openai.conversations.create()
response = openai.responses.create(
    conversation=conversation.id,
    input="What is the baggage allowance for my flight?",
)
print(response.output_text)`,
        caption: l('Adapted from the Microsoft Foundry quickstart. For an agent made in the portal, skip step 1.', 'Theo quickstart Microsoft Foundry. Agent tạo trong portal thì bỏ qua bước 1.'),
      },
    },
    {
      heading: l('Good practice', 'Thực hành tốt'),
      facts: [
        r('One job', 'Một việc', 'One agent, one clear task', 'Mỗi agent một nhiệm vụ rõ ràng'),
        r('Few tools', 'Ít công cụ', 'Only what it needs', 'Chỉ thêm thứ nó cần'),
        r('Tracing', 'Tracing', 'Check each step it took', 'Xem lại từng bước nó đã làm'),
        r('Human in the loop', 'Có người duyệt', 'A person approves risky actions', 'Con người duyệt hành động rủi ro'),
      ],
    },
  ],
  keyPoints: [
    l('Agent = model + instructions + tools', 'Agent = model + chỉ dẫn + công cụ'),
    l('Keeps the history → conversation', 'Lưu lịch sử → conversation'),
    l('Maths or charts → code interpreter', 'Tính toán hoặc biểu đồ → code interpreter'),
    l('Your PDFs → file search', 'PDF của bạn → file search'),
    l('Current news → web search / Bing grounding', 'Tin tức hiện tại → web search / Bing grounding'),
    l('Your business API → function calling or OpenAPI', 'API nghiệp vụ của bạn → function calling hoặc OpenAPI'),
  ],
  examTips: [
    l('Where is the chat history? → in the conversation, not the agent', 'Lịch sử chat nằm ở đâu? → trong conversation, không phải agent'),
    l('Change how the agent behaves → edit its instructions', 'Đổi cách agent hành xử → sửa chỉ dẫn'),
  ],
  refs: [
    { title: 'What is Foundry Agent Service?', url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/agents/overview' },
    { title: 'Quickstart: Get started with code in Microsoft Foundry', url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/quickstarts/get-started-code' },
    { title: 'Migrate from classic agents', url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/agents/how-to/migrate' },
  ],
};
