---
id: concept/frontend-backend
title: Phần giao diện và phần phía sau (front end và back end)
summary: Phần mọi người nhìn thấy và bấm vào (front end), và phần lưu dữ liệu và làm việc phía sau (back end).
stage: system-design
level: beginner
related: [concept/apis, concept/database, concept/hosting]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Phần giao diện (front end) là thứ mọi người nhìn thấy: các trang, nút bấm và biểu mẫu trên trình
duyệt hay điện thoại. Phần phía sau (back end) chạy trên một máy chủ bạn kiểm soát. Nó lưu dữ
liệu, kiểm tra mật khẩu và nói chuyện với các dịch vụ khác.

Hãy nghĩ đến một nhà hàng. Phòng ăn là phần giao diện. Nhà bếp là phần phía sau. Khách không bao
giờ bước vào bếp.

## Why it matters
Mọi thứ trong phần giao diện đều có thể bị người dùng đọc và sửa. Vì vậy thông tin bí mật
(secret), giá tiền và quy tắc truy cập phải nằm ở phần phía sau. Hiểu cách chia này giúp bạn
thấy một quy tắc phải đặt ở đâu.

## What goes wrong without it
Một cửa hàng kiểm tra mã giảm giá ngay trên trình duyệt. Có người mở công cụ của trình duyệt, đổi
giá thành 0 và đặt hàng. Phần phía sau tin luôn, vì không ai bảo nó phải kiểm tra.

## Your decision
Ứng dụng của bạn có cần phần phía sau riêng không? Lựa chọn an toàn: có, nếu nó lưu dữ liệu người
dùng, nhận thanh toán hay dùng khóa bí mật. Một dịch vụ có sẵn (managed service) làm phần phía
sau cũng tính, miễn là đã bật quy tắc truy cập của nó. Một trang đơn giản không có đăng nhập hay
dữ liệu có thể chỉ cần phần giao diện.

Điều phải đánh đổi: có phần phía sau nghĩa là thêm một thứ phải vận hành và trả tiền. Một dịch
vụ có sẵn giữ cho phần việc đó nhỏ.

## Tell your agent
"Giải thích phần nào của ứng dụng này chạy trên trình duyệt và phần nào chạy trên máy chủ. Liệt
kê mọi khóa bí mật, giá tiền hay bước kiểm tra quyền truy cập đang nằm trên trình duyệt, và gợi
ý cách chuyển chúng sang phần phía sau."
