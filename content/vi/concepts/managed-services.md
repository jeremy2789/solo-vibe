---
id: concept/managed-services
title: Tự xây hay đi thuê (managed services)
summary: Dùng một dịch vụ làm sẵn cho những phần phổ biến như đăng nhập, email hay thanh toán, thay vì tự xây.
stage: system-design
level: intermediate
related: [concept/costs, concept/hosting, concept/architecture-decision-record]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Dịch vụ có sẵn (managed service) là một phần của ứng dụng mà công ty khác chạy giúp bạn. Đăng
nhập, email, thanh toán, lưu tệp và tìm kiếm là những loại hay gặp. Bạn thuê nó thay vì tự xây.

Nó giống như mua bánh mì thay vì tự nướng. Bạn nướng được, nhưng đó có phải cách tốt nhất để
dùng buổi sáng của bạn không?

## Why it matters
Những phần phổ biến trông đơn giản nhưng giấu nhiều vấn đề khó. Đăng nhập phải xử lý việc đặt
lại mật khẩu và các cuộc tấn công. Email phải tránh rơi vào hộp thư rác. Một dịch vụ tốt đã giải
quyết những chuyện này cho hàng nghìn ứng dụng. Thời gian của bạn dành cho phần làm ứng dụng của
bạn khác biệt.

## What goes wrong without it
Một trợ lý AI (agent) tự viết hệ thống đăng nhập trong một buổi chiều. Nó lưu mật khẩu theo cách
có thể giải ngược lại. Khi cơ sở dữ liệu (database) bị lộ, mật khẩu của mọi người dùng cũng bị
lộ theo.

Đi thuê cũng có rủi ro. Dịch vụ có thể tăng giá, đổi luật hoặc đóng cửa. Dùng quá nhiều dịch vụ
nghĩa là nhiều hóa đơn và nhiều chỗ có thể hỏng.

## Your decision
Tự xây hay đi thuê? Lựa chọn an toàn: thuê mọi thứ liên quan đến bảo mật hay tiền, như đăng nhập
và thanh toán. Tự xây phần là sản phẩm thật của bạn. Trước khi chọn dịch vụ, xem giá khi số người
dùng gấp 10 lần, và kiểm tra bạn có lấy được dữ liệu ra nếu rời đi không.

## Tell your agent
"Liệt kê những phần của ứng dụng này mà hầu hết ứng dụng đều có, như đăng nhập, email, thanh toán
và lưu tệp. Với mỗi phần, cho tôi biết mình tự xây hay dùng dịch vụ. Đánh dấu phần nào mình tự
xây mà liên quan đến bảo mật hay tiền, và gợi ý có nên đổi không."
