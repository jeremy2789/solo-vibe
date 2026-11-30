---
id: stage/build
title: Xây dựng
order: 5
question: Làm sao để chỉ dẫn trợ lý AI cho tốt?
output: Các tính năng chạy được, có kèm kiểm thử
concepts: [concept/small-steps, concept/specs, concept/data-model, concept/authentication, concept/authorization, concept/apis, concept/testing-basics]
decisions: []
checklist: [check/open-database, check/no-auth-payment-tests]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Mỗi lần chỉ nhờ trợ lý AI (agent) làm một bước nhỏ, và nói rõ thế nào là xong. Khóa chặt việc ai được xem và sửa cái gì. Mỗi tính năng đều nhờ viết kèm một bài kiểm thử (test).
