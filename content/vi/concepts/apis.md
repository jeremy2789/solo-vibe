---
id: concept/apis
title: Cách các chương trình nói chuyện với nhau (API)
summary: Những cánh cửa một chương trình mở ra để chương trình khác hỏi xin dữ liệu hoặc nhờ nó làm việc gì đó.
stage: build
level: intermediate
related: [concept/frontend-backend, concept/authorization, concept/secrets]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
API (giao diện lập trình ứng dụng) là một bộ cửa mà một chương trình mở ra cho chương trình
khác. Phần giao diện (front end) hỏi phần xử lý phía sau (back end) "cho tôi các đơn hàng của
người này" qua một API. Phần phía sau nhờ một dịch vụ thanh toán hay email làm việc gì đó, qua
API của họ.

Nó giống quầy bán đồ ăn mang đi. Bạn không bước vào bếp. Bạn gọi món theo thực đơn, và đồ ăn
được mang ra.

## Why it matters
API của chính bạn là công khai, kể cả khi không ai dẫn link đến nó. Ai cũng gọi thẳng được nó,
không cần qua các trang của bạn. Vì vậy mọi cửa phải kiểm tra ai đang hỏi và họ được làm gì.
API bên ngoài cần khóa, và khóa phải luôn được giữ bí mật.

## What goes wrong without it
Một trợ lý AI (agent) thêm một cửa tên "xóa người dùng" cho trang quản trị. Nó không kiểm tra
ai đang gọi. Có người tìm ra cửa đó trong công cụ của trình duyệt và xóa từng tài khoản một.

API bên ngoài cũng có thể hỏng hoặc chạy chậm. Nếu ứng dụng không tính trước chuyện đó, một dịch
vụ chậm sẽ làm treo cả trang thanh toán của bạn.

## Your decision
Ứng dụng của bạn mở những cửa nào? Lựa chọn an toàn: mọi cửa API đều kiểm tra đăng nhập và quy
tắc truy cập trên máy chủ. Giới hạn số lần một người được gọi (rate limiting). Chỉ giữ khóa API
(API key) của dịch vụ bên ngoài trên máy chủ. Đặt giới hạn thời gian cho các lần gọi dịch vụ bên
ngoài và hiện một thông báo lỗi dễ hiểu.

## Tell your agent
"Liệt kê mọi đường dẫn API (API route) trong ứng dụng này. Với mỗi đường dẫn, cho tôi biết nó
làm gì, có cần đăng nhập không, kiểm tra quy tắc truy cập nào, và có giới hạn số lần gọi không.
Đánh dấu mọi đường dẫn thay đổi hoặc xóa dữ liệu mà không kiểm tra ai đang hỏi."
