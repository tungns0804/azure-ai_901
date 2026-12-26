import { LessonBody, l, r } from '../../core/models';

export const LESSON: LessonBody = {
  plain: [
    l('Every Foundry Tool works the same way: create a client, call one method, read the result.', 'Mọi Foundry Tool đều dùng giống nhau: tạo client, gọi một hàm, đọc kết quả.'),
    l('An audio model can listen to you directly, with no transcription step.', 'Model âm thanh nghe trực tiếp giọng của bạn, không cần bước phiên âm.'),
  ],
  sections: [
    {
      heading: l('Text: Azure Language', 'Văn bản: Azure Language'),
      facts: [
        r('Package', 'Package', 'azure-ai-textanalytics', 'azure-ai-textanalytics'),
        r('Client', 'Client', 'TextAnalyticsClient(endpoint, credential)', 'TextAnalyticsClient(endpoint, credential)'),
        r('Send', 'Gửi', 'A list of documents', 'Một danh sách tài liệu'),
        r('Get', 'Nhận', 'One result per document', 'Mỗi tài liệu một kết quả'),
        r('detect_language', 'detect_language', 'Language name, code and score', 'Tên ngôn ngữ, mã và điểm tin cậy'),
        r('recognize_pii_entities', 'recognize_pii_entities', 'Personal data and the redacted text', 'Dữ liệu cá nhân và văn bản đã che'),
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
    print(e.text, e.category)

print(client.detect_language(reviews)[0].primary_language.name)
print(client.recognize_pii_entities(["Call Maria: 020 7946 0958"])[0].redacted_text)`,
      },
    },
    {
      heading: l('Text: a chat model', 'Văn bản: dùng model chat'),
      illo: 'text',
      facts: [
        r('How', 'Cách làm', 'Ask in the prompt, request JSON output', 'Yêu cầu trong prompt, xin đầu ra JSON'),
        r('Choose a chat model', 'Chọn model chat', 'For flexible or unusual tasks', 'Khi việc linh hoạt hoặc khác thường'),
        r('Choose Azure Language', 'Chọn Azure Language', 'For standard tasks with stable output', 'Khi việc chuẩn, cần kết quả ổn định'),
      ],
    },
    {
      heading: l('Spoken prompt to an audio model', 'Prompt bằng giọng nói tới model âm thanh'),
      facts: [
        r('Model', 'Model', 'gpt-audio or gpt-audio-mini', 'gpt-audio hoặc gpt-audio-mini'),
        r('Message part', 'Phần tin nhắn', 'type input_audio, audio in base64', 'type input_audio, âm thanh dạng base64'),
        r('Answer', 'Trả lời', 'Text, or text + audio', 'Chữ, hoặc chữ + giọng nói'),
      ],
      code: {
        lang: 'python',
        src: `import base64
audio_b64 = base64.b64encode(open("question.wav", "rb").read()).decode()

response = client.chat.completions.create(
    model="gpt-audio-mini",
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
      heading: l('Speech: Azure Speech', 'Giọng nói: Azure Speech'),
      facts: [
        r('Package', 'Package', 'azure-cognitiveservices-speech', 'azure-cognitiveservices-speech'),
        r('SpeechConfig', 'SpeechConfig', 'Key, endpoint, language, voice', 'Khoá, endpoint, ngôn ngữ, giọng đọc'),
        r('SpeechRecognizer', 'SpeechRecognizer', 'Speech to text', 'Giọng nói thành chữ'),
        r('SpeechSynthesizer', 'SpeechSynthesizer', 'Text to speech', 'Chữ thành giọng nói'),
        r('AudioConfig', 'AudioConfig', 'Microphone, speaker or file', 'Micro, loa hoặc file'),
      ],
      code: {
        lang: 'python',
        src: `import azure.cognitiveservices.speech as speechsdk

speech_config = speechsdk.SpeechConfig(subscription=KEY, endpoint=ENDPOINT)
speech_config.speech_recognition_language = "en-US"

# Speech to text from the microphone
recognizer = speechsdk.SpeechRecognizer(speech_config=speech_config)
result = recognizer.recognize_once_async().get()
print("You said:", result.text)

# Text to speech to the speaker
speech_config.speech_synthesis_voice_name = "en-US-AvaMultilingualNeural"
synthesizer = speechsdk.SpeechSynthesizer(speech_config=speech_config)
synthesizer.speak_text_async("Your order has shipped.").get()`,
      },
    },
    {
      heading: l('Control the voice: SSML', 'Điều khiển giọng đọc: SSML'),
      facts: [
        r('<voice>', '<voice>', 'Which voice', 'Giọng nào'),
        r('<break>', '<break>', 'A pause', 'Ngắt nghỉ'),
        r('<prosody>', '<prosody>', 'Speed, pitch, volume', 'Tốc độ, cao độ, âm lượng'),
        r('Method', 'Hàm gọi', 'speak_ssml_async()', 'speak_ssml_async()'),
      ],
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
      },
    },
    {
      heading: l('Try it without code', 'Thử không cần code'),
      facts: [
        r('Where', 'Ở đâu', 'Foundry portal: Build, Models, AI services tab', 'Foundry portal: Build, Models, tab AI services'),
        r('Speech playground', 'Speech playground', 'Speech to text, text to speech', 'Giọng nói thành chữ, chữ thành giọng nói'),
        r('Voice gallery', 'Voice gallery', 'Listen to the neural voices', 'Nghe thử các giọng neural'),
        r('Language playground', 'Language playground', 'Test language and PII detection', 'Thử nhận diện ngôn ngữ và PII'),
      ],
    },
  ],
  keyPoints: [
    l('Sentiment, key phrases, entities → TextAnalyticsClient', 'Cảm xúc, cụm từ khoá, thực thể → TextAnalyticsClient'),
    l('Spoken prompt → input_audio', 'Prompt bằng giọng nói → input_audio'),
    l('Speech to text → SpeechRecognizer', 'Giọng nói thành chữ → SpeechRecognizer'),
    l('Text to speech → SpeechSynthesizer', 'Chữ thành giọng nói → SpeechSynthesizer'),
    l('Pauses and speed → SSML', 'Ngắt nghỉ và tốc độ → SSML'),
  ],
  examTips: [
    l('Choose the voice → speech_synthesis_voice_name', 'Chọn giọng đọc → speech_synthesis_voice_name'),
    l('recognize_once hears one utterance. Long audio needs continuous recognition.', 'recognize_once chỉ nghe một câu. Audio dài cần continuous recognition.'),
  ],
  refs: [
    { title: 'What is Azure Language?', url: 'https://learn.microsoft.com/en-us/azure/ai-services/language-service/overview' },
    { title: 'Quickstart: Recognize speech to text (Python)', url: 'https://learn.microsoft.com/en-us/azure/ai-services/speech-service/get-started-speech-to-text?pivots=programming-language-python' },
    { title: 'How to synthesize speech from text', url: 'https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-speech-synthesis' },
    { title: 'Quickstart: Audio generation with chat completions', url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/openai/audio-completions-quickstart' },
  ],
};
