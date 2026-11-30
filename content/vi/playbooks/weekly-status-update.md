---
id: playbook/weekly-status-update
title: Báo cáo tiến độ hằng tuần
summary: Biến ghi chú trong tuần thành báo cáo tiến độ ngắn, gồm việc đã xong, việc tiếp theo và việc đang bị kẹt.
domain: domain/operations-and-admin
role: Điều phối viên vận hành, trợ lý giám đốc, hoặc bất kỳ ai báo cáo công việc hằng tuần
task: Viết báo cáo tiến độ hằng tuần
ladder_level: 3
inputs:
  - Ghi chú của bạn trong tuần (việc đã xong, cuộc họp, vấn đề)
  - Báo cáo tuần trước, để cho thấy điều gì đã thay đổi
  - Ai đọc báo cáo, và họ muốn định dạng thế nào
tools_needed:
  - Một trợ lý chat được công ty bạn cho phép dùng
time_saved: 20 phút mỗi tuần
review: draft
last_reviewed: 2026-12-01
---
## When to use
Mỗi tuần một lần, gửi cho quản lý hoặc cả nhóm. Đây là bậc 3 trên thang AI (quy trình mẫu): tuần
nào nó cũng cùng một định dạng, nên hãy lưu nó thành một kỹ năng (skill). Đừng dùng cho việc đánh
giá công việc của một người, lương hay nhân sự. Những việc đó bạn tự viết.

## Steps
1. Đọc báo cáo tuần trước và định dạng người đọc muốn.
2. Đọc ghi chú. Xếp mỗi mục vào một nhóm: đã xong, tiếp theo, bị kẹt hay cần quyết định.
3. Xem lại các mục "tiếp theo" của tuần trước. Nói mục nào đã xong và mục nào bị trễ.
4. Viết mỗi mục trong một dòng, bắt đầu bằng một động từ. Nói kết quả trước, không nói công sức.
5. Với mỗi việc bị kẹt, nói điều gì sẽ gỡ được và ai có thể giúp.
6. Chỉ dùng những gì có trong ghi chú. Nếu thiếu ngày, con số hay kết quả, hãy viết
   [CHECK: thiếu gì].

## Output format
Một tiêu đề có ngày của tuần, sau đó:

- "Tóm lại": hai câu.
- "Đã xong": một danh sách.
- "Tuần tới": một danh sách.
- "Bị kẹt": từng việc bị kẹt, điều gì sẽ gỡ được, và ai có thể giúp.
- "Cần quyết định": những gì bạn cần người khác quyết định.
- "Kiểm tra trước khi gửi": mọi mục [CHECK].

Giữ cả báo cáo dưới 200 từ.

## Review checklist
- Mọi mục đều đúng sự thật, và không có gì bị nói là xong khi chưa xong.
- Ngày tháng và con số đều đúng.
- Phần bị kẹt viết công bằng và không đổ lỗi cho ai.
- Không có gì bí mật trong báo cáo gửi cho nhiều người.
- Mọi mục [CHECK] đều đã được giải quyết.

## Data rules
- Làm theo chính sách AI của công ty, và chỉ dùng công cụ được duyệt cho dữ liệu công ty.
- Không bao giờ dán mật khẩu, dữ liệu cá nhân của khách hàng, hợp đồng mật hay giá của nhà cung cấp.
- Bỏ thông tin cá nhân, lương và sức khỏe của nhân viên ra khỏi ghi chú trước khi dán.

## Tell your agent
"Hãy giúp tôi viết báo cáo tiến độ hằng tuần. Bạn viết nháp, còn tôi quyết định nội dung và tự gửi.

Đầu tiên, hãy hỏi tôi ba thứ: ghi chú của tôi trong tuần, báo cáo tuần trước, và ai đọc báo cáo
cùng định dạng họ muốn. Hãy chờ đến khi có đủ ba thứ này.

Trước khi tôi dán bất cứ thứ gì, hãy nhắc tôi về quy tắc dữ liệu. Làm theo chính sách AI của công
ty tôi. Không bao giờ dán mật khẩu, dữ liệu cá nhân của khách hàng, hợp đồng mật hay giá của nhà
cung cấp. Bỏ thông tin cá nhân, lương và sức khỏe của nhân viên ra khỏi ghi chú của tôi.

Sau đó, hãy xếp mỗi mục trong ghi chú vào một nhóm: đã xong, tiếp theo, bị kẹt hay cần quyết định.
Xem lại các mục tiếp theo của tuần trước, và nói mục nào đã xong, mục nào bị trễ. Viết mỗi mục
trong một dòng, bắt đầu bằng một động từ, và nói kết quả trước. Với mỗi việc bị kẹt, nói điều gì
sẽ gỡ được và ai có thể giúp, mà không đổ lỗi cho ai. Chỉ dùng những gì có trong ghi chú của tôi.
Nếu thiếu ngày, con số hay kết quả, hãy viết [CHECK: thiếu gì].

Viết một tiêu đề có ngày của tuần. Sau đó thêm phần Tóm lại, gồm hai câu. Rồi thêm các phần Đã
xong, Tuần tới, Bị kẹt và Cần quyết định. Kết thúc bằng phần Kiểm tra trước khi gửi, liệt kê mọi
mục [CHECK]. Giữ cả báo cáo dưới 200 từ.

Cuối cùng, hãy nhắc tôi kiểm tra mọi mục đều đúng sự thật, giải quyết mọi mục [CHECK], và tự duyệt
báo cáo trước khi gửi."

## Last step: human check
Bạn chịu trách nhiệm về báo cáo. Hãy kiểm tra từng mục có đúng sự thật không, sửa chỗ nào sai, và
tự gửi đi.
