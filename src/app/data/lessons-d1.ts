import { Lesson, l } from '../core/models';

export const LESSONS_D1: Lesson[] = [
  // ───────────────────────────────────────── 1
  {
    id: 'ai-workloads',
    domain: 1,
    order: 1,
    illo: 'workloads',
    minutes: 35,
    title: l('Common AI workloads', 'Các loại workload AI phổ biến'),
    subtitle: l('Recognise the six workloads the exam asks about', 'Nhận diện 6 loại workload mà đề thi hay hỏi'),
    objectives: [
      l('Explain what AI, machine learning and a model are.', 'Giải thích AI, machine learning và model là gì.'),
      l('Name the six common AI workloads.', 'Kể tên 6 workload AI phổ biến.'),
      l('Match a business scenario to the right workload.', 'Ghép một tình huống thực tế với đúng workload.'),
      l('Match each workload to a Microsoft Foundry service.', 'Ghép mỗi workload với một dịch vụ trong Microsoft Foundry.'),
    ],
    plain: [
      l("Think of each AI workload as a job title for software.", "Hãy coi mỗi workload AI như một chức danh công việc của phần mềm."),
      l("A writer creates new text or images. That is generative AI.", "Người viết tạo ra chữ hoặc ảnh mới. Đó là AI tạo sinh."),
      l("An assistant who also clicks the buttons for you is an agent.", "Người trợ lý còn tự bấm nút làm việc giúp bạn là agent."),
      l("A reader, a listener, a pair of eyes and a data-entry clerk: text, speech, vision and information extraction.", "Người đọc, người nghe, đôi mắt và nhân viên nhập liệu: văn bản, giọng nói, thị giác và trích xuất thông tin."),
      l("In the exam, first ask what job the software does. Then pick the workload.", "Khi đi thi, hãy hỏi trước: phần mềm này làm công việc gì? Rồi mới chọn workload."),
    ],
    sections: [
      {
        heading: l('The basic vocabulary', 'Từ vựng cơ bản'),
        terms: [
          {
            term: l('Artificial intelligence (AI)', 'Trí tuệ nhân tạo (AI)'),
            def: l('Software that imitates human abilities such as seeing, listening, reading and deciding.', 'Phần mềm bắt chước khả năng của con người như nhìn, nghe, đọc và ra quyết định.'),
          },
          {
            term: l('Machine learning (ML)', 'Học máy (ML)'),
            def: l('The technique of teaching software by showing it data instead of writing rules by hand.', 'Kỹ thuật dạy phần mềm bằng dữ liệu thay vì viết luật thủ công.'),
          },
          {
            term: l('Model', 'Mô hình (model)'),
            def: l('The file that results from training. It turns an input into a prediction.', 'Kết quả sau khi huấn luyện. Nó biến đầu vào thành dự đoán.'),
          },
          {
            term: l('Inference', 'Suy luận (inference)'),
            def: l('Using a trained model to get a prediction or an answer.', 'Dùng model đã huấn luyện để lấy dự đoán hoặc câu trả lời.'),
          },
        ],
      },
      {
        heading: l('The six workloads', 'Sáu workload chính'),
        illo: 'workloads',
        table: {
          head: [l('Workload', 'Workload'), l('What it does', 'Làm gì'), l('Example', 'Ví dụ')],
          rows: [
            [l('Generative AI', 'AI tạo sinh'), l('Creates new text, images, code or audio', 'Tạo mới văn bản, hình ảnh, code hoặc âm thanh'), l('Draft a marketing email', 'Viết nháp email marketing')],
            [l('Agentic AI', 'AI tác tử (agent)'), l('Reasons, plans and uses tools to finish a task', 'Suy luận, lập kế hoạch và dùng công cụ để hoàn thành việc'), l('An agent that checks stock and places an order', 'Agent kiểm tra tồn kho rồi đặt hàng')],
            [l('Text analysis', 'Phân tích văn bản'), l('Finds meaning in written text', 'Hiểu ý nghĩa trong văn bản'), l('Detect angry customer reviews', 'Phát hiện review khách hàng tiêu cực')],
            [l('Speech', 'Giọng nói'), l('Turns speech into text and text into speech', 'Chuyển giọng nói thành chữ và ngược lại'), l('Live captions in a meeting', 'Phụ đề trực tiếp trong cuộc họp')],
            [l('Computer vision', 'Thị giác máy tính'), l('Understands images and video', 'Hiểu hình ảnh và video'), l('Count cars in a parking lot', 'Đếm xe trong bãi đỗ')],
            [l('Information extraction', 'Trích xuất thông tin'), l('Pulls structured fields out of content', 'Lấy các trường dữ liệu có cấu trúc từ nội dung'), l('Read totals from invoices', 'Đọc tổng tiền trên hoá đơn')],
          ],
        },
      },
      {
        heading: l('Generative AI vs agentic AI', 'AI tạo sinh và AI tác tử khác nhau thế nào'),
        points: [
          l('Generative AI answers a prompt with new content.', 'AI tạo sinh trả lời prompt bằng nội dung mới.'),
          l('It produces output, but it does not act on its own.', 'Nó tạo ra kết quả nhưng không tự hành động.'),
          l('An agent is built on a generative model.', 'Agent được xây dựng trên một model tạo sinh.'),
          l('An agent adds instructions, tools and memory.', 'Agent có thêm chỉ dẫn, công cụ và bộ nhớ.'),
          l('An agent decides which tool to call to reach a goal.', 'Agent tự quyết định gọi công cụ nào để đạt mục tiêu.'),
        ],
      },
      {
        heading: l('Where each workload lives in Microsoft Foundry', 'Mỗi workload nằm ở đâu trong Microsoft Foundry'),
        table: {
          head: [l('Workload', 'Workload'), l('Service', 'Dịch vụ')],
          rows: [
            [l('Generative AI', 'AI tạo sinh'), l('Foundry Models (for example GPT models from Azure OpenAI)', 'Foundry Models (ví dụ các model GPT của Azure OpenAI)')],
            [l('Agentic AI', 'AI tác tử'), l('Foundry Agent Service', 'Foundry Agent Service')],
            [l('Text analysis', 'Phân tích văn bản'), l('Azure Language in Foundry Tools', 'Azure Language trong Foundry Tools')],
            [l('Speech', 'Giọng nói'), l('Azure Speech in Foundry Tools', 'Azure Speech trong Foundry Tools')],
            [l('Computer vision', 'Thị giác máy tính'), l('Azure Vision in Foundry Tools, or a multimodal model', 'Azure Vision trong Foundry Tools, hoặc model đa phương thức')],
            [l('Information extraction', 'Trích xuất thông tin'), l('Azure Content Understanding in Foundry Tools', 'Azure Content Understanding trong Foundry Tools')],
          ],
        },
        note: l(
          '"Foundry Tools" is the new name for what used to be called Azure AI services.',
          '"Foundry Tools" là tên mới của nhóm dịch vụ trước đây gọi là Azure AI services.',
        ),
      },
    ],
    keyPoints: [
      l('Six workloads: generative, agentic, text, speech, vision, information extraction.', 'Sáu workload: tạo sinh, tác tử, văn bản, giọng nói, thị giác, trích xuất thông tin.'),
      l('Create new content → generative AI.', 'Tạo nội dung mới → AI tạo sinh.'),
      l('Take actions with tools → agentic AI.', 'Hành động bằng công cụ → AI tác tử.'),
      l('Fields from invoices, forms, audio or video → information extraction.', 'Lấy trường dữ liệu từ hoá đơn, biểu mẫu, audio hoặc video → trích xuất thông tin.'),
    ],
    examTips: [
      l('Look for the verb in the scenario: create, act, understand, hear, see, extract.', 'Tìm động từ trong tình huống: tạo, hành động, hiểu, nghe, nhìn, trích xuất.'),
      l('If the scenario says "uses tools" or "completes tasks", the answer is an agent.', 'Nếu tình huống nói "dùng công cụ" hoặc "hoàn thành nhiệm vụ", đáp án là agent.'),
    ],
    refs: [
      { title: "Study guide for Exam AI-901", url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-901" },
      { title: "What is Microsoft Foundry?", url: "https://learn.microsoft.com/en-us/azure/ai-foundry/what-is-foundry" },
      { title: "Course AI-901T00: Introduction to AI in Azure", url: "https://learn.microsoft.com/en-us/training/courses/ai-901t00" },
    ],
  },

  // ───────────────────────────────────────── 2
  {
    id: 'responsible-ai',
    domain: 1,
    order: 2,
    illo: 'responsible',
    minutes: 40,
    title: l('Responsible AI principles', 'Các nguyên tắc AI có trách nhiệm'),
    subtitle: l('Six principles Microsoft uses to build trustworthy AI', 'Sáu nguyên tắc Microsoft dùng để xây dựng AI đáng tin cậy'),
    objectives: [
      l('Name all six responsible AI principles.', 'Kể tên đủ sáu nguyên tắc AI có trách nhiệm.'),
      l('Match a scenario to the right principle.', 'Ghép tình huống với đúng nguyên tắc.'),
      l('Describe how harms are reduced in a generative AI solution.', 'Mô tả cách giảm tác hại trong giải pháp AI tạo sinh.'),
    ],
    plain: [
      l("Imagine a new employee who never sleeps and talks to millions of customers.", "Hãy tưởng tượng một nhân viên mới không bao giờ ngủ và nói chuyện với hàng triệu khách hàng."),
      l("You want them to treat everyone equally (fairness) and not make dangerous mistakes (reliability and safety).", "Bạn muốn người đó đối xử với mọi người như nhau (công bằng) và không mắc lỗi nguy hiểm (tin cậy và an toàn)."),
      l("You want them to keep secrets (privacy and security) and to serve everyone, including people with disabilities (inclusiveness).", "Bạn muốn người đó giữ bí mật (riêng tư và bảo mật) và phục vụ được mọi người, kể cả người khuyết tật (toàn diện)."),
      l("Customers should know they are talking to an AI and how it reaches decisions (transparency).", "Khách hàng cần biết họ đang nói chuyện với AI và AI đưa ra quyết định thế nào (minh bạch)."),
      l("And when something goes wrong, a real person is responsible, not the software (accountability).", "Và khi có sự cố, một con người thật chịu trách nhiệm, không phải phần mềm (trách nhiệm giải trình)."),
    ],
    sections: [
      {
        heading: l('The six principles', 'Sáu nguyên tắc'),
        illo: 'responsible',
        terms: [
          {
            term: l('1. Fairness', '1. Công bằng (Fairness)'),
            def: l('AI should treat all people fairly and avoid bias against any group.', 'AI phải đối xử công bằng với mọi người và tránh thiên vị bất kỳ nhóm nào.'),
          },
          {
            term: l('2. Reliability and safety', '2. Tin cậy và an toàn'),
            def: l('AI should work as expected, even in unusual conditions, and not cause harm.', 'AI phải hoạt động đúng như mong đợi, kể cả trong điều kiện bất thường, và không gây hại.'),
          },
          {
            term: l('3. Privacy and security', '3. Quyền riêng tư và bảo mật'),
            def: l('AI should protect personal data and resist attacks.', 'AI phải bảo vệ dữ liệu cá nhân và chống lại tấn công.'),
          },
          {
            term: l('4. Inclusiveness', '4. Toàn diện (Inclusiveness)'),
            def: l('AI should empower everyone, including people with disabilities.', 'AI phải hỗ trợ mọi người, kể cả người khuyết tật.'),
          },
          {
            term: l('5. Transparency', '5. Minh bạch'),
            def: l('People should understand how the AI works and what its limits are.', 'Mọi người phải hiểu AI hoạt động thế nào và giới hạn của nó.'),
          },
          {
            term: l('6. Accountability', '6. Trách nhiệm giải trình'),
            def: l('People, not the AI, are responsible for the system and its decisions.', 'Con người, không phải AI, chịu trách nhiệm về hệ thống và quyết định của nó.'),
          },
        ],
      },
      {
        heading: l('Scenario keywords', 'Từ khoá nhận diện tình huống'),
        table: {
          head: [l('If the question mentions…', 'Nếu câu hỏi nhắc đến…'), l('Principle', 'Nguyên tắc')],
          rows: [
            [l('Bias by gender, age, ethnicity; equal loan approval', 'Thiên vị giới tính, tuổi, dân tộc; duyệt vay công bằng'), l('Fairness', 'Công bằng')],
            [l('Testing, edge cases, failures, a self-driving car', 'Kiểm thử, trường hợp biên, lỗi, xe tự lái'), l('Reliability and safety', 'Tin cậy và an toàn')],
            [l('Personal data, consent, encryption, PII', 'Dữ liệu cá nhân, sự đồng ý, mã hoá, PII'), l('Privacy and security', 'Quyền riêng tư và bảo mật')],
            [l('Screen readers, captions, people with disabilities', 'Trình đọc màn hình, phụ đề, người khuyết tật'), l('Inclusiveness', 'Toàn diện')],
            [l('Explain a decision, disclose that users talk to an AI', 'Giải thích quyết định, cho người dùng biết đang nói chuyện với AI'), l('Transparency', 'Minh bạch')],
            [l('Governance, human oversight, who is responsible', 'Quản trị, con người giám sát, ai chịu trách nhiệm'), l('Accountability', 'Trách nhiệm giải trình')],
          ],
        },
      },
      {
        heading: l('Responsible generative AI: the four stages', 'AI tạo sinh có trách nhiệm: bốn giai đoạn'),
        diagram: 'rai-stages',
        points: [
          l('Identify: find the potential harms of your solution.', 'Identify (xác định): tìm các tác hại tiềm ẩn của giải pháp.'),
          l('Measure: test how often the harms happen.', 'Measure (đo lường): kiểm tra tần suất tác hại xảy ra.'),
          l('Mitigate: reduce harms in several layers.', 'Mitigate (giảm thiểu): giảm tác hại ở nhiều lớp.'),
          l('Operate: run the solution with monitoring and an incident response plan.', 'Operate (vận hành): vận hành có giám sát và kế hoạch xử lý sự cố.'),
        ],
      },
      {
        heading: l('Four levels of mitigation', 'Bốn cấp giảm thiểu'),
        points: [
          l('Model level: choose a model that fits the task and has been aligned for safety.', 'Cấp model: chọn model phù hợp nhiệm vụ và đã được tinh chỉnh cho an toàn.'),
          l('Safety system level: guardrails in Foundry (previously called content filters).', 'Cấp hệ thống an toàn: guardrails trong Foundry (trước đây gọi là content filters).'),
          l('Application level: a clear system message, grounding in trusted data and a safe user interface.', 'Cấp ứng dụng: system message rõ ràng, grounding bằng dữ liệu tin cậy và giao diện an toàn.'),
          l('Positioning level: be honest about what the AI can and cannot do, and teach users how to use it.', 'Cấp định vị: nói thật AI làm được gì, không làm được gì, và hướng dẫn người dùng cách dùng.'),
        ],
      },
      {
        heading: l('Content safety in Foundry', 'An toàn nội dung trong Foundry'),
        points: [
          l('Guardrails (content filters) check both the prompt and the response.', 'Guardrails (bộ lọc nội dung) kiểm tra cả prompt và câu trả lời.'),
          l('Harm categories: hate and fairness, sexual, violence and self-harm.', 'Nhóm tác hại: thù ghét và công bằng, tình dục, bạo lực và tự hại.'),
          l('Each category has severity levels: safe, low, medium, high.', 'Mỗi nhóm có mức độ: an toàn, thấp, trung bình, cao.'),
          l('Prompt Shields detect user prompt attacks (jailbreaks) and indirect attacks hidden in documents.', 'Prompt Shields phát hiện tấn công từ prompt người dùng (jailbreak) và tấn công gián tiếp giấu trong tài liệu.'),
          l('Groundedness detection (preview) finds answers not supported by the source data.', 'Groundedness detection (preview) phát hiện câu trả lời không dựa trên dữ liệu nguồn.'),
          l('Protected material detection finds copyrighted text or code.', 'Protected material detection phát hiện văn bản hoặc code có bản quyền.'),
        ],
      },
    ],
    keyPoints: [
      l('Six principles: Fairness, Reliability & safety, Privacy & security, Inclusiveness, Transparency, Accountability.', 'Sáu nguyên tắc: Công bằng, Tin cậy & an toàn, Riêng tư & bảo mật, Toàn diện, Minh bạch, Trách nhiệm giải trình.'),
      l('Memory hook: "F-R-P-I-T-A".', 'Mẹo nhớ: "F-R-P-I-T-A".'),
      l('Bias → Fairness.', 'Thiên vị → Công bằng.'),
      l('Explain how it works → Transparency.', 'Giải thích cách hoạt động → Minh bạch.'),
      l('Humans are responsible → Accountability.', 'Con người chịu trách nhiệm → Trách nhiệm giải trình.'),
      l('Generative AI process: Identify → Measure → Mitigate → Operate.', 'Quy trình AI tạo sinh: Identify → Measure → Mitigate → Operate.'),
    ],
    examTips: [
      l('Transparency is about understanding. Accountability is about responsibility.', 'Minh bạch là về sự hiểu. Trách nhiệm giải trình là về ai chịu trách nhiệm.'),
      l('Inclusiveness is about access for everyone. Fairness is about equal treatment.', 'Toàn diện là ai cũng dùng được. Công bằng là đối xử như nhau.'),
    ],
    refs: [
      { title: "Responsible AI overview for Foundry (Azure OpenAI)", url: "https://learn.microsoft.com/en-us/azure/ai-foundry/responsible-ai/openai/overview" },
      { title: "Content filtering (guardrails)", url: "https://learn.microsoft.com/en-us/azure/ai-foundry/openai/concepts/content-filter" },
      { title: "What is Azure AI Content Safety?", url: "https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview" },
    ],
  },

  // ───────────────────────────────────────── 3
  {
    id: 'genai-basics',
    domain: 1,
    order: 3,
    illo: 'genai',
    minutes: 45,
    title: l('How generative AI models work', 'Model AI tạo sinh hoạt động thế nào'),
    subtitle: l('Tokens, embeddings, transformers and grounding', 'Token, embedding, transformer và grounding'),
    objectives: [
      l('Explain tokens, embeddings and attention.', 'Giải thích token, embedding và attention.'),
      l('Describe how a language model generates text.', 'Mô tả cách model ngôn ngữ sinh ra văn bản.'),
      l('Explain hallucination and how grounding (RAG) helps.', 'Giải thích hallucination và cách grounding (RAG) giúp ích.'),
      l('Compare large and small language models.', 'So sánh model ngôn ngữ lớn và nhỏ.'),
    ],
    plain: [
      l("Your phone keyboard suggests the next word. A language model is the same idea, trained on a huge library and far better at it.", "Bàn phím điện thoại gợi ý từ tiếp theo. Model ngôn ngữ cũng vậy, nhưng được học từ cả một thư viện khổng lồ và giỏi hơn rất nhiều."),
      l("It does not look facts up. It predicts the text that is most likely to come next.", "Nó không tra cứu sự thật. Nó đoán đoạn chữ có khả năng xuất hiện tiếp theo nhất."),
      l("That is why it can sound sure of itself and still be wrong.", "Vì thế nó có thể nói rất chắc chắn mà vẫn sai."),
      l("RAG is like an open-book exam: you hand the model the right pages first, then ask the question.", "RAG giống thi được mở tài liệu: bạn đưa cho model đúng những trang cần đọc, rồi mới hỏi."),
      l("Embeddings are GPS coordinates for meaning: \"car\" and \"automobile\" sit right next to each other.", "Embedding là toạ độ GPS của ý nghĩa: \"ô tô\" và \"xe hơi\" nằm sát cạnh nhau."),
    ],
    sections: [
      {
        heading: l('Language models in one picture', 'Model ngôn ngữ trong một hình'),
        diagram: 'next-token',
        illo: 'genai',
        points: [
          l('A language model is trained on a huge amount of text.', 'Model ngôn ngữ được huấn luyện trên lượng văn bản khổng lồ.'),
          l('It learns which words usually follow other words.', 'Nó học xem từ nào thường đi sau từ nào.'),
          l('At run time it predicts the next token, one token at a time.', 'Khi chạy, nó dự đoán token tiếp theo, từng token một.'),
          l('Each new token is added to the input, and it predicts again.', 'Mỗi token mới được thêm vào đầu vào và nó dự đoán tiếp.'),
          l('The result is a completion: the generated answer.', 'Kết quả là completion: câu trả lời được sinh ra.'),
        ],
      },
      {
        heading: l('Key building blocks', 'Các khối xây dựng chính'),
        terms: [
          {
            term: l('Token', 'Token'),
            def: l('A small piece of text: a word, part of a word or a symbol. In English, about 4 characters.', 'Một mẩu văn bản nhỏ: một từ, một phần từ hoặc ký hiệu. Trong tiếng Anh khoảng 4 ký tự.'),
          },
          {
            term: l('Context window', 'Cửa sổ ngữ cảnh'),
            def: l('The maximum number of tokens (input plus output) a model can handle at once.', 'Số token tối đa (đầu vào cộng đầu ra) mà model xử lý được một lần.'),
          },
          {
            term: l('Embedding', 'Embedding'),
            def: l('A vector of numbers that represents meaning. Similar meanings give vectors that are close together.', 'Một vector số biểu diễn ý nghĩa. Ý nghĩa giống nhau cho vector gần nhau.'),
          },
          {
            term: l('Transformer', 'Transformer'),
            def: l('The neural network architecture behind modern language models.', 'Kiến trúc mạng nơ-ron đứng sau các model ngôn ngữ hiện đại.'),
          },
          {
            term: l('Attention', 'Attention'),
            def: l('The mechanism that lets the model weigh how each token relates to the other tokens.', 'Cơ chế giúp model đánh giá mức liên quan giữa các token với nhau.'),
          },
        ],
      },
      {
        heading: l('How a model is trained', 'Model được huấn luyện thế nào'),
        points: [
          l('Pre-training: learn language from a very large dataset.', 'Pre-training: học ngôn ngữ từ tập dữ liệu rất lớn.'),
          l('Fine-tuning: train further on examples for a specific task or style.', 'Fine-tuning: huấn luyện thêm bằng ví dụ cho nhiệm vụ hoặc phong cách cụ thể.'),
          l('Alignment (for example RLHF): teach the model to be helpful and safe.', 'Alignment (ví dụ RLHF): dạy model hữu ích và an toàn.'),
        ],
      },
      {
        heading: l('Hallucination and grounding', 'Hallucination và grounding'),
        diagram: 'rag',
        points: [
          l('A hallucination is a confident answer that is wrong or made up.', 'Hallucination là câu trả lời tự tin nhưng sai hoặc bịa ra.'),
          l('Grounding means giving the model trusted data in the prompt.', 'Grounding là cung cấp dữ liệu tin cậy cho model trong prompt.'),
          l('RAG = Retrieval Augmented Generation.', 'RAG = Retrieval Augmented Generation (sinh có tăng cường truy xuất).'),
          l('Step 1 of RAG: search your own data for relevant content.', 'Bước 1 của RAG: tìm nội dung liên quan trong dữ liệu của bạn.'),
          l('Step 2 of RAG: add that content to the prompt.', 'Bước 2 của RAG: thêm nội dung đó vào prompt.'),
          l('Step 3 of RAG: the model answers based on that content.', 'Bước 3 của RAG: model trả lời dựa trên nội dung đó.'),
          l('Embeddings and vector search are often used for the search step.', 'Embedding và vector search thường được dùng cho bước tìm kiếm.'),
        ],
      },
      {
        heading: l('Ways to improve answers, from easiest to hardest', 'Cách cải thiện câu trả lời, từ dễ đến khó'),
        points: [
          l('1. Prompt engineering: write better instructions.', '1. Prompt engineering: viết chỉ dẫn tốt hơn.'),
          l('2. RAG: ground the model in your own data.', '2. RAG: dựa model vào dữ liệu riêng của bạn.'),
          l('3. Fine-tuning: retrain the model with your examples.', '3. Fine-tuning: huấn luyện lại model bằng ví dụ của bạn.'),
        ],
        note: l(
          'Use RAG for up-to-date or private facts. Use fine-tuning to change style or format.',
          'Dùng RAG cho dữ kiện mới hoặc dữ liệu riêng. Dùng fine-tuning để đổi phong cách hoặc định dạng.',
        ),
      },
      {
        heading: l('Large vs small language models', 'Model ngôn ngữ lớn và nhỏ'),
        table: {
          head: [l('', ''), l('LLM', 'LLM'), l('SLM', 'SLM')],
          rows: [
            [l('Size', 'Kích thước'), l('Billions to trillions of parameters', 'Hàng tỷ đến nghìn tỷ tham số'), l('Fewer parameters', 'Ít tham số hơn')],
            [l('Strength', 'Thế mạnh'), l('Broad knowledge, complex reasoning', 'Kiến thức rộng, suy luận phức tạp'), l('Fast, cheap, can run on devices', 'Nhanh, rẻ, chạy được trên thiết bị')],
            [l('Example', 'Ví dụ'), l('GPT-4.1, GPT-5', 'GPT-4.1, GPT-5'), l('Microsoft Phi family', 'Họ model Microsoft Phi')],
          ],
        },
      },
      {
        heading: l('Multimodal models', 'Model đa phương thức'),
        points: [
          l('A multimodal model accepts more than one type of input.', 'Model đa phương thức nhận nhiều loại đầu vào.'),
          l('For example: text plus images, or text plus audio.', 'Ví dụ: văn bản kèm hình ảnh, hoặc văn bản kèm âm thanh.'),
          l('GPT-4o and GPT-4.1 can read images in a prompt.', 'GPT-4o và GPT-4.1 có thể đọc hình ảnh trong prompt.'),
        ],
      },
    ],
    keyPoints: [
      l('Models predict the next token.', 'Model dự đoán token tiếp theo.'),
      l('Tokens drive cost and limits.', 'Token quyết định chi phí và giới hạn.'),
      l('Embeddings = meaning as numbers → semantic search.', 'Embedding = ý nghĩa dưới dạng số → tìm kiếm ngữ nghĩa.'),
      l('Transformers use attention.', 'Transformer dùng cơ chế attention.'),
      l('Hallucination → fix with grounding / RAG.', 'Hallucination → khắc phục bằng grounding / RAG.'),
      l('Order of effort: prompt → RAG → fine-tuning.', 'Thứ tự công sức: prompt → RAG → fine-tuning.'),
    ],
    examTips: [
      l('"Use company documents to answer" means RAG, not fine-tuning.', '"Dùng tài liệu công ty để trả lời" nghĩa là RAG, không phải fine-tuning.'),
      l('"Compare the meaning of two sentences" means embeddings.', '"So sánh ý nghĩa hai câu" nghĩa là embedding.'),
    ],
    refs: [
      { title: "Prompt engineering techniques", url: "https://learn.microsoft.com/en-us/azure/ai-foundry/openai/concepts/prompt-engineering" },
      { title: "Foundry Models sold directly by Azure", url: "https://learn.microsoft.com/en-us/azure/ai-foundry/foundry-models/concepts/models-sold-directly-by-azure" },
      { title: "What is Microsoft Foundry?", url: "https://learn.microsoft.com/en-us/azure/ai-foundry/what-is-foundry" },
    ],
  },

  // ───────────────────────────────────────── 4
  {
    id: 'models-deploy',
    domain: 1,
    order: 4,
    illo: 'model',
    minutes: 45,
    title: l('Choosing and deploying models', 'Chọn và triển khai model'),
    subtitle: l('Model catalog, deployment types and parameters', 'Danh mục model, kiểu triển khai và tham số'),
    objectives: [
      l('Pick a model based on the capability you need.', 'Chọn model dựa trên năng lực cần dùng.'),
      l('Compare deployment types in Foundry.', 'So sánh các kiểu triển khai trong Foundry.'),
      l('Explain temperature, top_p, max tokens and stop sequences.', 'Giải thích temperature, top_p, max tokens và stop sequences.'),
    ],
    plain: [
      l("The model catalog is a menu. A deployment is your order: one model, with a name, that your app can call.", "Danh mục model là thực đơn. Deployment là món bạn gọi: một model cụ thể, có tên, để ứng dụng gọi tới."),
      l("Deployment types are like transport: pay per trip (Standard), rent a car for the month (Provisioned), or take the slow bus to save money (Batch).", "Kiểu triển khai giống đi lại: trả tiền theo chuyến (Standard), thuê xe theo tháng (Provisioned), hoặc đi xe buýt chậm cho rẻ (Batch)."),
      l("Temperature is a creativity dial. Turn it down for a bank's support bot. Turn it up for marketing slogans.", "Temperature là núm vặn độ sáng tạo. Vặn thấp cho bot hỗ trợ của ngân hàng. Vặn cao khi viết slogan quảng cáo."),
    ],
    sections: [
      {
        heading: l('The Foundry model catalog', 'Danh mục model trong Foundry'),
        illo: 'model',
        points: [
          l('The catalog has thousands of models.', 'Danh mục có hàng nghìn model.'),
          l('Foundry Models sold by Azure are billed through your Azure subscription and supported by Microsoft. They include the Azure OpenAI models.', 'Foundry Models sold by Azure được tính tiền qua subscription Azure và được Microsoft hỗ trợ. Nhóm này gồm các model Azure OpenAI.'),
          l('Foundry Models from partners and community come from other providers and are billed through Azure Marketplace.', 'Foundry Models from partners and community đến từ nhà cung cấp khác và được tính tiền qua Azure Marketplace.'),
          l('Open models also come from Hugging Face.', 'Model mở còn đến từ Hugging Face.'),
          l('Use model cards, benchmarks and leaderboards to compare.', 'Dùng model card, benchmark và leaderboard để so sánh.'),
        ],
      },
      {
        heading: l('Pick a model by capability', 'Chọn model theo năng lực'),
        table: {
          head: [l('You need…', 'Bạn cần…'), l('Model type', 'Loại model'), l('Examples', 'Ví dụ')],
          rows: [
            [l('General chat and writing', 'Chat và viết nói chung'), l('GPT chat model', 'Model chat GPT'), l('GPT-4.1, GPT-4o, GPT-5', 'GPT-4.1, GPT-4o, GPT-5')],
            [l('Hard maths, logic, planning', 'Toán khó, logic, lập kế hoạch'), l('Reasoning model', 'Model suy luận'), l('o3, o4-mini, GPT-5', 'o3, o4-mini, GPT-5')],
            [l('Low cost or on-device', 'Chi phí thấp hoặc chạy trên thiết bị'), l('Small language model', 'Model ngôn ngữ nhỏ'), l('Phi-4, GPT-4.1-nano', 'Phi-4, GPT-4.1-nano')],
            [l('Understand images', 'Hiểu hình ảnh'), l('Multimodal model', 'Model đa phương thức'), l('GPT-4o, GPT-4.1', 'GPT-4o, GPT-4.1')],
            [l('Create images', 'Tạo hình ảnh'), l('Image generation model', 'Model tạo ảnh'), l('gpt-image-1, gpt-image-2', 'gpt-image-1, gpt-image-2')],
            [l('Speech to text', 'Giọng nói thành chữ'), l('Transcription model', 'Model phiên âm'), l('Whisper, gpt-4o-transcribe', 'Whisper, gpt-4o-transcribe')],
            [l('Text to speech', 'Chữ thành giọng nói'), l('TTS model', 'Model TTS'), l('gpt-4o-mini-tts, Azure Speech voices', 'gpt-4o-mini-tts, giọng Azure Speech')],
            [l('Live voice conversation', 'Hội thoại giọng nói trực tiếp'), l('Realtime audio model', 'Model âm thanh thời gian thực'), l('gpt-realtime', 'gpt-realtime')],
            [l('Semantic search / RAG', 'Tìm kiếm ngữ nghĩa / RAG'), l('Embedding model', 'Model embedding'), l('text-embedding-3-small / large', 'text-embedding-3-small / large')],
          ],
        },
      },
      {
        heading: l('Criteria for choosing', 'Tiêu chí lựa chọn'),
        points: [
          l('Task fit: does it support the input and output you need?', 'Phù hợp nhiệm vụ: có hỗ trợ đầu vào và đầu ra bạn cần không?'),
          l('Quality: check benchmarks for your type of task.', 'Chất lượng: xem benchmark cho loại nhiệm vụ của bạn.'),
          l('Cost: price per million tokens.', 'Chi phí: giá cho mỗi triệu token.'),
          l('Latency: how fast the answer comes back.', 'Độ trễ: câu trả lời về nhanh đến đâu.'),
          l('Context window: how much text it can read at once.', 'Cửa sổ ngữ cảnh: đọc được bao nhiêu văn bản một lần.'),
          l('Region and data rules: where the model can run.', 'Khu vực và quy định dữ liệu: model chạy được ở đâu.'),
        ],
      },
      {
        heading: l('Deployment types', 'Các kiểu triển khai'),
        terms: [
          {
            term: l('Global Standard', 'Global Standard'),
            def: l('Pay per token. Traffic can be processed in any Azure region. Highest default quota. The usual default choice.', 'Trả theo token. Xử lý ở bất kỳ vùng Azure nào. Hạn mức mặc định cao nhất. Lựa chọn mặc định thường dùng.'),
          },
          {
            term: l('Data Zone Standard', 'Data Zone Standard'),
            def: l('Pay per token. Data is processed only inside a Microsoft-defined zone: US, EU or Asia Pacific.', 'Trả theo token. Dữ liệu chỉ được xử lý trong một vùng do Microsoft xác định: Mỹ, EU hoặc châu Á – Thái Bình Dương.'),
          },
          {
            term: l('Standard (regional)', 'Standard (theo vùng)'),
            def: l('Pay per token. Processed within the Azure geography of your resource.', 'Trả theo token. Xử lý trong khu vực địa lý Azure của resource.'),
          },
          {
            term: l('Provisioned (PTU)', 'Provisioned (PTU)'),
            def: l('Buy provisioned throughput units (PTU) in advance. Lower, more consistent latency for high, steady traffic.', 'Mua trước provisioned throughput units (PTU). Độ trễ thấp và ổn định hơn cho lưu lượng lớn, đều đặn.'),
          },
          {
            term: l('Batch', 'Batch'),
            def: l('Send many requests as a file. Targets completion within 24 hours, at 50% less than Global Standard.', 'Gửi nhiều yêu cầu dạng file. Mục tiêu hoàn thành trong 24 giờ, rẻ hơn 50% so với Global Standard.'),
          },
          {
            term: l('Developer', 'Developer'),
            def: l('For testing fine-tuned models at low cost.', 'Dùng để thử nghiệm model đã fine-tune với chi phí thấp.'),
          },
          {
            term: l('Managed compute', 'Managed compute'),
            def: l('Host an open model on your own virtual machines. You pay for the compute time.', 'Chạy model mở trên máy ảo của bạn. Trả tiền theo thời gian máy chạy.'),
          },
        ],
      },
      {
        heading: l('Configuration parameters', 'Tham số cấu hình'),
        diagram: 'temperature',
        terms: [
          {
            term: l('Temperature', 'Temperature'),
            def: l('Controls randomness, from 0 to 2. Low (0–0.3) = focused and repeatable. High (0.8+) = creative.', 'Điều khiển độ ngẫu nhiên, từ 0 đến 2. Thấp (0–0.3) = tập trung, ổn định. Cao (0.8+) = sáng tạo.'),
          },
          {
            term: l('Top P', 'Top P'),
            def: l('Limits choices to the most likely tokens. Another way to control randomness.', 'Giới hạn lựa chọn trong các token có xác suất cao nhất. Cách khác để điều khiển độ ngẫu nhiên.'),
          },
          {
            term: l('Max tokens', 'Max tokens'),
            def: l('The maximum length of the response.', 'Độ dài tối đa của câu trả lời.'),
          },
          {
            term: l('Stop sequences', 'Stop sequences'),
            def: l('Text that makes the model stop generating.', 'Chuỗi ký tự khiến model dừng sinh tiếp.'),
          },
          {
            term: l('Frequency penalty', 'Frequency penalty'),
            def: l('Reduces repeating the same words.', 'Giảm việc lặp lại cùng một từ.'),
          },
          {
            term: l('Presence penalty', 'Presence penalty'),
            def: l('Encourages the model to talk about new topics.', 'Khuyến khích model nói về chủ đề mới.'),
          },
        ],
        note: l('Microsoft recommends changing temperature or top_p, not both. Reasoning models use max_completion_tokens instead of max_tokens and do not support temperature or top_p.', 'Microsoft khuyên chỉ chỉnh temperature hoặc top_p, không chỉnh cả hai. Model suy luận dùng max_completion_tokens thay cho max_tokens và không hỗ trợ temperature hay top_p.'),
      },
      {
        heading: l('Quota and limits', 'Hạn mức và giới hạn'),
        points: [
          l('Quota is measured in tokens per minute (TPM).', 'Hạn mức được tính bằng token mỗi phút (TPM).'),
          l('Requests per minute (RPM) is set in proportion to TPM. The ratio depends on the model.', 'Số yêu cầu mỗi phút (RPM) được đặt theo tỉ lệ với TPM. Tỉ lệ này tuỳ model.'),
          l('Too many requests returns HTTP 429.', 'Quá nhiều yêu cầu sẽ trả về lỗi HTTP 429.'),
        ],
      },
    ],
    keyPoints: [
      l('Reasoning task → reasoning model (o-series).', 'Nhiệm vụ suy luận → model suy luận (dòng o).'),
      l('Cheap / edge → SLM such as Phi.', 'Rẻ / chạy biên → SLM như Phi.'),
      l('Search by meaning → embedding model.', 'Tìm theo nghĩa → model embedding.'),
      l('Steady high traffic → Provisioned (PTU).', 'Lưu lượng cao ổn định → Provisioned (PTU).'),
      l('Not urgent, lowest cost → Batch.', 'Không gấp, rẻ nhất → Batch.'),
      l('Data must stay in the EU → Data Zone.', 'Dữ liệu phải ở EU → Data Zone.'),
      l('Low temperature = factual. High temperature = creative.', 'Temperature thấp = chính xác. Temperature cao = sáng tạo.'),
    ],
    examTips: [
      l('A customer-support bot that must be consistent → lower the temperature.', 'Bot hỗ trợ khách hàng cần ổn định → giảm temperature.'),
      l('Answers are cut off → increase max tokens.', 'Câu trả lời bị cắt ngang → tăng max tokens.'),
    ],
    refs: [
      { title: "Foundry Models sold directly by Azure", url: "https://learn.microsoft.com/en-us/azure/ai-foundry/foundry-models/concepts/models-sold-directly-by-azure" },
      { title: "Foundry Models from partners and community", url: "https://learn.microsoft.com/en-us/azure/ai-foundry/foundry-models/concepts/models-from-partners" },
      { title: "Deployment types for Foundry Models", url: "https://learn.microsoft.com/en-us/azure/ai-foundry/foundry-models/concepts/deployment-types" },
      { title: "Manage quota (TPM and RPM)", url: "https://learn.microsoft.com/en-us/azure/ai-foundry/openai/how-to/quota" },
      { title: "Work with chat completions models", url: "https://learn.microsoft.com/en-us/azure/ai-foundry/openai/how-to/chatgpt" },
    ],
  },

  // ───────────────────────────────────────── 5
  {
    id: 'text-analysis',
    domain: 1,
    order: 5,
    illo: 'text',
    minutes: 35,
    title: l('Text analysis techniques', 'Kỹ thuật phân tích văn bản'),
    subtitle: l('Key phrases, entities, sentiment and summaries', 'Cụm từ khoá, thực thể, cảm xúc và tóm tắt'),
    objectives: [
      l('Describe key phrase extraction, entity detection, sentiment and summarization.', 'Mô tả trích cụm từ khoá, nhận diện thực thể, phân tích cảm xúc và tóm tắt.'),
      l('Pick the right technique for a scenario.', 'Chọn đúng kỹ thuật cho tình huống.'),
      l('Know which features Azure Language offers.', 'Biết Azure Language có những tính năng gì.'),
    ],
    plain: [
      l("Picture an assistant who reads thousands of customer reviews for you.", "Hãy hình dung một trợ lý đọc hộ bạn hàng nghìn review của khách hàng."),
      l("They tell you the language, the topics people mention, the places and products named, and whether people are happy.", "Họ cho bạn biết ngôn ngữ, chủ đề khách nhắc tới, địa điểm và sản phẩm được nêu tên, và khách có hài lòng không."),
      l("They can also black out phone numbers before anyone else reads the text.", "Họ còn có thể bôi đen số điện thoại trước khi người khác đọc."),
      l("Each of those jobs is one text analysis feature.", "Mỗi việc đó là một tính năng phân tích văn bản."),
    ],
    sections: [
      {
        heading: l('The core techniques', 'Các kỹ thuật cốt lõi'),
        illo: 'text',
        terms: [
          {
            term: l('Language detection', 'Nhận diện ngôn ngữ'),
            def: l('Finds which language a text is written in.', 'Xác định văn bản được viết bằng ngôn ngữ nào.'),
          },
          {
            term: l('Key phrase extraction', 'Trích cụm từ khoá'),
            def: l('Finds the main talking points in a text.', 'Tìm các ý chính được nhắc đến trong văn bản.'),
          },
          {
            term: l('Named entity recognition (NER)', 'Nhận diện thực thể (NER)'),
            def: l('Finds and labels people, places, organisations, dates and amounts.', 'Tìm và gắn nhãn người, địa điểm, tổ chức, ngày tháng và số tiền.'),
          },
          {
            term: l('Entity linking', 'Liên kết thực thể'),
            def: l('Links an entity to a reference source, such as a Wikipedia article.', 'Liên kết thực thể với nguồn tham chiếu, ví dụ bài viết Wikipedia.'),
          },
          {
            term: l('PII detection', 'Phát hiện PII'),
            def: l('Finds personal data such as phone numbers and emails, and can redact it.', 'Tìm dữ liệu cá nhân như số điện thoại, email và có thể che đi.'),
          },
          {
            term: l('Sentiment analysis', 'Phân tích cảm xúc'),
            def: l('Labels text as positive, negative or neutral, with confidence scores from 0 to 1. A document with both praise and complaints can be labelled mixed.', 'Gắn nhãn văn bản là tích cực, tiêu cực hoặc trung tính, kèm điểm tin cậy từ 0 đến 1. Tài liệu vừa khen vừa chê có thể được gắn nhãn lẫn lộn (mixed).'),
          },
          {
            term: l('Opinion mining', 'Khai phá ý kiến'),
            def: l('Finds the sentiment about a specific aspect, such as "the room" or "the staff".', 'Tìm cảm xúc về một khía cạnh cụ thể, như "phòng" hoặc "nhân viên".'),
          },
          {
            term: l('Summarization', 'Tóm tắt'),
            def: l('Makes a short version of a long text or conversation.', 'Tạo bản ngắn của văn bản hoặc cuộc hội thoại dài.'),
          },
        ],
      },
      {
        heading: l('Two kinds of summary', 'Hai kiểu tóm tắt'),
        points: [
          l('Extractive: picks the most important sentences from the original.', 'Extractive: chọn các câu quan trọng nhất từ bản gốc.'),
          l('Abstractive: writes new sentences that capture the meaning.', 'Abstractive: viết câu mới thể hiện ý chính.'),
        ],
      },
      {
        heading: l('Example', 'Ví dụ'),
        diagram: 'text-pipeline',
        table: {
          head: [l('Input', 'Đầu vào'), l('Technique', 'Kỹ thuật'), l('Output', 'Kết quả')],
          rows: [
            [l('"The Hanoi hotel was clean but the staff were rude."', '"Khách sạn ở Hà Nội sạch nhưng nhân viên thô lỗ."'), l('Sentiment', 'Cảm xúc'), l('Mixed', 'Lẫn lộn (mixed)')],
            [l('Same sentence', 'Cùng câu'), l('Key phrases', 'Cụm từ khoá'), l('hotel, staff', 'khách sạn, nhân viên')],
            [l('Same sentence', 'Cùng câu'), l('Entities', 'Thực thể'), l('Hanoi → Location', 'Hà Nội → Địa điểm')],
            [l('Same sentence', 'Cùng câu'), l('Opinion mining', 'Khai phá ý kiến'), l('hotel: positive · staff: negative', 'khách sạn: tích cực · nhân viên: tiêu cực')],
          ],
        },
      },
      {
        heading: l('Other Azure Language features', 'Các tính năng khác của Azure Language'),
        points: [
          l('Conversational language understanding (CLU): finds the intent and entities in a user command.', 'CLU: tìm ý định (intent) và thực thể trong câu lệnh của người dùng.'),
          l('Custom question answering: answers from a knowledge base of FAQs.', 'Custom question answering: trả lời từ cơ sở tri thức dạng FAQ.'),
          l('Custom text classification: sorts text into your own categories.', 'Custom text classification: phân loại văn bản theo nhóm riêng của bạn.'),
          l('Translation is done by Azure Translator.', 'Dịch thuật do Azure Translator đảm nhận.'),
        ],
      },
      {
        heading: l('Feature status in 2026', 'Tình trạng các tính năng năm 2026'),
        points: [
          l('Microsoft now recommends these Azure Language features: PII detection, language detection, named entity recognition and text analytics for health.', 'Microsoft hiện khuyến nghị các tính năng Azure Language này: phát hiện PII, nhận diện ngôn ngữ, nhận diện thực thể và text analytics for health.'),
          l('Sentiment, key phrases, summarization, CLU, entity linking and question answering are marked as legacy.', 'Phân tích cảm xúc, cụm từ khoá, tóm tắt, CLU, liên kết thực thể và question answering được đánh dấu là legacy.'),
          l('Sentiment analysis and summarization retire on March 31, 2029.', 'Phân tích cảm xúc và tóm tắt sẽ ngừng vào ngày 31/03/2029.'),
          l('For new solutions Microsoft points to generative models in Foundry. The concepts are still tested.', 'Với giải pháp mới, Microsoft hướng tới model tạo sinh trong Foundry. Các khái niệm này vẫn có trong đề thi.'),
        ],
      },
      {
        heading: l('Classic NLP ideas you may see', 'Một số ý tưởng NLP cổ điển có thể gặp'),
        points: [
          l('Tokenization: split text into words or tokens.', 'Tokenization: tách văn bản thành từ hoặc token.'),
          l('Stop words: common words like "the" that are often removed.', 'Stop words: từ phổ biến như "the" thường bị loại bỏ.'),
          l('Frequency analysis (TF-IDF): important words appear often in one document but rarely in others.', 'Phân tích tần suất (TF-IDF): từ quan trọng xuất hiện nhiều trong một tài liệu nhưng ít ở tài liệu khác.'),
          l('Semantic models (embeddings) capture meaning, not just word counts.', 'Model ngữ nghĩa (embedding) nắm bắt ý nghĩa, không chỉ đếm từ.'),
        ],
      },
    ],
    keyPoints: [
      l('Main topics → key phrase extraction.', 'Chủ đề chính → trích cụm từ khoá.'),
      l('People, places, dates → entity recognition.', 'Người, nơi chốn, ngày → nhận diện thực thể.'),
      l('Hide phone numbers → PII detection.', 'Che số điện thoại → phát hiện PII.'),
      l('Happy or unhappy → sentiment analysis.', 'Vui hay không vui → phân tích cảm xúc.'),
      l('Shorten a long text → summarization.', 'Rút gọn văn bản dài → tóm tắt.'),
      l('User command intent → CLU.', 'Ý định trong câu lệnh → CLU.'),
    ],
    examTips: [
      l('Sentiment returns a label and confidence scores, not a star rating.', 'Phân tích cảm xúc trả về nhãn và điểm tin cậy, không phải số sao.'),
      l('Translating text is Azure Translator, not Azure Language.', 'Dịch văn bản là Azure Translator, không phải Azure Language.'),
    ],
    refs: [
      { title: "What is Azure Language?", url: "https://learn.microsoft.com/en-us/azure/ai-services/language-service/overview" },
      { title: "Sentiment analysis and opinion mining", url: "https://learn.microsoft.com/en-us/azure/ai-services/language-service/sentiment-opinion-mining/overview" },
      { title: "Summarization overview", url: "https://learn.microsoft.com/en-us/azure/ai-services/language-service/summarization/overview" },
    ],
  },

  // ───────────────────────────────────────── 6
  {
    id: 'speech',
    domain: 1,
    order: 6,
    illo: 'speech',
    minutes: 30,
    title: l('Speech recognition and synthesis', 'Nhận dạng và tổng hợp giọng nói'),
    subtitle: l('Speech to text, text to speech and translation', 'Giọng nói thành chữ, chữ thành giọng nói và dịch'),
    objectives: [
      l('Explain speech recognition and speech synthesis.', 'Giải thích nhận dạng giọng nói và tổng hợp giọng nói.'),
      l('Know what SSML and neural voices are.', 'Biết SSML và giọng nói neural là gì.'),
      l('Pick the right speech feature for a scenario.', 'Chọn đúng tính năng giọng nói cho tình huống.'),
    ],
    plain: [
      l("Speech recognition is a typist writing down what they hear, like live subtitles.", "Nhận dạng giọng nói giống người đánh máy ghi lại những gì nghe được, như phụ đề trực tiếp."),
      l("Speech synthesis is a narrator reading your text out loud.", "Tổng hợp giọng nói giống người dẫn chuyện đọc to văn bản của bạn."),
      l("SSML is the director's note for that narrator: slow down here, pause there, stress this word.", "SSML là ghi chú của đạo diễn cho người dẫn chuyện: chỗ này đọc chậm, chỗ kia ngừng, nhấn mạnh từ này."),
      l("Speech translation is an interpreter standing between two people.", "Dịch giọng nói giống phiên dịch viên đứng giữa hai người."),
    ],
    sections: [
      {
        heading: l('Speech recognition (speech to text)', 'Nhận dạng giọng nói (giọng nói thành chữ)'),
        diagram: 'speech-pipeline',
        illo: 'speech',
        points: [
          l('Converts spoken audio into text.', 'Chuyển âm thanh lời nói thành văn bản.'),
          l('An acoustic model turns audio into sounds (phonemes).', 'Acoustic model chuyển âm thanh thành âm vị.'),
          l('A language model turns sounds into likely words.', 'Language model chuyển âm vị thành các từ có khả năng nhất.'),
          l('Real-time: live captions and voice commands.', 'Thời gian thực: phụ đề trực tiếp và lệnh giọng nói.'),
          l('Batch: transcribe many recorded files.', 'Batch: phiên âm nhiều file đã ghi âm.'),
          l('Fast transcription: get the text of one recorded file quickly, in a single call.', 'Fast transcription: lấy nhanh văn bản của một file ghi âm trong một lần gọi.'),
          l('Diarization: labels who spoke when.', 'Diarization: gắn nhãn ai nói vào lúc nào.'),
          l('Custom speech: improves accuracy for special words or noisy places.', 'Custom speech: tăng độ chính xác cho từ chuyên ngành hoặc nơi ồn.'),
        ],
      },
      {
        heading: l('Speech synthesis (text to speech)', 'Tổng hợp giọng nói (chữ thành giọng nói)'),
        points: [
          l('Converts text into spoken audio.', 'Chuyển văn bản thành âm thanh lời nói.'),
          l('Neural voices sound natural and human-like.', 'Giọng neural nghe tự nhiên như người thật.'),
          l('You choose a voice by name, for example en-US-AvaMultilingualNeural.', 'Bạn chọn giọng theo tên, ví dụ en-US-AvaMultilingualNeural.'),
          l('SSML (Speech Synthesis Markup Language) controls rate, pitch, pauses and pronunciation.', 'SSML (Speech Synthesis Markup Language) điều khiển tốc độ, cao độ, ngắt nghỉ và cách phát âm.'),
          l('Custom voice creates a unique brand voice. It is a Limited Access feature, so you must apply first.', 'Custom voice tạo giọng riêng cho thương hiệu. Đây là tính năng Limited Access, phải đăng ký trước.'),
        ],
      },
      {
        heading: l('Other speech features', 'Các tính năng giọng nói khác'),
        points: [
          l('Speech translation: speech in one language → text or speech in another.', 'Dịch giọng nói: lời nói ngôn ngữ này → chữ hoặc giọng nói ngôn ngữ khác.'),
          l('Language identification: detects which language is spoken.', 'Nhận diện ngôn ngữ: phát hiện ngôn ngữ đang được nói.'),
          l('Pronunciation assessment: scores how well a learner speaks.', 'Đánh giá phát âm: chấm điểm người học nói tốt đến đâu.'),
          l('Keyword recognition: listens for a wake word such as "Hey Contoso".', 'Nhận dạng từ khoá: lắng nghe từ đánh thức như "Hey Contoso".'),
          l('Voice Live API: low-latency speech-to-speech conversations for voice agents.', 'Voice Live API: hội thoại giọng nói hai chiều độ trễ thấp cho voice agent.'),
        ],
      },
      {
        heading: l('Speech with generative models', 'Giọng nói với model tạo sinh'),
        points: [
          l('Audio-capable multimodal models can understand a spoken prompt directly.', 'Model đa phương thức hỗ trợ âm thanh có thể hiểu trực tiếp prompt bằng giọng nói.'),
          l('Realtime models such as gpt-realtime can listen and reply with speech in one step.', 'Model realtime như gpt-realtime có thể nghe và trả lời bằng giọng nói trong một bước.'),
          l('Whisper and gpt-4o-transcribe are transcription models.', 'Whisper và gpt-4o-transcribe là model phiên âm.'),
        ],
      },
    ],
    keyPoints: [
      l('Speech recognition = speech → text.', 'Nhận dạng giọng nói = giọng nói → chữ.'),
      l('Speech synthesis = text → speech.', 'Tổng hợp giọng nói = chữ → giọng nói.'),
      l('Control how a voice sounds → SSML.', 'Điều khiển cách giọng đọc → SSML.'),
      l('Who said what → diarization.', 'Ai nói gì → diarization.'),
      l('Industry jargon is misheard → custom speech.', 'Thuật ngữ chuyên ngành bị nghe sai → custom speech.'),
    ],
    examTips: [
      l('"Read the article aloud" = synthesis. "Create subtitles" = recognition.', '"Đọc to bài viết" = tổng hợp. "Tạo phụ đề" = nhận dạng.'),
      l('Translation of live speech is a Speech feature, not Translator text translation.', 'Dịch lời nói trực tiếp là tính năng của Speech, không phải dịch văn bản của Translator.'),
    ],
    refs: [
      { title: "What is Azure Speech?", url: "https://learn.microsoft.com/en-us/azure/ai-services/speech-service/overview" },
      { title: "Text to speech overview", url: "https://learn.microsoft.com/en-us/azure/ai-services/speech-service/text-to-speech" },
      { title: "Speech Synthesis Markup Language (SSML)", url: "https://learn.microsoft.com/en-us/azure/ai-services/speech-service/speech-synthesis-markup" },
      { title: "Voice Live API overview", url: "https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live" },
    ],
  },

  // ───────────────────────────────────────── 7
  {
    id: 'vision',
    domain: 1,
    order: 7,
    illo: 'vision',
    minutes: 40,
    title: l('Computer vision and image generation', 'Thị giác máy tính và tạo ảnh'),
    subtitle: l('From classification to diffusion models', 'Từ phân loại ảnh đến model khuếch tán'),
    objectives: [
      l('Compare classification, object detection and segmentation.', 'So sánh phân loại, phát hiện đối tượng và phân đoạn.'),
      l('List Azure Vision image analysis features.', 'Liệt kê các tính năng phân tích ảnh của Azure Vision.'),
      l('Explain how image generation models work.', 'Giải thích cách model tạo ảnh hoạt động.'),
    ],
    plain: [
      l("Give the same photo to three people, each with a different question.", "Đưa cùng một bức ảnh cho ba người, mỗi người một câu hỏi khác nhau."),
      l("The first says what it is: \"a dog\". That is classification.", "Người thứ nhất nói đó là gì: \"một chú chó\". Đó là phân loại."),
      l("The second points: \"dog here, ball there\". That is object detection.", "Người thứ hai chỉ tay: \"chó ở đây, bóng ở kia\". Đó là phát hiện đối tượng."),
      l("The third traces the exact outline with a pen. That is segmentation.", "Người thứ ba lấy bút tô đúng đường viền. Đó là phân đoạn."),
      l("An image generator works the other way round: it starts from static noise and slowly develops a picture that matches your words.", "Model tạo ảnh làm ngược lại: bắt đầu từ nhiễu như TV mất sóng rồi dần \"rửa\" ra bức ảnh khớp với lời mô tả."),
    ],
    sections: [
      {
        heading: l('How computers see', 'Máy tính "nhìn" thế nào'),
        illo: 'vision',
        points: [
          l('An image is a grid of pixels. Each pixel is a number.', 'Hình ảnh là lưới điểm ảnh. Mỗi điểm ảnh là một con số.'),
          l('Convolutional neural networks (CNNs) use filters to find edges and shapes.', 'Mạng nơ-ron tích chập (CNN) dùng bộ lọc để tìm cạnh và hình dạng.'),
          l('Vision transformers and multimodal models connect images with language.', 'Vision transformer và model đa phương thức kết nối hình ảnh với ngôn ngữ.'),
        ],
      },
      {
        heading: l('Core vision tasks', 'Các nhiệm vụ thị giác cốt lõi'),
        diagram: 'vision-tasks',
        table: {
          head: [l('Task', 'Nhiệm vụ'), l('Answers the question', 'Trả lời câu hỏi'), l('Output', 'Kết quả')],
          rows: [
            [l('Image classification', 'Phân loại ảnh'), l('What is this image of?', 'Ảnh này là gì?'), l('One label, e.g. "banana"', 'Một nhãn, ví dụ "chuối"')],
            [l('Object detection', 'Phát hiện đối tượng'), l('What objects are where?', 'Có đối tượng gì, ở đâu?'), l('Labels + bounding boxes', 'Nhãn + khung bao')],
            [l('Semantic segmentation', 'Phân đoạn ngữ nghĩa'), l('Which pixels belong to which object?', 'Điểm ảnh nào thuộc đối tượng nào?'), l('Pixel mask', 'Mặt nạ điểm ảnh')],
            [l('OCR (Read)', 'OCR (Read)'), l('What text is in the image?', 'Trong ảnh có chữ gì?'), l('Lines and words with positions', 'Dòng và từ kèm vị trí')],
            [l('Image captioning', 'Mô tả ảnh'), l('Describe the image in a sentence', 'Mô tả ảnh bằng một câu'), l('"A dog running on a beach"', '"Một con chó chạy trên bãi biển"')],
            [l('Tagging', 'Gắn thẻ'), l('Which keywords fit this image?', 'Từ khoá nào hợp với ảnh?'), l('Tags with confidence', 'Thẻ kèm độ tin cậy')],
            [l('Face detection', 'Phát hiện khuôn mặt'), l('Where are the faces?', 'Khuôn mặt ở đâu?'), l('Face boxes and landmarks', 'Khung mặt và điểm mốc')],
          ],
        },
      },
      {
        heading: l('Azure Vision Image Analysis features', 'Tính năng Image Analysis của Azure Vision'),
        points: [
          l('Caption and dense captions (captions for regions).', 'Caption và dense captions (mô tả cho từng vùng).'),
          l('Tags.', 'Tags (thẻ).'),
          l('Objects with bounding boxes.', 'Objects kèm khung bao.'),
          l('People detection.', 'Phát hiện người (People).'),
          l('Read: OCR for printed and handwritten text.', 'Read: OCR cho chữ in và chữ viết tay.'),
          l('Smart crops: thumbnails that keep the important area.', 'Smart crops: ảnh thu nhỏ giữ vùng quan trọng.'),
          l('Image Analysis 4.0 is deprecated and retires on September 25, 2028. Captions and smart crops work only in some regions.', 'Image Analysis 4.0 đã bị khai tử và sẽ ngừng ngày 25/09/2028. Caption và smart crops chỉ có ở một số vùng.'),
        ],
        note: l(
          'Face identification and verification are Limited Access features: you must apply. Emotion and gender recognition have been retired.',
          'Nhận dạng và xác minh khuôn mặt là tính năng Limited Access, phải đăng ký. Nhận diện cảm xúc và giới tính đã bị ngừng.',
        ),
      },
      {
        heading: l('Image generation', 'Tạo ảnh'),
        diagram: 'diffusion',
        points: [
          l('Image generation models create a new image from a text prompt.', 'Model tạo ảnh sinh ra ảnh mới từ prompt văn bản.'),
          l('Most use diffusion: start with random noise.', 'Đa số dùng diffusion: bắt đầu từ nhiễu ngẫu nhiên.'),
          l('Then remove noise step by step, guided by the prompt.', 'Sau đó khử nhiễu từng bước theo hướng dẫn của prompt.'),
          l('Models in Foundry: gpt-image-2 (generally available) and gpt-image-1 (Limited Access preview). DALL-E 3 was retired on March 4, 2026.', 'Model trong Foundry: gpt-image-2 (GA) và gpt-image-1 (preview, Limited Access). DALL-E 3 đã ngừng từ ngày 04/03/2026.'),
          l('Image editing (inpainting) changes part of an existing image.', 'Chỉnh sửa ảnh (inpainting) thay đổi một phần ảnh có sẵn.'),
          l('Video generation models such as sora-2 (preview) create short clips.', 'Model tạo video như sora-2 (preview) tạo đoạn clip ngắn.'),
          l('Content filters also apply to generated images.', 'Bộ lọc nội dung cũng áp dụng cho ảnh được tạo.'),
        ],
      },
      {
        heading: l('Specialised vision vs multimodal model', 'Vision chuyên dụng và model đa phương thức'),
        points: [
          l('Azure Vision: fast, cheap, exact boxes and OCR at scale.', 'Azure Vision: nhanh, rẻ, khung bao và OCR chính xác ở quy mô lớn.'),
          l('Multimodal model: flexible questions about an image in natural language.', 'Model đa phương thức: hỏi linh hoạt về ảnh bằng ngôn ngữ tự nhiên.'),
        ],
      },
    ],
    keyPoints: [
      l('What is it? → classification.', 'Là gì? → phân loại.'),
      l('What and where? → object detection (bounding boxes).', 'Là gì và ở đâu? → phát hiện đối tượng (khung bao).'),
      l('Exact outline / pixels → segmentation.', 'Đường viền chính xác / từng điểm ảnh → phân đoạn.'),
      l('Read text in a photo → OCR.', 'Đọc chữ trong ảnh → OCR.'),
      l('Create a picture from text → image generation (diffusion).', 'Tạo ảnh từ văn bản → tạo ảnh (diffusion).'),
    ],
    examTips: [
      l('Counting items on a shelf needs locations → object detection.', 'Đếm hàng trên kệ cần vị trí → phát hiện đối tượng.'),
      l('"Generate an alt text description" → image captioning.', '"Tạo mô tả alt text" → mô tả ảnh (captioning).'),
    ],
    refs: [
      { title: "What is Image Analysis?", url: "https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/overview-image-analysis" },
      { title: "Face service overview and Limited Access", url: "https://learn.microsoft.com/en-us/azure/ai-services/face/overview-identity" },
      { title: "How to use image generation models", url: "https://learn.microsoft.com/en-us/azure/ai-foundry/openai/how-to/dall-e" },
    ],
  },

  // ───────────────────────────────────────── 8
  {
    id: 'info-extraction',
    domain: 1,
    order: 8,
    illo: 'extract',
    minutes: 30,
    title: l('Information extraction', 'Trích xuất thông tin'),
    subtitle: l('Turning documents, images, audio and video into data', 'Biến tài liệu, ảnh, audio và video thành dữ liệu'),
    objectives: [
      l('Explain what information extraction means.', 'Giải thích trích xuất thông tin là gì.'),
      l('List techniques for each type of content.', 'Liệt kê kỹ thuật cho từng loại nội dung.'),
      l('Know when to use Content Understanding.', 'Biết khi nào dùng Content Understanding.'),
    ],
    plain: [
      l("Think of a data-entry clerk who reads invoices and types the numbers into a spreadsheet.", "Hãy nghĩ tới nhân viên nhập liệu đọc hoá đơn rồi gõ số vào bảng tính."),
      l("Information extraction does that job for documents, photos, calls and videos.", "Trích xuất thông tin làm đúng việc đó, cho cả tài liệu, ảnh, cuộc gọi và video."),
      l("You say which fields you want. It fills them in and tells you how sure it is.", "Bạn nói cần những trường nào. Nó điền vào và cho biết nó chắc chắn đến đâu."),
    ],
    sections: [
      {
        heading: l('What it means', 'Ý nghĩa'),
        diagram: 'extraction',
        illo: 'extract',
        points: [
          l('Most business content is unstructured: PDFs, photos, calls, videos.', 'Phần lớn nội dung doanh nghiệp là phi cấu trúc: PDF, ảnh, cuộc gọi, video.'),
          l('Information extraction turns it into structured fields.', 'Trích xuất thông tin biến chúng thành các trường có cấu trúc.'),
          l('The output is usually JSON that apps and databases can use.', 'Kết quả thường là JSON để ứng dụng và cơ sở dữ liệu sử dụng.'),
        ],
      },
      {
        heading: l('Techniques by content type', 'Kỹ thuật theo loại nội dung'),
        table: {
          head: [l('Content', 'Nội dung'), l('Techniques', 'Kỹ thuật'), l('Example fields', 'Trường ví dụ')],
          rows: [
            [l('Documents and forms', 'Tài liệu và biểu mẫu'), l('OCR, layout, key-value pairs, tables', 'OCR, bố cục, cặp khoá-giá trị, bảng'), l('Invoice number, total, due date', 'Số hoá đơn, tổng tiền, hạn thanh toán')],
            [l('Text', 'Văn bản'), l('Entity recognition, PII detection', 'Nhận diện thực thể, phát hiện PII'), l('Names, addresses, amounts', 'Tên, địa chỉ, số tiền')],
            [l('Images', 'Hình ảnh'), l('OCR, captioning, object detection', 'OCR, mô tả ảnh, phát hiện đối tượng'), l('Damage type on a car photo', 'Loại hư hỏng trên ảnh xe')],
            [l('Audio', 'Âm thanh'), l('Transcription, diarization, summarization', 'Phiên âm, phân biệt người nói, tóm tắt'), l('Caller issue, sentiment, follow-up', 'Vấn đề của người gọi, cảm xúc, việc cần làm')],
            [l('Video', 'Video'), l('Keyframes, scene segments, transcript', 'Khung hình chính, phân cảnh, lời thoại'), l('Topics, brands, chapter summary', 'Chủ đề, thương hiệu, tóm tắt chương')],
          ],
        },
      },
      {
        heading: l('Services you can use', 'Các dịch vụ có thể dùng'),
        terms: [
          {
            term: l('Azure Content Understanding', 'Azure Content Understanding'),
            def: l('One service for documents, images, audio and video. Uses generative AI and a field schema you define.', 'Một dịch vụ cho tài liệu, ảnh, audio và video. Dùng AI tạo sinh và lược đồ trường do bạn định nghĩa.'),
          },
          {
            term: l('Azure Document Intelligence', 'Azure Document Intelligence'),
            def: l('Specialised in documents. Prebuilt models for invoices, receipts and IDs, plus custom models.', 'Chuyên về tài liệu. Có model dựng sẵn cho hoá đơn, biên lai, giấy tờ tuỳ thân và model tuỳ chỉnh.'),
          },
          {
            term: l('Azure Language', 'Azure Language'),
            def: l('Entities and PII from plain text.', 'Lấy thực thể và PII từ văn bản thuần.'),
          },
        ],
      },
      {
        heading: l('Three ways Content Understanding fills a field', 'Ba cách Content Understanding điền giá trị trường'),
        points: [
          l('Extract: copy the value as it appears, such as an invoice date. Documents only.', 'Extract: lấy giá trị đúng như xuất hiện, ví dụ ngày hoá đơn. Chỉ dùng cho tài liệu.'),
          l('Classify: choose one value from a list, such as "complaint" or "question".', 'Classify: chọn một giá trị trong danh sách, như "khiếu nại" hoặc "câu hỏi".'),
          l('Generate: create a value with AI, such as a one-line summary.', 'Generate: tạo giá trị bằng AI, như một câu tóm tắt.'),
        ],
      },
    ],
    keyPoints: [
      l('Unstructured content → structured fields (JSON).', 'Nội dung phi cấu trúc → trường có cấu trúc (JSON).'),
      l('Multimodal extraction (docs, images, audio, video) → Content Understanding.', 'Trích xuất đa phương thức (tài liệu, ảnh, audio, video) → Content Understanding.'),
      l('Field methods: extract, classify, generate.', 'Phương thức trường: extract, classify, generate.'),
      l('OCR is the first step for any text inside images or scans.', 'OCR là bước đầu cho mọi chữ trong ảnh hoặc bản scan.'),
    ],
    examTips: [
      l('If one solution must handle calls AND videos AND forms → Content Understanding.', 'Nếu một giải pháp phải xử lý cả cuộc gọi, video và biểu mẫu → Content Understanding.'),
      l('"Summary of each call" is a generated field, not an extracted one.', '"Tóm tắt mỗi cuộc gọi" là trường generate, không phải extract.'),
    ],
    refs: [
      { title: "What is Azure Content Understanding?", url: "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview" },
      { title: "Prebuilt analyzers", url: "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/concepts/analyzer-templates" },
    ],
  },
];
