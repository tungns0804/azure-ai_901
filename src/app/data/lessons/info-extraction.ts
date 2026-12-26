import { LessonBody, l, r } from '../../core/models';

export const LESSON: LessonBody = {
  plain: [
    l('Think of a clerk who reads invoices and types the numbers into a spreadsheet.', 'Hãy nghĩ tới nhân viên đọc hoá đơn rồi gõ số vào bảng tính.'),
    l('You name the fields. The AI fills them in and says how sure it is.', 'Bạn nêu tên các trường. AI điền vào và cho biết nó chắc chắn đến đâu.'),
  ],
  sections: [
    {
      heading: l('What it means', 'Ý nghĩa'),
      diagram: 'extraction',
      facts: [
        r('Input', 'Đầu vào', 'Unstructured: PDF, photo, call, video', 'Phi cấu trúc: PDF, ảnh, cuộc gọi, video'),
        r('Output', 'Đầu ra', 'Structured fields, usually JSON', 'Các trường có cấu trúc, thường là JSON'),
        r('Confidence', 'Độ tin cậy', 'How sure the AI is about a value, 0 to 1', 'AI chắc chắn đến đâu về một giá trị, từ 0 đến 1'),
      ],
    },
    {
      heading: l('Techniques by content', 'Kỹ thuật theo loại nội dung'),
      illo: 'extract',
      table: {
        head: [l('Content', 'Nội dung'), l('Techniques', 'Kỹ thuật'), l('Example', 'Ví dụ')],
        rows: [
          [l('Documents', 'Tài liệu'), l('OCR, layout, tables, key-value pairs', 'OCR, bố cục, bảng, cặp khoá-giá trị'), l('Invoice total', 'Tổng tiền hoá đơn')],
          [l('Text', 'Văn bản'), l('Entity recognition, PII detection', 'Nhận diện thực thể, phát hiện PII'), l('Names, addresses', 'Tên, địa chỉ')],
          [l('Images', 'Hình ảnh'), l('OCR, captioning, object detection', 'OCR, mô tả ảnh, phát hiện đối tượng'), l('Damage on a car', 'Hư hỏng trên xe')],
          [l('Audio', 'Âm thanh'), l('Transcription, diarization, summary', 'Phiên âm, tách người nói, tóm tắt'), l('Reason for the call', 'Lý do cuộc gọi')],
          [l('Video', 'Video'), l('Keyframes, segments, transcript', 'Khung hình chính, phân đoạn, lời thoại'), l('Chapter summary', 'Tóm tắt từng phần')],
        ],
      },
    },
    {
      heading: l('Which service', 'Dùng dịch vụ nào'),
      terms: [
        r('Azure Content Understanding', 'Azure Content Understanding', 'Documents, images, audio and video. You define the fields', 'Tài liệu, ảnh, audio và video. Bạn tự định nghĩa trường'),
        r('Azure Document Intelligence', 'Azure Document Intelligence', 'Documents only. Ready models for invoices, receipts, IDs', 'Chỉ tài liệu. Có sẵn model cho hoá đơn, biên lai, giấy tờ tuỳ thân'),
        r('Azure Language', 'Azure Language', 'Entities and PII from plain text', 'Thực thể và PII từ văn bản thuần'),
      ],
    },
    {
      heading: l('Three ways to fill a field', 'Ba cách điền một trường'),
      facts: [
        r('Extract', 'Extract', 'Copy the value as printed. Documents only', 'Chép đúng giá trị in ra. Chỉ cho tài liệu'),
        r('Classify', 'Classify', 'Pick from a list: "complaint" or "question"', 'Chọn trong danh sách: "khiếu nại" hoặc "câu hỏi"'),
        r('Generate', 'Generate', 'Write something new, such as a summary', 'Viết nội dung mới, như câu tóm tắt'),
      ],
    },
  ],
  keyPoints: [
    l('Messy content → structured fields (JSON)', 'Nội dung phi cấu trúc → trường có cấu trúc (JSON)'),
    l('Documents, images, audio, video together → Content Understanding', 'Cả tài liệu, ảnh, audio, video → Content Understanding'),
    l('Three field methods: extract, classify, generate', 'Ba phương thức: extract, classify, generate'),
    l('Text inside an image or scan → OCR first', 'Chữ trong ảnh hoặc bản scan → OCR trước'),
  ],
  examTips: [
    l('Calls and videos and forms in one solution → Content Understanding', 'Cuộc gọi, video và biểu mẫu trong một giải pháp → Content Understanding'),
    l('"Summary of each call" → generate, not extract', '"Tóm tắt mỗi cuộc gọi" → generate, không phải extract'),
  ],
  refs: [
    { title: 'What is Azure Content Understanding?', url: 'https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview' },
    { title: 'Prebuilt analyzers', url: 'https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/concepts/prebuilt-analyzers' },
  ],
};
