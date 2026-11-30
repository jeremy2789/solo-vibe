---
id: concept/authorization
title: Ai được xem và sửa gì (authorization)
summary: Quy tắc quyết định mỗi người đã đăng nhập được xem hay sửa gì, kiểm tra trên máy chủ mỗi lần.
stage: build
level: intermediate
related: [concept/authentication, concept/data-sensitivity, concept/apis, concept/data-model]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Đăng nhập chứng minh bạn là ai. Một lần kiểm tra thứ hai quyết định bạn được xem hay sửa gì tiếp
theo (phân quyền, authorization). Người này có được đọc hóa đơn này không? Sửa dự án này? Xóa tài
khoản này? Câu trả lời thường dựa vào quyền sở hữu ("nó là của bạn") hoặc vai trò ("bạn là quản
trị viên").

Hãy nghĩ đến một tòa nhà văn phòng. Thẻ ra vào cho bạn qua cửa chính. Nó không mở được mọi phòng.

## Why it matters
Phần lớn vụ lộ dữ liệu ở ứng dụng nhỏ không phải do tấn công tinh vi. Một người đã đăng nhập đổi
một con số ID trên thanh địa chỉ và thấy dữ liệu của người khác. Quy tắc truy cập tốt sẽ chặn
chuyện đó.

## What goes wrong without it
Trang chỉ hiện đơn hàng của chính bạn, nên trông có vẻ an toàn. Nhưng máy chủ gửi bất kỳ đơn nào
bạn hỏi. Một người tò mò thử đơn 1002 thay vì 1001, rồi viết một đoạn mã để tải về tất cả. Nhiều
ứng dụng làm bằng AI cũng ra mắt với một cơ sở dữ liệu (database) mà ai trên mạng cũng đọc được.

## Your decision
Ứng dụng có những vai trò nào, và ai sở hữu cái gì? Lựa chọn an toàn: bắt đầu với hai vai trò,
"người dùng" và "quản trị viên". Mỗi bản ghi có một chủ sở hữu. Kiểm tra quyền truy cập trên máy
chủ ở mọi yêu cầu. Nếu trình duyệt nói chuyện thẳng với cơ sở dữ liệu, hãy bật quy tắc truy cập
của nó, tức bảo mật theo dòng (row-level security). Khi đó mỗi người chỉ thấy các dòng dữ liệu của mình. Giấu một nút
trên trang không phải là kiểm tra. Mặc định là từ chối, và chỉ cho phép những gì cần thiết.

## Tell your agent
"Liệt kê mọi chỗ ứng dụng này đọc hoặc thay đổi dữ liệu, gồm từng bảng trong cơ sở dữ liệu và
từng đường dẫn API. Với mỗi chỗ, cho tôi biết ai được phép làm và việc đó được kiểm tra ở đâu
trên máy chủ. Cho tôi xem những chỗ đang bị bỏ ngỏ trước khi bạn sửa.

Sau đó viết một bài kiểm thử trong đó một người dùng cố đọc và sửa dữ liệu của người khác, và cho
tôi xem kết quả."
