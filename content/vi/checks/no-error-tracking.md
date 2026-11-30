---
id: check/no-error-tracking
title: Không theo dõi lỗi, không có nhật ký
severity: medium
stage: operate
detect:
  script: scripts/vibe-scan.js
concept: concept/error-tracking
review: draft
last_reviewed: 2026-12-01
---
## What's wrong
Ứng dụng của bạn không có công cụ nào ghi lại lỗi hoặc ghi nhật ký (log). Khi có gì đó hỏng với
một người dùng, bạn chỉ biết nếu họ báo cho bạn.

## Why it matters
Hầu hết người dùng gặp lỗi sẽ bỏ đi mà không nói gì. Bạn mất lượt đăng ký và đơn hàng mà không
biết vì sao. Không có ghi chép về chỗ hỏng, sửa lỗi chỉ là đoán mò.

## How to fix
1. Thêm một dịch vụ theo dõi lỗi vào ứng dụng, cho cả máy chủ lẫn trình duyệt. Hầu hết đều có gói
   miễn phí đủ dùng lúc đầu.
2. Đảm bảo nó không bao giờ gửi mật khẩu, số thẻ hay dữ liệu riêng tư khác.
3. Bật báo qua email hoặc chat khi có lỗi mới.
4. Nếu dịch vụ chạy ứng dụng (host) có giữ nhật ký, hãy tìm xem nó nằm đâu và giữ trong bao lâu.

Công cụ quét tìm các gói theo dõi lỗi và ghi nhật ký quen thuộc trong các tệp khai báo gói của
bạn. Nếu bạn gửi lỗi theo cách khác, như một thẻ script hoặc nhật ký riêng của host, bạn có thể bỏ
qua mục này.

Nó im lặng khi không thể biết chắc:

- Một trang web tĩnh không có code máy chủ thì không có máy chủ để hỏng, nên được bỏ qua. Lỗi trong
  trình duyệt vẫn bị bỏ sót.
- Một số khung (framework) web đầy đủ tự giữ nhật ký lỗi hoặc gửi email báo lỗi cho bạn. Công cụ
  quét tính cả những khung này. Hãy kiểm tra nhật ký hoặc email đó đã được bật và có người đọc.

## Tell your agent
"Hãy thêm theo dõi lỗi vào ứng dụng này cho cả lỗi máy chủ và lỗi trình duyệt, dùng một dịch vụ có
gói miễn phí. Đảm bảo không gửi đi mật khẩu, mã truy cập (token) hay dữ liệu cá nhân. Sau đó tạo
thử một lỗi và chỉ tôi chỗ xem nó."
