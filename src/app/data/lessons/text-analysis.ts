import { LessonBody, l, r } from '../../core/models';

export const LESSON: LessonBody = {
  plain: [
    l('Picture an assistant who reads thousands of reviews for you.', 'Hãy hình dung một trợ lý đọc hộ bạn hàng nghìn review.'),
    l('Each question you ask them is one technique: which language, which topics, who is named, happy or not.', 'Mỗi câu bạn hỏi họ là một kỹ thuật: tiếng gì, chủ đề nào, nhắc đến ai, hài lòng hay không.'),
  ],
  sections: [
    {
      heading: l('The core techniques', 'Các kỹ thuật cốt lõi'),
      terms: [
        r('Language detection', 'Nhận diện ngôn ngữ', 'Which language is it?', 'Văn bản viết bằng tiếng gì?'),
        r('Key phrase extraction', 'Trích cụm từ khoá', 'What are the main points?', 'Các ý chính là gì?'),
        r('Entity recognition (NER)', 'Nhận diện thực thể (NER)', 'Which people, places, dates, amounts?', 'Có người, nơi chốn, ngày, số tiền nào?'),
        r('Entity linking', 'Liên kết thực thể', 'Which one exactly? Links to Wikipedia', 'Chính xác là cái nào? Liên kết tới Wikipedia'),
        r('PII detection', 'Phát hiện PII', 'Finds and hides personal data', 'Tìm và che dữ liệu cá nhân'),
        r('Sentiment analysis', 'Phân tích cảm xúc', 'Positive, negative, neutral or mixed, with scores from 0 to 1', 'Tích cực, tiêu cực, trung tính hoặc mixed, kèm điểm từ 0 đến 1'),
        r('Opinion mining', 'Khai phá ý kiến', 'Sentiment about one aspect, such as "the staff"', 'Cảm xúc về một khía cạnh, như "nhân viên"'),
        r('Summarization', 'Tóm tắt', 'Makes a long text short', 'Rút gọn văn bản dài'),
      ],
    },
    {
      heading: l('One sentence, four techniques', 'Một câu, bốn kỹ thuật'),
      diagram: 'text-pipeline',
      quote: l('"The Hanoi hotel was clean but the staff were rude."', '"Khách sạn ở Hà Nội sạch nhưng nhân viên thô lỗ."'),
      facts: [
        r('Sentiment', 'Cảm xúc', 'mixed', 'mixed (lẫn lộn)'),
        r('Key phrases', 'Cụm từ khoá', 'hotel, staff', 'khách sạn, nhân viên'),
        r('Entities', 'Thực thể', 'Hanoi = location', 'Hà Nội = địa điểm'),
        r('Opinion mining', 'Khai phá ý kiến', 'hotel: positive, staff: negative', 'khách sạn: tích cực, nhân viên: tiêu cực'),
      ],
    },
    {
      heading: l('Two kinds of summary', 'Hai kiểu tóm tắt'),
      facts: [
        r('Extractive', 'Extractive', 'Copies the most important sentences', 'Chép lại các câu quan trọng nhất'),
        r('Abstractive', 'Abstractive', 'Writes new sentences', 'Viết câu mới'),
      ],
    },
    {
      heading: l('Other language features', 'Các tính năng ngôn ngữ khác'),
      illo: 'text',
      facts: [
        r('CLU', 'CLU', 'Finds the intent of a user command', 'Tìm ý định trong câu lệnh của người dùng'),
        r('Question answering', 'Question answering', 'Answers from your FAQ', 'Trả lời từ bộ FAQ của bạn'),
        r('Custom text classification', 'Custom text classification', 'Sorts text into your own groups', 'Phân loại văn bản vào nhóm của bạn'),
        r('Translation', 'Dịch thuật', 'A separate service: Azure Translator', 'Dịch vụ riêng: Azure Translator'),
      ],
    },
    {
      heading: l('What is current, what is legacy', 'Cái nào còn mới, cái nào đã cũ'),
      facts: [
        r('Recommended', 'Khuyến nghị', 'PII, language detection, NER, health text analytics', 'PII, nhận diện ngôn ngữ, NER, health text analytics'),
        r('Legacy', 'Legacy (cũ)', 'Sentiment, key phrases, summarization, CLU, question answering, custom classification: retire March 31, 2029', 'Cảm xúc, cụm từ khoá, tóm tắt, CLU, question answering, custom classification: ngừng 31/03/2029'),
        r('Entity linking', 'Liên kết thực thể', 'Also legacy: retires September 1, 2028', 'Cũng là legacy: ngừng 01/09/2028'),
        r('For new apps', 'Cho ứng dụng mới', 'Microsoft suggests generative models in Foundry', 'Microsoft gợi ý dùng model tạo sinh trong Foundry'),
      ],
      note: l('The exam still tests these techniques.', 'Đề thi vẫn hỏi các kỹ thuật này.'),
    },
    {
      heading: l('Classic NLP words', 'Từ NLP cổ điển'),
      facts: [
        r('Tokenization', 'Tokenization', 'Split text into words or tokens', 'Tách văn bản thành từ hoặc token'),
        r('Stop words', 'Stop words', 'Common words that are removed, such as "the"', 'Từ phổ biến bị loại bỏ, như "the"'),
        r('TF-IDF', 'TF-IDF', 'Often in this document, rare in others = important', 'Nhiều ở tài liệu này, hiếm ở tài liệu khác = quan trọng'),
      ],
    },
  ],
  keyPoints: [
    l('Main topics → key phrase extraction', 'Chủ đề chính → trích cụm từ khoá'),
    l('People, places, dates → entity recognition', 'Người, nơi chốn, ngày → nhận diện thực thể'),
    l('Hide phone numbers → PII detection', 'Che số điện thoại → phát hiện PII'),
    l('Happy or not → sentiment analysis', 'Hài lòng hay không → phân tích cảm xúc'),
    l('Shorten a text → summarization', 'Rút gọn văn bản → tóm tắt'),
    l('Intent of a command → CLU', 'Ý định của câu lệnh → CLU'),
  ],
  examTips: [
    l('Sentiment returns a label and scores, not stars.', 'Phân tích cảm xúc trả về nhãn và điểm, không phải số sao.'),
    l('Translate text → Azure Translator, not Azure Language', 'Dịch văn bản → Azure Translator, không phải Azure Language'),
  ],
  refs: [
    { title: 'What is Azure Language?', url: 'https://learn.microsoft.com/en-us/azure/ai-services/language-service/overview' },
    { title: 'Sentiment analysis and opinion mining', url: 'https://learn.microsoft.com/en-us/azure/ai-services/language-service/sentiment-opinion-mining/overview' },
    { title: 'Summarization overview', url: 'https://learn.microsoft.com/en-us/azure/ai-services/language-service/summarization/overview' },
  ],
};
