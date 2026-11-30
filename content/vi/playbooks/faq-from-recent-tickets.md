---
id: playbook/faq-from-recent-tickets
title: Câu hỏi thường gặp từ các yêu cầu hỗ trợ gần đây
summary: Tìm những câu khách hỏi nhiều nhất và viết nháp câu trả lời mới hoặc cập nhật cho trang trợ giúp.
domain: domain/customer-support
role: Nhân viên chăm sóc khách hàng hoặc trưởng nhóm hỗ trợ
task: Cập nhật trang trợ giúp từ những câu hỏi gần đây
ladder_level: 2
inputs:
  - Các yêu cầu hỗ trợ trong tháng qua, từ công cụ quản lý yêu cầu hoặc hộp thư chung
  - Các trang trợ giúp hoặc câu hỏi thường gặp hiện có của bạn
  - Các chính sách mà câu trả lời phải theo (đổi trả, giao hàng, tài khoản)
tools_needed:
  - Một trợ lý AI được công ty bạn cho phép dùng, đọc được công cụ quản lý yêu cầu và trang trợ giúp
time_saved: 60 phút mỗi tháng
review: draft
last_reviewed: 2026-12-01
---
## When to use
Mỗi tháng một lần, hoặc sau một đợt ra mắt kéo theo nhiều câu hỏi mới. Đây là bậc 2 trên thang AI
(giúp việc với tệp của bạn): trợ lý cần đặt các yêu cầu hỗ trợ (ticket) cạnh trang trợ giúp hiện
có. Đừng dùng nó để viết hay đổi chính sách. Nếu câu trả lời cần một quy định mới, hãy hỏi người phụ
trách chính sách đó.

## Steps
1. Đọc các yêu cầu. Gom chúng theo câu hỏi thật đằng sau.
2. Xếp các câu hỏi theo số lần được hỏi. Giữ mười câu đứng đầu.
3. Với mỗi câu, xem trang trợ giúp hiện có. Đánh dấu là đã có, chưa rõ hay còn thiếu.
4. Với câu chưa rõ hoặc còn thiếu, viết nháp câu trả lời dễ hiểu, chỉ dựa vào chính sách bạn được
   đưa.
5. Nếu câu trả lời cần thông tin hay quy định bạn không có, hãy viết [CHECK: thiếu gì].
6. Không bao giờ chép lời hay thông tin của khách vào trang trợ giúp.

## Output format
Một bảng các câu hỏi hàng đầu:

| Câu hỏi | Số lần được hỏi | Tình trạng | Trang trợ giúp |
| --- | --- | --- | --- |

Tình trạng là đã có, chưa rõ hoặc còn thiếu. Sau đó, với mỗi câu chưa rõ hoặc còn thiếu, ghi câu
hỏi làm tiêu đề và một câu trả lời nháp dưới 100 từ. Rồi đến danh sách "Kiểm tra trước khi đăng",
gồm mọi mục [CHECK].

## Review checklist
- Mọi câu trả lời khớp với chính sách hiện hành, đúng từng chữ ở chỗ quan trọng.
- Không câu trả lời nào hứa hoàn tiền, hạn chót hay ngoại lệ mà bạn không thể đáp ứng.
- Không câu trả lời nào có tên, email hay chi tiết đơn hàng của khách.
- Người phụ trách chính sách đã duyệt mọi câu trả lời liên quan đến tiền hoặc pháp luật.
- Mọi mục [CHECK] đều đã được giải quyết.

## Data rules
- Làm theo chính sách AI của công ty. Chỉ kết nối trợ lý nếu nó được duyệt cho dữ liệu khách hàng.
- Xóa tên, email, số điện thoại, địa chỉ và mã đơn hàng trước khi dán bất kỳ yêu cầu nào.
- Không bao giờ dán số thẻ, mật khẩu, giấy tờ tùy thân hay hợp đồng mật.

## Tell your agent
"Hãy giúp tôi tìm những câu khách hỏi nhiều nhất và viết nháp câu trả lời cho trang trợ giúp. Bạn
viết nháp, còn tôi quyết định đăng gì.

Đầu tiên, hãy hỏi tôi ba thứ: các yêu cầu hỗ trợ trong tháng qua, các trang trợ giúp hoặc câu hỏi
thường gặp hiện có của tôi, và các chính sách mà câu trả lời phải theo. Hãy chờ đến khi có đủ ba
thứ này.

Trước khi tôi chia sẻ bất cứ thứ gì, hãy nhắc tôi về quy tắc dữ liệu. Làm theo chính sách AI của
công ty tôi. Xóa tên, email, số điện thoại, địa chỉ và mã đơn hàng khỏi các yêu cầu. Không bao giờ
chia sẻ số thẻ, mật khẩu, giấy tờ tùy thân hay hợp đồng mật.

Sau đó, hãy gom các yêu cầu theo câu hỏi thật đằng sau. Xếp các câu hỏi theo số lần được hỏi và giữ
mười câu đứng đầu. Với mỗi câu, xem trang trợ giúp của tôi và đánh dấu là đã có, chưa rõ hay còn
thiếu. Với câu chưa rõ hoặc còn thiếu, viết nháp câu trả lời dễ hiểu dưới 100 từ, chỉ dựa vào chính
sách tôi đưa. Nếu câu trả lời cần thông tin hay quy định tôi chưa đưa, hãy viết [CHECK: thiếu gì].
Không bao giờ chép lời hay thông tin của khách vào câu trả lời. Không bao giờ bịa ra chính sách.

Đưa tôi một bảng với các cột Câu hỏi, Số lần được hỏi, Tình trạng và Trang trợ giúp. Sau đó, với
mỗi câu chưa rõ hoặc còn thiếu, ghi câu hỏi làm tiêu đề và câu trả lời nháp. Rồi thêm danh sách
Kiểm tra trước khi đăng, gồm mọi mục [CHECK].

Cuối cùng, hãy nhắc tôi đối chiếu mọi câu trả lời với chính sách hiện hành. Điều gì liên quan đến
tiền hoặc pháp luật đều cần người phụ trách chính sách duyệt. Nhắc tôi giải quyết mọi mục [CHECK],
rồi mới đăng."

## Last step: human check
Bạn chịu trách nhiệm về các trang trợ giúp. Hãy đối chiếu từng câu trả lời với chính sách, xin
duyệt ở chỗ có liên quan đến tiền hoặc pháp luật, và tự đăng lên.
