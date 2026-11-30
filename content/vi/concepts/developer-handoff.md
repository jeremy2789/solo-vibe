---
id: concept/developer-handoff
title: Nhờ đến một lập trình viên (developer handoff)
summary: Chuẩn bị dự án để một lập trình viên được thuê có thể hiểu, đánh giá và làm việc với nó thật nhanh.
stage: evolve
level: intermediate
related: [concept/architecture-decision-record, concept/agents-md, concept/tech-debt, concept/security-checklist]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Đến một lúc nào đó, bạn có thể thuê một lập trình viên: để xem lại bảo mật, sửa một việc khó,
hoặc tiếp quản dự án. Bàn giao (handoff) là chuẩn bị dự án sẵn sàng cho họ. Nó giống như giao
lại một căn nhà kèm chìa khóa, sách hướng dẫn và một tờ giấy ghi chuyện vòi nước bị rỉ.

## Why it matters
Lập trình viên tính tiền theo giờ. Nếu họ mất nhiều ngày để hiểu ứng dụng chạy thế nào, đó là
tiền của bạn. Một lần bàn giao gọn gàng cũng giúp bạn nhận được nhận xét trung thực, vì họ nhanh
chóng thấy được toàn cảnh.

## What goes wrong without it
Một lập trình viên được thuê để thêm một tính năng. Không ai nói được cho họ biết thông tin bí
mật (secret) nằm ở đâu, cách chạy kiểm thử, hay cơ sở dữ liệu (database) nào đang chạy thật. Họ
mất một tuần làm thám tử và gửi một hóa đơn lớn. Hoặc bạn không thể cho họ quyền truy cập mà
không đưa luôn mật khẩu của chính mình.

## Your decision
Khi nào bạn sẽ nhờ đến một lập trình viên, và bạn sẽ bàn giao những gì? Lựa chọn an toàn: nhờ
xem lại trước khi ra mắt bất cứ thứ gì xử lý tiền, dữ liệu sức khỏe hay dữ liệu trẻ em. Chuẩn
bị sẵn những thứ sau:

- Code trong một kho code (repo) dùng chung.
- Một tệp AGENTS.md hoặc README được cập nhật mới nhất.
- Các bản ghi quyết định và một danh sách những chỗ làm tắt đã biết.
- Mọi dịch vụ bên ngoài, và ai sở hữu từng tài khoản.

Cho họ tài khoản riêng chỉ với những quyền họ cần. Không bao giờ đưa mật khẩu của bạn. Bạn vẫn
là chủ sở hữu code, tên miền và mọi tài khoản.

## Tell your agent
"Chuẩn bị dự án này để một lập trình viên xem lại. Cập nhật README với cách chạy, kiểm thử và
đưa nó lên mạng. Liệt kê mọi dịch vụ bên ngoài và tài khoản mà nó dùng, không kèm giá trị bí mật
nào. Thêm một danh sách các vấn đề và chỗ làm tắt đã biết. Cho tôi xem kết quả trước khi lưu."
