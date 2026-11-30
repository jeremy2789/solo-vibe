---
id: concept/uptime-monitoring
title: Biết khi ứng dụng ngừng chạy (uptime monitoring)
summary: Một dịch vụ ghé thăm ứng dụng của bạn vài phút một lần và báo cho bạn nếu nó không trả lời.
stage: operate
level: beginner
related: [concept/error-tracking, concept/incidents, concept/non-functional-needs]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Theo dõi thời gian hoạt động (uptime monitoring) là một con robot ghé thăm ứng dụng của bạn từ bên
ngoài, vài phút một lần. Nếu ứng dụng không trả lời, hoặc trả về lỗi, nó gửi cảnh báo cho bạn.
Thời gian hoạt động (uptime) là phần thời gian ứng dụng chạy được, như 99,9 phần trăm.

Nó giống một người hàng xóm mỗi sáng liếc qua cửa hàng của bạn, và gọi cho bạn nếu đèn tắt.

## Why it matters
Ứng dụng ngừng chạy vì những lý do rất bình thường: tên miền hết hạn, ổ đĩa đầy, một dịch vụ bị
sập, một bản cập nhật lỗi. Theo dõi lỗi (error tracking) chỉ thấy lỗi bên trong một ứng dụng đang
chạy. Nếu cả ứng dụng ngừng chạy, chỉ một lần kiểm tra từ bên ngoài mới phát hiện được.

## What goes wrong without it
Tên miền của bạn không gia hạn được vào tối thứ Sáu. Cả cuối tuần không ai vào được ứng dụng. Sáng
thứ Hai, bạn mới biết qua một email giận dữ, sau một cuối tuần mất lượt đăng ký.

## Your decision
Bạn có thêm việc kiểm tra thời gian hoạt động không? Lựa chọn an toàn: có, trước khi ra mắt. Dùng
một dịch vụ theo dõi kiểm tra trang chính và một thao tác quan trọng, như trang đăng nhập, năm
phút một lần. Gửi cảnh báo về điện thoại của bạn. Nhiều dịch vụ có gói miễn phí. Thêm một trang
trạng thái đơn giản nếu khách hàng phụ thuộc vào bạn.

Cái giá phải trả: cảnh báo lúc nửa đêm có thể gây căng thẳng. Hãy chọn cảnh báo nào được đánh thức
bạn, và cảnh báo nào chờ tới sáng.

## Tell your agent
"Thêm vào ứng dụng này một trang kiểm tra sức khỏe đơn giản, xác nhận ứng dụng và cơ sở dữ liệu
đang chạy tốt. Rồi cho tôi biết một công cụ theo dõi bên ngoài nên kiểm tra những trang nào, bao
lâu một lần, và thế nào thì tính là ngừng chạy."
