---
id: concept/dependency-updates
title: Giữ các gói phần mềm luôn mới (dependency updates)
summary: Ứng dụng của bạn được xây trên code của người khác. Cập nhật nó đều đặn giúp vá những lỗ hổng bảo mật đã biết.
stage: evolve
level: intermediate
related: [concept/security-checklist, concept/testing-basics, concept/tech-debt]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Ứng dụng của bạn dùng các gói phần mềm (dependency): code làm sẵn do người khác viết.
Chúng lo những việc như ngày tháng, đăng nhập hay tải tệp lên. Phần lớn ứng dụng dùng hàng trăm
gói như vậy. Chúng giống các linh kiện trong một chiếc xe. Khi hãng xe phát hiện một linh kiện
lỗi, họ thu hồi, và bạn cần thay nó.

## Why it matters
Tuần nào cũng có lỗ hổng bảo mật được tìm thấy trong các gói phổ biến. Khi một lỗ hổng bị công
bố, kẻ tấn công quét khắp mạng tìm ứng dụng còn dùng phiên bản cũ. Cập nhật là cách bạn bịt lỗ
hổng đó.

## What goes wrong without it
Một ứng dụng chạy suốt một năm không cập nhật. Một gói có lỗi đã biết, cho phép bất kỳ ai tải
một tệp lên và chạy nó trên máy chủ. Một chương trình tự động (bot) tìm ra và chiếm máy chủ chỉ
trong một đêm.

Cập nhật quá vội cũng có cái giá. Một phiên bản lớn mới có thể thay đổi cách một gói hoạt động
và làm hỏng ứng dụng của bạn.

## Your decision
Bạn sẽ cập nhật bao lâu một lần? Lựa chọn an toàn: bật cảnh báo cập nhật tự động cho code của
bạn. Cài bản vá bảo mật trong vòng một tuần. Làm các bản cập nhật khác mỗi tháng một lần, trên
bản chạy thử trước, với các bài kiểm thử đang chạy. Coi mỗi lần lên phiên bản lớn là một dự án nhỏ
riêng.

## Tell your agent
"Liệt kê các gói của dự án này có vấn đề bảo mật đã biết, và mỗi vấn đề nghiêm trọng đến mức
nào. Cập nhật những gói đã có bản vá, từng gói một, và chạy kiểm thử sau mỗi gói. Cho tôi biết
về mọi bản cập nhật làm thay đổi cách ứng dụng hoạt động trước khi bạn cài nó."
