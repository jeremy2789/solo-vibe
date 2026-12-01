---
id: story/no-backup-no-restore
title: Bản sao lưu chưa từng có
summary: Một ví dụ ghép từ nhiều chuyện hay gặp, không phải một chuyện có thật. Một chủ cửa hàng tin vào ô sao lưu đã đánh dấu từ lâu, và nó hỏng đúng vào ngày xấu.
checks: [check/no-backups]
concepts: [concept/backups, concept/incidents]
review: draft
last_reviewed: 2026-12-01
---
## What happened
Khi ứng dụng mới chạy thật, một chủ cửa hàng đánh dấu ô "bật sao lưu (backup)" trong phần cài đặt
của dịch vụ chạy ứng dụng (host). Một năm sau, một bản cập nhật lỗi làm lộn xộn bảng đơn hàng. Giá
bị gắn vào sai đơn, và một số đơn biến mất.

Chủ cửa hàng định khôi phục (restore) và gặp hai điều bất ngờ. Việc sao lưu đã dừng từ nhiều tháng
trước, khi gói dịch vụ thay đổi. Còn những bản còn lại chỉ lùi về bảy ngày, nhưng lỗi đã bắt đầu
từ trước đó. Chưa ai từng thử khôi phục, nên không ai biết các bước.

## What it cost
Đơn hàng của nhiều tuần đã mất. Chủ cửa hàng làm lại chúng bằng tay từ email và sao kê ngân hàng,
mất nhiều ngày. Trong suốt thời gian đó, đơn hàng phải chờ, và một số khách đòi trả lại tiền.

## The lesson
Một bản sao lưu bạn chưa từng khôi phục chỉ là một hy vọng, không phải một kế hoạch. Hãy khôi phục
một bản vào một bản chạy thử (test copy) ít nhất một lần, và ghi lại các bước. Mỗi tháng, hãy kiểm
tra rằng việc sao lưu vẫn chạy, và các bản lưu lùi đủ xa để bắt được một lỗi diễn ra từ từ.

## Tell your agent
"Hãy tìm hiểu dữ liệu của ứng dụng này được sao lưu thế nào: sao lưu những gì, bao lâu một lần,
mỗi bản được giữ bao lâu, và giữ ở đâu. Sau đó hướng dẫn tôi khôi phục bản sao lưu mới nhất vào
một bản chạy thử, không bao giờ vào cơ sở dữ liệu (database) thật. Viết các bước thành một sổ tay
xử lý sự cố (runbook) ngắn mà tôi có thể làm theo vào ngày xấu."
