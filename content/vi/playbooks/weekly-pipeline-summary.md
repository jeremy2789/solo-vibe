---
id: playbook/weekly-pipeline-summary
title: Tóm tắt các thương vụ hằng tuần
summary: Biến danh sách thương vụ đang mở thành bản tóm tắt tuần ngắn gọn, nói rõ cái gì tiến lên, cái gì đứng yên và cái gì cần giúp.
domain: domain/sales
role: Trưởng nhóm bán hàng, nhân viên bán hàng hoặc chủ doanh nghiệp tự đi bán hàng
task: Viết bản tóm tắt hằng tuần về các thương vụ đang mở
ladder_level: 3
inputs:
  - Bản xuất các thương vụ đang mở, có tên, giai đoạn, giá trị, bước tiếp theo và ngày liên hệ gần nhất
  - Bản tóm tắt tuần trước, để thấy những gì đã thay đổi
  - Ai đọc bản tóm tắt và họ quan tâm điều gì
tools_needed:
  - Một trợ lý chat được công ty bạn cho phép dùng
time_saved: 30 phút mỗi tuần
review: draft
last_reviewed: 2026-12-01
---
## When to use
Mỗi tuần một lần, trước cuộc họp bán hàng hoặc trước khi báo cáo cho quản lý. Danh sách thương vụ
(pipeline) là các thương vụ (deal) đang mở và tình trạng của từng cái. Đây là bậc 3 trên thang AI
(quy trình mẫu): tuần nào cũng cùng một khuôn, nên hãy lưu nó thành một kỹ năng (skill). Đừng dùng
để xếp hạng hay đánh giá nhân viên bán hàng. Những đánh giá đó bạn tự viết.

## Steps
1. Đọc bản tóm tắt tuần trước và xem người đọc quan tâm điều gì.
2. Đọc bản xuất thương vụ và so với tuần trước.
3. Liệt kê các thương vụ đã tiến lên, thương vụ mới, và thương vụ đã thắng hoặc đã mất.
4. Đánh dấu thương vụ đứng yên: không liên hệ trong 14 ngày, hoặc ngày của bước tiếp theo đã qua.
5. Cộng giá trị các thương vụ đang mở theo từng giai đoạn. Ghi rõ phép cộng để người khác kiểm tra
   được.
6. Chỉ dùng bản xuất. Không bao giờ đoán vì sao một thương vụ đứng yên. Nếu chưa rõ, hãy viết
   [CHECK: điều gì chưa rõ].

## Output format
Một tiêu đề có các ngày của tuần, sau đó:

- "Tóm lại": hai câu.
- "Đã tiến lên": từng thương vụ, kèm giai đoạn cũ và giai đoạn mới.
- "Mới, thắng và mất": ba danh sách ngắn.
- "Đứng yên": từng thương vụ, số ngày từ lần liên hệ gần nhất, và bước tiếp theo.
- "Tổng theo giai đoạn": giai đoạn, số thương vụ và giá trị, rồi tổng cộng.
- "Kiểm tra trước khi gửi": mọi mục [CHECK].

Giữ cả bản tóm tắt dưới 250 từ.

## Review checklist
- Số lượng và các tổng khớp với công cụ bán hàng của bạn.
- Không có thương vụ nào bị ghi là thắng hay mất khi thực tế không phải vậy.
- Việc đánh dấu đứng yên là công bằng: có thương vụ cố ý đi chậm.
- Không ai bị đổ lỗi hay bị xếp hạng.
- Mọi mục [CHECK] đều đã được giải quyết.

## Data rules
- Làm theo chính sách AI của công ty. Chỉ dùng trợ lý được duyệt cho dữ liệu bán hàng.
- Chỉ xuất các cột kể trên. Bỏ ra email và số điện thoại của người liên hệ.
- Không bao giờ dán mật khẩu, nội dung hợp đồng hay thông tin thẻ.

## Tell your agent
"Hãy giúp tôi viết bản tóm tắt hằng tuần về các thương vụ đang mở. Bạn viết nháp, còn tôi quyết
định nội dung và tự gửi.

Đầu tiên, hãy hỏi tôi ba thứ. Một: bản xuất các thương vụ đang mở, có tên, giai đoạn, giá trị,
bước tiếp theo và ngày liên hệ gần nhất. Hai: bản tóm tắt tuần trước. Ba: ai đọc bản tóm tắt và họ
quan tâm điều gì. Hãy chờ đến khi có đủ ba thứ này.

Trước khi tôi dán bất cứ thứ gì, hãy nhắc tôi về quy tắc dữ liệu. Làm theo chính sách AI của công
ty tôi. Chỉ xuất các cột đó, bỏ ra email và số điện thoại của người liên hệ. Không bao giờ dán mật
khẩu, nội dung hợp đồng hay thông tin thẻ.

Sau đó, hãy so bản xuất tuần này với bản tóm tắt tuần trước. Liệt kê các thương vụ đã tiến lên,
thương vụ mới, và thương vụ đã thắng hoặc đã mất. Đánh dấu thương vụ đứng yên: không liên hệ trong
14 ngày, hoặc ngày của bước tiếp theo đã qua. Cộng giá trị các thương vụ đang mở theo từng giai
đoạn và ghi rõ phép cộng. Chỉ dùng bản xuất. Không bao giờ đoán vì sao một thương vụ đứng yên. Nếu
chưa rõ, hãy viết [CHECK: điều gì chưa rõ]. Không xếp hạng hay đánh giá bất kỳ nhân viên bán hàng
nào.

Viết một tiêu đề có các ngày của tuần. Sau đó thêm phần Tóm lại, gồm hai câu. Rồi thêm các phần Đã
tiến lên, Mới thắng và mất, Đứng yên, và Tổng theo giai đoạn. Kết thúc bằng phần Kiểm tra trước khi
gửi, liệt kê mọi mục [CHECK]. Giữ cả bản tóm tắt dưới 250 từ.

Cuối cùng, hãy nhắc tôi đối chiếu số lượng và các tổng với công cụ bán hàng của chúng tôi, và giải
quyết mọi mục [CHECK]. Sau đó tôi tự duyệt bản tóm tắt trước khi gửi."

## Last step: human check
Bạn chịu trách nhiệm về bản tóm tắt này. Hãy đối chiếu các con số với công cụ bán hàng, sửa chỗ
nào sai, và tự gửi đi.
