# AI-901 Academy

Website học lý thuyết và luyện thi chứng chỉ **Microsoft AI-901: Azure AI Fundamentals**.
Song ngữ Tiếng Việt / English. Viết bằng Angular 22 (standalone components, signals, zoneless).

## Chạy dự án

```bash
npm install
npm start          # http://localhost:4200
npm run build      # bản production trong dist/ai901-academy
```

## Tính năng

| Trang | Nội dung |
|---|---|
| Tổng quan | Đếm ngược ngày thi, tiến độ, kế hoạch hôm nay, tỉ trọng đề thi |
| Lộ trình | Kế hoạch nước rút 21 ngày (~43 giờ), chọn ngày bắt đầu / ngày thi, đánh dấu hoàn thành |
| Bài học | 14 bài bám sát khung kỹ năng chính thức. Mỗi bài có phần "Hiểu đơn giản", sơ đồ động từng bước (13 sơ đồ), bảng, code mẫu và nguồn Microsoft Learn |
| Kiến trúc | 4 kiến trúc Azure thực tế có hoạt hình từng bước: chatbot RAG, agent CSKH, xử lý hoá đơn, phân tích cuộc gọi |
| Tóm tắt | Bảng tóm tắt, thẻ ghi nhớ lật được, bài tập "Chọn dịch vụ nào?" |
| Luyện thi | 186 câu hỏi song ngữ có giải thích; Nhanh 10 câu, theo bài, theo phần, ôn câu sai, thi thử 40 câu / 45 phút |

- Giao diện: Sáng, Tối, Ánh sáng đêm (tông ấm, ít ánh sáng xanh).
- Thanh tiến trình khi chuyển trang, thông báo xác nhận sau mỗi thao tác, màn hình chờ khi chấm bài.
- Mọi tiến độ được lưu trong `localStorage` của trình duyệt.
- Có thể mở trực tiếp với theme / ngôn ngữ: `?theme=night&lang=vi`.
- Phím tắt khi làm bài: `1`–`4` chọn đáp án, `←` `→` chuyển câu.

## Deploy

Mỗi lần push lên nhánh `main`, GitHub Actions ([.github/workflows/deploy.yml](.github/workflows/deploy.yml)) sẽ build và đưa website lên GitHub Pages:

https://tungns0804.github.io/azure-ai_901/

Lần đầu cần bật Pages một lần: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Cấu trúc

```
src/app/
  core/      models, i18n, theme, progress (localStorage), date helpers
  data/      ui-text, lessons-d1/d2, questions-d1/d2, roadmap, pick-table
  shared/    icon, illo (SVG minh hoạ có animation), prefs (ngôn ngữ + theme)
  pages/     home, roadmap, learn, lesson, summary, practice, quiz
```

Thêm câu hỏi: dùng hàm `q()` (khai báo trong `src/app/data/questions-d1.ts`), thêm vào các file `questions-*.ts`.
Thêm bài học: thêm một `Lesson` vào `lessons-d1.ts` hoặc `lessons-d2.ts`.

## Nguồn nội dung

Khung kỹ năng lấy từ study guide chính thức của Microsoft (skills measured as of April 15, 2026):
https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-901

Nội dung bài học đã được đối chiếu với tài liệu Microsoft Learn vào tháng 12/2026; mỗi bài có danh sách nguồn ở cuối.
Câu hỏi luyện tập do dự án tự biên soạn, không phải đề thi thật.
