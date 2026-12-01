---
id: story/leaked-api-key
title: Chiếc khóa bị lộ chỉ sau một đêm
summary: Một ví dụ ghép từ nhiều chuyện hay gặp, không phải một chuyện có thật. Một khóa trả phí bị đẩy lên kho code công khai, và đến sáng đã bị người lạ dùng.
checks: [check/secrets-in-repo, check/no-gitignore]
concepts: [concept/secrets, concept/version-control]
review: draft
last_reviewed: 2026-12-01
---
## What happened
Một nhà sáng lập làm một ứng dụng nhỏ với trợ lý AI (agent). Để chạy được cho nhanh, trợ lý AI
dán thẳng khóa API (API key) trả phí của một dịch vụ AI vào code. Dự án không có tệp `.gitignore`,
nên tệp cài đặt cũng bị đẩy lên theo. Nhà sáng lập đẩy code lên một kho code (repo) công khai để
khoe với một người bạn.

Các chương trình tự động (bot) quét code công khai cả ngày để tìm khóa. Đến sáng, một người lạ đã
tìm thấy khóa này và đang dùng nó.

## What it cost
Bên cung cấp dịch vụ gửi hóa đơn hàng nghìn đô la, cho những lần gọi mà nhà sáng lập chưa từng
gọi. Xóa tệp đi cũng không giúp gì, vì khóa vẫn nằm trong lịch sử Git. Nhà sáng lập mất cả cuối
tuần để đổi từng khóa. Không ai hứa sẽ hoàn tiền, và có thể tiền sẽ không được hoàn.

## The lesson
Khóa phải nằm trong phần cài đặt để ngoài code, gọi là biến môi trường (environment variable),
không bao giờ nằm trong code. Tệp `.gitignore` giữ các tệp cài đặt ở ngoài Git. Nếu một khóa bị
lộ, hãy đổi khóa (rotate) ngay với bên cung cấp. Chỉ xóa nó khỏi code là chưa đủ.

Sửa chỉ mất một giờ. Một lần lộ khóa có thể làm mất cả tháng tiền tiết kiệm.

## Tell your agent
"Hãy tìm khóa API, mật khẩu và mã truy cập (token) trong dự án này và trong lịch sử Git của nó.
Chuyển từng cái vào một biến môi trường, và bảo đảm `.gitignore` có `.env`. Liệt kê mọi khóa từng
được lưu trong Git, để tôi đổi chúng với bên cung cấp. Không bao giờ in đầy đủ một khóa."
