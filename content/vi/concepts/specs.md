---
id: concept/specs
title: Mô tả thứ cần xây (specs)
summary: Một bản kế hoạch ngắn bằng chữ cho một tính năng, nói nó làm gì, không được làm gì, và bạn kiểm tra nó thế nào.
stage: build
level: beginner
related: [concept/user-stories, concept/small-steps, concept/agents-md]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Bản đặc tả (spec, viết tắt của specification) là một bản kế hoạch ngắn bằng chữ cho một tính năng.
Nó nói tính năng làm gì, không được làm gì, và làm sao bạn biết nó chạy đúng. Thường chỉ cần nửa
trang.

Nó giống bản vẽ cho thợ xây. "Một cái kệ" có thể là bất cứ thứ gì. Một bản vẽ có kích thước sẽ
cho bạn đúng cái kệ bạn muốn.

## Why it matters
Trợ lý AI (agent) lấp chỗ trống bằng phỏng đoán. Bản đặc tả bỏ đi việc đoán, nên bạn nhận đúng thứ
mình muốn ngay lần đầu. Nó cũng cho bạn một danh sách để đối chiếu kết quả.

## What goes wrong without it
Bạn yêu cầu "một cách để mời thành viên vào nhóm". Trợ lý AI làm lời mời không bao giờ hết hạn, và
cho bất kỳ thành viên nào mời bất kỳ ai, kể cả mời làm quản trị viên. Nó chạy được, nhưng là một
lỗ hổng bảo mật.

## Your decision
Bạn có viết bản đặc tả trước mỗi tính năng không? Lựa chọn an toàn: có, với mọi thứ đụng đến dữ
liệu, tiền hay quyền truy cập. Dùng bốn phần ngắn: mục tiêu, người dùng làm gì từng bước, các quy
tắc và giới hạn, và các điều kiện "xong khi". Những bản sửa nhỏ có thể bỏ qua.

## Tell your agent
"Trước khi xây tính năng này, hãy viết một bản đặc tả ngắn. Ghi mục tiêu, các bước người dùng làm,
các quy tắc và giới hạn, và cách mình kiểm tra là đã xong. Hỏi tôi bất cứ điều gì chưa rõ. Chờ tôi
đồng ý rồi mới viết code."
