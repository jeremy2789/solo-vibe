---
id: story/open-database
title: Cơ sở dữ liệu ai cũng đọc được
summary: Một ví dụ ghép từ nhiều chuyện hay gặp, không phải một chuyện có thật. Một ứng dụng đặt lịch giấu dữ liệu trên màn hình, nhưng cơ sở dữ liệu của nó trả lời bất kỳ ai.
checks: [check/open-database]
concepts: [concept/authorization, concept/database, concept/data-sensitivity]
review: draft
last_reviewed: 2026-12-01
---
## What happened
Một ứng dụng đặt lịch nhỏ lưu tên, số điện thoại và ghi chú của từng khách. Để chạy được cho
nhanh, các quy tắc của cơ sở dữ liệu (database) cho phép bất kỳ ai đọc và ghi. Màn hình của ứng
dụng chỉ hiện lịch hẹn của chính bạn, nên mọi thứ trông có vẻ ổn.

Nhưng chính cơ sở dữ liệu lại trả lời bất kỳ ai hỏi thẳng nó. Một người tò mò mở công cụ có sẵn
của trình duyệt, tìm ra địa chỉ cơ sở dữ liệu và tải về mọi lịch hẹn trong một phút.

## What it cost
Thông tin cá nhân của mọi khách giờ đã nằm trong tay một người lạ. Chủ ứng dụng phải báo cho từng
khách, và có thể phải báo cáo vụ việc, tùy luật ở nơi họ làm việc. Khách mất lòng tin, và một số
người chuyển sang đặt lịch ở nơi khác.

## The lesson
Giấu dữ liệu trên màn hình không phải là khóa cửa. Cơ sở dữ liệu hoặc API phải kiểm tra ai đang
hỏi và người đó được xem gì, ở mọi yêu cầu. Việc này gọi là phân quyền (authorization).

Hãy thử theo cách một người lạ sẽ làm. Đăng nhập bằng một người dùng, rồi thử đọc dữ liệu của
người dùng khác. Nếu đọc được, cửa đang mở.

## Tell your agent
"Hãy kiểm tra mọi quy tắc cơ sở dữ liệu và mọi đường dẫn API (API route) trong ứng dụng này. Với
từng cái, cho tôi biết ai có thể đọc hoặc thay đổi nó mà không cần đăng nhập. Cho tôi biết một
người dùng có chạm tới được dữ liệu của người dùng khác không. Sửa những chỗ đang mở, và thêm một
bài kiểm thử (test) chứng minh người dùng A không xem được dữ liệu của người dùng B."
