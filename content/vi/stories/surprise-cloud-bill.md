---
id: story/surprise-cloud-bill
title: Tính năng AI làm hóa đơn tăng vọt
summary: Một ví dụ ghép từ nhiều chuyện hay gặp, không phải một chuyện có thật. Một tính năng AI không kiểm tra đăng nhập, không có giới hạn, và bị một chương trình tự động tìm ra trong đêm.
checks: [check/open-database]
concepts: [concept/costs, concept/authorization]
review: draft
last_reviewed: 2026-12-01
---
## What happened
Một người làm ứng dụng thêm một tính năng AI vào ứng dụng của mình. Người dùng gõ một câu hỏi, và
ứng dụng gọi một dịch vụ AI trả phí để trả lời. Trang gọi AI không kiểm tra ai đang hỏi. Không có
giới hạn lượt dùng, cũng không có mức trần chi tiêu.

Một chương trình tự động (bot) tìm ra trang đó và gửi hàng nghìn yêu cầu trong đêm. Ứng dụng vẫn
chạy bình thường suốt thời gian đó, nên không thấy gì bất thường.

## What it cost
Sáng hôm sau có một hóa đơn vài nghìn đô la. Chỉ có hóa đơn cho thấy đã có chuyện. Người làm ứng
dụng trả tiền, hoặc mất nhiều tuần xin bên cung cấp bỏ qua một phần.

## The lesson
Thứ gì tính tiền theo lượt dùng cũng cần giới hạn. Chỉ người dùng đã đăng nhập mới được vào trang
làm bạn tốn tiền, và mỗi người có giới hạn theo ngày.

Hãy đặt cảnh báo ngân sách và mức trần chi tiêu cứng với mọi bên cung cấp có tính năng này. Mức
trần có thể làm ứng dụng dừng vào một ngày đông khách, nên hãy đặt nó đủ cao cho một ngày tốt. Giữ
nó đủ thấp để một ngày xấu không làm hại bạn.

## Tell your agent
"Hãy liệt kê mọi phần của ứng dụng này có gọi một dịch vụ trả phí. Với từng phần, cho tôi biết
người dùng có phải đăng nhập trước không, và có giới hạn cho mỗi người dùng không. Thêm kiểm tra
đăng nhập và giới hạn theo ngày ở những chỗ còn thiếu. Sau đó cho tôi biết chỗ đặt mức trần chi
tiêu và cảnh báo ngân sách với từng bên cung cấp."
