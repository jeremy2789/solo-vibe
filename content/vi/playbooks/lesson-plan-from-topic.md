---
id: playbook/lesson-plan-from-topic
title: Giáo án từ một chủ đề
summary: Viết nháp giáo án từ một chủ đề, mục tiêu học tập và thời gian bạn có, để bạn chỉnh lại cho hợp.
domain: domain/teaching-and-training
role: Giáo viên, gia sư hoặc người đào tạo trong công ty
task: Viết nháp giáo án từ một chủ đề và mục tiêu học tập
ladder_level: 1
inputs:
  - Chủ đề, độ tuổi hoặc trình độ của nhóm, và độ dài buổi học
  - Một đến ba mục tiêu học tập cho buổi học
  - Những gì nhóm đã biết, và tài liệu hay giới hạn bạn có
tools_needed:
  - Một trợ lý chat được trường hoặc công ty bạn cho phép dùng
time_saved: 30 phút cho mỗi buổi học
review: draft
last_reviewed: 2026-12-01
---
## When to use
Khi bạn soạn một bài mới hoặc làm mới một bài cũ. Đây là bậc 1 trên thang AI (hỏi): bạn tả lớp học
một cách chung chung, và trợ lý viết nháp giáo án. Bạn hiểu người học của mình, nên bạn chỉnh lại
cho hợp. Đừng dùng nó để lên kế hoạch hỗ trợ riêng cho một người học, như kế hoạch chăm sóc hay kế
hoạch hỗ trợ học tập.

## Steps
1. Đọc chủ đề, trình độ của nhóm, độ dài buổi học và các mục tiêu.
2. Chia thời gian thành các phần: phần mở đầu gây chú ý, phần giảng, phần luyện tập và một phần
   kiểm tra ngắn ở cuối.
3. Với mỗi phần, nói giáo viên làm gì, người học làm gì và mất bao nhiêu phút. Tổng số phút phải
   bằng độ dài buổi học.
4. Gắn mỗi hoạt động với một mục tiêu. Bỏ hoạt động nào không phục vụ mục tiêu nào.
5. Thêm một cách giúp người học cần hỗ trợ thêm, và một cách thử thách người làm xong sớm.
6. Liệt kê tài liệu cần có. Chỉ dùng thông tin bạn chắc chắn. Nếu cần kiểm tra lại một thông tin,
   hãy viết [CHECK: cần kiểm tra gì].

## Output format
Một tiêu đề có chủ đề và độ dài buổi học, sau đó:

- "Mục tiêu": các mục tiêu, giữ nguyên như được đưa.
- "Kế hoạch": một bảng gồm thời gian, hoạt động, giáo viên làm gì, người học làm gì và mục tiêu.
- "Hỗ trợ và thử thách": mỗi thứ một ý.
- "Tài liệu": một danh sách ngắn.
- "Kiểm tra cuối giờ": hai hoặc ba câu hỏi nhanh cho cuối buổi học.
- "Kiểm tra trước khi dạy": mọi mục [CHECK].

Giữ dưới 400 từ.

## Review checklist
- Thông tin trong giáo án đúng với môn học và khóa học của bạn.
- Tổng số phút khớp và vừa với buổi học thật của bạn.
- Các hoạt động hợp với độ tuổi, nhu cầu của người học và phòng học bạn có.
- Mọi mục [CHECK] đều đã được giải quyết.

## Data rules
- Chỉ dùng trợ lý được trường hoặc công ty bạn cho phép dùng.
- Tả nhóm một cách chung chung, như "một lớp 25 em mười tuổi".
- Không bao giờ dán tên, điểm, thông tin sức khỏe hay gia đình của người học, hay ghi chú về một
  người học.

## Tell your agent
"Hãy giúp tôi viết nháp một giáo án. Bạn viết nháp, còn tôi chỉnh cho hợp với người học và tự dạy.

Đầu tiên, hãy hỏi tôi ba thứ. Một: chủ đề, độ tuổi hoặc trình độ của nhóm, và độ dài buổi học. Hai:
một đến ba mục tiêu học tập. Ba: những gì nhóm đã biết, và tài liệu hay giới hạn tôi có. Hãy chờ
đến khi có đủ ba thứ này.

Trước khi tôi dán bất cứ thứ gì, hãy nhắc tôi về quy tắc dữ liệu. Chỉ tả nhóm một cách chung chung.
Không bao giờ dán tên, điểm, thông tin sức khỏe hay gia đình của người học, hay ghi chú về một người
học.

Sau đó, hãy chia thời gian thành phần mở đầu gây chú ý, phần giảng, phần luyện tập và một phần kiểm
tra ngắn ở cuối. Với mỗi phần, nói giáo viên làm gì, người học làm gì và mất bao nhiêu phút. Tổng số
phút phải bằng độ dài buổi học. Gắn mỗi hoạt động với một mục tiêu, và bỏ hoạt động nào không phục
vụ mục tiêu nào. Thêm một cách giúp người học cần hỗ trợ, và một cách thử thách người làm xong sớm.
Chỉ dùng thông tin bạn chắc chắn. Nếu cần kiểm tra lại một thông tin, hãy viết [CHECK: cần kiểm tra
gì].

Viết một tiêu đề có chủ đề và độ dài buổi học. Sau đó thêm các phần Mục tiêu, Kế hoạch, Hỗ trợ và
thử thách, Tài liệu và Kiểm tra cuối giờ. Kế hoạch là một bảng gồm thời gian, hoạt động, giáo viên,
người học và mục tiêu. Kết thúc bằng phần Kiểm tra trước khi dạy, liệt kê mọi mục [CHECK]. Giữ dưới
400 từ.

Cuối cùng, hãy nhắc tôi đối chiếu mọi thông tin với khóa học và chỉnh giáo án cho hợp với người học
của tôi. Hãy nhắc tôi giải quyết mọi mục [CHECK] trước khi dạy."

## Last step: human check
Bạn chịu trách nhiệm về buổi học. Hãy kiểm tra thông tin, chỉnh giáo án cho hợp với người học, và
sửa chỗ nào chưa vừa. Chuyện gì diễn ra trong lớp vẫn do bạn quyết định.
