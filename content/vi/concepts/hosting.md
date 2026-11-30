---
id: concept/hosting
title: Nơi ứng dụng của bạn chạy (hosting)
summary: Những máy tính trên mạng chạy ứng dụng giúp bạn, và cái được, cái mất của từng loại dịch vụ chạy ứng dụng.
stage: system-design
level: beginner
related: [concept/deployment, concept/environments, concept/costs]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Hosting là thuê máy tính trên mạng để chạy ứng dụng của bạn cả ngày. Bạn không thấy những máy
đó. Bạn gửi code lên, và dịch vụ chạy ứng dụng (host) chạy nó cho bạn.

Nó giống như thuê một cửa hàng. Có chủ nhà lo giúp bạn việc dọn dẹp, khóa cửa và sửa chữa. Có
chủ nhà chỉ đưa bạn một căn phòng trống và chùm chìa khóa.

## Why it matters
Host ảnh hưởng đến chi phí, tốc độ, việc đưa thay đổi lên mạng khó hay dễ, và bạn phải tự trông
coi bao nhiêu. Chọn đúng host thì bạn dành thời gian cho ứng dụng, thay vì cho máy chủ (server).

## What goes wrong without it
Có người thuê một máy chủ trống vì nó rẻ. Họ không bao giờ cài bản cập nhật bảo mật. Một năm
sau, máy bị tấn công và bị dùng để gửi thư rác, rồi host tắt nó đi.

Đi theo hướng ngược lại cũng có cái giá. Một số host dễ dùng trở nên đắt khi bạn có nhiều người
dùng.

## Your decision
Chọn loại host nào? Lựa chọn an toàn: một nền tảng có sẵn (managed platform) đưa lên mạng
(deploy) thẳng từ Git, cho bạn bản chạy thử (test copy) miễn phí, và tự lo HTTPS cùng các bản
cập nhật. Chọn host ở khu vực có nhiều người dùng của bạn nhất. Chỉ chuyển sang loại cho bạn
nhiều quyền kiểm soát hơn khi có lý do rõ ràng.

## Tell your agent
"Cho tôi biết ứng dụng này đang chạy ở đâu và host lo giúp tôi những gì, như cập nhật, HTTPS và
sao lưu. Rồi liệt kê những gì tôi phải tự trông coi, và chi phí ước tính mỗi tháng khi số người
dùng gấp 10 lần hiện nay."
