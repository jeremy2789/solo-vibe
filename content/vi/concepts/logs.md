---
id: concept/logs
title: Nhật ký của ứng dụng (logs)
summary: Những ghi chú có giờ mà ứng dụng viết ra khi chạy, để bạn xem chuyện gì đã xảy ra khi có lỗi.
stage: operate
level: beginner
related: [concept/error-tracking, concept/incidents, concept/privacy-basics]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Nhật ký (logs) là những ghi chú ngắn ứng dụng viết ra khi chạy, mỗi dòng kèm thời gian. "Người
dùng đã đăng nhập." "Thanh toán lỗi: thẻ bị từ chối." "Đã gửi email." Dịch vụ chạy ứng dụng
(host) giữ chúng, và bạn tìm kiếm trong đó được.

Nó giống sổ nhật ký của một con tàu. Khi có chuyện, bạn đọc lại và thấy điều gì đã xảy ra ngay
trước đó.

## Why it matters
Khi người dùng nói "nó không chạy", nhật ký cho bạn biết chuyện gì thật sự đã xảy ra. Không có
nhật ký, bạn và trợ lý AI (agent) chỉ có thể đoán.

## What goes wrong without it
Một khách hàng nói họ đã trả tiền nhưng không vào dùng được. Không có nhật ký, nên bạn không biết
thanh toán bị lỗi, tin báo từ dịch vụ thanh toán bị mất, hay ứng dụng bị sập. Bạn hoàn tiền cho
họ và mong chuyện đó đừng lặp lại.

Ghi quá nhiều cũng có hại. Những ứng dụng ghi lại toàn bộ yêu cầu (request) sẽ lưu cả mật khẩu,
mã truy cập (token) và dữ liệu cá nhân dưới dạng chữ không mã hóa, ở nơi nhiều người đọc được.

## Your decision
Ứng dụng của bạn sẽ ghi gì, và giữ trong bao lâu? Lựa chọn an toàn: ghi các sự kiện quan trọng
(đăng nhập, thanh toán, lỗi) kèm thời gian và mã người dùng (user ID). Không bao giờ ghi mật khẩu,
khóa, số thẻ hay đầy đủ thông tin cá nhân. Giữ nhật ký 30 ngày, trừ khi bạn có lý do để giữ lâu
hơn.

## Tell your agent
"Kiểm tra xem ứng dụng này ghi gì vào nhật ký. Đảm bảo việc đăng nhập, thanh toán và lỗi đều được
ghi kèm thời gian và mã người dùng. Bỏ mọi chỗ ghi mật khẩu, token, số thẻ hay đầy đủ thông tin
cá nhân. Cho tôi biết đọc nhật ký ở đâu và chúng được giữ bao lâu."
