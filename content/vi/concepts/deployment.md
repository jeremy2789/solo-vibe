---
id: concept/deployment
title: Đưa ứng dụng lên mạng (deployment)
summary: Chuyển ứng dụng từ máy tính của bạn lên một máy chủ để người thật dùng được.
stage: ship
level: beginner
related: [concept/version-control, concept/secrets, concept/backups]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Đưa lên mạng (deploy) nghĩa là chép ứng dụng của bạn sang một máy tính trên internet (máy chủ
hay dịch vụ chạy ứng dụng, host) để người khác dùng được. Phần lớn host có thể tự đưa lên mạng
cho bạn mỗi lần bạn đẩy code lên nơi lưu code.

Hãy giữ hai bản của ứng dụng: một bản chạy thử (staging) để bạn thử thay đổi, và bản đang chạy
thật (production) mà người dùng thật nhìn thấy.

## Why it matters
Nếu bạn sửa thẳng trên ứng dụng đang chạy thật, mọi lỗi sẽ đến tay người dùng thật ngay lập tức.
Một bản chạy thử giúp bạn bắt lỗi trước. Tự động đưa lên mạng từ Git nghĩa là bạn có thể quay về
bản chạy tốt gần nhất (roll back) chỉ với một cú nhấp.

## What goes wrong without it
Bạn thử một tính năng mới trên ứng dụng đang chạy thật. Nó làm hỏng trang thanh toán suốt hai
giờ vào một ngày đông khách. Bạn không biết thay đổi nào gây ra lỗi, và không có cách nhanh nào
để quay lại.

## Your decision
Ứng dụng sẽ chạy ở đâu, và bạn có bản chạy thử không? Lựa chọn an toàn: một host tự đưa lên mạng
từ code của bạn, và một bản chạy thử riêng có cơ sở dữ liệu (database) riêng. Đặt thông tin bí
mật (secret) trong phần cài đặt của host, không bao giờ trong code.

## Tell your agent
"Thiết lập việc đưa lên mạng từ nơi lưu code của tôi với hai môi trường: bản chạy thử và bản đang chạy thật,
mỗi môi trường có cơ sở dữ liệu và thông tin bí mật riêng. Giải thích cách tôi kiểm tra một
thay đổi trên bản chạy thử và cách quay bản đang chạy thật về bản cũ nếu có gì hỏng."
