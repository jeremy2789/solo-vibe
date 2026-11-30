---
id: checklist/monthly-maintenance
title: Bảo trì hằng tháng
summary: Một việc ngắn làm mỗi tháng, giúp ứng dụng đang chạy thật luôn an toàn, rẻ và chạy tốt.
when: Chạy danh sách này mỗi tháng một lần khi ứng dụng đang chạy thật. Đặt lời nhắc trong lịch của bạn.
items:
  - id: check/vulnerable-dependencies
  - id: check/no-backups
  - id: check/no-error-tracking
  - id: concept/domain-and-https
    ask: Tên miền của bạn có được đặt tự gia hạn, bằng một thẻ vẫn còn dùng được không?
    severity: high
  - id: concept/uptime-monitoring
    ask: Cảnh báo khi ứng dụng ngừng chạy có còn tới được bạn, và bạn đã xem các cảnh báo tháng này chưa?
    severity: medium
  - id: concept/costs
    ask: Bạn đã xem hóa đơn tháng này chưa, và chúng có gần với mức bạn dự tính không?
    severity: medium
  - id: concept/dependency-updates
    ask: Tháng này bạn đã cập nhật các gói cũ chưa, từng gói một, và kiểm thử đều đạt sau mỗi lần?
    severity: low
  - id: concept/incidents
    ask: Nếu tháng này có gì hỏng, bạn đã ghi lại chuyện gì xảy ra và bạn đã thay đổi gì chưa?
    severity: low
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Ứng dụng đang chạy thật cần được chăm sóc một chút, giống như xe máy. Mỗi tháng một lần, dành nửa
giờ cho danh sách này.

Tìm các gói có lỗ hổng đã biết, thử xem một bản sao lưu (backup) có khôi phục được không, và đọc
báo cáo lỗi. Sau đó xem hóa đơn và việc gia hạn tên miền. Lỗi nhỏ phát hiện sớm thì sửa vẫn rẻ.
