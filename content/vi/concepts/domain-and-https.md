---
id: concept/domain-and-https
title: Địa chỉ web và ổ khóa của bạn (domain và HTTPS)
summary: Địa chỉ web của riêng bạn, và lớp mã hóa giữ kín những gì người dùng gửi đến đó.
stage: ship
level: beginner
related: [concept/deployment, concept/hosting]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Tên miền (domain) là địa chỉ của ứng dụng trên web, như `example.com`. Bạn thuê nó theo năm từ
một nơi bán tên miền. DNS là cuốn sổ địa chỉ chỉ tên miền của bạn đến dịch vụ chạy ứng dụng
(host).

HTTPS là ổ khóa trên thanh địa chỉ của trình duyệt. Nó xáo trộn những gì đi giữa người dùng và
ứng dụng, để không ai ở giữa đọc được mật khẩu hay số thẻ. Nó giống một phong bì dán kín thay vì
một tấm bưu thiếp.

## Why it matters
Trình duyệt cảnh báo mọi người tránh xa các trang không có HTTPS, và nhiều tính năng không chạy
nếu thiếu nó. Tên miền riêng cũng tạo lòng tin, và cho bạn đổi host mà không phải đổi địa chỉ.

## What goes wrong without it
Một trang đăng nhập chạy không có HTTPS. Một người dùng cùng wifi quán cà phê đọc được mật khẩu
của người dùng khi nó được gửi đi. Hoặc tên miền được đăng ký bằng tài khoản cá nhân của một
thành viên trong nhóm. Người đó nghỉ, tên miền hết hạn, và người khác mua mất.

## Your decision
Tên miền nào, và ai sở hữu nó? Lựa chọn an toàn: đăng ký tên miền bằng một tài khoản bạn kiểm
soát, có bật đăng nhập hai bước và tự động gia hạn. Dùng HTTPS tự động miễn phí của host. Chuyển
mọi lượt truy cập HTTP thường sang HTTPS.

## Tell your agent
"Kiểm tra rằng ứng dụng này dùng HTTPS trên mọi trang và chuyển các lượt truy cập HTTP thường
sang HTTPS. Cho tôi biết tôi cần những bản ghi DNS nào để chỉ tên miền đến host, và cách kiểm tra
chứng chỉ HTTPS tự gia hạn."
