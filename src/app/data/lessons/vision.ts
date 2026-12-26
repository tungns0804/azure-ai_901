import { LessonBody, l, r } from '../../core/models';

export const LESSON: LessonBody = {
  plain: [
    l('Show one photo to three people. One names it, one points at each thing, one traces the outline.', 'Đưa một bức ảnh cho ba người. Một người gọi tên, một người chỉ từng vật, một người tô đường viền.'),
    l('That is classification, object detection and segmentation.', 'Đó là phân loại, phát hiện đối tượng và phân đoạn.'),
  ],
  sections: [
    {
      heading: l('Core vision tasks', 'Các nhiệm vụ cốt lõi'),
      diagram: 'vision-tasks',
      facts: [
        r('Image classification', 'Phân loại ảnh', 'What is it? One label', 'Là gì? Một nhãn'),
        r('Object detection', 'Phát hiện đối tượng', 'What and where? Labels + boxes', 'Là gì, ở đâu? Nhãn + khung bao'),
        r('Segmentation', 'Phân đoạn', 'Which pixels? Exact outline', 'Điểm ảnh nào? Đường viền chính xác'),
        r('OCR (Read)', 'OCR (Read)', 'What text is in the image?', 'Trong ảnh có chữ gì?'),
        r('Captioning', 'Mô tả ảnh (caption)', 'One sentence about the image', 'Một câu mô tả ảnh'),
        r('Tagging', 'Gắn thẻ (tag)', 'Keywords for the image', 'Các từ khoá của ảnh'),
        r('Face detection', 'Phát hiện khuôn mặt', 'Where are the faces?', 'Khuôn mặt ở đâu?'),
      ],
    },
    {
      heading: l('How computers see', 'Máy tính nhìn thế nào'),
      facts: [
        r('Image', 'Hình ảnh', 'A grid of pixels. Each pixel is numbers', 'Lưới điểm ảnh. Mỗi điểm ảnh là các con số'),
        r('CNN', 'CNN', 'Filters find edges and shapes', 'Bộ lọc tìm cạnh và hình dạng'),
        r('Multimodal model', 'Model đa phương thức', 'Connects images with language', 'Kết nối hình ảnh với ngôn ngữ'),
      ],
    },
    {
      heading: l('Azure Vision Image Analysis', 'Azure Vision Image Analysis'),
      illo: 'vision',
      facts: [
        r('Caption', 'Caption', 'One sentence for the image', 'Một câu cho cả ảnh'),
        r('Dense captions', 'Dense captions', 'One sentence per region', 'Một câu cho từng vùng'),
        r('Objects and people', 'Objects và People', 'Found with boxes', 'Tìm thấy kèm khung bao'),
        r('Read', 'Read', 'Printed and handwritten text', 'Chữ in và chữ viết tay'),
        r('Smart crops', 'Smart crops', 'Thumbnail that keeps the important part', 'Ảnh thu nhỏ giữ phần quan trọng'),
      ],
      note: l('Image Analysis is deprecated and shuts down on September 25, 2028.', 'Image Analysis đã bị khai tử và sẽ đóng ngày 25/09/2028.'),
    },
    {
      heading: l('Face: limits', 'Khuôn mặt: giới hạn'),
      facts: [
        r('Identify or verify a face', 'Nhận dạng, xác minh khuôn mặt', 'Limited Access: apply first', 'Limited Access: phải đăng ký'),
        r('Guess emotion or gender', 'Đoán cảm xúc, giới tính', 'Retired by Microsoft', 'Microsoft đã ngừng'),
      ],
    },
    {
      heading: l('Create images', 'Tạo ảnh'),
      diagram: 'diffusion',
      facts: [
        r('Diffusion', 'Diffusion', 'Start from noise, clean it step by step to match the prompt', 'Bắt đầu từ nhiễu, khử dần cho khớp prompt'),
        r('Model in Foundry', 'Model trong Foundry', 'gpt-image-2. DALL-E 3 retired on March 4, 2026', 'gpt-image-2. DALL-E 3 đã ngừng ngày 04/03/2026'),
        r('Inpainting', 'Inpainting', 'Change part of an image', 'Sửa một phần của ảnh'),
        r('Video', 'Video', 'sora-2 (preview) makes short clips', 'sora-2 (preview) tạo clip ngắn'),
        r('Safety', 'An toàn', 'Content filters check prompts and images', 'Bộ lọc nội dung kiểm tra prompt và ảnh'),
      ],
    },
    {
      heading: l('Azure Vision or multimodal model?', 'Azure Vision hay model đa phương thức?'),
      facts: [
        r('Azure Vision', 'Azure Vision', 'Exact boxes and OCR for many images', 'Khung bao chính xác và OCR cho nhiều ảnh'),
        r('Multimodal model', 'Model đa phương thức', 'Free questions about an image', 'Hỏi tự do về một bức ảnh'),
      ],
    },
  ],
  keyPoints: [
    l('What is it? → classification', 'Là gì? → phân loại'),
    l('What and where? → object detection', 'Là gì và ở đâu? → phát hiện đối tượng'),
    l('Exact outline → segmentation', 'Đường viền chính xác → phân đoạn'),
    l('Read text in a photo → OCR', 'Đọc chữ trong ảnh → OCR'),
    l('Picture from text → image generation', 'Ảnh từ văn bản → tạo ảnh'),
  ],
  examTips: [
    l('Count items on a shelf → object detection', 'Đếm hàng trên kệ → phát hiện đối tượng'),
    l('"Write alt text" → image captioning', '"Viết alt text" → mô tả ảnh (caption)'),
  ],
  refs: [
    { title: 'What is Image Analysis?', url: 'https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/overview-image-analysis' },
    { title: 'Face service overview and Limited Access', url: 'https://learn.microsoft.com/en-us/azure/ai-services/face/overview-identity' },
    { title: 'How to use image generation models', url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/openai/how-to/dall-e' },
  ],
};
