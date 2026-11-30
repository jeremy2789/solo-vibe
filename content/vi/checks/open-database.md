---
id: check/open-database
title: Cơ sở dữ liệu hoặc API mở cho bất kỳ ai
severity: critical
stage: build
detect:
  guidance: true
concept: concept/authorization
review: draft
last_reviewed: 2026-12-01
---
## What's wrong
Cơ sở dữ liệu (database) hoặc API của bạn trả lời bất kỳ ai hỏi. Không có bước kiểm tra đăng nhập,
hoặc không có quy tắc nào giới hạn mỗi người dùng chỉ thấy dữ liệu của mình.

## How to tell
- Một cơ sở dữ liệu mà trình duyệt nói chuyện trực tiếp (một phần máy chủ có sẵn), với bảo mật
  theo dòng (row-level security) bị tắt, hoặc có quy tắc như `allow read, write: if true`.
- Các đường dẫn API (API route) hoặc hàm máy chủ đọc hay sửa dữ liệu mà không kiểm tra ai đang đăng nhập.
- Các đường dẫn API nhận mã người dùng hoặc mã bản ghi từ yêu cầu gửi lên, mà không bao giờ kiểm tra nó có
  thuộc về người đang đăng nhập không.
- Một khóa quản trị cơ sở dữ liệu hoặc khóa "service role" được dùng trong code chạy trên trình
  duyệt.
- Các trang quản trị chỉ ẩn một nút bấm, thay vì kiểm tra người dùng trên máy chủ.

## Why it matters
Bất kỳ ai cũng có thể chép, sửa hoặc xóa toàn bộ dữ liệu người dùng của bạn. Đây là một trong những
kiểu lộ dữ liệu hay gặp nhất ở ứng dụng do AI làm. Nếu đó là dữ liệu cá nhân, bạn có thể gặp rắc
rối pháp lý.

## How to fix
1. Bật quy tắc truy cập cho mọi bảng (bảo mật theo dòng), để mỗi người dùng chỉ thấy các dòng của
   mình.
2. Kiểm tra người đang đăng nhập trên máy chủ, ở mọi đường dẫn API đọc hoặc sửa dữ liệu.
3. Chỉ giữ khóa quản trị và khóa dịch vụ trên máy chủ. Đổi khóa (rotate) nào từng lọt ra trình
   duyệt.

## Tell your agent
"Hãy liệt kê mọi bảng cơ sở dữ liệu và mọi đường dẫn API trong dự án này, và cho biết ai đọc và sửa
được từng cái. Sau đó thêm kiểm tra đăng nhập và quy tắc theo dòng để người dùng chỉ chạm tới dữ
liệu của mình. Cho tôi xem kế hoạch trước khi bạn thay đổi bất cứ thứ gì."
