---
id: concept/security-checklist
title: Danh sách kiểm tra bảo mật trước khi ra mắt
summary: Một danh sách ngắn những lỗ hổng bảo mật hay gặp nhất cần bịt lại trước khi có người dùng và dữ liệu thật.
stage: ship
level: intermediate
related: [concept/secrets, concept/authorization, concept/dependency-updates, concept/domain-and-https]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Danh sách kiểm tra bảo mật là một danh sách ngắn những thứ cần kiểm tra trước khi ra mắt. Nó không
làm bạn an toàn tuyệt đối. Nó bịt những lỗ hổng mà kẻ tấn công thử đầu tiên, giống như bạn kiểm
tra khóa cửa và cửa sổ trước một chuyến đi.

## Why it matters
Các chương trình tự động (bot) quét ứng dụng mới chỉ vài giờ sau khi ra mắt. Chúng tìm đi tìm lại
vài lỗi quen thuộc. Sửa vài lỗi đó là đã che được phần lớn rủi ro cho một ứng dụng nhỏ.

## What goes wrong without it
Một ứng dụng ra mắt với cơ sở dữ liệu (database) để ngỏ, một gói phần mềm cũ có lỗ hổng đã biết,
và một trang quản trị không có mật khẩu. Trong vòng một tuần, email của khách hàng bị đem bán. Chủ
ứng dụng phải báo cho mọi người dùng và có thể bị phạt.

## Your decision
Bạn có chạy danh sách kiểm tra trước khi ra mắt, rồi chạy lại vài tháng một lần không? Lựa chọn an
toàn: có. Kiểm tra ít nhất những điều sau:

- Không có thông tin bí mật (secret) trong code hay trong lịch sử của nó.
- Mọi trang và mọi đường dẫn API (API route) đều kiểm tra đăng nhập và quy tắc truy cập trên máy
  chủ.
- Không ai vào được cơ sở dữ liệu từ internet mở.
- Dùng HTTPS ở mọi nơi.
- Các gói phần mềm không có lỗ hổng nghiêm trọng đã biết.
- Sao lưu (backup) đang bật và đã thử khôi phục.
- Đăng ký và đăng nhập có giới hạn số lần thử lại.

Nếu bạn xử lý tiền, dữ liệu sức khỏe hay dữ liệu trẻ em, hãy trả tiền thuê một chuyên gia bảo mật
xem lại trước khi ra mắt.

## Tell your agent
"Kiểm tra bảo mật ứng dụng này trước khi ra mắt. Tìm thông tin bí mật trong code, các đường dẫn
không kiểm tra quyền truy cập và cơ sở dữ liệu để ngỏ. Kiểm tra thêm việc thiếu HTTPS, gói có lỗ
hổng đã biết, thiếu sao lưu và đăng nhập không giới hạn số lần thử. Liệt kê những gì bạn tìm thấy
theo mức độ nghiêm trọng. Đừng sửa gì cho đến khi tôi nói sửa cái nào."
