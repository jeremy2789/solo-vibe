---
id: concept/agents-md
title: Quy tắc cho trợ lý AI của bạn (AGENTS.md)
summary: Một tệp trong dự án ghi quy tắc của bạn cho mọi trợ lý AI, để bạn không phải nhắc lại mỗi lần làm việc.
stage: setup
level: beginner
related: [concept/specs, concept/small-steps, concept/version-control]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Trợ lý AI (agent) quên hết mọi thứ giữa các lần làm việc. Một tệp quy tắc giải quyết chuyện đó.
Đó là một tệp chữ thường trong dự án, hay được đặt tên `AGENTS.md`, mà trợ lý AI đọc đầu tiên.
Tệp ghi ứng dụng làm gì, cách chạy, cách kiểm thử, và những gì không bao giờ được làm.

Nó giống tờ giấy bạn để lại cho người trông nhà: đồ đạc ở đâu, và thứ gì không được đụng vào.

## Why it matters
Không có tệp này, lần nào bạn cũng phải nhắc lại cùng các quy tắc, và đôi khi bạn sẽ quên. Có
nó, mọi trợ lý AI, và mọi lập trình viên bạn thuê, đều bắt đầu với cùng các quy tắc cơ bản.

## What goes wrong without it
Tuần trước bạn đã dặn trợ lý AI không bao giờ đụng vào cơ sở dữ liệu (database) đang chạy thật.
Hôm nay là một lần làm việc mới. Nó không biết, và nó chạy một "bản sửa nhanh" trên dữ liệu thật.

## Your decision
Những quy tắc nào bạn không bao giờ nhân nhượng? Lựa chọn an toàn: một tệp ngắn, dưới một trang.
Ghi ứng dụng làm gì, cách chạy và kiểm thử, và thông tin bí mật (secret) nằm ở đâu. Kết thúc
bằng một danh sách "không bao giờ". Ví dụ: không bao giờ lưu thông tin bí mật vào git (commit),
không bao giờ đụng vào dữ liệu thật, không bao giờ xóa tệp mà không hỏi.

Giữ tệp ngắn. Trợ lý AI làm theo vài quy tắc rõ ràng tốt hơn nhiều quy tắc dài. Hãy cập nhật
tệp mỗi khi bạn phải sửa trợ lý AI hai lần về cùng một chuyện.

## Tell your agent
"Tạo tệp AGENTS.md cho dự án này. Ghi ứng dụng làm gì, cách chạy, cách chạy kiểm thử, thông tin
bí mật được cất ở đâu, và một danh sách ngắn 'không bao giờ làm'. Giữ dưới một trang và cho tôi
xem trước khi lưu."
