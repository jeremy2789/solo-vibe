---
id: concept/data-sensitivity
title: Dữ liệu của bạn riêng tư đến mức nào (data sensitivity)
summary: Xếp dữ liệu của ứng dụng theo mức thiệt hại nếu bị lộ, để bạn bảo vệ kỹ nhất những phần nhạy cảm nhất.
stage: requirements
level: beginner
related: [concept/privacy-basics, concept/security-checklist, concept/authorization, concept/backups]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Không phải dữ liệu nào cũng như nhau. Một danh sách tên chó có rủi ro thấp. Địa chỉ email là
thông tin cá nhân. Ghi chú sức khỏe, thông tin thanh toán, số giấy tờ tùy thân và mọi thứ về trẻ
em là rất nhạy cảm. Độ nhạy cảm của dữ liệu (data sensitivity) nghĩa là xếp dữ liệu theo mức
thiệt hại nếu nó bị lộ.

Nó giống sự khác nhau giữa một cái kho chứa đồ và một két sắt ngân hàng. Cả hai đều có khóa,
nhưng không cùng một loại khóa.

## Why it matters
Dữ liệu càng nhạy cảm thì càng cần bảo vệ chặt, và càng có nhiều luật áp dụng. Biết sớm giúp bạn
thiết kế cho phù hợp, hoặc chọn không lưu nó.

## What goes wrong without it
Một ứng dụng đặt lịch trị liệu tâm lý lưu ghi chú buổi trị liệu trong cùng một bảng mở với hồ sơ
công khai. Một vụ lộ dữ liệu là thảm họa cho khách hàng, và có thể khiến chủ ứng dụng bị phạt và
bị kiện.

## Your decision
Dữ liệu nhạy cảm nhất bạn sẽ giữ là gì? Lựa chọn an toàn: liệt kê mọi loại dữ liệu và đánh dấu
là thấp, cá nhân hay nhạy cảm. Đừng lưu dữ liệu nhạy cảm nếu tránh được. Để một dịch vụ thanh
toán giữ số thẻ, để bạn không bao giờ nhìn thấy chúng.

Nếu bạn sẽ giữ dữ liệu về sức khỏe, tiền bạc hay trẻ em, hãy nhờ chuyên gia xem lại thiết kế và
nghĩa vụ pháp lý trước khi ra mắt. Quy định khác nhau theo từng nước và có thể rất nghiêm.

## Tell your agent
"Liệt kê mọi loại dữ liệu mà ứng dụng này lưu hoặc định lưu. Đánh dấu mỗi loại là thấp, cá nhân
hay nhạy cảm, và nói vì sao. Với mọi thứ nhạy cảm, cho tôi biết hiện nay nó được bảo vệ thế nào
và liệu ta có thể tránh lưu nó không."
