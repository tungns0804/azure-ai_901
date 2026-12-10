import { DiagramName, L, l } from '../core/models';
import { IconName } from '../shared/icon';

export interface PipeNode {
  icon: IconName;
  label: L;
  /** Small detail under the label, e.g. an example value. */
  sub?: L;
}

export interface DiagramDef {
  title: L;
  /** One caption per step. The diagram advances one step at a time, like a short video. */
  steps: L[];
  /** Pipeline diagrams are drawn from these nodes. Custom diagrams have their own SVG. */
  nodes?: PipeNode[];
  loop?: boolean;
}

export const DIAGRAMS: Record<DiagramName, DiagramDef> = {
  'next-token': {
    title: l('How a model writes, one token at a time', 'Model "viết" từng token một như thế nào'),
    steps: [
      l('You send a prompt. The model only sees tokens: "The", "sky", "is".', 'Bạn gửi prompt. Model chỉ nhìn thấy các token: "The", "sky", "is".'),
      l('The tokens go into the model. Attention works out how the words relate.', 'Các token đi vào model. Cơ chế attention xem các từ liên quan với nhau thế nào.'),
      l('The model scores every possible next token. "blue" gets the highest probability.', 'Model chấm điểm mọi token có thể đứng tiếp theo. "blue" có xác suất cao nhất.'),
      l('"blue" is picked and added to the end of the text.', '"blue" được chọn và nối vào cuối câu.'),
      l('The whole sentence goes back in and the model predicts again, until it decides to stop.', 'Cả câu lại được đưa vào và model đoán tiếp, cho đến khi nó quyết định dừng.'),
    ],
  },
  rag: {
    title: l('RAG: let the model read your documents first', 'RAG: cho model đọc tài liệu của bạn trước khi trả lời'),
    nodes: [
      { icon: 'globe', label: l('Question', 'Câu hỏi'), sub: l('"How many leave days do I have?"', '"Tôi có bao nhiêu ngày phép?"') },
      { icon: 'target', label: l('Search your data', 'Tìm trong dữ liệu'), sub: l('Azure AI Search (vector search)', 'Azure AI Search (tìm theo vector)') },
      { icon: 'list', label: l('Relevant passages', 'Đoạn liên quan'), sub: l('HR policy, section 4.2', 'Quy chế nhân sự, mục 4.2') },
      { icon: 'layers', label: l('Prompt + passages', 'Prompt + tài liệu'), sub: l('"Answer using only this text"', '"Chỉ trả lời dựa trên đoạn này"') },
      { icon: 'sparkles', label: l('Grounded answer', 'Câu trả lời có căn cứ'), sub: l('"12 days [HR policy 4.2]"', '"12 ngày [Quy chế 4.2]"') },
    ],
    steps: [
      l('An employee asks a question the model was never trained on: your company policy.', 'Nhân viên hỏi một điều model chưa từng được học: quy chế của công ty bạn.'),
      l('Before calling the model, the app searches your own documents by meaning.', 'Trước khi gọi model, ứng dụng tìm trong tài liệu của bạn theo ý nghĩa.'),
      l('The search returns the few passages that are most relevant.', 'Kết quả tìm kiếm là vài đoạn văn liên quan nhất.'),
      l('The app pastes those passages into the prompt, next to the question.', 'Ứng dụng dán các đoạn đó vào prompt, ngay cạnh câu hỏi.'),
      l('The model answers from that text and can cite it. No retraining needed.', 'Model trả lời dựa trên đoạn văn đó và có thể trích nguồn. Không cần huấn luyện lại.'),
    ],
  },
  'rai-stages': {
    title: l('Responsible generative AI is a loop, not a checkbox', 'AI tạo sinh có trách nhiệm là một vòng lặp, không phải một lần kiểm tra'),
    loop: true,
    nodes: [
      { icon: 'alert', label: l('Identify', 'Identify (Xác định)'), sub: l('What could go wrong?', 'Điều gì có thể sai?') },
      { icon: 'target', label: l('Measure', 'Measure (Đo lường)'), sub: l('How often does it happen?', 'Xảy ra thường xuyên đến đâu?') },
      { icon: 'flag', label: l('Mitigate', 'Mitigate (Giảm thiểu)'), sub: l('Add layers of protection', 'Thêm các lớp bảo vệ') },
      { icon: 'refresh', label: l('Operate', 'Operate (Vận hành)'), sub: l('Monitor and respond', 'Giám sát và xử lý sự cố') },
    ],
    steps: [
      l('Identify: list the harms your app could cause, for example rude or false answers.', 'Identify: liệt kê tác hại ứng dụng có thể gây ra, ví dụ câu trả lời thô lỗ hoặc sai sự thật.'),
      l('Measure: test with many tricky prompts and count how often each harm appears.', 'Measure: thử với thật nhiều prompt "khó" và đếm xem mỗi tác hại xuất hiện bao nhiêu lần.'),
      l('Mitigate: add guardrails, a clear system message, grounding and honest UI text.', 'Mitigate: thêm guardrails, system message rõ ràng, grounding và lời nhắc trung thực trên giao diện.'),
      l('Operate: watch the live app, handle incidents, then go back to Identify.', 'Operate: theo dõi ứng dụng khi chạy thật, xử lý sự cố, rồi quay lại bước Identify.'),
    ],
  },
  temperature: {
    title: l('What temperature really changes', 'Temperature thực sự thay đổi điều gì'),
    steps: [
      l('For "The sky is …" the model gives each next word a probability.', 'Với "The sky is …", model gán cho mỗi từ tiếp theo một xác suất.'),
      l('Low temperature sharpens the odds. "blue" almost always wins. Good for support bots.', 'Temperature thấp làm chênh lệch rõ hơn. "blue" gần như luôn thắng. Hợp với bot hỗ trợ khách hàng.'),
      l('High temperature flattens the odds. Less likely words get picked more often. Good for slogans.', 'Temperature cao làm các xác suất sát nhau hơn. Từ ít khả năng cũng hay được chọn. Hợp với viết slogan.'),
      l('Same prompt, different settings: consistent answers vs creative answers.', 'Cùng một prompt, khác thiết lập: câu trả lời ổn định hay câu trả lời sáng tạo.'),
    ],
  },
  'text-pipeline': {
    title: l('One review, five text analysis results', 'Một review, năm kết quả phân tích văn bản'),
    nodes: [
      { icon: 'list', label: l('Review', 'Review'), sub: l('"The Hanoi hotel was clean but the staff were rude."', '"Khách sạn ở Hà Nội sạch nhưng nhân viên thô lỗ."') },
      { icon: 'globe', label: l('Language', 'Ngôn ngữ'), sub: l('English (0.99)', 'Tiếng Anh (0.99)') },
      { icon: 'sparkles', label: l('Key phrases', 'Cụm từ khoá'), sub: l('hotel · staff', 'khách sạn · nhân viên') },
      { icon: 'flag', label: l('Entities', 'Thực thể'), sub: l('Hanoi → Location', 'Hà Nội → Địa điểm') },
      { icon: 'target', label: l('Opinions', 'Ý kiến'), sub: l('hotel: positive · staff: negative', 'khách sạn: tích cực · nhân viên: tiêu cực') },
    ],
    steps: [
      l('A guest leaves one sentence. A human sees praise and a complaint at once.', 'Khách để lại một câu. Con người nhìn là thấy vừa khen vừa chê.'),
      l('Language detection tells you which language it is, so you can route it.', 'Nhận diện ngôn ngữ cho biết đó là tiếng gì để chuyển đúng nơi xử lý.'),
      l('Key phrase extraction pulls out what the guest is talking about.', 'Trích cụm từ khoá lấy ra những thứ khách đang nói tới.'),
      l('Entity recognition labels real-world things, like a city.', 'Nhận diện thực thể gắn nhãn những thứ có thật, như một thành phố.'),
      l('Opinion mining says how the guest feels about each thing separately.', 'Khai phá ý kiến cho biết khách cảm thấy thế nào về từng thứ riêng biệt.'),
    ],
  },
  'speech-pipeline': {
    title: l('From your voice to text, and back to a voice', 'Từ giọng nói thành chữ, rồi lại thành giọng nói'),
    nodes: [
      { icon: 'zap', label: l('Audio', 'Âm thanh'), sub: l('Sound waves from a microphone', 'Sóng âm từ micro') },
      { icon: 'layers', label: l('Acoustic model', 'Acoustic model'), sub: l('Sounds (phonemes)', 'Âm vị') },
      { icon: 'book', label: l('Language model', 'Language model'), sub: l('Most likely words', 'Từ có khả năng nhất') },
      { icon: 'list', label: l('Text', 'Văn bản'), sub: l('"Turn on the lights"', '"Bật đèn lên"') },
      { icon: 'sparkles', label: l('Neural voice', 'Giọng neural'), sub: l('"OK, lights are on."', '"Đã bật đèn."') },
    ],
    steps: [
      l('You speak. The microphone only captures sound waves, not words.', 'Bạn nói. Micro chỉ thu được sóng âm, chưa có chữ nào.'),
      l('The acoustic model turns the waves into small units of sound.', 'Acoustic model biến sóng âm thành các đơn vị âm thanh nhỏ.'),
      l('The language model picks the words that best fit those sounds.', 'Language model chọn những từ khớp nhất với các âm đó.'),
      l('You now have text. This half is speech recognition (speech to text).', 'Bạn đã có văn bản. Nửa này gọi là nhận dạng giọng nói (speech to text).'),
      l('To reply, speech synthesis turns text back into a natural voice (text to speech).', 'Để trả lời, tổng hợp giọng nói biến chữ trở lại thành giọng tự nhiên (text to speech).'),
    ],
  },
  'vision-tasks': {
    title: l('Same photo, three different questions', 'Cùng một bức ảnh, ba câu hỏi khác nhau'),
    steps: [
      l('Here is a photo of a dog with a ball. What can a vision model tell us?', 'Đây là ảnh một chú chó và quả bóng. Model thị giác cho biết được gì?'),
      l('Classification: "What is this photo of?" One label for the whole image: Dog.', 'Phân loại: "Ảnh này là gì?" Một nhãn cho cả ảnh: Chó.'),
      l('Object detection: "What is where?" A labelled box around each object.', 'Phát hiện đối tượng: "Cái gì ở đâu?" Mỗi đối tượng có một khung kèm nhãn.'),
      l('Segmentation: "Exactly which pixels?" A coloured mask that follows each outline.', 'Phân đoạn: "Chính xác điểm ảnh nào?" Một lớp màu bám theo đường viền từng vật.'),
    ],
  },
  diffusion: {
    title: l('How an image model paints from noise', 'Model tạo ảnh "vẽ" từ nhiễu như thế nào'),
    steps: [
      l('You write a prompt: "mountains at sunrise". The model starts from pure random noise.', 'Bạn viết prompt: "núi lúc bình minh". Model bắt đầu từ nhiễu ngẫu nhiên hoàn toàn.'),
      l('Each step removes a little noise, guided by the prompt. Shapes start to appear.', 'Mỗi bước bỏ bớt một chút nhiễu theo hướng dẫn của prompt. Hình khối bắt đầu hiện ra.'),
      l('More steps: mountains and a sun become clear.', 'Thêm vài bước: núi và mặt trời hiện rõ.'),
      l('Final step: a brand-new image that matches the prompt. Nothing was copied.', 'Bước cuối: một bức ảnh hoàn toàn mới khớp với prompt. Không sao chép ảnh nào.'),
    ],
  },
  extraction: {
    title: l('From a scanned invoice to clean data', 'Từ hoá đơn scan thành dữ liệu sạch'),
    nodes: [
      { icon: 'book', label: l('Scanned invoice', 'Hoá đơn scan'), sub: l('Just pixels', 'Chỉ là điểm ảnh') },
      { icon: 'list', label: l('OCR', 'OCR'), sub: l('Text and positions', 'Chữ và vị trí') },
      { icon: 'grid', label: l('Layout', 'Bố cục'), sub: l('Tables, key-value pairs', 'Bảng, cặp khoá-giá trị') },
      { icon: 'target', label: l('Field schema', 'Lược đồ trường'), sub: l('Vendor, Date, Total', 'Nhà cung cấp, Ngày, Tổng') },
      { icon: 'code', label: l('JSON', 'JSON'), sub: l('{ "Total": 1250 }', '{ "Total": 1250 }') },
    ],
    steps: [
      l('To a computer, a scanned invoice is only a picture.', 'Với máy tính, hoá đơn scan chỉ là một bức ảnh.'),
      l('OCR reads every word and remembers where it sits on the page.', 'OCR đọc từng chữ và ghi nhớ nó nằm ở đâu trên trang.'),
      l('Layout analysis finds structure: tables, labels and their values.', 'Phân tích bố cục tìm cấu trúc: bảng, nhãn và giá trị của chúng.'),
      l('Your field schema says which values you actually care about.', 'Lược đồ trường cho biết bạn thực sự cần những giá trị nào.'),
      l('The result is clean JSON that goes straight into your database or ERP.', 'Kết quả là JSON sạch, đưa thẳng vào cơ sở dữ liệu hoặc ERP.'),
    ],
  },
  'foundry-flow': {
    title: l('From an empty subscription to working code', 'Từ subscription trống đến code chạy được'),
    nodes: [
      { icon: 'layers', label: l('Foundry resource', 'Foundry resource'), sub: l('Security and billing', 'Bảo mật và thanh toán') },
      { icon: 'grid', label: l('Project', 'Project'), sub: l('Has its own endpoint', 'Có endpoint riêng') },
      { icon: 'book', label: l('Model catalog', 'Danh mục model'), sub: l('Pick gpt-4.1-mini', 'Chọn gpt-4.1-mini') },
      { icon: 'zap', label: l('Deployment', 'Deployment'), sub: l('Name: chat-prod', 'Tên: chat-prod') },
      { icon: 'play', label: l('Playground', 'Playground'), sub: l('Test without code', 'Thử không cần code') },
      { icon: 'code', label: l('Your app', 'Ứng dụng'), sub: l('model="chat-prod"', 'model="chat-prod"') },
    ],
    steps: [
      l('Create one Foundry resource. It holds security, networking and billing.', 'Tạo một Foundry resource. Nó giữ bảo mật, mạng và thanh toán.'),
      l('Create a project inside it: the workspace for one solution.', 'Tạo một project bên trong: không gian làm việc cho một giải pháp.'),
      l('Browse the model catalog and choose a model that fits the job.', 'Duyệt danh mục model và chọn model phù hợp với việc cần làm.'),
      l('Deploy it. The deployment name is what your code will call.', 'Triển khai nó. Tên deployment chính là thứ code của bạn sẽ gọi.'),
      l('Try prompts in the playground and tune the system message.', 'Thử prompt trong playground và chỉnh system message.'),
      l('Select "View code" and call the same deployment from your app.', 'Chọn "View code" và gọi đúng deployment đó từ ứng dụng.'),
    ],
  },
  'chat-history': {
    title: l('Why a chat app "remembers": you send the history', 'Vì sao chat app "nhớ" được: bạn gửi lại lịch sử'),
    steps: [
      l('The list starts with a system message: the rules for the assistant.', 'Danh sách bắt đầu bằng system message: luật chơi cho trợ lý.'),
      l('The user asks a question. It is added to the list and the whole list is sent.', 'Người dùng hỏi. Câu hỏi được thêm vào danh sách và cả danh sách được gửi đi.'),
      l("The model's answer is added to the list too, as an assistant message.", 'Câu trả lời của model cũng được thêm vào danh sách, với vai trò assistant.'),
      l('The user asks "and in winter?". Alone, this makes no sense.', 'Người dùng hỏi "còn mùa đông thì sao?". Đứng riêng thì câu này vô nghĩa.'),
      l('Because the full list is sent again, the model understands it. The model has no memory of its own.', 'Vì cả danh sách được gửi lại nên model hiểu được. Bản thân model không có trí nhớ.'),
    ],
  },
  'agent-loop': {
    title: l('What happens inside one agent response', 'Điều gì xảy ra trong một lần agent trả lời'),
    steps: [
      l('A customer writes: "Where is my order 1042?"', 'Khách hàng viết: "Đơn hàng 1042 của tôi đang ở đâu?"'),
      l('The agent reads its instructions and the conversation so far.', 'Agent đọc chỉ dẫn của nó và cuộc hội thoại tới lúc này.'),
      l('The model decides it needs real data, so it calls a tool: get_order_status.', 'Model nhận ra cần dữ liệu thật nên gọi công cụ: get_order_status.'),
      l('The tool returns facts from your system: "Shipped, arrives Friday".', 'Công cụ trả về dữ liệu từ hệ thống của bạn: "Đã gửi, thứ Sáu tới nơi".'),
      l('The agent writes a friendly reply using that result.', 'Agent viết câu trả lời thân thiện dựa trên kết quả đó.'),
      l('Every message and tool call is saved as items in the conversation.', 'Mọi tin nhắn và lần gọi công cụ được lưu thành các item trong conversation.'),
    ],
  },
  'cu-flow': {
    title: l('Calling a Content Understanding analyzer', 'Gọi một analyzer của Content Understanding'),
    nodes: [
      { icon: 'book', label: l('Your file', 'File của bạn'), sub: l('invoice.pdf, call.wav, video.mp4', 'invoice.pdf, call.wav, video.mp4') },
      { icon: 'arrowRight', label: l('POST :analyze', 'POST :analyze'), sub: l('analyzers/prebuilt-invoice', 'analyzers/prebuilt-invoice') },
      { icon: 'clock', label: l('202 Accepted', '202 Accepted'), sub: l('Operation-Location header', 'Header Operation-Location') },
      { icon: 'refresh', label: l('Poll with GET', 'Poll bằng GET'), sub: l('Running… Running… Succeeded', 'Running… Running… Succeeded') },
      { icon: 'code', label: l('Fields', 'Các trường'), sub: l('result.contents[0].fields', 'result.contents[0].fields') },
    ],
    steps: [
      l('Start with any file: a PDF, a photo, a call recording or a video.', 'Bắt đầu với bất kỳ file nào: PDF, ảnh, ghi âm cuộc gọi hay video.'),
      l('POST its URL to an analyzer, for example the prebuilt invoice analyzer.', 'POST URL của file tới một analyzer, ví dụ analyzer hoá đơn dựng sẵn.'),
      l('The service does not answer right away. It returns 202 and a URL to check later.', 'Dịch vụ không trả lời ngay. Nó trả về 202 và một URL để kiểm tra sau.'),
      l('Your app calls that URL every 1–2 seconds until the status is Succeeded.', 'Ứng dụng gọi URL đó mỗi 1–2 giây cho đến khi trạng thái là Succeeded.'),
      l('Read your fields, each with a confidence score and where it was found.', 'Đọc các trường, mỗi trường có điểm tin cậy và vị trí tìm thấy.'),
    ],
  },
};
