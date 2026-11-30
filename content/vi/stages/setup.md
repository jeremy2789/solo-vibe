---
id: stage/setup
title: Chuẩn bị
order: 4
question: Chuẩn bị thế nào để không bao giờ mất công sức?
output: Một kho code (repo) có tệp quy tắc, cùng môi trường thử và môi trường thật tách riêng
concepts: [concept/version-control, concept/environments, concept/secrets, concept/agents-md]
decisions: []
checklist: [check/secrets-in-repo, check/no-gitignore, check/single-environment]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Tạo lịch sử lưu cho dự án, giữ mật khẩu và khóa ra khỏi code, và đưa cho trợ lý AI (agent) một tệp quy tắc. Giữ một bản chạy thử tách riêng khỏi bản đang chạy thật.
