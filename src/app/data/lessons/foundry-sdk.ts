import { LessonBody, l, r } from '../../core/models';

export const LESSON: LessonBody = {
  plain: [
    l('The playground is a test drive. With the SDK, your own app drives.', 'Playground là lái thử. Với SDK, ứng dụng của bạn tự lái.'),
    l('A chat model has no memory. Your app resends the conversation every time.', 'Model chat không có trí nhớ. Ứng dụng phải gửi lại cuộc hội thoại mỗi lần.'),
  ],
  sections: [
    {
      heading: l('What you need', 'Bạn cần gì'),
      facts: [
        r('Project endpoint', 'Endpoint của project', 'https://<resource>.services.ai.azure.com/api/projects/<project>', 'https://<resource>.services.ai.azure.com/api/projects/<project>'),
        r('Deployment name', 'Tên deployment', 'The model your app calls', 'Model mà ứng dụng gọi'),
        r('Packages', 'Package', 'azure-ai-projects (2.x), azure-identity, openai', 'azure-ai-projects (2.x), azure-identity, openai'),
        r('Sign-in', 'Đăng nhập', 'az login', 'az login'),
      ],
      code: {
        lang: 'bash',
        src: `pip install "azure-ai-projects>=2.3.0" "openai>=3.0.0" azure-identity python-dotenv
az login`,
      },
    },
    {
      heading: l('Two ways to sign in', 'Hai cách xác thực'),
      facts: [
        r('Microsoft Entra ID', 'Microsoft Entra ID', 'Recommended. DefaultAzureCredential, no secret in code', 'Khuyến nghị. DefaultAzureCredential, không có bí mật trong code'),
        r('API key', 'API key', 'Simple, but you must protect the key', 'Đơn giản, nhưng phải giữ kín khoá'),
        r('Where to keep settings', 'Lưu cấu hình ở đâu', 'Environment variables or .env, never in code', 'Biến môi trường hoặc .env, không để trong code'),
      ],
    },
    {
      heading: l('A small chat client', 'Một chat client nhỏ'),
      diagram: 'chat-history',
      code: {
        lang: 'python',
        src: `import os
from dotenv import load_dotenv
from azure.identity import DefaultAzureCredential
from azure.ai.projects import AIProjectClient

load_dotenv()

# 1. Connect to the project
project = AIProjectClient(
    endpoint=os.environ["PROJECT_ENDPOINT"],
    credential=DefaultAzureCredential(),
)

# 2. Get an OpenAI client
client = project.get_openai_client()

# 3. Keep the history in a list
messages = [
    {"role": "system", "content": "You are a helpful travel assistant."}
]

while True:
    prompt = input("You: ")
    if prompt.lower() == "quit":
        break
    messages.append({"role": "user", "content": prompt})

    # 4. Call the deployment
    response = client.chat.completions.create(
        model=os.environ["MODEL_DEPLOYMENT"],  # deployment name
        messages=messages,
    )

    answer = response.choices[0].message.content
    messages.append({"role": "assistant", "content": answer})
    print("AI:", answer)`,
      },
    },
    {
      heading: l('Read the code', 'Đọc code'),
      illo: 'code',
      facts: [
        r('AIProjectClient', 'AIProjectClient', 'Connects to the project endpoint', 'Kết nối tới endpoint của project'),
        r('get_openai_client()', 'get_openai_client()', 'Returns the client you chat with', 'Trả về client để chat'),
        r('model=', 'model=', 'The deployment name', 'Tên deployment'),
        r('messages', 'messages', 'System, user and assistant turns', 'Các lượt system, user và assistant'),
        r('choices[0].message.content', 'choices[0].message.content', 'The answer', 'Câu trả lời'),
        r('messages.append(...)', 'messages.append(...)', 'Keeps the history for the next turn', 'Giữ lịch sử cho lượt sau'),
      ],
    },
    {
      heading: l('The newer way: Responses API', 'Cách mới hơn: Responses API'),
      facts: [
        r('You send', 'Bạn gửi', 'input, not messages', 'input, không phải messages'),
        r('You read', 'Bạn đọc', 'response.output_text', 'response.output_text'),
        r('For the exam', 'Khi thi', 'Recognise both styles', 'Nhận ra được cả hai kiểu'),
      ],
      code: {
        lang: 'python',
        src: `openai = project.get_openai_client()

response = openai.responses.create(
    model="gpt-5-mini",
    input="What is the size of France in square miles?",
)
print(response.output_text)`,
        caption: l('From the Microsoft Foundry quickstart.', 'Trích từ quickstart Microsoft Foundry.'),
      },
    },
    {
      heading: l('Common errors', 'Lỗi thường gặp'),
      facts: [
        r('401 / 403', '401 / 403', 'Not signed in, wrong key or missing role', 'Chưa đăng nhập, sai khoá hoặc thiếu quyền'),
        r('404', '404', 'Wrong endpoint or deployment name', 'Sai endpoint hoặc tên deployment'),
        r('429', '429', 'Too many requests, quota used up', 'Quá nhiều yêu cầu, hết hạn mức'),
      ],
    },
  ],
  keyPoints: [
    l('Connect → AIProjectClient(endpoint, credential)', 'Kết nối → AIProjectClient(endpoint, credential)'),
    l('No key in code → DefaultAzureCredential', 'Không có khoá trong code → DefaultAzureCredential'),
    l('model parameter → deployment name', 'Tham số model → tên deployment'),
    l('Chat memory → resend the messages list', 'Trí nhớ hội thoại → gửi lại danh sách messages'),
    l('Responses API text → output_text', 'Văn bản của Responses API → output_text'),
  ],
  examTips: [
    l('How to keep context → append messages to the history', 'Cách giữ ngữ cảnh → thêm tin nhắn vào lịch sử'),
    l('Most secure sign-in → Entra ID, no key', 'Xác thực an toàn nhất → Entra ID, không dùng khoá'),
  ],
  refs: [
    { title: 'Microsoft Foundry SDK overview', url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/how-to/develop/sdk-overview' },
    { title: 'Quickstart: Get started with code in Microsoft Foundry', url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/quickstarts/get-started-code' },
    { title: 'Work with chat completions models', url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/openai/how-to/chatgpt' },
  ],
};
