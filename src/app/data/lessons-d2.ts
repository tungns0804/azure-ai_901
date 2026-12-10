import { Lesson, l } from '../core/models';

export const LESSONS_D2: Lesson[] = [
  // ───────────────────────────────────────── 9
  {
    id: 'foundry-prompts',
    domain: 2,
    order: 9,
    illo: 'foundry',
    minutes: 50,
    title: l('Foundry portal, deployments and prompts', 'Foundry portal, triển khai và prompt'),
    subtitle: l('Deploy a model, test it in the playground and write good prompts', 'Triển khai model, thử trong playground và viết prompt tốt'),
    objectives: [
      l('Describe Foundry resources and projects.', 'Mô tả Foundry resource và project.'),
      l('Deploy a model and chat with it in the portal.', 'Triển khai model và chat với nó trong portal.'),
      l('Write effective system and user prompts.', 'Viết system prompt và user prompt hiệu quả.'),
    ],
    sections: [
      {
        heading: l('Microsoft Foundry building blocks', 'Các thành phần của Microsoft Foundry'),
        illo: 'foundry',
        terms: [
          {
            term: l('Microsoft Foundry', 'Microsoft Foundry'),
            def: l('Azure platform to build, test and run AI apps and agents. Portal: ai.azure.com.', 'Nền tảng Azure để xây dựng, kiểm thử và chạy ứng dụng AI và agent. Portal: ai.azure.com.'),
          },
          {
            term: l('Foundry resource', 'Foundry resource'),
            def: l('The Azure resource that holds models, tools, security and billing.', 'Tài nguyên Azure chứa model, công cụ, bảo mật và thanh toán.'),
          },
          {
            term: l('Project', 'Project'),
            def: l('A workspace inside the resource for one solution. It has its own endpoint.', 'Không gian làm việc trong resource cho một giải pháp. Có endpoint riêng.'),
          },
          {
            term: l('Deployment', 'Deployment'),
            def: l('A named, callable instance of a model. Apps call the deployment name.', 'Một bản model có tên và gọi được. Ứng dụng gọi theo tên deployment.'),
          },
          {
            term: l('Playground', 'Playground'),
            def: l('A place in the portal to test chat, agents, images and audio without code.', 'Nơi trong portal để thử chat, agent, ảnh và âm thanh mà không cần code.'),
          },
        ],
      },
      {
        heading: l('Deploy and test a model: the steps', 'Các bước triển khai và thử model'),
        points: [
          l('1. Sign in to the Foundry portal and create or open a project.', '1. Đăng nhập Foundry portal và tạo hoặc mở một project.'),
          l('2. Open the model catalog and choose a model, such as gpt-4.1.', '2. Mở danh mục model và chọn model, ví dụ gpt-4.1.'),
          l('3. Select Deploy and set a deployment name and deployment type.', '3. Chọn Deploy, đặt tên deployment và kiểu triển khai.'),
          l('4. Open the deployment in the chat playground.', '4. Mở deployment trong chat playground.'),
          l('5. Write the system message (instructions) and send user prompts.', '5. Viết system message (chỉ dẫn) và gửi user prompt.'),
          l('6. Adjust parameters such as temperature and max tokens.', '6. Điều chỉnh tham số như temperature và max tokens.'),
          l('7. Use "View code" to get sample code for your app.', '7. Dùng "View code" để lấy code mẫu cho ứng dụng.'),
        ],
      },
      {
        heading: l('Message roles', 'Các vai trò tin nhắn'),
        terms: [
          {
            term: l('System', 'System'),
            def: l('Sets the behaviour: role, tone, rules, format and limits. Sent first.', 'Thiết lập hành vi: vai trò, giọng điệu, quy tắc, định dạng và giới hạn. Gửi đầu tiên.'),
          },
          {
            term: l('User', 'User'),
            def: l('The question or request from the person.', 'Câu hỏi hoặc yêu cầu của người dùng.'),
          },
          {
            term: l('Assistant', 'Assistant'),
            def: l("The model's earlier replies. Sent back to keep conversation history.", 'Các câu trả lời trước đó của model. Gửi lại để giữ lịch sử hội thoại.'),
          },
        ],
      },
      {
        heading: l('Prompt engineering techniques', 'Kỹ thuật viết prompt'),
        points: [
          l('Be clear and specific about the task.', 'Nêu nhiệm vụ rõ ràng và cụ thể.'),
          l('Give the model a role, such as "You are a travel advisor".', 'Gán vai trò cho model, ví dụ "Bạn là tư vấn viên du lịch".'),
          l('Say what format you want: a list, a table or JSON.', 'Nói rõ định dạng mong muốn: danh sách, bảng hay JSON.'),
          l('Add context or grounding data the model should use.', 'Thêm ngữ cảnh hoặc dữ liệu grounding mà model cần dùng.'),
          l('Use delimiters such as """ or ### to separate data from instructions.', 'Dùng dấu phân cách như """ hoặc ### để tách dữ liệu khỏi chỉ dẫn.'),
          l('Few-shot: show one or more examples of input and output.', 'Few-shot: đưa một hoặc vài ví dụ đầu vào và đầu ra.'),
          l('Zero-shot: no examples, only instructions.', 'Zero-shot: không có ví dụ, chỉ có chỉ dẫn.'),
          l('Chain of thought: ask the model to think step by step.', 'Chain of thought: yêu cầu model suy nghĩ từng bước.'),
          l('Tell the model what to do when it does not know.', 'Dặn model phải làm gì khi không biết câu trả lời.'),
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
          caption: l('Role, scope, length, fallback and format: one rule per line.', 'Vai trò, phạm vi, độ dài, cách xử lý khi không biết và định dạng: mỗi dòng một quy tắc.'),
        },
      },
      {
        heading: l('Improve and evaluate', 'Cải thiện và đánh giá'),
        points: [
          l('Add your data: ground answers on your files through Azure AI Search.', 'Add your data: grounding câu trả lời trên file của bạn qua Azure AI Search.'),
          l('Compare models side by side in the portal.', 'So sánh các model cạnh nhau trong portal.'),
          l('Evaluations measure quality (groundedness, relevance, coherence, fluency).', 'Evaluation đo chất lượng (groundedness, relevance, coherence, fluency).'),
          l('Safety evaluations measure harmful content risks.', 'Đánh giá an toàn đo rủi ro nội dung độc hại.'),
        ],
      },
    ],
    keyPoints: [
      l('Hierarchy: Foundry resource → project → deployments.', 'Cấp bậc: Foundry resource → project → deployment.'),
      l('Apps call the deployment name, not the model name.', 'Ứng dụng gọi tên deployment, không phải tên model.'),
      l('System message = behaviour rules. User message = the request.', 'System message = quy tắc hành vi. User message = yêu cầu.'),
      l('Few-shot = examples in the prompt.', 'Few-shot = có ví dụ trong prompt.'),
      l('Chat playground → "View code" for sample code.', 'Chat playground → "View code" để lấy code mẫu.'),
    ],
    examTips: [
      l('"Make the bot always reply in a formal tone" → change the system message.', '"Bot luôn trả lời trang trọng" → sửa system message.'),
      l('"The bot forgets earlier questions" → send the conversation history.', '"Bot quên câu hỏi trước" → gửi kèm lịch sử hội thoại.'),
    ],
  },

  // ───────────────────────────────────────── 10
  {
    id: 'foundry-sdk',
    domain: 2,
    order: 10,
    illo: 'code',
    minutes: 50,
    title: l('Build a chat client with the Foundry SDK', 'Xây dựng chat client bằng Foundry SDK'),
    subtitle: l('Connect to a project and call a deployed model from Python', 'Kết nối project và gọi model đã triển khai từ Python'),
    objectives: [
      l('Know which packages and settings a client app needs.', 'Biết ứng dụng client cần package và cấu hình nào.'),
      l('Authenticate with Microsoft Entra ID.', 'Xác thực bằng Microsoft Entra ID.'),
      l('Write a chat loop that keeps conversation history.', 'Viết vòng lặp chat có giữ lịch sử hội thoại.'),
    ],
    sections: [
      {
        heading: l('What you need', 'Bạn cần gì'),
        illo: 'code',
        points: [
          l('The project endpoint, copied from the project overview page.', 'Endpoint của project, lấy ở trang tổng quan project.'),
          l('The deployment name of your model.', 'Tên deployment của model.'),
          l('Python packages: azure-ai-projects, azure-identity, openai.', 'Các package Python: azure-ai-projects, azure-identity, openai.'),
          l('Signed in with az login so DefaultAzureCredential can find you.', 'Đăng nhập bằng az login để DefaultAzureCredential tìm được bạn.'),
        ],
        code: {
          lang: 'bash',
          src: `pip install azure-ai-projects azure-identity openai python-dotenv
az login`,
        },
      },
      {
        heading: l('Authentication options', 'Các cách xác thực'),
        points: [
          l('Microsoft Entra ID (recommended): DefaultAzureCredential, no secrets in code.', 'Microsoft Entra ID (khuyến nghị): DefaultAzureCredential, không có bí mật trong code.'),
          l('API key: simple, but you must keep the key secret.', 'API key: đơn giản nhưng phải giữ bí mật khoá.'),
          l('Store settings in environment variables or a .env file.', 'Lưu cấu hình trong biến môi trường hoặc file .env.'),
        ],
      },
      {
        heading: l('A lightweight chat client', 'Một chat client gọn nhẹ'),
        code: {
          lang: 'python',
          src: `import os
from dotenv import load_dotenv
from azure.identity import DefaultAzureCredential
from azure.ai.projects import AIProjectClient

load_dotenv()

# 1. Connect to the Foundry project
project = AIProjectClient(
    endpoint=os.environ["PROJECT_ENDPOINT"],
    credential=DefaultAzureCredential(),
)

# 2. Get an OpenAI-compatible client from the project
client = project.get_openai_client()

# 3. Keep the conversation history in a list
messages = [
    {"role": "system", "content": "You are a helpful travel assistant."}
]

while True:
    prompt = input("You: ")
    if prompt.lower() == "quit":
        break
    messages.append({"role": "user", "content": prompt})

    # 4. Call the model deployment
    response = client.chat.completions.create(
        model=os.environ["MODEL_DEPLOYMENT"],  # deployment name
        messages=messages,
        temperature=0.7,
        max_tokens=800,
    )

    answer = response.choices[0].message.content
    messages.append({"role": "assistant", "content": answer})
    print("AI:", answer)`,
          caption: l('The exact SDK methods change between versions. Learn the pattern, not every name.', 'Tên hàm SDK có thể đổi giữa các phiên bản. Hãy nắm mẫu, không cần thuộc mọi tên.'),
        },
      },
      {
        heading: l('Read the code step by step', 'Đọc code từng bước'),
        points: [
          l('AIProjectClient connects to the project endpoint.', 'AIProjectClient kết nối tới endpoint của project.'),
          l('get_openai_client() returns a client for chat and responses.', 'get_openai_client() trả về client dùng cho chat và responses.'),
          l('model= is the deployment name.', 'model= là tên deployment.'),
          l('messages holds system, user and assistant turns.', 'messages chứa các lượt system, user và assistant.'),
          l('The reply is in response.choices[0].message.content.', 'Câu trả lời nằm ở response.choices[0].message.content.'),
          l('Appending the reply keeps the history for the next turn.', 'Thêm câu trả lời vào danh sách để giữ lịch sử cho lượt sau.'),
        ],
      },
      {
        heading: l('The Responses API', 'Responses API'),
        points: [
          l('Newer apps can use the Responses API instead of chat completions.', 'Ứng dụng mới có thể dùng Responses API thay cho chat completions.'),
          l('It can keep state on the server with previous_response_id.', 'Nó có thể giữ trạng thái trên server bằng previous_response_id.'),
        ],
        code: {
          lang: 'python',
          src: `response = client.responses.create(
    model="gpt-4.1",
    input="Suggest three things to do in Da Nang.",
)
print(response.output_text)`,
        },
      },
      {
        heading: l('Common errors', 'Lỗi thường gặp'),
        table: {
          head: [l('Error', 'Lỗi'), l('Usual cause', 'Nguyên nhân thường gặp')],
          rows: [
            [l('401 / 403', '401 / 403'), l('Not signed in, wrong key or missing role', 'Chưa đăng nhập, sai khoá hoặc thiếu quyền')],
            [l('404', '404'), l('Wrong endpoint or deployment name', 'Sai endpoint hoặc tên deployment')],
            [l('429', '429'), l('Rate limit or quota exceeded', 'Vượt giới hạn tốc độ hoặc hạn mức')],
          ],
        },
      },
    ],
    keyPoints: [
      l('Endpoint + credential → AIProjectClient.', 'Endpoint + credential → AIProjectClient.'),
      l('DefaultAzureCredential = Entra ID sign-in, no key in code.', 'DefaultAzureCredential = đăng nhập Entra ID, không có khoá trong code.'),
      l('model parameter = deployment name.', 'Tham số model = tên deployment.'),
      l('Chat memory = you resend the messages list.', 'Trí nhớ hội thoại = bạn gửi lại danh sách messages.'),
    ],
    examTips: [
      l('If a question asks how to keep context, the answer is to append messages to the history.', 'Nếu câu hỏi hỏi cách giữ ngữ cảnh, đáp án là thêm tin nhắn vào lịch sử.'),
      l('Prefer keyless (Entra ID) authentication when asked for the most secure option.', 'Ưu tiên xác thực không dùng khoá (Entra ID) khi được hỏi cách an toàn nhất.'),
    ],
  },

  // ───────────────────────────────────────── 11
  {
    id: 'agents',
    domain: 2,
    order: 11,
    illo: 'agent',
    minutes: 50,
    title: l('Build a single agent in Foundry', 'Xây dựng một agent trong Foundry'),
    subtitle: l('Instructions, tools, threads and a client app', 'Chỉ dẫn, công cụ, thread và ứng dụng client'),
    objectives: [
      l('Describe the parts of an agent.', 'Mô tả các thành phần của agent.'),
      l('Create and test an agent in the portal.', 'Tạo và thử agent trong portal.'),
      l('Write a small client app that talks to the agent.', 'Viết ứng dụng client nhỏ để trò chuyện với agent.'),
    ],
    sections: [
      {
        heading: l('What is an agent?', 'Agent là gì?'),
        illo: 'agent',
        points: [
          l('An agent = model + instructions + tools.', 'Agent = model + chỉ dẫn + công cụ.'),
          l('The model is the brain that reasons.', 'Model là bộ não để suy luận.'),
          l('Instructions define the goal and behaviour.', 'Chỉ dẫn xác định mục tiêu và hành vi.'),
          l('Tools let the agent look up data or take actions.', 'Công cụ giúp agent tra cứu dữ liệu hoặc hành động.'),
          l('The agent decides by itself when to call a tool.', 'Agent tự quyết định khi nào gọi công cụ.'),
        ],
      },
      {
        heading: l('Foundry Agent Service concepts', 'Khái niệm trong Foundry Agent Service'),
        terms: [
          {
            term: l('Agent', 'Agent'),
            def: l('The definition: model deployment, name, instructions and tools.', 'Bản định nghĩa: model deployment, tên, chỉ dẫn và công cụ.'),
          },
          {
            term: l('Thread (conversation)', 'Thread (cuộc hội thoại)'),
            def: l('Stores the messages of one conversation on the service.', 'Lưu các tin nhắn của một cuộc hội thoại trên dịch vụ.'),
          },
          {
            term: l('Message', 'Message'),
            def: l('One user or agent turn inside a thread.', 'Một lượt của người dùng hoặc agent trong thread.'),
          },
          {
            term: l('Run', 'Run'),
            def: l('One execution: the agent reads the thread, calls tools and replies.', 'Một lần thực thi: agent đọc thread, gọi công cụ và trả lời.'),
          },
        ],
      },
      {
        heading: l('Tools you can add', 'Các công cụ có thể thêm'),
        table: {
          head: [l('Tool', 'Công cụ'), l('Use it to…', 'Dùng để…')],
          rows: [
            [l('File search', 'File search'), l('Answer from uploaded files (vector store)', 'Trả lời từ file đã tải lên (vector store)')],
            [l('Azure AI Search', 'Azure AI Search'), l('Ground on an existing search index', 'Grounding trên chỉ mục tìm kiếm có sẵn')],
            [l('Grounding with Bing Search', 'Grounding with Bing Search'), l('Get fresh public web information', 'Lấy thông tin web công khai mới nhất')],
            [l('Code interpreter', 'Code interpreter'), l('Run Python to calculate, analyse data or draw charts', 'Chạy Python để tính toán, phân tích dữ liệu hoặc vẽ biểu đồ')],
            [l('Function calling', 'Function calling'), l('Call your own code, such as "get order status"', 'Gọi code của bạn, như "lấy trạng thái đơn hàng"')],
            [l('OpenAPI / MCP tools', 'Công cụ OpenAPI / MCP'), l('Call external APIs and MCP servers', 'Gọi API bên ngoài và MCP server')],
          ],
        },
      },
      {
        heading: l('Create and test in the portal', 'Tạo và thử trong portal'),
        points: [
          l('1. In your project, open Agents and select New agent.', '1. Trong project, mở Agents và chọn New agent.'),
          l('2. Choose a model deployment.', '2. Chọn model deployment.'),
          l('3. Give the agent a name and clear instructions.', '3. Đặt tên agent và viết chỉ dẫn rõ ràng.'),
          l('4. Add knowledge (files, search) and actions (tools).', '4. Thêm knowledge (file, search) và action (công cụ).'),
          l('5. Open the agent playground and chat to test it.', '5. Mở agent playground và chat để thử.'),
          l('6. Check the run details to see which tools were called.', '6. Xem chi tiết run để biết công cụ nào đã được gọi.'),
        ],
      },
      {
        heading: l('A lightweight agent client', 'Client gọn nhẹ cho agent'),
        code: {
          lang: 'python',
          src: `from azure.identity import DefaultAzureCredential
from azure.ai.projects import AIProjectClient

project = AIProjectClient(
    endpoint=PROJECT_ENDPOINT,
    credential=DefaultAzureCredential(),
)

agent = project.agents.get_agent(AGENT_ID)         # agent made in the portal
thread = project.agents.threads.create()          # new conversation

project.agents.messages.create(
    thread_id=thread.id, role="user",
    content="What is the baggage allowance for my flight?",
)

run = project.agents.runs.create_and_process(     # agent thinks + uses tools
    thread_id=thread.id, agent_id=agent.id,
)

for msg in project.agents.messages.list(thread_id=thread.id):
    print(msg.role, ":", msg.text_messages[-1].text.value)`,
          caption: l('Pattern: get agent → create thread → add message → run → read messages.', 'Mẫu: lấy agent → tạo thread → thêm message → run → đọc message.'),
        },
        note: l(
          'Newer SDK versions use "conversations" and the Responses API with an agent reference. The idea is the same.',
          'SDK mới dùng "conversations" và Responses API kèm tham chiếu agent. Ý tưởng vẫn giống nhau.',
        ),
      },
      {
        heading: l('Good practice', 'Thực hành tốt'),
        points: [
          l('Give one agent one clear job.', 'Mỗi agent một nhiệm vụ rõ ràng.'),
          l('Only add the tools the agent really needs.', 'Chỉ thêm công cụ agent thật sự cần.'),
          l('Use tracing to see each step the agent took.', 'Dùng tracing để xem từng bước agent đã làm.'),
          l('Keep a human in the loop for risky actions.', 'Giữ con người trong vòng kiểm soát cho hành động rủi ro.'),
          l('Multi-agent solutions connect several agents for bigger tasks.', 'Giải pháp đa agent kết nối nhiều agent cho nhiệm vụ lớn hơn.'),
        ],
      },
    ],
    keyPoints: [
      l('Agent = model + instructions + tools.', 'Agent = model + chỉ dẫn + công cụ.'),
      l('Thread = conversation history. Run = one execution.', 'Thread = lịch sử hội thoại. Run = một lần thực thi.'),
      l('Calculations or charts → code interpreter.', 'Tính toán hoặc biểu đồ → code interpreter.'),
      l('Answer from your PDFs → file search.', 'Trả lời từ PDF của bạn → file search.'),
      l('Current web news → Grounding with Bing Search.', 'Tin tức web hiện tại → Grounding with Bing Search.'),
      l('Your business API → function calling or OpenAPI tool.', 'API nghiệp vụ của bạn → function calling hoặc OpenAPI tool.'),
    ],
    examTips: [
      l('The agent itself does not store chat history. The thread does.', 'Bản thân agent không lưu lịch sử chat. Thread mới lưu.'),
      l('To make the agent behave differently, edit its instructions.', 'Muốn agent hành xử khác, hãy sửa chỉ dẫn của nó.'),
    ],
  },

  // ───────────────────────────────────────── 12
  {
    id: 'text-speech-apps',
    domain: 2,
    order: 12,
    illo: 'speech',
    minutes: 50,
    title: l('Text and speech apps in Foundry', 'Ứng dụng văn bản và giọng nói trong Foundry'),
    subtitle: l('Azure Language, Azure Speech and spoken prompts', 'Azure Language, Azure Speech và prompt bằng giọng nói'),
    objectives: [
      l('Build a small text analysis app.', 'Xây dựng ứng dụng phân tích văn bản nhỏ.'),
      l('Send a spoken prompt to a multimodal model.', 'Gửi prompt bằng giọng nói tới model đa phương thức.'),
      l('Use Azure Speech for speech to text and text to speech.', 'Dùng Azure Speech cho giọng nói thành chữ và chữ thành giọng nói.'),
    ],
    sections: [
      {
        heading: l('Text analysis with Azure Language', 'Phân tích văn bản với Azure Language'),
        illo: 'text',
        points: [
          l('Use the Foundry resource endpoint and a key or Entra ID.', 'Dùng endpoint của Foundry resource và khoá hoặc Entra ID.'),
          l('Package: azure-ai-textanalytics.', 'Package: azure-ai-textanalytics.'),
          l('Send a list of documents. Get one result per document.', 'Gửi danh sách tài liệu. Nhận một kết quả cho mỗi tài liệu.'),
        ],
        code: {
          lang: 'python',
          src: `from azure.ai.textanalytics import TextAnalyticsClient
from azure.core.credentials import AzureKeyCredential

client = TextAnalyticsClient(endpoint=ENDPOINT, credential=AzureKeyCredential(KEY))
reviews = ["The room was clean but the staff were rude."]

sentiment = client.analyze_sentiment(reviews)[0]
print(sentiment.sentiment, sentiment.confidence_scores)

phrases = client.extract_key_phrases(reviews)[0]
print(phrases.key_phrases)

for e in client.recognize_entities(reviews)[0].entities:
    print(e.text, e.category)`,
        },
      },
      {
        heading: l('Text analysis with a generative model', 'Phân tích văn bản bằng model tạo sinh'),
        points: [
          l('You can also ask a chat model to analyse text.', 'Bạn cũng có thể yêu cầu model chat phân tích văn bản.'),
          l('Ask for JSON output so your app can read it.', 'Yêu cầu đầu ra JSON để ứng dụng đọc được.'),
          l('Azure Language is cheaper and more consistent for standard tasks at scale.', 'Azure Language rẻ hơn và ổn định hơn cho nhiệm vụ chuẩn ở quy mô lớn.'),
        ],
      },
      {
        heading: l('Respond to spoken prompts with a multimodal model', 'Trả lời prompt bằng giọng nói với model đa phương thức'),
        points: [
          l('Deploy an audio-capable model, such as a gpt-4o audio model.', 'Triển khai model hỗ trợ âm thanh, như model gpt-4o audio.'),
          l('Send the audio file inside the user message.', 'Gửi file âm thanh trong user message.'),
          l('The model understands the speech and answers in text or audio.', 'Model hiểu lời nói và trả lời bằng chữ hoặc giọng nói.'),
          l('No separate speech-to-text step is needed.', 'Không cần bước chuyển giọng nói thành chữ riêng.'),
        ],
        code: {
          lang: 'python',
          src: `import base64
audio_b64 = base64.b64encode(open("question.wav", "rb").read()).decode()

response = client.chat.completions.create(
    model="gpt-4o-audio-preview",
    modalities=["text"],
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": [
            {"type": "text", "text": "Answer the spoken question."},
            {"type": "input_audio",
             "input_audio": {"data": audio_b64, "format": "wav"}},
        ]},
    ],
)
print(response.choices[0].message.content)`,
        },
      },
      {
        heading: l('Azure Speech in Foundry Tools', 'Azure Speech trong Foundry Tools'),
        points: [
          l('Package: azure-cognitiveservices-speech.', 'Package: azure-cognitiveservices-speech.'),
          l('SpeechConfig holds the key or token and the endpoint or region.', 'SpeechConfig chứa khoá hoặc token và endpoint hoặc region.'),
          l('SpeechRecognizer = speech to text.', 'SpeechRecognizer = giọng nói thành chữ.'),
          l('SpeechSynthesizer = text to speech.', 'SpeechSynthesizer = chữ thành giọng nói.'),
          l('AudioConfig chooses the microphone, speaker or a file.', 'AudioConfig chọn micro, loa hoặc file.'),
        ],
        code: {
          lang: 'python',
          src: `import azure.cognitiveservices.speech as speechsdk

speech_config = speechsdk.SpeechConfig(subscription=KEY, region=REGION)
speech_config.speech_recognition_language = "en-US"

# Speech to text from the default microphone
recognizer = speechsdk.SpeechRecognizer(speech_config=speech_config)
result = recognizer.recognize_once_async().get()
print("You said:", result.text)

# Text to speech to the default speaker
speech_config.speech_synthesis_voice_name = "en-US-AvaMultilingualNeural"
synthesizer = speechsdk.SpeechSynthesizer(speech_config=speech_config)
synthesizer.speak_text_async("Your order has shipped.").get()`,
        },
      },
      {
        heading: l('SSML example', 'Ví dụ SSML'),
        code: {
          lang: 'xml',
          src: `<speak version="1.0" xml:lang="en-US"
       xmlns="http://www.w3.org/2001/10/synthesis">
  <voice name="en-US-AvaMultilingualNeural">
    Welcome!
    <break time="500ms"/>
    <prosody rate="slow">Please listen carefully.</prosody>
  </voice>
</speak>`,
          caption: l('Call speak_ssml_async() to use SSML.', 'Gọi speak_ssml_async() để dùng SSML.'),
        },
      },
      {
        heading: l('Try it without code', 'Thử mà không cần code'),
        points: [
          l('The Foundry portal has playgrounds for speech to text and text to speech.', 'Foundry portal có playground cho giọng nói thành chữ và chữ thành giọng nói.'),
          l('The voice gallery lets you listen to neural voices.', 'Voice gallery cho phép nghe thử các giọng neural.'),
          l('The language playground lets you test text analysis features.', 'Language playground cho phép thử các tính năng phân tích văn bản.'),
        ],
      },
    ],
    keyPoints: [
      l('Sentiment, key phrases, entities → TextAnalyticsClient.', 'Cảm xúc, cụm từ khoá, thực thể → TextAnalyticsClient.'),
      l('Spoken prompt to a model → input_audio content part.', 'Prompt bằng giọng nói tới model → phần nội dung input_audio.'),
      l('SpeechRecognizer → speech to text.', 'SpeechRecognizer → giọng nói thành chữ.'),
      l('SpeechSynthesizer → text to speech.', 'SpeechSynthesizer → chữ thành giọng nói.'),
      l('Pauses and speed → SSML.', 'Ngắt nghỉ và tốc độ → SSML.'),
    ],
    examTips: [
      l('Choose the voice with speech_synthesis_voice_name.', 'Chọn giọng bằng speech_synthesis_voice_name.'),
      l('recognize_once listens to a single utterance. Continuous recognition is for long audio.', 'recognize_once nghe một câu. Continuous recognition dành cho audio dài.'),
    ],
  },

  // ───────────────────────────────────────── 13
  {
    id: 'vision-apps',
    domain: 2,
    order: 13,
    illo: 'vision',
    minutes: 45,
    title: l('Vision and image generation apps', 'Ứng dụng thị giác và tạo ảnh'),
    subtitle: l('Images in prompts, generating images and Azure Vision', 'Ảnh trong prompt, tạo ảnh và Azure Vision'),
    objectives: [
      l('Send an image in a prompt to a multimodal model.', 'Gửi ảnh trong prompt tới model đa phương thức.'),
      l('Generate an image with an image model.', 'Tạo ảnh bằng model tạo ảnh.'),
      l('Analyse an image with Azure Vision.', 'Phân tích ảnh bằng Azure Vision.'),
    ],
    sections: [
      {
        heading: l('Visual input in a prompt', 'Đầu vào hình ảnh trong prompt'),
        illo: 'vision',
        points: [
          l('Use a multimodal deployment such as gpt-4.1 or gpt-4o.', 'Dùng deployment đa phương thức như gpt-4.1 hoặc gpt-4o.'),
          l('The user message content becomes a list of parts.', 'Nội dung user message trở thành danh sách các phần.'),
          l('One part is text. Another part is an image_url.', 'Một phần là văn bản. Một phần là image_url.'),
          l('The image can be a public URL or a base64 data URL.', 'Ảnh có thể là URL công khai hoặc data URL base64.'),
          l('In the chat playground you can simply attach an image.', 'Trong chat playground bạn chỉ cần đính kèm ảnh.'),
        ],
        code: {
          lang: 'python',
          src: `response = client.chat.completions.create(
    model="gpt-4.1",
    messages=[
        {"role": "system", "content": "You are a retail assistant."},
        {"role": "user", "content": [
            {"type": "text", "text": "What products are on this shelf?"},
            {"type": "image_url",
             "image_url": {"url": "https://example.com/shelf.jpg"}},
        ]},
    ],
)
print(response.choices[0].message.content)`,
        },
      },
      {
        heading: l('Create new images', 'Tạo ảnh mới'),
        points: [
          l('Deploy an image model such as gpt-image-1 or dall-e-3.', 'Triển khai model ảnh như gpt-image-1 hoặc dall-e-3.'),
          l('Test it in the images playground first.', 'Thử trong images playground trước.'),
          l('A good image prompt describes subject, style, lighting and composition.', 'Prompt ảnh tốt mô tả chủ thể, phong cách, ánh sáng và bố cục.'),
          l('Parameters include size, quality and number of images.', 'Tham số gồm kích thước, chất lượng và số lượng ảnh.'),
          l('The result is a URL or base64 image data.', 'Kết quả là URL hoặc dữ liệu ảnh base64.'),
        ],
        code: {
          lang: 'python',
          src: `result = client.images.generate(
    model="gpt-image-1",          # deployment name
    prompt="A watercolor painting of Ha Long Bay at sunrise",
    size="1024x1024",
    n=1,
)
image_b64 = result.data[0].b64_json`,
        },
      },
      {
        heading: l('Azure Vision Image Analysis', 'Azure Vision Image Analysis'),
        points: [
          l('Package: azure-ai-vision-imageanalysis.', 'Package: azure-ai-vision-imageanalysis.'),
          l('Choose the visual features you want in one call.', 'Chọn các đặc trưng hình ảnh cần lấy trong một lần gọi.'),
          l('Each result has a confidence score.', 'Mỗi kết quả có điểm tin cậy.'),
        ],
        code: {
          lang: 'python',
          src: `from azure.ai.vision.imageanalysis import ImageAnalysisClient
from azure.ai.vision.imageanalysis.models import VisualFeatures
from azure.core.credentials import AzureKeyCredential

client = ImageAnalysisClient(endpoint=ENDPOINT, credential=AzureKeyCredential(KEY))
result = client.analyze_from_url(
    image_url="https://example.com/street.jpg",
    visual_features=[VisualFeatures.CAPTION, VisualFeatures.TAGS,
                     VisualFeatures.OBJECTS, VisualFeatures.READ],
)
print(result.caption.text, result.caption.confidence)
for obj in result.objects.list:
    print(obj.tags[0].name, obj.bounding_box)`,
        },
      },
      {
        heading: l('Which one should I use?', 'Nên dùng cái nào?'),
        table: {
          head: [l('Need', 'Nhu cầu'), l('Best choice', 'Lựa chọn tốt nhất')],
          rows: [
            [l('Answer free-form questions about a photo', 'Trả lời câu hỏi tự do về một bức ảnh'), l('Multimodal model', 'Model đa phương thức')],
            [l('Exact bounding boxes or OCR at large scale', 'Khung bao chính xác hoặc OCR quy mô lớn'), l('Azure Vision', 'Azure Vision')],
            [l('Create marketing artwork', 'Tạo hình minh hoạ marketing'), l('Image generation model', 'Model tạo ảnh')],
            [l('Pull fields from a photo of a form', 'Lấy trường từ ảnh chụp biểu mẫu'), l('Content Understanding', 'Content Understanding')],
          ],
        },
      },
    ],
    keyPoints: [
      l('Image in a prompt → content part of type image_url.', 'Ảnh trong prompt → phần nội dung kiểu image_url.'),
      l('Create an image → images.generate with an image model.', 'Tạo ảnh → images.generate với model ảnh.'),
      l('Caption, tags, objects, OCR → Azure Vision VisualFeatures.', 'Caption, tag, object, OCR → VisualFeatures của Azure Vision.'),
    ],
    examTips: [
      l('A text-only model cannot read images. Deploy a multimodal model.', 'Model chỉ hỗ trợ văn bản không đọc được ảnh. Hãy triển khai model đa phương thức.'),
      l('Image prompts are also checked by content filters.', 'Prompt tạo ảnh cũng bị bộ lọc nội dung kiểm tra.'),
    ],
  },

  // ───────────────────────────────────────── 14
  {
    id: 'content-understanding',
    domain: 2,
    order: 14,
    illo: 'extract',
    minutes: 55,
    title: l('Azure Content Understanding', 'Azure Content Understanding'),
    subtitle: l('Extract fields from documents, images, audio and video', 'Trích xuất trường từ tài liệu, ảnh, audio và video'),
    objectives: [
      l('Explain analyzers and field schemas.', 'Giải thích analyzer và lược đồ trường.'),
      l('Build an analyzer in the Foundry portal.', 'Xây dựng analyzer trong Foundry portal.'),
      l('Call an analyzer from a client application.', 'Gọi analyzer từ ứng dụng client.'),
    ],
    sections: [
      {
        heading: l('Core concepts', 'Khái niệm cốt lõi'),
        illo: 'extract',
        terms: [
          {
            term: l('Analyzer', 'Analyzer'),
            def: l('A reusable configuration that says what content to process and which fields to return.', 'Cấu hình tái sử dụng cho biết xử lý nội dung nào và trả về trường nào.'),
          },
          {
            term: l('Prebuilt analyzer', 'Analyzer dựng sẵn'),
            def: l('Ready-made analyzers for common cases, such as invoices, receipts or call analysis.', 'Analyzer làm sẵn cho trường hợp phổ biến, như hoá đơn, biên lai hoặc phân tích cuộc gọi.'),
          },
          {
            term: l('Custom analyzer', 'Analyzer tuỳ chỉnh'),
            def: l('Your own analyzer with your own field schema.', 'Analyzer của riêng bạn với lược đồ trường riêng.'),
          },
          {
            term: l('Field schema', 'Lược đồ trường'),
            def: l('The list of fields to return, each with a name, type, description and method.', 'Danh sách trường cần trả về, mỗi trường có tên, kiểu, mô tả và phương thức.'),
          },
          {
            term: l('Confidence and grounding', 'Độ tin cậy và grounding'),
            def: l('Each extracted value can include a confidence score and where it was found.', 'Mỗi giá trị trích xuất có thể kèm điểm tin cậy và vị trí tìm thấy.'),
          },
        ],
      },
      {
        heading: l('What each modality returns', 'Mỗi loại nội dung trả về gì'),
        table: {
          head: [l('Modality', 'Loại'), l('Content Understanding gives you', 'Content Understanding trả về')],
          rows: [
            [l('Documents and forms', 'Tài liệu và biểu mẫu'), l('Text as markdown, tables, layout and your fields', 'Văn bản dạng markdown, bảng, bố cục và các trường của bạn')],
            [l('Images', 'Hình ảnh'), l('Fields extracted, classified or generated from the image', 'Các trường được trích xuất, phân loại hoặc sinh ra từ ảnh')],
            [l('Audio', 'Âm thanh'), l('Transcript with speakers and timestamps, plus fields like summary or sentiment', 'Bản phiên âm có người nói và mốc thời gian, cùng trường như tóm tắt hoặc cảm xúc')],
            [l('Video', 'Video'), l('Segments, keyframes, transcript and fields per segment', 'Phân đoạn, khung hình chính, lời thoại và trường cho từng đoạn')],
          ],
        },
      },
      {
        heading: l('Field methods', 'Phương thức của trường'),
        terms: [
          {
            term: l('extract', 'extract'),
            def: l('Return the value exactly as it appears. Example: InvoiceTotal.', 'Trả về giá trị đúng như xuất hiện. Ví dụ: InvoiceTotal.'),
          },
          {
            term: l('classify', 'classify'),
            def: l('Choose from a fixed list of categories. Example: DamageSeverity = low, medium, high.', 'Chọn từ danh sách nhóm cố định. Ví dụ: DamageSeverity = low, medium, high.'),
          },
          {
            term: l('generate', 'generate'),
            def: l('Create a new value with AI. Example: CallSummary.', 'Tạo giá trị mới bằng AI. Ví dụ: CallSummary.'),
          },
        ],
      },
      {
        heading: l('Build an analyzer in the portal', 'Tạo analyzer trong portal'),
        points: [
          l('1. In your Foundry project, open Content Understanding.', '1. Trong Foundry project, mở Content Understanding.'),
          l('2. Start from a template or a prebuilt analyzer.', '2. Bắt đầu từ template hoặc analyzer dựng sẵn.'),
          l('3. Upload a sample file.', '3. Tải lên một file mẫu.'),
          l('4. Define the field schema: name, type, description, method.', '4. Định nghĩa lược đồ trường: tên, kiểu, mô tả, phương thức.'),
          l('5. Test and check the results and confidence.', '5. Thử và kiểm tra kết quả cùng độ tin cậy.'),
          l('6. Build the analyzer and note its analyzer ID.', '6. Build analyzer và ghi lại analyzer ID.'),
        ],
        note: l(
          'Content Understanding uses generative models behind the scenes, so your resource needs supported model deployments.',
          'Content Understanding dùng model tạo sinh phía sau, nên resource cần có các model deployment được hỗ trợ.',
        ),
      },
      {
        heading: l('Call it from an app (REST pattern)', 'Gọi từ ứng dụng (mẫu REST)'),
        points: [
          l('1. POST the file or its URL to the analyzer.', '1. POST file hoặc URL của file tới analyzer.'),
          l('2. The service returns an Operation-Location header.', '2. Dịch vụ trả về header Operation-Location.'),
          l('3. Poll that URL until the status is Succeeded.', '3. Gọi lại URL đó cho đến khi trạng thái là Succeeded.'),
          l('4. Read the fields from the JSON result.', '4. Đọc các trường từ kết quả JSON.'),
        ],
        code: {
          lang: 'python',
          src: `import time, requests

url = f"{ENDPOINT}/contentunderstanding/analyzers/{ANALYZER_ID}:analyze?api-version=2025-11-01"
headers = {"Ocp-Apim-Subscription-Key": KEY, "Content-Type": "application/json"}
body = {"inputs": [{"url": "https://example.com/invoice.pdf"}]}

resp = requests.post(url, headers=headers, json=body)
op_url = resp.headers["Operation-Location"]      # long-running operation

while True:
    result = requests.get(op_url, headers=headers).json()
    if result["status"] in ("Succeeded", "Failed"):
        break
    time.sleep(2)

fields = result["result"]["contents"][0]["fields"]
print(fields["InvoiceTotal"])`,
          caption: l('Check the current api-version in the docs. The flow stays the same.', 'Kiểm tra api-version hiện tại trong tài liệu. Luồng xử lý vẫn giữ nguyên.'),
        },
      },
      {
        heading: l('Content Understanding vs Document Intelligence', 'Content Understanding và Document Intelligence'),
        points: [
          l('Content Understanding: all modalities, generative fields, one schema.', 'Content Understanding: mọi loại nội dung, trường generate, một lược đồ.'),
          l('Document Intelligence: documents only, mature prebuilt document models.', 'Document Intelligence: chỉ tài liệu, model tài liệu dựng sẵn đã hoàn thiện.'),
        ],
      },
    ],
    keyPoints: [
      l('Analyzer = what to process + which fields to return.', 'Analyzer = xử lý gì + trả về trường nào.'),
      l('Field schema: name, type, description, method.', 'Lược đồ trường: tên, kiểu, mô tả, phương thức.'),
      l('Methods: extract, classify, generate.', 'Phương thức: extract, classify, generate.'),
      l('Analyze is asynchronous: POST → Operation-Location → poll.', 'Analyze chạy bất đồng bộ: POST → Operation-Location → poll.'),
      l('Works for documents, images, audio and video.', 'Hoạt động với tài liệu, ảnh, audio và video.'),
    ],
    examTips: [
      l('"Categorise each call as sales, support or billing" → classify field.', '"Phân loại cuộc gọi thành bán hàng, hỗ trợ hay thanh toán" → trường classify.'),
      l('"Get the vendor name printed on the receipt" → extract field.', '"Lấy tên nhà cung cấp in trên biên lai" → trường extract.'),
    ],
  },
];
