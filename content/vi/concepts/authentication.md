---
id: concept/authentication
title: Đăng nhập (authentication)
summary: Kiểm tra một người là ai trước khi cho họ vào, bằng mật khẩu, một link gửi qua email hoặc một tài khoản khác.
stage: build
level: beginner
related: [concept/authorization, concept/secrets]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Đăng nhập chứng minh bạn là ai (xác thực đăng nhập, authentication). Hãy nghĩ đến quầy lễ tân
khách sạn. Họ xem giấy tờ của bạn trước khi đưa thẻ phòng. Thẻ đó mở được những cửa nào là một
câu hỏi riêng: ai được xem và sửa gì (phân quyền, authorization).

## Why it matters
Phần lớn ứng dụng giữ dữ liệu thuộc về một ai đó. Đăng nhập là cửa trước dẫn vào dữ liệu đó. Một
cách đăng nhập yếu để người lạ đi vào dưới tên người dùng của bạn.

## What goes wrong without it
Một hệ thống đăng nhập tự làm lưu mật khẩu dưới dạng chữ thường, không mã hóa. Một lỗi làm lộ
bảng người dùng, và mọi mật khẩu đều bị lộ. Nhiều người dùng lại một mật khẩu ở nhiều nơi, nên
tài khoản email và ngân hàng của họ giờ cũng gặp nguy.

## Your decision
Mọi người sẽ đăng nhập bằng cách nào? Lựa chọn an toàn: dùng một dịch vụ đăng nhập đáng tin thay
vì tự làm. Để dịch vụ đó lưu mật khẩu, gửi email đặt lại mật khẩu và giữ người dùng ở trạng thái
đăng nhập. Bật đăng nhập hai bước cho tài khoản quản trị.

## Tell your agent
"Giải thích bằng lời đơn giản cách đăng nhập hoạt động trong ứng dụng này. Kiểm tra rằng mật
khẩu không bao giờ được lưu hay ghi vào nhật ký dưới dạng chữ thường, rằng phiên đăng nhập có
hết hạn, và rằng link đặt lại mật khẩu chỉ dùng được một lần. Cho tôi xem mọi vấn đề trước khi
bạn thay đổi gì."
