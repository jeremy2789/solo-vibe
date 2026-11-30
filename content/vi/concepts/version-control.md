---
id: concept/version-control
title: Quản lý phiên bản (Git)
summary: Lịch sử lưu cho cả dự án, để bạn hoàn tác được mọi thay đổi và không bao giờ mất công sức.
stage: setup
level: beginner
related: [concept/secrets, concept/deployment]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Quản lý phiên bản (version control) là lịch sử lưu cho dự án của bạn. Mỗi lần bạn lưu một bước,
tức là lưu vào Git (commit), Git giữ lại một bản chụp. Sau này bạn có thể quay lại bất kỳ bản chụp
nào. Nơi lưu code giữ một bản sao trên mạng, nên công sức của bạn vẫn an toàn kể cả khi máy tính
hỏng.

## Why it matters
Trợ lý AI (agent) sửa nhiều tệp cùng lúc. Đôi khi chúng làm hỏng những thứ trước đó vẫn chạy tốt.
Có quản lý phiên bản, bạn thấy chính xác cái gì đã thay đổi và hoàn tác trong vài giây.

## What goes wrong without it
Một trợ lý AI "sửa" một lỗi và làm hỏng trang đăng nhập. Bạn không còn bản sao code cũ. Bạn mất cả
cuối tuần để làm lại thứ vẫn chạy tốt hôm thứ Sáu. Hoặc máy tính bị trộm và dự án mất luôn.

Tệp `.gitignore` là một phần của việc này. Nó liệt kê những tệp Git không bao giờ được lưu, như
mật khẩu và những thư mục khổng lồ chứa code tải về.

## Your decision
Bạn có dùng Git và một nơi lưu code trên mạng cho dự án này không? Lựa chọn an toàn: có. Tạo một
kho code (repo) riêng tư trên nơi lưu code, thêm tệp `.gitignore` trước lần lưu đầu tiên, và lưu
vào Git sau mỗi bước chạy được.

## Tell your agent
"Cài đặt Git cho dự án này, kèm tệp .gitignore phù hợp với ngôn ngữ lập trình và khung (framework)
mình đang dùng. Đảm bảo các tệp .env bị bỏ qua. Rồi làm lần commit đầu tiên và giải thích cách tôi
hoàn tác một thay đổi."
