---
id: concept/secrets
title: Thông tin bí mật (khóa API và mật khẩu)
summary: Mật khẩu và khóa mà ứng dụng của bạn dùng để kết nối với dịch vụ khác. Đừng để chúng nằm trong code.
stage: setup
level: beginner
related: [concept/version-control, concept/deployment]
review: draft
last_reviewed: 2026-11-30
---
## In plain words
Thông tin bí mật (secret) là mật khẩu mà ứng dụng của bạn dùng: một khóa API (API key) để nhận
thanh toán, mật khẩu của cơ sở dữ liệu, hay một mã truy cập (token) để gửi email. Nó giống chìa
khóa nhà bạn. Ai có chìa khóa thì vào được nhà.

Thông tin bí mật nên nằm trong biến môi trường (environment variable), tức là phần cài đặt lưu
bên ngoài code. Trên máy tính của bạn, đó là tệp `.env`. Trên dịch vụ chạy ứng dụng (host), đó
là trang cài đặt.

## Why it matters
Code thường được chia sẻ, sao chép và đẩy lên một nơi lưu code. Nếu thông tin bí mật nằm trong
code, nó cũng đi theo. Các chương trình tự động (bot) quét code công khai cả ngày để tìm khóa, và
dùng khóa chỉ sau vài phút.

## What goes wrong without it
Một khóa thanh toán hoặc khóa AI bị dán vào code, rồi bị đẩy lên một kho code công khai (public
repo). Đến sáng, ai đó đã dùng nó tiêu hàng nghìn đô la, hoặc đã đọc dữ liệu khách hàng của bạn.
Xóa tệp sau đó cũng không giúp được gì: khóa vẫn còn trong lịch sử Git.

## Your decision
Thông tin bí mật của bạn sẽ nằm ở đâu? Lựa chọn an toàn: trên máy tính, dùng tệp `.env` có ghi
trong `.gitignore`. Với ứng dụng đang chạy thật, dùng phần cài đặt biến môi trường của host. Nếu
một khóa từng nằm trong code, hãy đổi khóa (rotate): tạo khóa mới và tắt khóa cũ.

## Tell your agent
"Tìm mọi mật khẩu, khóa API và token trong dự án này. Chuyển chúng sang biến môi trường, thêm .env
vào .gitignore, tạo tệp .env.example với các giá trị để trống, và liệt kê những khóa tôi phải
đổi."
