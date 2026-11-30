---
id: concept/non-functional-needs
title: Ứng dụng phải chạy tốt đến đâu (non-functional needs)
summary: Yêu cầu về tốc độ, thời gian hoạt động, số người dùng, dữ liệu và tiền, quyết định cách bạn xây chứ không phải xây gì.
stage: requirements
level: intermediate
related: [concept/data-sensitivity, concept/hosting, concept/uptime-monitoring, concept/scaling]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Có những yêu cầu nói về việc ứng dụng làm gì: "người dùng đặt được một buổi dắt chó đi dạo". Có
những yêu cầu khác nói về việc nó phải chạy tốt đến đâu. Đó là yêu cầu phi chức năng
(non-functional needs). Bao nhiêu người sẽ dùng nó? Nó phải nhanh cỡ nào? Nó có được phép ngừng
chạy không? Nó có xử lý tiền hay dữ liệu riêng tư không?

Hãy nghĩ tới một cây cầu. Việc nó làm là đưa người qua sông. Nó phải chắc đến đâu thì tùy vào
việc nó chở xe đạp hay xe tải.

## Why it matters
Những câu trả lời này quyết định cách thiết kế và chi phí của bạn. Một công cụ cho 5 đồng nghiệp
được xây rất khác với một cửa hàng cho 50.000 khách. Đoán sai thì bạn hoặc tiêu quá tay, hoặc ứng
dụng sập.

## What goes wrong without it
Một ứng dụng đặt lịch được xây cho vài người dùng. Một tờ báo địa phương đăng bài về nó, và 3.000
người đăng ký trong một giờ. Trang web bị treo, thanh toán lỗi, và ngày ra mắt coi như bỏ.

Chuyện ngược lại cũng xảy ra. Người ta trả tiền cho một hệ thống phức tạp mà nhiều năm nữa họ mới
cần.

## Your decision
Con số thật của bạn là gì? Lựa chọn an toàn: ghi ra số người dùng bạn mong có trong năm đầu. Nói
rõ một giờ ngừng chạy sẽ tệ đến mức nào. Ghi chú xem bạn có lưu dữ liệu về tiền, sức khỏe hay trẻ
em không. Lên kế hoạch cho khoảng gấp mười lần số người dùng hôm nay, không phải gấp một nghìn
lần.

## Tell your agent
"Hỏi tôi ứng dụng này phải chạy tốt đến đâu: số người dùng, tốc độ, được phép ngừng chạy bao lâu,
và nó giữ dữ liệu gì. Rồi viết một danh sách ngắn các yêu cầu, và cho tôi biết yêu cầu nào làm
thay đổi cách mình nên xây."
