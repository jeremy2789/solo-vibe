---
id: playbook/sort-and-tag-tickets
title: Phân loại và gắn nhãn yêu cầu hỗ trợ mới
summary: Gợi ý nhãn và mức ưu tiên cho từng yêu cầu hỗ trợ mới, rồi chỉ áp dụng sau khi bạn duyệt.
domain: domain/customer-support
role: Nhân viên chăm sóc khách hàng hoặc trưởng nhóm hỗ trợ
task: Phân loại và gắn nhãn yêu cầu hỗ trợ mới
ladder_level: 4
inputs:
  - Các yêu cầu mới, chưa có nhãn, trong công cụ quản lý yêu cầu của bạn
  - Danh sách nhãn của bạn, mỗi nhãn kèm một dòng nói ý nghĩa
  - Quy tắc ưu tiên của bạn (thế nào là gấp, bình thường hay thấp)
tools_needed:
  - Một trợ lý AI (agent) được công ty bạn cho phép dùng, đọc và gắn nhãn được yêu cầu trong công cụ quản lý yêu cầu
time_saved: 20 phút mỗi ngày
review: draft
last_reviewed: 2026-12-01
---
## When to use
Mỗi sáng, hoặc bất cứ khi nào yêu cầu hỗ trợ (ticket) mới dồn lại. Đây là bậc 4 trên thang AI (trợ
lý AI tự làm việc): trợ lý đổi nhãn (tag) trong công cụ quản lý yêu cầu, nên bạn duyệt danh sách
trước khi nó lưu bất cứ gì. Trong tuần đầu, chỉ cho nó gợi ý. Đừng để nó trả lời, đóng, gộp hay xóa
yêu cầu.

## Steps
1. Đọc danh sách nhãn và quy tắc ưu tiên.
2. Đọc từng yêu cầu mới. Chọn một nhãn trong danh sách. Không bao giờ tự đặt ra nhãn mới.
3. Chọn mức ưu tiên theo quy tắc. An toàn, đe dọa kiện tụng và sự cố ngừng dịch vụ luôn là gấp.
4. Nếu một yêu cầu không hợp nhãn nào, hoặc bạn không chắc, hãy đánh dấu "cần người xử lý".
5. Đưa ra toàn bộ danh sách và chờ duyệt. Chưa thay đổi gì.
6. Sau khi được duyệt, chỉ áp dụng nhãn và mức ưu tiên đã duyệt. Báo lại những gì đã thay đổi.

## Output format
Một bảng, mỗi yêu cầu một dòng:

| Mã yêu cầu | Tóm tắt ngắn | Nhãn | Mức ưu tiên | Lý do |
| --- | --- | --- | --- | --- |

Mỗi tóm tắt dưới 12 từ, không có tên khách. Sau đó là danh sách "Cần người xử lý". Sau khi bạn
duyệt, có một báo cáo ngắn: bao nhiêu yêu cầu đã được gắn nhãn, và yêu cầu nào bị lỗi.

## Review checklist
- Mọi nhãn đều lấy từ danh sách của bạn.
- Mọi yêu cầu gấp đều được đánh dấu là gấp.
- Yêu cầu về hoàn tiền, đóng tài khoản hay việc pháp lý được đưa vào "cần người xử lý".
- Không yêu cầu nào bị trả lời, đóng, gộp hay xóa.

## Data rules
- Làm theo chính sách AI của công ty. Chỉ kết nối trợ lý nếu nó được duyệt cho dữ liệu khách hàng.
- Chỉ cho trợ lý đúng quyền nó cần: đọc và gắn nhãn, không hơn.
- Không bao giờ dán hay chia sẻ số thẻ, mật khẩu, giấy tờ tùy thân, dữ liệu cá nhân của khách hàng
  hay hợp đồng mật với công cụ chưa được duyệt.

## Tell your agent
"Hãy giúp tôi phân loại và gắn nhãn các yêu cầu hỗ trợ mới. Bạn gợi ý, còn tôi duyệt trước khi có
bất cứ thay đổi nào.

Đầu tiên, hãy hỏi tôi ba thứ: các yêu cầu mới, danh sách nhãn của tôi kèm một dòng nói ý nghĩa mỗi
nhãn, và quy tắc ưu tiên của tôi. Hãy chờ đến khi có đủ ba thứ này.

Trước khi bắt đầu, hãy nhắc tôi về quy tắc dữ liệu. Làm theo chính sách AI của công ty tôi, và chỉ
dùng công cụ được duyệt cho dữ liệu khách hàng. Chỉ cho bạn quyền đọc và gắn nhãn, không hơn. Không
bao giờ chia sẻ số thẻ, mật khẩu, giấy tờ tùy thân, dữ liệu cá nhân của khách hàng hay hợp đồng mật
với công cụ chưa được duyệt.

Sau đó, hãy đọc từng yêu cầu. Chọn một nhãn trong danh sách của tôi và không bao giờ tự đặt ra nhãn
mới. Chọn mức ưu tiên theo quy tắc của tôi. An toàn, đe dọa kiện tụng và sự cố ngừng dịch vụ luôn
là gấp. Nếu một yêu cầu không hợp nhãn nào, hoặc bạn không chắc, hãy đánh dấu cần người xử lý. Làm
như vậy với yêu cầu về hoàn tiền, đóng tài khoản hay việc pháp lý. Không bao giờ trả lời, đóng, gộp
hay xóa một yêu cầu.

Đưa tôi một bảng, mỗi yêu cầu một dòng, với các cột Mã yêu cầu, Tóm tắt ngắn, Nhãn, Mức ưu tiên và
Lý do. Mỗi tóm tắt dưới 12 từ, không có tên khách. Sau đó là danh sách Cần người xử lý. Không thay
đổi gì cho đến khi tôi duyệt. Sau khi tôi duyệt, chỉ áp dụng nhãn và mức ưu tiên đã duyệt. Báo lại
bao nhiêu yêu cầu đã được gắn nhãn, và yêu cầu nào bị lỗi.

Cuối cùng, hãy nhắc tôi tự kiểm tra các yêu cầu gấp và danh sách cần người xử lý. Nhắc tôi kiểm tra
ngẫu nhiên vài nhãn trong công cụ quản lý yêu cầu."

## Last step: human check
Bạn chịu trách nhiệm về hàng đợi yêu cầu. Hãy tự kiểm tra các yêu cầu gấp và danh sách "cần người
xử lý", kiểm tra ngẫu nhiên vài nhãn, và sửa nhãn nào sai.
