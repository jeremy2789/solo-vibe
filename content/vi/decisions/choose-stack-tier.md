---
id: decision/choose-stack-tier
title: Bạn tự vận hành bao nhiêu (mức công nghệ)
stage: system-design
question: Khi đã biết hình dạng hệ thống, bạn muốn tự xây và tự vận hành bao nhiêu phần?
options:
  - name: Đơn giản nhất
    good_for: Phiên bản đầu tiên, và người làm một mình muốn phải chăm sóc ít nhất
    watch_out: Dịch vụ có sẵn có thể đắt dần khi bạn lớn lên, và bạn phải làm trong giới hạn của họ
  - name: Tiêu chuẩn
    good_for: Sản phẩm bạn định phát triển, làm cùng trợ lý AI và một khung web phổ biến
    watch_out: Nhiều phần phải cập nhật và theo dõi hơn mức đơn giản nhất
  - name: Tùy chỉnh
    good_for: Nhu cầu đặc biệt, có một lập trình viên sẽ chăm sóc hệ thống
    watch_out: Tốn nhiều tiền hơn để xây và vận hành, và bạn không thể tự bảo trì một mình
criteria:
  - Ai sẽ chăm sóc hệ thống sau một năm nữa
  - Mỗi tháng bạn có bao nhiêu thời gian để bảo trì
  - Ngân sách hằng tháng của bạn
safe_default: Đơn giản nhất. Chỉ lên mức cao hơn khi bạn gặp một dấu hiệu đã vượt khỏi hình dạng hiện tại.
revisit_when:
  - Bạn gặp một dấu hiệu đã vượt khỏi hình dạng hệ thống hiện tại
  - Có một lập trình viên tham gia và sẽ chịu trách nhiệm hệ thống
review: draft
last_reviewed: 2026-11-30
---
## In plain words
Mỗi hình dạng hệ thống có ba mức. Mức đơn giản nhất dùng dịch vụ có sẵn (managed service), tức là
người khác vận hành máy chủ cho bạn. Mức tiêu chuẩn thêm một khung web (framework) phổ biến mà bạn
tự kiểm soát. Mức tùy chỉnh dành cho nhu cầu đặc biệt và cần một lập trình viên.
