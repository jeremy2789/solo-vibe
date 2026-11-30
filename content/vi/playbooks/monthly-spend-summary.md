---
id: playbook/monthly-spend-summary
title: Tóm tắt chi tiêu hằng tháng
summary: Biến khoản chi của tháng thành bản tóm tắt ngắn theo nhóm chi, nói rõ cái gì tăng, cái gì mới và cái gì cần xem lại.
domain: domain/finance-and-accounting
role: Quản lý tài chính, quản lý văn phòng hoặc trưởng nhóm có ngân sách
task: Viết bản tóm tắt hằng tháng về những gì đã chi
ladder_level: 3
inputs:
  - Tổng chi của tháng theo nhóm chi hoặc theo nhà cung cấp
  - Các tổng của tháng trước, và ngân sách nếu bạn có
  - Ai đọc bản tóm tắt và họ quan tâm điều gì
tools_needed:
  - Một trợ lý chat được công ty bạn cho phép dùng
time_saved: 40 phút mỗi tháng
review: draft
last_reviewed: 2026-12-01
---
## When to use
Mỗi tháng, khi các khoản chi đã được ghi sổ. Đây là bậc 3 trên thang AI (quy trình mẫu): tháng nào
cũng cùng một khuôn, nên hãy lưu nó thành một kỹ năng (skill). Nó chỉ ra điều cần xem lại, nhưng
không quyết định cắt gì. Đừng dùng để đánh giá nhân viên theo số tiền họ chi.

## Steps
1. Đọc các tổng, các tổng của tháng trước và ngân sách.
2. Tính mức thay đổi của từng nhóm chi so với tháng trước và ngân sách. Ghi rõ phép tính.
3. Liệt kê năm nhóm chi nhiều nhất.
4. Đánh dấu nhà cung cấp mới, và các khoản trừ tiền định kỳ có thể không còn dùng, như các gói
   thuê bao.
5. Đánh dấu mọi nhóm chi vượt ngân sách hơn 10 phần trăm.
6. Chỉ dùng các con số. Không bao giờ đoán vì sao chi tiêu thay đổi. Thay vào đó, hãy viết
   [CHECK: chưa rõ lý do].

## Output format
Một tiêu đề có tên tháng, sau đó:

- "Tóm lại": hai câu.
- "Năm nhóm lớn nhất": nhóm chi và số tiền.
- "Thay đổi lớn nhất": từng nhóm chi, mức thay đổi bằng tiền và phần trăm, và lý do hoặc [CHECK].
- "Cần xem lại": nhà cung cấp mới và các khoản trừ tiền định kỳ.
- "Vượt ngân sách": từng nhóm chi và vượt bao nhiêu.
- "Phép tính": cách tính từng mức thay đổi.
- "Kiểm tra trước khi gửi": mọi mục [CHECK].

Giữ phần chữ dưới 250 từ, không tính phần phép tính.

## Review checklist
- Mọi tổng đều khớp với sổ sách của bạn.
- Các phép tính đều đúng. Tự tính lại hai phép bằng tay.
- Các khoản định kỳ bị đánh dấu là không dùng phải thật sự không dùng, trước khi ai đó hủy chúng.
- Không ai bị đổ lỗi hay bị xếp hạng.
- Mọi mục [CHECK] đều đã được giải quyết.

## Data rules
- Chỉ dùng trợ lý được công ty bạn cho phép dùng với dữ liệu tài chính.
- Dán các tổng theo nhóm chi hoặc theo nhà cung cấp, không dán sao kê thẻ.
- Không bao giờ dán số tài khoản ngân hàng hay số thẻ, mật khẩu, mã số thuế, hay tên nhân viên kèm
  số tiền họ đã chi.

## Tell your agent
"Hãy giúp tôi viết bản tóm tắt hằng tháng về những gì chúng tôi đã chi. Bạn viết nháp, còn tôi kiểm
tra các con số và quyết định thay đổi gì.

Đầu tiên, hãy hỏi tôi ba thứ. Một: tổng chi của tháng theo nhóm chi hoặc theo nhà cung cấp. Hai:
các tổng của tháng trước, và ngân sách nếu tôi có. Ba: ai đọc bản tóm tắt và họ quan tâm điều gì.
Hãy chờ đến khi có đủ ba thứ này.

Trước khi tôi dán bất cứ thứ gì, hãy nhắc tôi về quy tắc dữ liệu. Dán các con số tổng, không dán
sao kê thẻ. Không bao giờ dán số tài khoản ngân hàng hay số thẻ, mật khẩu, mã số thuế, hay tên nhân
viên kèm số tiền họ đã chi.

Sau đó, hãy tính mức thay đổi của từng nhóm chi so với tháng trước và ngân sách, và ghi rõ phép
tính. Liệt kê năm nhóm chi nhiều nhất. Đánh dấu nhà cung cấp mới, và các khoản trừ tiền định kỳ có
thể không còn dùng, như các gói thuê bao. Đánh dấu mọi nhóm chi vượt ngân sách hơn 10 phần trăm.
Chỉ dùng các con số. Không bao giờ đoán vì sao chi tiêu thay đổi. Thay vào đó, hãy viết
[CHECK: chưa rõ lý do]. Đừng quyết định cắt gì, và đừng đánh giá bất kỳ ai.

Viết một tiêu đề có tên tháng. Sau đó thêm phần Tóm lại, gồm hai câu. Rồi thêm các phần Năm nhóm
lớn nhất, Thay đổi lớn nhất, Cần xem lại, Vượt ngân sách và Phép tính. Kết thúc bằng phần Kiểm tra
trước khi gửi, liệt kê mọi mục [CHECK]. Giữ phần chữ dưới 250 từ, không tính phần phép tính.

Cuối cùng, hãy nhắc tôi đối chiếu mọi tổng với sổ sách của chúng tôi, tự tính lại hai phép bằng
tay, và giải quyết mọi mục [CHECK]. Sau đó tôi tự gửi đi."

## Last step: human check
Bạn chịu trách nhiệm về bản tóm tắt này. Hãy đối chiếu mọi tổng với sổ sách, sửa chỗ nào sai, và tự
gửi đi. Quyết định cắt giảm gì vẫn do bạn đưa ra.
