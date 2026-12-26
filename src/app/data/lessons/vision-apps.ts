import { LessonBody, l, r } from '../../core/models';

export const LESSON: LessonBody = {
  plain: [
    l('To show a model a picture, attach it to the message, like in a chat app.', 'Muốn cho model xem ảnh, hãy đính kèm vào tin nhắn, như trong ứng dụng chat.'),
    l('To make a picture, describe it and the image model draws it.', 'Muốn tạo ảnh, hãy mô tả và model tạo ảnh sẽ vẽ.'),
  ],
  sections: [
    {
      heading: l('Which one to use', 'Nên dùng cái nào'),
      facts: [
        r('Ask about a photo', 'Hỏi về một bức ảnh', 'Multimodal model', 'Model đa phương thức'),
        r('Exact boxes, OCR at scale', 'Khung bao chính xác, OCR số lượng lớn', 'Azure Vision', 'Azure Vision'),
        r('Create artwork', 'Tạo hình minh hoạ', 'Image generation model', 'Model tạo ảnh'),
        r('Fields from a photo of a form', 'Lấy trường từ ảnh biểu mẫu', 'Content Understanding', 'Content Understanding'),
      ],
    },
    {
      heading: l('Image in a prompt', 'Ảnh trong prompt'),
      facts: [
        r('Model', 'Model', 'Must be multimodal, such as gpt-5-mini', 'Phải là đa phương thức, như gpt-5-mini'),
        r('content', 'content', 'A list of parts: text + image_url', 'Một danh sách: text + image_url'),
        r('image_url', 'image_url', 'A public URL or a base64 data URL', 'URL công khai hoặc data URL base64'),
        r('In the playground', 'Trong playground', 'Just attach the image', 'Chỉ cần đính kèm ảnh'),
      ],
      code: {
        lang: 'python',
        src: `response = client.chat.completions.create(
    model="gpt-5-mini",                       # deployment name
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
      heading: l('Create an image', 'Tạo ảnh'),
      illo: 'vision',
      facts: [
        r('Method', 'Hàm gọi', 'client.images.generate()', 'client.images.generate()'),
        r('Good prompt', 'Prompt tốt', 'Subject, style, lighting, composition', 'Chủ thể, phong cách, ánh sáng, bố cục'),
        r('size', 'size', 'Width x height, such as 1024x1024', 'Rộng x cao, như 1024x1024'),
        r('quality', 'quality', 'low, medium, high', 'low, medium, high'),
        r('n', 'n', 'How many images', 'Số lượng ảnh'),
        r('b64_json', 'b64_json', 'The result is base64 data, not a URL', 'Kết quả là dữ liệu base64, không phải URL'),
      ],
      code: {
        lang: 'python',
        src: `import base64

result = client.images.generate(
    model="gpt-image-2",          # deployment name
    prompt="A watercolor painting of Ha Long Bay at sunrise",
    size="1024x1024",
    quality="high",
    n=1,
)
with open("halong.png", "wb") as f:
    f.write(base64.b64decode(result.data[0].b64_json))`,
      },
    },
    {
      heading: l('Analyse with Azure Vision', 'Phân tích bằng Azure Vision'),
      facts: [
        r('Package', 'Package', 'azure-ai-vision-imageanalysis', 'azure-ai-vision-imageanalysis'),
        r('visual_features', 'visual_features', 'Choose what you want: CAPTION, TAGS, OBJECTS, READ', 'Chọn thứ cần lấy: CAPTION, TAGS, OBJECTS, READ'),
        r('confidence', 'confidence', 'How sure it is, 0 to 1', 'Độ chắc chắn, từ 0 đến 1'),
        r('bounding_box', 'bounding_box', 'Where the object is', 'Vị trí của đối tượng'),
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
      note: l('Image Analysis is deprecated and shuts down on September 25, 2028.', 'Image Analysis đã bị khai tử và sẽ đóng ngày 25/09/2028.'),
    },
  ],
  keyPoints: [
    l('Image in a prompt → image_url', 'Ảnh trong prompt → image_url'),
    l('Create an image → images.generate', 'Tạo ảnh → images.generate'),
    l('Image comes back as → base64 (b64_json)', 'Ảnh trả về dạng → base64 (b64_json)'),
    l('Caption, tags, objects, OCR → Azure Vision', 'Caption, tag, object, OCR → Azure Vision'),
  ],
  examTips: [
    l('A text-only model cannot read images → deploy a multimodal one', 'Model chỉ có văn bản không đọc được ảnh → triển khai model đa phương thức'),
    l('Content filters also check image prompts.', 'Bộ lọc nội dung cũng kiểm tra prompt tạo ảnh.'),
  ],
  refs: [
    { title: 'Use vision-enabled chat models', url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/openai/how-to/gpt-with-vision' },
    { title: 'How to use image generation models', url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/openai/how-to/dall-e' },
    { title: 'Quickstart: Image Analysis 4.0 (Python)', url: 'https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/quickstarts-sdk/image-analysis-client-library-40?pivots=programming-language-python' },
  ],
};
