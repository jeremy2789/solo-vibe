---
id: playbook/month-end-commentary
title: Ghi chú giải thích số liệu cuối tháng
summary: Giải thích số liệu của tháng bằng lời dễ hiểu, nói rõ cái gì thay đổi so với ngân sách và tháng trước, và vì sao nếu có căn cứ.
domain: domain/finance-and-accounting
role: Quản lý tài chính, nhân viên ghi sổ kế toán hoặc chủ doanh nghiệp tự làm sổ sách
task: Viết ghi chú giải thích số liệu cuối tháng
ladder_level: 3
inputs:
  - Tổng thu, tổng chi và tiền mặt của tháng này, kèm ngân sách và số của tháng trước bên cạnh
  - Ghi chú của bạn về các lý do đã biết, như một đơn hàng lớn hay một hóa đơn chỉ có một lần
  - Ai đọc ghi chú và họ cần trình bày theo khuôn nào
tools_needed:
  - Một trợ lý chat được công ty bạn cho phép dùng
time_saved: 1 giờ mỗi tháng
review: draft
last_reviewed: 2026-12-01
---
## When to use
Sau khi đã khóa sổ của tháng. Đây là bậc 3 trên thang AI (quy trình mẫu): tháng nào cũng cùng một
khuôn, nên hãy lưu nó thành một kỹ năng (skill). Trợ lý chỉ giải thích. Nó không quyết định ngân
sách, cắt giảm hay lương. Đừng dùng cho việc thuế hay kiểm toán. Hãy hỏi kế toán của bạn.

## Steps
1. Đọc các con số, ghi chú của bạn và khuôn trình bày người đọc cần.
2. Tính mức thay đổi của từng dòng so với ngân sách và tháng trước, bằng tiền và bằng phần trăm.
   Ghi rõ phép tính.
3. Chọn từ ba đến năm thay đổi lớn nhất. Bỏ qua các thay đổi nhỏ.
4. Chỉ nêu lý do nếu ghi chú của bạn có lý do. Nếu không, hãy viết [CHECK: chưa rõ lý do].
5. Tách riêng các khoản chỉ có một lần khỏi xu hướng bình thường.
6. Nói điều cần theo dõi tháng sau, chỉ dựa trên các con số và ghi chú.

## Output format
Một tiêu đề có tên tháng, sau đó:

- "Tóm lại": ba câu về thu, chi và tiền mặt.
- "Thay đổi lớn nhất": từng dòng, mức thay đổi bằng tiền và phần trăm, và lý do hoặc [CHECK].
- "Khoản một lần": các khoản sẽ không lặp lại.
- "Theo dõi tháng sau": tối đa ba điểm.
- "Phép tính": cách tính từng mức thay đổi.
- "Kiểm tra trước khi gửi": mọi mục [CHECK].

Giữ phần chữ dưới 300 từ, không tính phần phép tính.

## Review checklist
- Mọi con số khớp với sổ sách của bạn.
- Các phép tính đều đúng. Tự tính lại hai phép bằng tay.
- Mọi lý do đều dựa trên sự thật, không dựa trên phỏng đoán.
- Không có gì đọc lên giống một quyết định về ngân sách, cắt giảm hay lương.
- Mọi mục [CHECK] đều đã được giải quyết.

## Data rules
- Chỉ dùng trợ lý được công ty bạn cho phép dùng với dữ liệu tài chính.
- Dán các con số tổng, không dán cả sổ cái (bản ghi từng dòng giao dịch) có ghi tên người.
- Không bao giờ dán số tài khoản ngân hàng hay số thẻ, mật khẩu, mã số thuế hay lương của nhân viên
  có ghi tên.

## Tell your agent
"Hãy giúp tôi viết ghi chú giải thích số liệu của tháng này. Bạn viết nháp, còn tôi kiểm tra mọi
con số và quyết định cần làm gì với chúng.

Đầu tiên, hãy hỏi tôi ba thứ. Một: tổng thu, tổng chi và tiền mặt của tháng này, kèm ngân sách và
số của tháng trước bên cạnh. Hai: ghi chú của tôi về các lý do đã biết, như một đơn hàng lớn hay
một hóa đơn chỉ có một lần. Ba: ai đọc ghi chú và họ cần trình bày theo khuôn nào. Hãy chờ đến khi
có đủ ba thứ này.

Trước khi tôi dán bất cứ thứ gì, hãy nhắc tôi về quy tắc dữ liệu. Dán các con số tổng, không dán
cả sổ cái có ghi tên người. Không bao giờ dán số tài khoản ngân hàng hay số thẻ, mật khẩu, mã số
thuế hay lương của nhân viên có ghi tên.

Sau đó, hãy tính mức thay đổi của từng dòng so với ngân sách và tháng trước, bằng tiền và bằng
phần trăm, và ghi rõ phép tính. Chọn từ ba đến năm thay đổi lớn nhất. Chỉ nêu lý do nếu ghi chú
của tôi có lý do. Nếu không, hãy viết [CHECK: chưa rõ lý do]. Tách riêng các khoản chỉ có một lần
khỏi xu hướng bình thường. Nói điều cần theo dõi tháng sau, chỉ dựa trên các con số và ghi chú.
Đừng đề xuất cắt giảm, thay đổi lương hay quyết định về ngân sách. Câu hỏi về thuế và kiểm toán
thì hỏi kế toán của tôi.

Viết một tiêu đề có tên tháng. Sau đó thêm phần Tóm lại, gồm ba câu về thu, chi và tiền mặt. Rồi
thêm các phần Thay đổi lớn nhất, Khoản một lần, Theo dõi tháng sau và Phép tính. Kết thúc bằng phần
Kiểm tra trước khi gửi, liệt kê mọi mục [CHECK]. Giữ phần chữ dưới 300 từ, không tính phần phép
tính.

Cuối cùng, hãy nhắc tôi đối chiếu mọi con số với sổ sách của chúng tôi, tự tính lại hai phép bằng
tay, và giải quyết mọi mục [CHECK]. Sau đó tôi tự gửi đi."

## Last step: human check
Bạn chịu trách nhiệm về ghi chú này. Hãy đối chiếu mọi con số với sổ sách, sửa chỗ nào sai, và tự
gửi đi. Mọi quyết định về tiền vẫn do bạn đưa ra.
