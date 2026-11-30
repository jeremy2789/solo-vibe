---
id: check/no-privacy-policy
title: Có dữ liệu cá nhân mà không có chính sách quyền riêng tư
severity: medium
stage: ship
detect:
  script: scripts/vibe-scan.js
concept: concept/privacy-basics
review: draft
last_reviewed: 2026-12-01
---
## What's wrong
Ứng dụng của bạn thu thập dữ liệu cá nhân, như địa chỉ email, mật khẩu hay số điện thoại. Nhưng nó
không có trang chính sách quyền riêng tư (privacy policy) cho mọi người biết bạn giữ gì và vì sao.

## Why it matters
Ở nhiều nơi, luật bắt buộc phải có chính sách quyền riêng tư ngay khi bạn thu thập dữ liệu cá nhân.
Không có nó, bạn có thể bị phạt, các chợ ứng dụng và dịch vụ thanh toán có thể từ chối bạn, và
người dùng kém tin bạn hơn.

## How to fix
1. Ghi ra bạn thu thập dữ liệu cá nhân nào, để làm gì, giữ ở đâu và ai khác thấy được (ví dụ
   dịch vụ email hoặc thanh toán của bạn).
2. Viết lại thành một trang chính sách quyền riêng tư dễ hiểu. Đặt đường dẫn tới nó ở mọi biểu mẫu
   đăng ký và ở chân trang.
3. Nói rõ cách mọi người yêu cầu bạn xóa dữ liệu của họ.
4. Nếu bạn dùng cookie theo dõi hoặc có người dùng ở EU hay Anh, hãy xin đồng ý trước khi đặt
   cookie.

Công cụ quét coi bất kỳ trang nào nhắc tới "privacy" là một chính sách. Nó coi ô nhập email, mật
khẩu, số điện thoại, hoặc code đăng nhập, là dữ liệu cá nhân. Nó không đánh giá được chính sách
của bạn đã đầy đủ chưa.

## Tell your agent
"Hãy liệt kê mọi loại dữ liệu cá nhân ứng dụng này thu thập, nơi lưu và những dịch vụ bên ngoài
nào nhận được nó. Sau đó dựa vào danh sách đó viết nháp một trang chính sách quyền riêng tư dễ
hiểu. Đặt đường dẫn tới nó ở biểu mẫu đăng ký và chân trang. Đánh dấu những phần tôi phải hỏi lại
luật sư."
