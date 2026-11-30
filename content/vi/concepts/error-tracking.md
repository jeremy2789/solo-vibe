---
id: concept/error-tracking
title: Theo dõi lỗi (biết khi ứng dụng hỏng)
summary: Một dịch vụ báo cho bạn khi ứng dụng bị lỗi với một người dùng thật, kèm những chi tiết cần để sửa.
stage: operate
level: beginner
related: [concept/logs, concept/uptime-monitoring, concept/incidents]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Theo dõi lỗi (error tracking) bắt các sự cố sập và lỗi trong lúc người thật dùng ứng dụng của
bạn. Nó gửi cho bạn một cảnh báo ghi lỗi gì, ở trang nào, và xảy ra bao thường xuyên. Nó giống
một chiếc chuông báo khói. Nó không dập được lửa, nhưng bạn biết kịp thời.

## Why it matters
Phần lớn người dùng không báo lỗi. Họ bỏ đi. Không có theo dõi lỗi, nhiều ngày sau bạn mới biết
trang đăng ký bị hỏng, qua một báo cáo bán hàng trông có gì đó sai.

## What goes wrong without it
Một thay đổi làm hỏng nút thanh toán trên điện thoại. Trên máy tính vẫn chạy tốt, nên bạn không
hề để ý. Suốt một tuần, mọi người dùng điện thoại thử trả tiền đều thấy lỗi. Bạn mất những đơn
hàng đó mà không biết vì sao.

## Your decision
Bạn có thêm theo dõi lỗi trước khi ra mắt không? Lựa chọn an toàn: có. Thêm một dịch vụ theo dõi
lỗi cho cả phần chạy trên trình duyệt lẫn phần chạy trên máy chủ. Gửi cảnh báo đến email hoặc
điện thoại của bạn. Phần lớn dịch vụ có gói miễn phí cho ứng dụng nhỏ.

Điều phải đánh đổi: báo cáo lỗi có thể chứa dữ liệu cá nhân, như địa chỉ email. Bật phần cài đặt
ẩn dữ liệu cá nhân, và nhắc đến dịch vụ này trong chính sách quyền riêng tư.

## Tell your agent
"Kiểm tra xem ứng dụng này có báo lỗi về chỗ nào tôi xem được không. Nếu không, thêm theo dõi
lỗi cho phần giao diện (front end) và phần phía sau (back end). Ẩn dữ liệu cá nhân trong các báo
cáo. Sau đó tạo một lỗi thử để tôi thấy cảnh báo được gửi đến."
