import { LessonBody, l, r } from '../../core/models';

export const LESSON: LessonBody = {
  plain: [
    l('Recognition is a typist who writes what they hear.', 'Nhận dạng là người đánh máy ghi lại điều nghe được.'),
    l('Synthesis is a narrator who reads your text. SSML is the director telling them how.', 'Tổng hợp là người đọc văn bản của bạn. SSML là đạo diễn dặn cách đọc.'),
  ],
  sections: [
    {
      heading: l('Speech to text (recognition)', 'Giọng nói thành chữ (nhận dạng)'),
      diagram: 'speech-pipeline',
      facts: [
        r('Real-time', 'Thời gian thực', 'Live captions, voice commands', 'Phụ đề trực tiếp, lệnh giọng nói'),
        r('Fast transcription', 'Fast transcription', 'One recorded file, quick result', 'Một file ghi âm, có kết quả nhanh'),
        r('Batch', 'Batch', 'Many recorded files', 'Nhiều file ghi âm'),
        r('Diarization', 'Diarization', 'Who spoke when', 'Ai nói lúc nào'),
        r('Custom speech', 'Custom speech', 'Better with special words or noise', 'Tốt hơn với từ chuyên ngành hoặc nơi ồn'),
      ],
    },
    {
      heading: l('How recognition works', 'Nhận dạng hoạt động thế nào'),
      facts: [
        r('Acoustic model', 'Acoustic model', 'Audio → sounds (phonemes)', 'Âm thanh → âm vị'),
        r('Language model', 'Language model', 'Sounds → likely words', 'Âm vị → từ có khả năng nhất'),
      ],
    },
    {
      heading: l('Text to speech (synthesis)', 'Chữ thành giọng nói (tổng hợp)'),
      illo: 'speech',
      facts: [
        r('Neural voice', 'Giọng neural', 'Sounds like a real person', 'Nghe như người thật'),
        r('Voice name', 'Tên giọng', 'Example: en-US-AvaMultilingualNeural', 'Ví dụ: en-US-AvaMultilingualNeural'),
        r('SSML', 'SSML', 'Controls speed, pitch, pauses, pronunciation', 'Điều khiển tốc độ, cao độ, ngắt nghỉ, phát âm'),
        r('Custom voice', 'Custom voice', 'A voice for your brand. Limited Access: apply first', 'Giọng riêng cho thương hiệu. Limited Access: phải đăng ký'),
      ],
    },
    {
      heading: l('Other features', 'Tính năng khác'),
      facts: [
        r('Speech translation', 'Dịch giọng nói', 'Speak one language, get another', 'Nói một tiếng, nhận tiếng khác'),
        r('Language identification', 'Nhận diện ngôn ngữ', 'Which language is spoken', 'Đang nói tiếng gì'),
        r('Pronunciation assessment', 'Đánh giá phát âm', 'Scores a learner', 'Chấm điểm người học'),
        r('Keyword recognition', 'Nhận dạng từ khoá', 'Wake word, such as "Hey Contoso"', 'Từ đánh thức, như "Hey Contoso"'),
        r('Voice Live API', 'Voice Live API', 'Fast voice-to-voice for agents', 'Hội thoại giọng nói độ trễ thấp cho agent'),
      ],
    },
    {
      heading: l('Speech with generative models', 'Giọng nói với model tạo sinh'),
      facts: [
        r('Audio model', 'Model âm thanh', 'Understands a spoken prompt directly', 'Hiểu trực tiếp prompt bằng giọng nói'),
        r('Realtime model', 'Model realtime', 'Listens and answers by voice: gpt-realtime', 'Nghe và trả lời bằng giọng: gpt-realtime'),
        r('Transcription model', 'Model phiên âm', 'Speech to text only: whisper', 'Chỉ chuyển giọng nói thành chữ: whisper'),
      ],
    },
  ],
  keyPoints: [
    l('Speech to text → recognition', 'Giọng nói thành chữ → nhận dạng'),
    l('Text to speech → synthesis', 'Chữ thành giọng nói → tổng hợp'),
    l('How the voice sounds → SSML', 'Cách giọng đọc → SSML'),
    l('Who said what → diarization', 'Ai nói gì → diarization'),
    l('Jargon is misheard → custom speech', 'Nghe sai thuật ngữ → custom speech'),
  ],
  examTips: [
    l('"Read aloud" is synthesis. "Create subtitles" is recognition.', '"Đọc to" là tổng hợp. "Tạo phụ đề" là nhận dạng.'),
    l('Translate live speech → Azure Speech, not Translator', 'Dịch lời nói trực tiếp → Azure Speech, không phải Translator'),
  ],
  refs: [
    { title: 'What is Azure Speech?', url: 'https://learn.microsoft.com/en-us/azure/ai-services/speech-service/overview' },
    { title: 'Text to speech overview', url: 'https://learn.microsoft.com/en-us/azure/ai-services/speech-service/text-to-speech' },
    { title: 'Speech Synthesis Markup Language (SSML)', url: 'https://learn.microsoft.com/en-us/azure/ai-services/speech-service/speech-synthesis-markup' },
    { title: 'Voice Live API overview', url: 'https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live' },
  ],
};
