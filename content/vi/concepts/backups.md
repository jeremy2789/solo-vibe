---
id: concept/backups
title: Sao lưu và khôi phục
summary: Bản sao dữ liệu của bạn được cất ở nơi an toàn, cùng một cách đã thử để đưa chúng trở lại.
stage: operate
level: beginner
related: [concept/deployment]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Sao lưu (backup) là một bản sao dữ liệu của bạn, như tài khoản và đơn hàng của người dùng, được
cất ở một nơi thứ hai. Khôi phục (restore) là đưa bản sao đó trở lại. Một bản sao lưu bạn chưa
từng khôi phục thử thì chỉ là một hy vọng.

## Why it matters
Dữ liệu bị mất theo những cách rất bình thường: một bản cập nhật lỗi, một lệnh xóa sai của trợ lý
AI (agent), một tài khoản bị chiếm hay một dịch vụ bị sập. Code của bạn nằm trong Git, nhưng dữ
liệu của người dùng thì không.

## What goes wrong without it
Một trợ lý AI chạy lệnh "dọn dẹp" trên cơ sở dữ liệu (database) đang chạy thật và xóa mọi khách
hàng. Không có bản sao lưu nào. Chỉ trong một buổi chiều, công việc kinh doanh mất hết lòng tin
của khách hàng.

## Your decision
Bạn sẽ sao lưu bao lâu một lần, và khi nào bạn thử khôi phục? Lựa chọn an toàn: bật tính năng tự
động sao lưu hằng ngày của nơi chạy cơ sở dữ liệu và giữ ít nhất 7 ngày. Mỗi tháng một lần, tập
khôi phục vào một bản sao để thử.

## Tell your agent
"Kiểm tra xem cơ sở dữ liệu của dự án này có tự động sao lưu không. Cho tôi biết bao lâu nó chạy
một lần và bản sao lưu được giữ bao lâu. Sau đó viết hướng dẫn từng bước để khôi phục một bản sao
lưu vào một bản sao để thử, mà không đụng vào dữ liệu thật."
