---
id: check/no-backups
title: Không có sao lưu, hoặc chưa từng thử khôi phục
severity: high
stage: operate
detect:
  guidance: true
concept: concept/backups
review: draft
last_reviewed: 2026-12-01
---
## What's wrong
Ứng dụng của bạn giữ dữ liệu chỉ nằm ở một chỗ. Hoặc các bản sao lưu (backup) chưa từng được lấy
lại (khôi phục) để chứng minh là dùng được.

## How to tell
- Tìm chỗ ứng dụng giữ dữ liệu: một địa chỉ cơ sở dữ liệu (database), một cơ sở dữ liệu thuê
  ngoài, tệp tải lên, một tệp SQLite.
- Xem phần cài đặt của dịch vụ chạy ứng dụng (host) hoặc cơ sở dữ liệu, các tệp hạ tầng và các
  việc chạy theo lịch để tìm sao lưu tự động. Gói cơ sở dữ liệu miễn phí thường không có, hoặc chỉ
  giữ một ngày.
- Một tệp SQLite hoặc một thư mục tải lên nằm cùng máy chủ với ứng dụng, mà không có việc chép ra
  chỗ khác, thì coi như không có sao lưu.
- Code không cho biết đã từng thử khôi phục hay chưa. Hãy hỏi người dùng: "Lần gần nhất bạn khôi
  phục một bản sao lưu vào cơ sở dữ liệu thử và xem dữ liệu còn đủ là khi nào?" Nếu trả lời "chưa
  bao giờ" hoặc "không chắc" thì mục này không đạt.

## Why it matters
Một lệnh sai, một bản thay đổi cơ sở dữ liệu (migration) có lỗi hoặc một tài khoản bị hack đều có thể xóa sạch dữ liệu. Không
có bản sao lưu dùng được, tài khoản, đơn hàng và công việc của người dùng mất hẳn. Nhiều bản sao
lưu hỏng ngay lần đầu có người thử dùng. Đó là lúc tệ nhất để phát hiện ra.

## How to fix
1. Bật sao lưu tự động hằng ngày ở nơi chạy cơ sở dữ liệu, giữ ít nhất 7 ngày.
2. Sao lưu cả các tệp người dùng tải lên, không chỉ cơ sở dữ liệu.
3. Giữ một bản ở chỗ khác, ngoài tài khoản host chính.
4. Khôi phục một bản sao lưu vào cơ sở dữ liệu thử ngay bây giờ, rồi mỗi tháng một lần. Ghi lại
   các bước.

## Tell your agent
"Hãy tìm mọi chỗ ứng dụng này giữ dữ liệu (cơ sở dữ liệu, tệp, tệp tải lên). Cho tôi biết mỗi chỗ
có sao lưu tự động không và giữ trong bao lâu. Sau đó viết hướng dẫn từng bước để khôi phục bản sao
lưu mới nhất vào một cơ sở dữ liệu thử riêng, để tôi thử ngay hôm nay."
