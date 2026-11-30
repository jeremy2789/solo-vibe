---
id: concept/architecture-decision-record
title: Ghi lại các lựa chọn lớn (architecture decision record)
summary: Một ghi chú ngắn về một lựa chọn kỹ thuật lớn, vì sao bạn chọn nó và bạn đã đánh đổi điều gì.
stage: system-design
level: intermediate
related: [concept/managed-services, concept/agents-md, concept/developer-handoff]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Bản ghi quyết định kiến trúc (architecture decision record, ADR) là một ghi chú ngắn về một lựa
chọn lớn. Cơ sở dữ liệu (database) nào? Dịch vụ chạy ứng dụng (host) nào? Thuê dịch vụ đăng nhập
hay tự làm? Ghi chú nói bạn đã chọn gì, vì sao, và bạn đã đánh đổi điều gì. Mỗi ghi chú dài một
trang hoặc ít hơn, lưu trong dự án của bạn.

Nó giống những dòng ghi bên lề một công thức nấu ăn của gia đình. Nhiều năm sau, bạn vẫn biết vì
sao món đó cho thêm muối.

## Why it matters
Bạn sẽ quên vì sao mình chọn thứ này thứ kia. Trợ lý AI (agent) của bạn cũng vậy, vì mỗi lần làm
việc nó bắt đầu lại từ đầu. Một bản ghi giúp bạn khỏi tranh luận lại những lựa chọn cũ. Nó cũng
giúp lập trình viên bạn thuê sau này.

## What goes wrong without it
Sáu tháng sau, trong một lần làm việc mới, trợ lý AI gợi ý chuyển sang cơ sở dữ liệu khác "cho
nhanh hơn". Bạn không nhớ vì sao mình chọn cái đầu tiên. Bạn chuyển, và lúc đó mới nhớ ra: cái
cũ là lựa chọn duy nhất mà host của bạn sao lưu (backup) miễn phí.

## Your decision
Bạn có giữ bản ghi quyết định không? Lựa chọn an toàn: có, cho mọi lựa chọn mà phải mất hơn một
ngày mới làm lại được. Cất chúng trong thư mục `docs/decisions/` trong kho code (repo) của bạn.
Dùng bốn mục: tình huống, lựa chọn, lý do, và điều bạn đã đánh đổi. Thêm một dòng ghi khi nào
nên xem lại.

## Tell your agent
"Viết một bản ghi quyết định ngắn cho lựa chọn chúng ta đã làm về [chủ đề]. Dùng bốn mục: tình
huống, lựa chọn, lý do, và điều chúng ta đã đánh đổi. Thêm khi nào chúng ta nên xem lại. Lưu nó
trong docs/decisions/ và giữ dưới một trang."
