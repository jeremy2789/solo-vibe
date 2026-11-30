---
id: playbook/weekly-top-issues-summary
title: Tóm tắt các vấn đề lớn nhất trong tuần
summary: Tóm tắt những vấn đề lớn nhất của khách trong tuần, gửi cho những người có thể sửa chúng.
domain: domain/customer-support
role: Trưởng nhóm hỗ trợ
task: Viết bản tóm tắt hằng tuần về các vấn đề lớn nhất
ladder_level: 2
inputs:
  - Các yêu cầu hỗ trợ hoặc bản tóm tắt hằng ngày trong tuần, từ công cụ quản lý yêu cầu
  - Bản tóm tắt tuần trước, để thấy điều gì đã thay đổi
  - Ai đọc bản tóm tắt (nhóm sản phẩm, các quản lý)
tools_needed:
  - Một trợ lý AI được công ty bạn cho phép dùng, đọc được công cụ quản lý yêu cầu hoặc hộp thư chung
time_saved: 30 phút mỗi tuần
review: draft
last_reviewed: 2026-12-01
---
## When to use
Mỗi tuần một lần, gửi cho những người có thể sửa tận gốc. Đây là bậc 2 trên thang AI (giúp việc với
tệp của bạn): trợ lý đọc các yêu cầu hỗ trợ (ticket) cả tuần, nhiều đến mức bạn không thể dán tay.
Đừng dùng nó để chấm điểm nhân viên hỗ trợ, hay để quyết định hoàn tiền hoặc cách sửa. Nó chỉ báo
cáo; con người quyết định.

## Steps
1. Đọc các yêu cầu hoặc bản tóm tắt trong tuần, và bản tóm tắt tuần trước.
2. Gom các yêu cầu theo vấn đề thật đằng sau, không theo từ ngữ khách dùng.
3. Xếp năm vấn đề hàng đầu theo số khách bị ảnh hưởng.
4. Với mỗi vấn đề, nói khách gặp phải điều gì, có bao nhiêu yêu cầu, và đang tăng hay giảm.
5. Thêm một mã yêu cầu làm ví dụ cho mỗi vấn đề. Không bao giờ dùng tên khách.
6. Nếu các yêu cầu không cho thấy rõ nguyên nhân, hãy nói vậy. Không bao giờ đoán nguyên nhân hay
   cách sửa. Hãy viết [CHECK: điều gì chưa rõ].

## Output format
Một tiêu đề có ngày của tuần, rồi phần "Tóm lại" gồm ba câu, sau đó:

| Vấn đề | Số yêu cầu tuần này | Thay đổi so với tuần trước | Mã yêu cầu ví dụ |
| --- | --- | --- | --- |

Sau đó là một ghi chú ngắn cho mỗi vấn đề, và danh sách "Kiểm tra trước khi chia sẻ" gồm mọi mục
[CHECK].

## Review checklist
- Các con số khớp với công cụ quản lý yêu cầu của bạn.
- Các vấn đề được tả từ phía khách, bằng lời dễ hiểu.
- Bản tóm tắt không có tên hay thông tin cá nhân của khách.
- Không nhóm hay người nào bị đổ lỗi.
- Mọi mục [CHECK] đều đã được giải quyết.

## Data rules
- Làm theo chính sách AI của công ty. Chỉ kết nối trợ lý nếu nó được duyệt cho dữ liệu khách hàng.
- Không đưa tên, email, số điện thoại, địa chỉ và mã đơn hàng của khách vào bản tóm tắt.
- Không bao giờ dán số thẻ, mật khẩu, giấy tờ tùy thân hay hợp đồng mật.

## Tell your agent
"Hãy giúp tôi viết bản tóm tắt hằng tuần về những vấn đề lớn nhất của khách. Bạn viết nháp, còn tôi
quyết định chia sẻ gì và sửa gì.

Đầu tiên, hãy hỏi tôi ba thứ: các yêu cầu hỗ trợ hoặc bản tóm tắt hằng ngày của tuần này, bản tóm
tắt tuần trước, và ai sẽ đọc. Hãy chờ đến khi có đủ ba thứ này.

Trước khi tôi chia sẻ bất cứ thứ gì, hãy nhắc tôi về quy tắc dữ liệu. Làm theo chính sách AI của
công ty tôi, và chỉ dùng công cụ được duyệt cho dữ liệu khách hàng. Không đưa tên, email, số điện
thoại, địa chỉ và mã đơn hàng của khách vào bản tóm tắt. Không bao giờ chia sẻ số thẻ, mật khẩu,
giấy tờ tùy thân hay hợp đồng mật.

Sau đó, hãy gom các yêu cầu theo vấn đề thật đằng sau, không theo từ ngữ khách dùng. Xếp năm vấn đề
hàng đầu theo số khách bị ảnh hưởng. Với mỗi vấn đề, nói khách gặp phải điều gì, có bao nhiêu yêu
cầu, và đang tăng hay giảm so với tuần trước. Thêm một mã yêu cầu làm ví dụ, không bao giờ dùng tên
khách. Nếu nguyên nhân chưa rõ, hãy viết [CHECK: điều gì chưa rõ]. Không bao giờ đoán nguyên nhân
hay cách sửa, và đừng đổ lỗi cho nhóm hay người nào.

Viết một tiêu đề có ngày của tuần, và phần Tóm lại gồm ba câu. Rồi một bảng với các cột Vấn đề, Số
yêu cầu tuần này, Thay đổi so với tuần trước và Mã yêu cầu ví dụ. Rồi một ghi chú ngắn cho mỗi vấn
đề, và danh sách Kiểm tra trước khi chia sẻ gồm mọi mục [CHECK].

Cuối cùng, hãy nhắc tôi đối chiếu các con số với công cụ quản lý yêu cầu và giải quyết mọi mục
[CHECK]. Sau đó tôi tự duyệt bản tóm tắt trước khi chia sẻ."

## Last step: human check
Bạn chịu trách nhiệm về bản tóm tắt. Hãy kiểm tra các con số và cách viết, sửa chỗ nào sai, và tự
chia sẻ.
