---
id: checklist/security
title: Bảo mật cơ bản
summary: Những ổ khóa cơ bản mọi ứng dụng có người dùng thật đều cần, cho khóa, dữ liệu, đăng nhập và cập nhật.
when: Chạy danh sách này trước khi ra mắt, sau khi thêm đăng nhập hoặc thanh toán, và vài tháng một lần.
items:
  - id: check/secrets-in-repo
  - id: check/open-database
  - id: concept/authentication
    ask: Người dùng có đăng nhập qua một dịch vụ đăng nhập đáng tin cậy, không phải loại bạn tự làm? Chọn có nếu không ai phải đăng nhập.
    severity: high
  - id: check/no-auth-payment-tests
  - id: check/vulnerable-dependencies
  - id: check/no-gitignore
  - id: concept/logs
    ask: Nhật ký (log) của bạn có bỏ ra ngoài mật khẩu, khóa và số thẻ không?
    severity: high
  - id: concept/data-sensitivity
    ask: Bạn có biết dữ liệu nào trong ứng dụng là dữ liệu cá nhân hay nhạy cảm, và nó được giữ ở đâu không?
    severity: medium
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Phần lớn các vụ đột nhập vào ứng dụng nhỏ đều không có gì cao siêu. Một khóa bỏ quên trong code,
một cơ sở dữ liệu (database) ai cũng đọc được, hay một gói cũ có lỗ hổng đã biết là đủ.

Danh sách này gồm những điều cơ bản đó. Mỗi mục dẫn tới một thẻ nói cách nhận ra và cách sửa. Hãy
làm các mục nghiêm trọng trước.

Đạt hết danh sách không có nghĩa ứng dụng của bạn an toàn trước mọi thứ. Nếu bạn giữ dữ liệu sức
khỏe, tiền bạc hay dữ liệu của trẻ em, hãy nhờ thêm một chuyên gia bảo mật xem qua.
