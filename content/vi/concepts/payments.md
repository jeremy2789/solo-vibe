---
id: concept/payments
title: Nhận thanh toán an toàn
summary: Để dịch vụ thanh toán giữ thông tin thẻ, và chắc chắn ứng dụng chỉ mở quyền dùng khi tiền đã thật sự về.
stage: ship
level: intermediate
related: [concept/testing-basics, concept/secrets, concept/security-checklist, concept/apis]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Để nhận tiền, bạn dùng một dịch vụ thanh toán. Khách nhập thẻ vào biểu mẫu của chính dịch vụ đó,
và dịch vụ báo cho ứng dụng của bạn khi tiền đã về. Tin báo đó gọi là webhook: dịch vụ gọi tới
máy chủ (server) của bạn để nói "đã trả".

Nó giống một cửa hàng dùng máy quẹt thẻ của ngân hàng. Cửa hàng không bao giờ tự giữ thẻ.

## Why it matters
Thông tin thẻ đi kèm luật lệ nghiêm ngặt và tiền phạt lớn. Dịch vụ thanh toán gánh phần lớn việc
đó. Việc của bạn là chỉ mở quyền dùng khi dịch vụ xác nhận đã trả tiền, và xử lý hoàn tiền, thanh
toán lỗi và hủy gói.

## What goes wrong without it
Một ứng dụng mở gói trả phí ngay khi người dùng tới trang "cảm ơn". Ai đó gõ thẳng địa chỉ trang
đó và được dùng gói miễn phí. Một ứng dụng khác không bao giờ kiểm tra webhook có thật sự đến từ
dịch vụ thanh toán không, nên ai cũng gửi được tin "đã trả" giả.

## Your decision
Ai lo phần tiền? Lựa chọn an toàn: một dịch vụ thanh toán nổi tiếng, dùng trang thanh toán do
chính họ chạy. Không bao giờ lưu số thẻ. Chỉ mở tính năng từ một webhook đã được kiểm tra. Trước
khi chạy thật, thử các trường hợp đã trả, lỗi, hoàn tiền và hủy trong chế độ thử (test mode) của
dịch vụ.

Thuế, hoàn tiền và hóa đơn có luật riêng, khác nhau ở mỗi nước. Hãy hỏi kế toán hoặc chuyên gia
thuế trước khi thu tiền thật.

## Tell your agent
"Cho tôi xem ứng dụng này quyết định thế nào là người dùng đã trả tiền. Đảm bảo nó chỉ mở tính
năng sau một webhook đã được kiểm tra là đến từ dịch vụ thanh toán. Viết bài kiểm thử (test) cho
các trường hợp đã trả, lỗi, hoàn tiền và hủy, dùng chế độ thử. Không bao giờ lưu số thẻ."
