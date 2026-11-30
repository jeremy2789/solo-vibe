---
id: concept/small-steps
title: Xây từng bước nhỏ
summary: Nhờ trợ lý AI làm một thay đổi nhỏ mỗi lần, kiểm tra và lưu lại trước khi sang bước tiếp theo.
stage: build
level: beginner
related: [concept/version-control, concept/specs, concept/testing-basics]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Xây từng bước nhỏ nghĩa là mỗi lần chỉ yêu cầu một thay đổi. Xem kết quả, kiểm tra, và lưu vào
Git (commit) trước khi yêu cầu bước tiếp theo. Một bước tốt mất vài phút, không phải vài giờ, và
bạn tả được nó trong một câu.

Nó giống như leo núi có dây. Mỗi bước đều được móc dây, nên trượt chân cũng chỉ tụt xuống một
chút.

## Why it matters
Trợ lý AI (agent) có thể sửa hàng chục tệp trong một lần. Khi một thay đổi lớn làm hỏng gì đó, rất
khó biết phần nào gây ra. Các bước nhỏ đã lưu giúp mọi lỗi dễ tìm và dễ hoàn tác.

## What goes wrong without it
Bạn nhờ trợ lý AI "thêm thanh toán, hồ sơ người dùng và thông báo qua email". Nó sửa 40 tệp. Đăng
nhập ngừng chạy. Không ai biết thay đổi nào gây ra, và hoàn tác thì mất trắng một ngày làm việc.

## Your decision
Một bước lớn cỡ nào? Lựa chọn an toàn: mỗi yêu cầu là một tính năng hoặc một bản sửa. Nhờ trợ lý
AI viết một kế hoạch ngắn trước. Rồi lưu vào Git sau mỗi bước chạy được. Nếu một bước hỏng, quay
về lần lưu gần nhất thay vì chồng thêm bản sửa lên trên.

Cái giá phải trả: lúc đầu đi từng bước nhỏ có vẻ chậm hơn. Đến cuối tuần, cách này thường lại
nhanh hơn.

## Tell your agent
"Trước khi viết code, hãy chia việc này thành các bước nhỏ, mỗi bước kiểm tra riêng được. Cho tôi
xem danh sách. Rồi làm từng bước một, chạy các bài kiểm thử, và commit mỗi bước chạy được với một
lời nhắn rõ ràng trước khi bắt đầu bước tiếp theo."
