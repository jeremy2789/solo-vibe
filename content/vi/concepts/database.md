---
id: concept/database
title: Nơi dữ liệu nằm (database)
summary: Một kho có trật tự cho dữ liệu của ứng dụng, như người dùng và đơn hàng, vẫn an toàn khi ứng dụng khởi động lại.
stage: system-design
level: beginner
related: [concept/data-model, concept/backups, concept/migrations]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Cơ sở dữ liệu (database) là nơi ứng dụng cất dữ liệu: tài khoản, bài đăng, đơn hàng. Nó giống
một bộ bảng tính rất nghiêm ngặt. Mỗi bảng có các cột cố định, và nhiều người có thể đọc và ghi
cùng lúc mà không bị lẫn lộn.

Có hai loại chính. Cơ sở dữ liệu quan hệ (thường gọi là SQL) dùng các bảng nối với nhau. Cơ sở
dữ liệu dạng tài liệu lưu các bản ghi linh hoạt, hơi giống những tập ghi chú.

## Why it matters
Code của bạn có thể dựng lại từ Git. Dữ liệu của người dùng thì không. Cơ sở dữ liệu là phần quý
nhất và dễ hỏng nhất của ứng dụng. Vì vậy nó nằm ở đâu và ai vào được nó là chuyện rất quan
trọng.

## What goes wrong without it
Một phiên bản đầu lưu dữ liệu thành các tệp trên máy chủ. Dịch vụ chạy ứng dụng (host) khởi
động lại máy chủ, như host vẫn thường làm, và các tệp bị xóa sạch. Hoặc cơ sở dữ liệu được dựng
mà không có quy tắc truy cập, và ai trên mạng cũng đọc được.

## Your decision
Loại cơ sở dữ liệu nào, và ai vận hành nó? Lựa chọn an toàn: một cơ sở dữ liệu quan hệ dạng dịch
vụ có sẵn (managed service). Host của bạn hoặc một dịch vụ cơ sở dữ liệu vận hành, vá lỗi và sao
lưu (backup) nó. Cơ sở dữ liệu quan hệ hợp với phần lớn ứng dụng và trợ lý AI (agent) hiểu rõ
chúng.

Điều phải đánh đổi: dịch vụ có sẵn tốn một ít tiền mỗi tháng và bạn phụ thuộc vào nhà cung cấp.
Hãy chắc rằng bạn xuất được dữ liệu ra.

## Tell your agent
"Cho tôi biết ứng dụng này lưu dữ liệu ở đâu, đó là loại cơ sở dữ liệu nào, và ai vận hành nó.
Kiểm tra rằng nó không mở ra mạng cho ai cũng vào được, rằng nó có tự động sao lưu, và rằng tôi
xuất được toàn bộ dữ liệu."
