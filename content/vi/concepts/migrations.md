---
id: concept/migrations
title: Thay đổi cơ sở dữ liệu (migrations)
summary: Những đoạn lệnh nhỏ được lưu lại, đổi hình dạng cơ sở dữ liệu từng bước một mà không mất dữ liệu.
stage: evolve
level: intermediate
related: [concept/database, concept/data-model, concept/backups, concept/environments]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Cơ sở dữ liệu (database) của bạn có một hình dạng: các bảng, các cột và mối nối giữa chúng. Khi
ứng dụng lớn lên, hình dạng đó phải thay đổi. Một bản thay đổi (migration) là một đoạn lệnh nhỏ
được lưu lại, làm đúng một thay đổi, như "thêm cột số điện thoại". Nó giống bản kế hoạch sửa
nhà. Bạn sửa từng phòng một và ghi lại mọi việc.

## Why it matters
Các bản thay đổi được lưu cùng code, nên bản chạy thử (test copy) và bản đang chạy thật luôn có
cùng hình dạng. Bạn thấy được mọi thay đổi, và thường có thể hoàn tác. Không có chúng, thay đổi
được làm bằng tay và không ai biết cơ sở dữ liệu thật trông ra sao.

## What goes wrong without it
Bạn nhờ trợ lý AI (agent) đổi tên một cột. Nó xóa cột cũ và tạo một cột mới, trống trơn. Trên cơ
sở dữ liệu thật, địa chỉ của mọi khách hàng biến mất. Có những thay đổi phá hủy dữ liệu, như xóa
một bảng hay một cột, hoặc đổi kiểu dữ liệu của một cột.

## Your decision
Bạn sẽ thay đổi cơ sở dữ liệu thế nào? Lựa chọn an toàn: mỗi thay đổi là một bản thay đổi, lưu
thành tệp trong Git. Chạy nó trên bản chạy thử trước. Sao lưu (backup) trước khi chạy trên bản
đang chạy thật. Yêu cầu một lời cảnh báo rõ ràng cho mọi bước xóa hoặc ghi đè dữ liệu.

## Tell your agent
"Trước khi đổi cơ sở dữ liệu, hãy viết thay đổi đó thành một bản thay đổi. Nói cho tôi bằng lời
dễ hiểu nó làm gì, và nó có thể xóa hay ghi đè dữ liệu nào không. Chạy nó trên cơ sở dữ liệu thử
trước. Đừng chạy trên cơ sở dữ liệu thật cho đến khi tôi đồng ý."
