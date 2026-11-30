---
id: concept/testing-basics
title: Kiểm thử tự động (testing basics)
summary: Những chương trình nhỏ kiểm tra ứng dụng vẫn chạy sau mỗi thay đổi, để bạn bắt lỗi trước khi người dùng gặp.
stage: build
level: beginner
related: [concept/small-steps, concept/payments, concept/authentication]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Bài kiểm thử (test) là một chương trình nhỏ dùng thử ứng dụng của bạn và kiểm tra kết quả. Ví dụ:
"đăng nhập bằng mật khẩu sai và chắc chắn bị từ chối". Trợ lý AI (agent) có thể chạy mọi bài kiểm
thử trong một phút sau mỗi thay đổi. Nó giống danh sách kiểm tra mà phi công làm trước mỗi chuyến
bay.

## Why it matters
Trợ lý AI sửa nhiều tệp cùng lúc. Một bản sửa ở chỗ này có thể lặng lẽ làm hỏng chỗ khác. Bài kiểm
thử bắt được lỗi đó ngay, khi thay đổi còn nhỏ và dễ hoàn tác.

## What goes wrong without it
Bạn nhờ trợ lý AI dọn gọn biểu mẫu đăng ký. Nó cũng đổi luôn cách kiểm tra mật khẩu. Giờ mật khẩu
nào cũng vào được mọi tài khoản. Không ai để ý cho đến khi một người dùng đăng nhập thành người
khác.

## Your decision
Cái gì luôn phải được kiểm thử? Lựa chọn an toàn: bạn không cần kiểm thử mọi thứ. Bắt đầu với
những phần mà một lỗi làm mất tiền hoặc mất lòng tin: đăng nhập, quy tắc truy cập và thanh toán.
Yêu cầu một bài kiểm thử cho mỗi tính năng mới. Cho các bài kiểm thử tự chạy trước khi bất cứ thứ
gì được đưa lên mạng.

Cái giá phải trả: viết bài kiểm thử tốn thời gian, và phải cập nhật khi tính năng thay đổi. Hãy
giữ chúng ít thôi, tập trung vào những gì quan trọng nhất.

## Tell your agent
"Viết bài kiểm thử tự động cho những phần quan trọng nhất của ứng dụng này: đăng nhập, ai được xem
dữ liệu của ai, và thanh toán. Đặt tên rõ ràng, nói lên mỗi bài kiểm tra cái gì. Chạy chúng và cho
tôi xem kết quả. Từ giờ trở đi, chạy mọi bài kiểm thử sau mỗi thay đổi."
