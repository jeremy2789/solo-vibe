---
id: story/tested-on-live
title: Lần thử làm trừ tiền khách thật
summary: Một ví dụ ghép từ nhiều chuyện hay gặp, không phải một chuyện có thật. Một người thử thay đổi phần thanh toán trên bản duy nhất của ứng dụng, bản đang chạy thật.
checks: [check/single-environment, check/no-auth-payment-tests]
concepts: [concept/environments, concept/testing-basics]
review: draft
last_reviewed: 2026-12-01
---
## What happened
Một người làm ứng dụng chỉ có một bản của ứng dụng, là bản đang chạy thật. Họ nhờ trợ lý AI
(agent) thêm mã giảm giá vào trang thanh toán. Không có chỗ nào khác để thử, nên thay đổi đi thẳng
lên trang web đang chạy thật.

Một lỗi nhỏ trong thay đổi đó trừ tiền một số khách hai lần. Không có bài kiểm thử (test) tự động
nào cho phần thanh toán, nên không có gì bắt được lỗi. Suốt vài giờ, không ai nhận ra.

## What it cost
Người làm ứng dụng hoàn tiền mọi lần trừ hai lần, và còn trả thêm phí thanh toán. Một loạt email
bực bội gửi đến, rồi vài đánh giá của khách đầy giận dữ theo sau. Sửa lỗi mất mười phút. Dọn hậu
quả mất một tuần.

## The lesson
Hãy thử thay đổi trên một bản chạy thử (staging) trước, với cơ sở dữ liệu (database) riêng và khóa
thanh toán thử. Người dùng thật chỉ nên thấy một thay đổi sau khi nó chạy tốt ở đó.

Bài kiểm thử tự động (những bước kiểm tra nhỏ chạy ở mỗi lần thay đổi) cho đăng nhập và thanh toán
sẽ bắt được những lỗi tốn kém trước khi người dùng gặp phải.

## Tell your agent
"Hãy dựng một bản chạy thử riêng cho ứng dụng này, với cơ sở dữ liệu riêng và khóa thanh toán thử.
Tôi muốn thử thay đổi ở đó trước khi người dùng thấy. Sau đó thêm bài kiểm thử tự động cho đăng
nhập và thanh toán. Cho chúng chạy trước mỗi lần đưa lên mạng (deploy), và dừng việc đưa lên mạng
nếu có một bài không đạt."
