---
id: concept/environments
title: Môi trường thử và môi trường thật
summary: Các bản riêng của ứng dụng để thử nghiệm và để phục vụ người dùng thật, để việc thử không bao giờ đụng vào dữ liệu thật.
stage: setup
level: beginner
related: [concept/secrets, concept/deployment, concept/migrations, concept/backups]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Một môi trường (environment) là một bản đang chạy của ứng dụng, có cơ sở dữ liệu (database) và
phần cài đặt riêng. Phần lớn dự án có ít nhất hai môi trường. Bản chạy thử (staging) là nơi bạn
và trợ lý AI (agent) thử thay đổi. Bản đang chạy thật (production) là thứ người dùng thật nhìn
thấy.

Hãy nghĩ đến một nhà hàng. Đầu bếp thử món mới trong bếp sau trước khi đưa nó vào thực đơn.

## Why it matters
Trợ lý AI có lúc sai, và con người cũng vậy. Một bản chạy thử giúp bạn bắt lỗi trước khi khách
hàng gặp phải. Nó cũng giữ dữ liệu thử giả không lẫn vào dữ liệu thật của bạn.

## What goes wrong without it
Bạn nhờ trợ lý AI "đặt lại dữ liệu mẫu". Nó chạy lệnh trên cơ sở dữ liệu duy nhất bạn có, chính
là cơ sở dữ liệu thật. Mọi đơn hàng thật đều mất. Hoặc một tính năng làm dở đến tay mọi người
dùng cùng lúc.

## Your decision
Bạn sẽ chạy bao nhiêu môi trường? Lựa chọn an toàn: hai. Một bản chạy thử và một bản đang chạy thật,
mỗi bản có cơ sở dữ liệu riêng và khóa riêng. Thay đổi đi vào bản chạy thử trước. Chỉ bạn quyết định
khi nào chúng được chạy thật.

Điều phải đánh đổi: bản thứ hai tốn thời gian thiết lập và có thể thêm một khoản phí nhỏ mỗi
tháng. Phần lớn dịch vụ chạy ứng dụng (host) có bản xem trước miễn phí hoặc rẻ, nên hãy bắt
đầu từ đó.

## Tell your agent
"Thiết lập một môi trường thử riêng cho ứng dụng này, có cơ sở dữ liệu riêng và khóa riêng. Đảm
bảo không có phần cài đặt hay khóa nào dùng chung với ứng dụng đang chạy thật. Sau đó cho tôi
biết cách thử một thay đổi trên bản chạy thử và cách đưa nó sang bản đang chạy thật."
