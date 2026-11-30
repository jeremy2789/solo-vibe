---
id: check/single-environment
title: Thử nghiệm ngay trên ứng dụng đang chạy thật
severity: high
stage: setup
detect:
  guidance: true
concept: concept/environments
review: draft
last_reviewed: 2026-12-01
---
## What's wrong
Bạn chỉ có một bản của ứng dụng: bản đang chạy thật mà người dùng đang dùng. Mọi thay đổi đều được
thử ở đó trước, với người dùng thật và dữ liệu thật.

## How to tell
- Tệp `.env` trên máy (hoặc `.env.example`) trỏ tới cơ sở dữ liệu thật, khóa thanh toán thật hoặc
  dịch vụ email thật, không phải bản trên máy hay bản chạy thử.
- Chỉ có một bộ cài đặt: không có giá trị riêng cho bản chạy thử (staging, test) hay bản xem trước trong
  cài đặt của host hoặc cấu hình đưa lên mạng.
- Cách đưa lên mạng (deploy) gửi mọi lần đẩy code thẳng lên trang thật, không có bước xem trước.
- Trong cài đặt lúc phát triển, khóa thanh toán bắt đầu bằng tiền tố của khóa thật. Chỗ đó phải là
  khóa thử.
- Hãy hỏi người dùng: "Bạn thử một thay đổi ở đâu trước khi người dùng thấy nó?" Nếu câu trả lời là
  trang thật, mục này không đạt.

## Why it matters
Một thay đổi làm dở, một email thử hoặc một thay đổi cơ sở dữ liệu bị hỏng sẽ tới tay người dùng
thật ngay lập tức. Đơn hàng thử lẫn vào đơn thật, và một lệnh sai có thể làm hỏng dữ liệu thật.
Sửa trong lúc gấp gáp thường làm mọi thứ tệ hơn.

## How to fix
1. Tạo một cơ sở dữ liệu thử riêng, cùng khóa thử cho thanh toán và email.
2. Dùng chúng trong tệp `.env` trên máy. Chỉ để giá trị thật trong cài đặt của host cho ứng dụng
   đang chạy thật.
3. Bật bản xem trước (preview deploy), để mỗi thay đổi có một đường dẫn thử riêng trước.
4. Chỉ chuyển một thay đổi lên ứng dụng thật sau khi nó chạy tốt ở bản xem trước.

## Tell your agent
"Hãy kiểm tra xem dự án này có dùng cơ sở dữ liệu thật hoặc khóa thật trong lúc phát triển không.
Dựng một môi trường thử riêng: một cơ sở dữ liệu thử, khóa thử cho thanh toán và email, và bản xem
trước. Cho tôi xem cài đặt nào thuộc bản chạy thử, cài đặt nào thuộc bản đang chạy thật trước khi bạn thay đổi gì."
