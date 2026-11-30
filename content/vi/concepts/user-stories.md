---
id: concept/user-stories
title: Người dùng cần làm gì (user stories)
summary: Những câu ngắn tả điều người dùng muốn làm và vì sao, để bạn và trợ lý AI thống nhất cần xây gì.
stage: requirements
level: beginner
related: [concept/specs, concept/mvp-scope, concept/target-user]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Câu chuyện người dùng (user story) tả một việc người dùng muốn làm, bằng lời của họ. Mẫu thường
dùng là: "Là một [kiểu người dùng], tôi muốn [làm gì đó], để [lý do]." Ví dụ: "Là chủ chó, tôi
muốn xác nhận buổi dắt chó đi dạo chỉ bằng một chạm, để khỏi phải nhắn tin trả lời."

Mỗi câu chuyện giống một phiếu gọi món trong bếp. Nó nói khách muốn gì, không nói phải nấu thế
nào.

## Why it matters
Câu chuyện người dùng giữ sự tập trung vào con người, không phải tính năng. Chúng cho trợ lý AI
(agent) những mục tiêu rõ ràng. Chúng cũng dễ kiểm tra: hoặc người dùng làm được, hoặc không.

## What goes wrong without it
Bạn bảo trợ lý AI "thêm phần đặt lịch". Nó xây cả một bộ lịch đầy đủ, có múi giờ và lịch lặp lại.
Thứ chủ chó thật sự cần chỉ là một nút "xác nhận". Việc thừa kéo theo lỗi thừa.

## Your decision
Trong bản đầu tiên, người dùng phải làm được những gì? Lựa chọn an toàn: viết năm đến mười câu
chuyện, mỗi câu cho một thao tác. Dưới mỗi câu, thêm hai hoặc ba dòng "xong khi", như "người dắt
chó thấy lời xác nhận trong vòng một phút". Xây từng câu một.

## Tell your agent
"Biến danh sách tính năng của tôi thành các câu chuyện người dùng theo mẫu 'Là một … tôi muốn … để
…'. Dưới mỗi câu chuyện, thêm hai hoặc ba dòng 'xong khi' mà tôi có thể tự kiểm tra bằng tay. Hỏi
tôi bất cứ điều gì chưa rõ thay vì đoán."
