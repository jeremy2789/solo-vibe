---
id: playbook/quiz-from-course-material
title: Bài kiểm tra ngắn từ tài liệu khóa học
summary: Ra một bài kiểm tra ngắn từ chính tài liệu khóa học của bạn, kèm đáp án ghi rõ mỗi câu trả lời lấy từ đâu.
domain: domain/teaching-and-training
role: Giáo viên, gia sư, người làm khóa học hoặc người đào tạo
task: Ra bài kiểm tra ngắn từ tài liệu khóa học của chúng tôi
ladder_level: 2
inputs:
  - Tài liệu khóa học mà bài kiểm tra bao quát, như ghi chú, trang trình chiếu hay một chương sách
  - Bao nhiêu câu hỏi, và loại câu nào, như trắc nghiệm hay trả lời ngắn
  - Độ tuổi hoặc trình độ của nhóm, và thời gian làm bài
tools_needed:
  - Một trợ lý được trường hoặc công ty bạn cho phép dùng, đọc được tệp tài liệu khóa học của bạn
time_saved: 40 phút cho mỗi bài kiểm tra
review: draft
last_reviewed: 2026-12-01
---
## When to use
Sau một bài học lớn, hoặc trước một buổi ôn tập. Đây là bậc 2 trên thang AI (giúp việc với tệp của
bạn): trợ lý đọc tệp tài liệu khóa học của bạn, nên mọi câu hỏi đều lấy từ những gì bạn đã dạy. Với
bài kiểm tra tính vào điểm cuối kỳ, hãy nhờ thêm một đồng nghiệp kiểm tra.

## Steps
1. Đọc tài liệu khóa học. Chỉ dùng những gì tài liệu nói, và không thêm thông tin bên ngoài.
2. Viết đúng số lượng và loại câu hỏi được yêu cầu. Trộn câu hỏi kiểm tra trí nhớ với câu hỏi bắt
   người học giải thích hay vận dụng một ý.
3. Với câu trắc nghiệm, viết một đáp án đúng và ba đáp án sai nghe có vẻ hợp lý. Không dùng "tất cả
   các ý trên" và không dùng câu chữ đánh đố.
4. Viết câu chữ dễ hiểu và hợp với độ tuổi hay trình độ của nhóm.
5. Với mỗi câu hỏi, ghi đáp án và chỗ lấy ra đáp án đó, như số trang hay số trang trình chiếu.
6. Nếu tài liệu không rõ hay có vẻ sai, hãy viết [CHECK: chỗ nào chưa rõ] thay vì đoán.

## Output format
Một tiêu đề có chủ đề, sau đó:

- "Bài kiểm tra": các câu hỏi đánh số, sẵn sàng phát cho người học, không kèm đáp án.
- "Đáp án": từng đáp án và nguồn của nó trong tài liệu. Với câu trả lời ngắn, nói một câu trả lời
  đầy đủ gồm những gì.
- "Kiểm tra trước khi dùng": mọi mục [CHECK].

## Review checklist
- Mọi đáp án đều đúng, và nguồn thật sự nói như vậy.
- Mỗi câu hỏi có một đáp án đúng rõ ràng.
- Các câu hỏi bao quát những mục tiêu chính, không chỉ chi tiết nhỏ.
- Câu chữ công bằng với mọi người học, kể cả người đọc bằng ngôn ngữ thứ hai.
- Mọi mục [CHECK] đều đã được giải quyết.

## Data rules
- Chỉ dùng trợ lý được trường hoặc công ty bạn cho phép dùng.
- Chỉ đưa tài liệu khóa học. Bài kiểm tra không cần tên, điểm hay bài làm cũ của người học.
- Kiểm tra xem bạn có được phép đưa tài liệu cho công cụ không. Một cuốn sách in có thể không cho
  phép.

## Tell your agent
"Hãy giúp tôi ra một bài kiểm tra ngắn từ tài liệu khóa học của tôi. Bạn viết nháp, còn tôi kiểm
tra mọi câu hỏi và đáp án.

Đầu tiên, hãy hỏi tôi ba thứ. Một: tài liệu khóa học mà bài kiểm tra bao quát, như ghi chú, trang
trình chiếu hay một chương sách. Hai: bao nhiêu câu hỏi, và loại câu nào. Ba: độ tuổi hoặc trình độ
của nhóm, và thời gian làm bài. Hãy chờ đến khi có đủ ba thứ này.

Trước khi tôi đưa bất cứ thứ gì, hãy nhắc tôi về quy tắc dữ liệu. Chỉ đưa tài liệu khóa học. Bài
kiểm tra không cần tên, điểm hay bài làm cũ của người học. Chỉ đưa tài liệu tôi được phép đưa.

Sau đó, chỉ dùng những gì tài liệu nói, và không thêm thông tin bên ngoài. Trộn câu hỏi kiểm tra trí
nhớ với câu hỏi bắt người học giải thích hay vận dụng một ý. Với câu trắc nghiệm, viết một đáp án
đúng và ba đáp án sai nghe có vẻ hợp lý. Không dùng tất cả các ý trên, và không dùng câu chữ đánh
đố. Viết câu chữ dễ hiểu và hợp với nhóm. Với mỗi câu hỏi, ghi đáp án và chỗ lấy ra đáp án đó, như
số trang hay số trang trình chiếu. Nếu tài liệu không rõ hay có vẻ sai, hãy viết [CHECK: chỗ nào
chưa rõ] thay vì đoán.

Viết một tiêu đề có chủ đề. Sau đó thêm phần Bài kiểm tra, gồm các câu hỏi đánh số và không kèm đáp
án. Rồi thêm phần Đáp án, gồm từng đáp án và nguồn của nó. Với câu trả lời ngắn, nói một câu trả lời
đầy đủ gồm những gì. Kết thúc bằng phần Kiểm tra trước khi dùng, liệt kê mọi mục [CHECK].

Cuối cùng, hãy nhắc tôi đối chiếu mọi đáp án với tài liệu. Mỗi câu hỏi cần một đáp án đúng rõ ràng.
Hãy nhắc tôi giải quyết mọi mục [CHECK] trước khi dùng bài kiểm tra."

## Last step: human check
Bạn chịu trách nhiệm về bài kiểm tra. Hãy đối chiếu mọi đáp án với tài liệu, sửa câu hỏi chưa rõ,
và quyết định bài này được tính điểm thế nào. Điểm số vẫn do bạn quyết định.
