---
id: concept/tech-debt
title: Lối tắt khiến bạn trả giá về sau (tech debt)
summary: Những bản sửa vội và phần code lộn xộn khiến mọi thay đổi sau này chậm hơn, cho đến khi bạn trả hết.
stage: evolve
level: intermediate
related: [concept/dependency-updates, concept/small-steps, concept/developer-handoff]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Nợ kỹ thuật (tech debt) là cái giá của việc đi lối tắt. Code sao chép dán lại, bản sửa vội, thiếu
bài kiểm thử (test) và gói phần mềm cũ đều làm lần thay đổi sau khó hơn một chút. Giống như nợ
tiền, nợ một ít thì không sao và còn giúp bạn đi nhanh. Nợ quá nhiều, bạn sẽ mất hết thời gian để
trả lãi.

## Why it matters
Trợ lý AI (agent) thêm code rất nhanh, và hiếm khi tự dọn dẹp. Sau vài tháng, mỗi tính năng mới
làm hỏng hai tính năng cũ. Trả nợ từng chút một giúp ứng dụng dễ thay đổi.

## What goes wrong without it
Cùng một quy tắc tính giá bị chép vào năm tệp. Bạn đổi giá ở bốn tệp. Một số khách vẫn bị tính
giá cũ, và phải mất một ngày tìm kiếm mới sửa được.

Cũng có cái bẫy ngược lại. Viết lại mọi thứ "cho đúng cách" trước khi có người dùng có thể ngốn
mất nhiều tháng.

## Your decision
Bạn sẽ dành bao nhiêu thời gian để trả nợ? Lựa chọn an toàn: đi lối tắt có chủ ý, và ghi từng cái
vào một danh sách ngắn trong kho code (repo). Dành khoảng một trong năm ngày để dọn dẹp: bỏ code
trùng, thêm bài kiểm thử còn thiếu, cập nhật gói phần mềm. Trả nợ trước ở những phần bạn hay sửa
nhất, và để yên những góc ít ai đụng tới.

## Tell your agent
"Xem khắp dự án này để tìm nợ kỹ thuật: code sao chép, tệp quá dài, thiếu bài kiểm thử, gói phần
mềm cũ và bản sửa vội. Liệt kê năm mục hàng đầu theo mức chúng làm chậm các thay đổi sau này. Với
mỗi mục, nói cách sửa nhỏ nhất và thứ gì có thể hỏng. Đừng thay đổi gì vội."
