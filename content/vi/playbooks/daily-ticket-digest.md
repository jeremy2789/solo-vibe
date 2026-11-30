---
id: playbook/daily-ticket-digest
title: Bản tóm tắt yêu cầu hỗ trợ hằng ngày
summary: Tóm tắt các yêu cầu hỗ trợ trong ngày để cả nhóm thấy việc gì gấp, việc gì mới và việc gì đang bị kẹt.
domain: domain/customer-support
role: Trưởng nhóm hỗ trợ hoặc nhân viên chăm sóc khách hàng
task: Viết bản tóm tắt các yêu cầu hỗ trợ trong ngày
ladder_level: 2
inputs:
  - Các yêu cầu hỗ trợ trong ngày, từ công cụ quản lý yêu cầu hoặc hộp thư chung
  - Các nhãn hoặc nhóm mà đội bạn dùng
  - Thế nào là gấp với đội bạn
tools_needed:
  - Một trợ lý AI được công ty bạn cho phép dùng, đọc được công cụ quản lý yêu cầu hoặc hộp thư chung
time_saved: 15 phút mỗi ngày
review: draft
last_reviewed: 2026-12-01
---
## When to use
Cuối mỗi ngày, hoặc trước khi bàn giao ca sáng. Đây là bậc 2 trên thang AI (giúp việc với tệp của
bạn): trợ lý đọc công cụ quản lý yêu cầu hỗ trợ (ticket), nên bạn không phải chép tay từng yêu cầu.
Khi bản tóm tắt đã ổn định được vài tuần, nó có thể chạy theo lịch (bậc 5). Đừng dùng bản tóm tắt
để đánh giá một người làm việc tốt đến đâu.

## Steps
1. Đọc các yêu cầu trong ngày, các nhãn và thế nào là gấp.
2. Đếm các yêu cầu: mới, đã xử lý xong và vẫn còn mở.
3. Liệt kê yêu cầu gấp trước: an toàn, đe dọa kiện tụng, sự cố ngừng dịch vụ, khách bực bội phải
   chờ lâu.
4. Gom các yêu cầu còn lại theo chủ đề. Nêu ba chủ đề hàng đầu, kèm số lượng của mỗi chủ đề.
5. Ghi lại điều gì mới: một vấn đề chưa ai báo trước đây.
6. Dùng mã yêu cầu, không dùng tên khách. Không bao giờ đoán nguyên nhân. Nếu chưa rõ, hãy viết
   [CHECK: điều gì chưa rõ].

## Output format
Một tiêu đề có ngày, sau đó:

1. "Hôm nay qua con số": mới, đã xử lý xong, vẫn còn mở.
2. "Gấp": danh sách mã yêu cầu, mỗi mã kèm một dòng nói vì sao.
3. Một bảng chủ đề:

| Chủ đề | Số yêu cầu | Mã yêu cầu ví dụ | Ghi chú |
| --- | --- | --- | --- |

4. "Mới trong tuần": điều gì chưa từng gặp.
5. "Cần kiểm tra": mọi mục [CHECK].

## Review checklist
- Các con số khớp với công cụ quản lý yêu cầu của bạn.
- Không yêu cầu gấp nào bị thiếu ở đầu danh sách.
- Bản tóm tắt không có tên, email hay chi tiết đơn hàng của khách.
- Không ai bị đổ lỗi hay bị xếp hạng.
- Mọi mục [CHECK] đều đã được giải quyết.

## Data rules
- Làm theo chính sách AI của công ty. Chỉ kết nối trợ lý nếu nó được duyệt cho dữ liệu khách hàng.
- Không đưa tên, email, số điện thoại, địa chỉ và mã đơn hàng của khách vào bản tóm tắt.
- Không bao giờ dán hay chia sẻ số thẻ, mật khẩu, giấy tờ tùy thân hay hợp đồng mật.

## Tell your agent
"Hãy giúp tôi viết bản tóm tắt các yêu cầu hỗ trợ hôm nay cho đội của tôi. Bạn viết nháp, còn tôi
quyết định việc gì gấp và ai xử lý.

Đầu tiên, hãy hỏi tôi ba thứ: các yêu cầu hỗ trợ hôm nay, các nhãn đội tôi dùng, và thế nào là gấp
với chúng tôi. Hãy chờ đến khi có đủ ba thứ này.

Trước khi tôi chia sẻ bất cứ thứ gì, hãy nhắc tôi về quy tắc dữ liệu. Làm theo chính sách AI của
công ty tôi, và chỉ dùng công cụ được duyệt cho dữ liệu khách hàng. Không đưa tên, email, số điện
thoại, địa chỉ và mã đơn hàng của khách vào bản tóm tắt. Không bao giờ chia sẻ số thẻ, mật khẩu,
giấy tờ tùy thân hay hợp đồng mật.

Sau đó, hãy đếm các yêu cầu mới, đã xử lý xong và vẫn còn mở. Liệt kê yêu cầu gấp trước, như an
toàn, đe dọa kiện tụng, sự cố ngừng dịch vụ hay khách bực bội phải chờ lâu. Gom các yêu cầu còn lại
theo chủ đề, và nêu ba chủ đề hàng đầu kèm số lượng của mỗi chủ đề. Ghi lại vấn đề nào chưa ai báo
trước đây. Dùng mã yêu cầu, không dùng tên khách. Không bao giờ đoán nguyên nhân: nếu chưa rõ, hãy
viết [CHECK: điều gì chưa rõ]. Đừng đánh giá hay xếp hạng bất kỳ ai trong đội.

Viết một tiêu đề có ngày. Sau đó là phần Hôm nay qua con số. Rồi danh sách Gấp, ghi từng mã yêu cầu
kèm một dòng nói vì sao. Rồi một bảng với các cột Chủ đề, Số yêu cầu, Mã yêu cầu ví dụ và Ghi chú.
Rồi danh sách Mới trong tuần, và danh sách Cần kiểm tra gồm mọi mục [CHECK].

Cuối cùng, hãy nhắc tôi đối chiếu các con số với công cụ quản lý yêu cầu, và bảo đảm không thiếu
yêu cầu gấp nào. Nhắc tôi giải quyết mọi mục [CHECK]. Sau đó tôi duyệt bản tóm tắt rồi mới gửi cho
cả đội."

## Last step: human check
Bạn chịu trách nhiệm về bản tóm tắt. Hãy đối chiếu các con số và danh sách việc gấp với công cụ
quản lý yêu cầu, sửa chỗ nào sai, và tự gửi đi.
