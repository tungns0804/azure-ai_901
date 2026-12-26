import { LessonBody, l, r } from '../../core/models';

export const LESSON: LessonBody = {
  plain: [
    l('An analyzer is a form-filling robot. You design the form once, it fills it in for every file.', 'Analyzer là robot điền biểu mẫu. Bạn thiết kế mẫu một lần, nó điền cho mọi file.'),
    l('Big files take time, so you get a ticket and come back for the result.', 'File lớn cần thời gian, nên bạn nhận một tấm vé rồi quay lại lấy kết quả.'),
  ],
  sections: [
    {
      heading: l('Key words', 'Từ khoá chính'),
      terms: [
        r('Analyzer', 'Analyzer', 'Says what to process and which fields to return', 'Cho biết xử lý gì và trả về trường nào'),
        r('Prebuilt analyzer', 'Analyzer dựng sẵn', 'Ready to use: prebuilt-invoice, prebuilt-receipt, prebuilt-callCenter', 'Dùng được ngay: prebuilt-invoice, prebuilt-receipt, prebuilt-callCenter'),
        r('Custom analyzer', 'Analyzer tuỳ chỉnh', 'Your own fields, built on a base analyzer', 'Trường của riêng bạn, dựa trên một analyzer gốc'),
        r('Base analyzer', 'Analyzer gốc', 'Four: prebuilt-document, prebuilt-image, prebuilt-audio, prebuilt-video', 'Có bốn: prebuilt-document, prebuilt-image, prebuilt-audio, prebuilt-video'),
        r('Field schema', 'Lược đồ trường', 'List of fields: name, type, description, method', 'Danh sách trường: tên, kiểu, mô tả, phương thức'),
        r('Confidence and grounding', 'Độ tin cậy và grounding', 'How sure it is, and where the value was found. Confidence: documents only', 'Chắc chắn đến đâu, và tìm thấy giá trị ở đâu. Điểm tin cậy chỉ có với tài liệu'),
      ],
    },
    {
      heading: l('What you get back', 'Bạn nhận được gì'),
      illo: 'extract',
      facts: [
        r('Documents', 'Tài liệu', 'Markdown text, tables, layout, fields', 'Văn bản markdown, bảng, bố cục, các trường'),
        r('Images', 'Hình ảnh', 'Fields classified or generated from the image', 'Các trường được phân loại hoặc sinh ra từ ảnh'),
        r('Audio', 'Âm thanh', 'Transcript with speakers and times, fields', 'Bản phiên âm có người nói và mốc giờ, các trường'),
        r('Video', 'Video', 'Segments, keyframes, transcript, fields', 'Phân đoạn, khung hình chính, lời thoại, các trường'),
      ],
    },
    {
      heading: l('Field methods', 'Phương thức của trường'),
      terms: [
        r('extract', 'extract', 'Copy the value as it appears: InvoiceTotal. Documents only', 'Chép đúng giá trị: InvoiceTotal. Chỉ cho tài liệu'),
        r('classify', 'classify', 'Choose from a list: low, medium, high', 'Chọn trong danh sách: low, medium, high'),
        r('generate', 'generate', 'Write a new value: CallSummary', 'Viết giá trị mới: CallSummary'),
      ],
    },
    {
      heading: l('Build one in Content Understanding Studio', 'Tạo trong Content Understanding Studio'),
      facts: [
        r('1. Create project', '1. Create project', 'Type: extract content and fields', 'Loại: trích xuất nội dung và trường'),
        r('2. Upload', '2. Tải lên', 'A sample file', 'Một file mẫu'),
        r('3. Template', '3. Template', 'Pick the one it suggests', 'Chọn mẫu được gợi ý'),
        r('4. Define', '4. Định nghĩa', 'The field schema', 'Lược đồ trường'),
        r('5. Test', '5. Thử', 'Run analysis and check the values', 'Chạy phân tích và kiểm tra giá trị'),
        r('6. Build', '6. Build', 'Name the analyzer, then copy the sample code', 'Đặt tên analyzer, rồi chép code mẫu'),
      ],
      note: l('Extracting fields needs deployed models: a chat model and an embedding model. prebuilt-read and prebuilt-layout need none.', 'Trích xuất trường cần model đã triển khai: model chat và model embedding. prebuilt-read và prebuilt-layout thì không cần.'),
    },
    {
      heading: l('Call it from an app', 'Gọi từ ứng dụng'),
      diagram: 'cu-flow',
      facts: [
        r('1. POST', '1. POST', 'Send the file or its URL', 'Gửi file hoặc URL của file'),
        r('2. 202 Accepted', '2. 202 Accepted', 'The Operation-Location header is your ticket', 'Header Operation-Location là tấm vé của bạn'),
        r('3. GET', '3. GET', 'Poll every 1–2 seconds until Succeeded', 'Hỏi lại mỗi 1–2 giây đến khi Succeeded'),
        r('4. Read', '4. Đọc', 'Fields are in the JSON result', 'Các trường nằm trong kết quả JSON'),
      ],
      code: {
        lang: 'python',
        src: `import time, requests

url = f"{ENDPOINT}/contentunderstanding/analyzers/prebuilt-invoice:analyze?api-version=2025-11-01"
headers = {"Ocp-Apim-Subscription-Key": KEY, "Content-Type": "application/json"}
body = {"inputs": [{"url": "https://example.com/invoice.pdf"}]}

resp = requests.post(url, headers=headers, json=body)
op_url = resp.headers["Operation-Location"]      # 202 Accepted: come back later

while True:
    result = requests.get(op_url, headers=headers).json()
    if result["status"] in ("Succeeded", "Failed"):
        break
    time.sleep(2)

content = result["result"]["contents"][0]
for name, field in content["fields"].items():
    print(name, field.get("confidence"))`,
        caption: l('2025-11-01 is the GA api-version.', '2025-11-01 là api-version GA.'),
      },
    },
    {
      heading: l('Or use Document Intelligence?', 'Hay dùng Document Intelligence?'),
      facts: [
        r('Content Understanding', 'Content Understanding', 'Any content type, can generate fields', 'Mọi loại nội dung, sinh được trường mới'),
        r('Document Intelligence', 'Document Intelligence', 'Documents only, many ready models', 'Chỉ tài liệu, nhiều model dựng sẵn'),
      ],
    },
  ],
  keyPoints: [
    l('What to process + which fields → analyzer', 'Xử lý gì + trả về trường nào → analyzer'),
    l('Field schema: name, type, description, method', 'Lược đồ trường: tên, kiểu, mô tả, phương thức'),
    l('Methods: extract, classify, generate', 'Phương thức: extract, classify, generate'),
    l('Calls are asynchronous: POST, Operation-Location, poll', 'Gọi bất đồng bộ: POST, Operation-Location, poll'),
    l('Works with documents, images, audio, video', 'Dùng được cho tài liệu, ảnh, audio, video'),
  ],
  examTips: [
    l('"Sort calls into sales, support, billing" → classify', '"Xếp cuộc gọi vào bán hàng, hỗ trợ, thanh toán" → classify'),
    l('"Get the vendor name printed on the receipt" → extract', '"Lấy tên nhà cung cấp in trên biên lai" → extract'),
  ],
  refs: [
    { title: 'What is Azure Content Understanding?', url: 'https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview' },
    { title: 'Quickstart: Content Understanding REST API', url: 'https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/quickstart/use-rest-api' },
    { title: 'Prebuilt analyzers', url: 'https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/concepts/prebuilt-analyzers' },
    { title: 'Content Understanding service limits and supported models', url: 'https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/service-limits' },
  ],
};
