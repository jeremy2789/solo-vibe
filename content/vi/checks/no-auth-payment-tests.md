---
id: check/no-auth-payment-tests
title: Không có kiểm thử cho phần đăng nhập hoặc thanh toán
severity: medium
stage: build
detect:
  script: scripts/vibe-scan.js
concept: concept/testing-basics
review: draft
last_reviewed: 2026-12-01
---
## What's wrong
Ứng dụng của bạn có code đăng nhập hoặc thanh toán, nhưng không có bài kiểm thử tự động (test) nào
xem nó còn chạy đúng không.

## Why it matters
Đăng nhập và thanh toán là chỗ một lỗi nhỏ gây thiệt hại lớn nhất. Một thay đổi ở chỗ này có thể
cho người khác vào tài khoản của người khác, khóa mọi người ở ngoài, hoặc trừ tiền người dùng hai
lần. Không có kiểm thử, bạn chỉ biết khi người dùng nổi giận hoặc khi xem sao kê ngân hàng.

## How to fix
1. Viết vài bài kiểm thử cho các bước chính: đăng ký, đăng nhập, đăng xuất, nhập sai mật khẩu.
2. Với thanh toán, hãy thử một lần trả tiền thành công, một thẻ bị từ chối và một lần hoàn tiền.
   Dùng chế độ thử (test mode) của dịch vụ thanh toán.
3. Chạy kiểm thử trước mỗi lần đưa lên mạng (deploy). Hầu hết dịch vụ chạy ứng dụng (host) và nơi
   lưu code đều chạy giúp bạn được.

Công cụ quét tìm code đăng nhập và thanh toán qua tên tệp và tên thư mục (như `auth`, `login`,
`checkout`, `billing`). Nó coi một tệp kiểm thử có cùng tên khu vực là đã kiểm thử khu vực đó. Nó
không chạy kiểm thử và không đo được mức độ bao phủ. Nó bỏ qua các tệp trong `public/` hoặc
`static/` và các tệp nén `.min.js`. Lý do là các tệp này được gửi đi nguyên vẹn và thường là code
của người khác.

## Tell your agent
"Hãy tìm code đăng nhập và thanh toán trong dự án này. Viết kiểm thử cho các bước chính: đăng ký,
đăng nhập, sai mật khẩu, một lần trả tiền thành công và một lần thất bại. Dùng chế độ thử cho
thanh toán, không bao giờ dùng khóa thật. Chỉ tôi cách chạy kiểm thử trước mỗi lần đưa lên mạng."
