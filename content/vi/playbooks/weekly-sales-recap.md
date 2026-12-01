---
id: playbook/weekly-sales-recap
title: Tóm tắt doanh số hằng tuần
summary: Biến tổng doanh số của tuần thành bản tóm tắt ngắn về hàng nào bán chạy, cái gì thay đổi và cái gì cần xem lại.
domain: domain/small-business-and-retail
role: Chủ hoặc quản lý cửa hàng
task: Viết bản tóm tắt doanh số tuần này
ladder_level: 3
inputs:
  - Tổng doanh số tuần này theo sản phẩm hoặc nhóm hàng, lấy từ máy tính tiền hoặc hệ thống bán hàng
  - Các tổng của tuần trước, và của cùng tuần năm ngoái nếu bạn có
  - Ghi chú về điều gì khác thường, như đợt giảm giá, ngày lễ hay thời tiết xấu
tools_needed:
  - Một trợ lý chat được cửa hàng bạn cho phép dùng
time_saved: 30 phút mỗi tuần
review: draft
last_reviewed: 2026-12-01
---
## When to use
Mỗi tuần, khi đã chốt doanh số. Đây là bậc 3 trên thang AI (quy trình mẫu): tuần nào cũng cùng một
khuôn, nên hãy lưu nó thành một kỹ năng (skill). Nó chỉ ra điều cần xem lại; nó không quyết định giá
hay đơn đặt hàng. Đừng dùng nó để đánh giá nhân viên theo số hàng họ bán.

## Steps
1. Đọc các tổng của tuần này, các tổng để so sánh và ghi chú của bạn.
2. Tính tổng doanh số và mức thay đổi so với tuần trước, và năm ngoái nếu có. Ghi mức thay đổi bằng
   tiền và phần trăm, kèm phép tính.
3. Liệt kê năm món bán chạy nhất, và mọi sản phẩm không bán được món nào.
4. Đánh dấu mọi sản phẩm hay nhóm hàng thay đổi hơn 20 phần trăm.
5. Chỉ dùng ghi chú của bạn để nói lý do. Không bao giờ đoán vì sao doanh số thay đổi. Thay vào đó,
   hãy viết [CHECK: chưa rõ lý do].
6. Viết các câu hỏi cần xem lại, không viết quyết định. Ví dụ: "Đặt thêm món bán chạy nhất?"

## Output format
Một tiêu đề có tuần, sau đó:

- "Tóm lại": hai câu.
- "Tổng": tuần này, các tuần để so sánh và mức thay đổi.
- "Bán chạy": năm món đứng đầu.
- "Không bán được": các sản phẩm không có doanh số.
- "Thay đổi lớn": từng mục, mức thay đổi và lý do hoặc [CHECK].
- "Cần xem lại": hai hoặc ba câu hỏi.
- "Phép tính": cách tính từng mức thay đổi.
- "Kiểm tra trước khi chia sẻ": mọi mục [CHECK].

Giữ phần chữ dưới 250 từ, không tính phần phép tính.

## Review checklist
- Mọi tổng đều khớp với máy tính tiền hoặc hệ thống bán hàng của bạn.
- Các phép tính đều đúng. Tự tính lại hai phép bằng tay.
- Lý do lấy từ ghi chú của bạn, không phải đoán.
- Không nhân viên nào bị đổ lỗi hay bị xếp hạng.
- Mọi mục [CHECK] đều đã được giải quyết.

## Data rules
- Chỉ dùng trợ lý được cửa hàng bạn cho phép dùng.
- Dán các tổng theo sản phẩm hoặc nhóm hàng, không dán từng hóa đơn.
- Không bao giờ dán số thẻ, tên khách hay tên nhân viên kèm doanh số.

## Tell your agent
"Hãy giúp tôi viết bản tóm tắt doanh số tuần này. Bạn viết nháp, còn tôi kiểm tra các con số và
quyết định làm gì.

Đầu tiên, hãy hỏi tôi ba thứ. Một: tổng doanh số tuần này theo sản phẩm hoặc nhóm hàng. Hai: các
tổng của tuần trước, và của cùng tuần năm ngoái nếu tôi có. Ba: ghi chú về điều gì khác thường, như
đợt giảm giá, ngày lễ hay thời tiết xấu. Hãy chờ đến khi có đủ ba thứ này.

Trước khi tôi dán bất cứ thứ gì, hãy nhắc tôi về quy tắc dữ liệu. Dán các con số tổng, không dán
từng hóa đơn. Không bao giờ dán số thẻ, tên khách hay tên nhân viên kèm doanh số.

Sau đó, hãy tính tổng doanh số và mức thay đổi so với từng tuần tôi đưa, bằng tiền và phần trăm. Ghi
rõ phép tính. Liệt kê năm món bán chạy nhất, và mọi sản phẩm không bán được món nào. Đánh dấu mọi
sản phẩm hay nhóm hàng thay đổi hơn 20 phần trăm. Chỉ dùng ghi chú của tôi để nói lý do. Không bao
giờ đoán vì sao doanh số thay đổi; thay vào đó, hãy viết [CHECK: chưa rõ lý do]. Viết các câu hỏi
cần xem lại, không viết quyết định. Đừng quyết định giá hay đơn đặt hàng, và đừng đánh giá bất kỳ ai.

Viết một tiêu đề có tuần. Sau đó thêm phần Tóm lại, gồm hai câu. Rồi thêm các phần Tổng, Bán chạy,
Không bán được, Thay đổi lớn, Cần xem lại và Phép tính. Kết thúc bằng phần Kiểm tra trước khi chia
sẻ, liệt kê mọi mục [CHECK]. Giữ phần chữ dưới 250 từ, không tính phần phép tính.

Cuối cùng, hãy nhắc tôi đối chiếu mọi tổng với máy tính tiền, tự tính lại hai phép bằng tay, và giải
quyết mọi mục [CHECK] trước khi chia sẻ."

## Last step: human check
Bạn chịu trách nhiệm về bản tóm tắt. Hãy kiểm tra mọi tổng, sửa chỗ nào sai, và tự chia sẻ. Các
quyết định về giá, đơn đặt hàng và nhân viên vẫn do bạn đưa ra.
