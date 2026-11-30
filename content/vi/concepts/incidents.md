---
id: concept/incidents
title: Khi có sự cố (incidents)
summary: Một kế hoạch bình tĩnh cho việc phải làm khi ứng dụng hỏng hoặc lộ dữ liệu, viết sẵn trước khi chuyện xảy ra.
stage: operate
level: intermediate
related: [concept/logs, concept/backups, concept/uptime-monitoring, concept/error-tracking]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Sự cố (incident) là bất cứ điều gì đang gây hại cho người dùng ngay lúc này: ứng dụng sập, thanh
toán lỗi, hay dữ liệu bị lộ. Sổ tay xử lý sự cố (runbook) là một trang ngắn ghi các bước theo
thứ tự. Bạn làm theo nó, thay vì phải tự nghĩ cho rõ ràng khi đang hoảng.

Nó giống như diễn tập chữa cháy. Bạn tính lối thoát vào một ngày bình yên, không phải lúc đang
cháy.

## Why it matters
Ứng dụng nào cũng có sự cố. Thiệt hại lớn hay nhỏ tùy vào việc bạn phát hiện nhanh cỡ nào, xử lý
bình tĩnh ra sao và báo cho người dùng rõ ràng thế nào. Có kế hoạch, hàng giờ hoảng loạn trở
thành vài phút làm theo các bước.

## What goes wrong without it
Một bản cập nhật lỗi làm hỏng phần đăng nhập. Trong lúc vội, bạn nhờ trợ lý AI (agent) sửa ngay
trên ứng dụng đang chạy thật. Bản sửa làm hỏng luôn cả thanh toán. Người dùng không nghe tin gì
suốt sáu tiếng, rồi để lại những đánh giá giận dữ.

## Your decision
Kế hoạch của bạn là gì? Lựa chọn an toàn: một trang trong kho code (repo) ghi các bước sau. Một,
chặn thiệt hại: quay về bản chạy tốt gần nhất (roll back), hoặc tắt tính năng đó. Hai, báo cho
người dùng bằng lời dễ hiểu: lỗi gì và khi nào bạn báo tiếp. Ba, sửa trên bản chạy thử (test
copy) trước. Bốn, ghi lại chuyện đã xảy ra và một thay đổi để nó không lặp lại. Hãy tìm chỗ hổng
trong cách làm, đừng đổ lỗi cho người.

Nếu dữ liệu cá nhân bị lộ, nhiều nước bắt bạn báo cáo trong vòng vài ngày. Hãy hỏi ý kiến luật
sư thật nhanh.

## Tell your agent
"Viết một trang sổ tay xử lý sự cố cho ứng dụng này. Ghi cách quay về bản chạy tốt gần nhất và
cách khôi phục cơ sở dữ liệu (database) từ bản sao lưu (backup). Thêm chỗ xem nhật ký (logs) và
lỗi, cùng một mẫu tin nhắn ngắn để báo cho người dùng chuyện đang xảy ra."
