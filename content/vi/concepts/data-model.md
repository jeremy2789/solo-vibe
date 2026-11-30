---
id: concept/data-model
title: Hình dạng dữ liệu của bạn (data model)
summary: Bản kế hoạch cho những gì ứng dụng lưu, các phần nối với nhau thế nào, và ai sở hữu mỗi phần.
stage: build
level: intermediate
related: [concept/database, concept/migrations, concept/authorization]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Mô hình dữ liệu (data model) là bản kế hoạch cho dữ liệu của bạn. Ứng dụng lưu những thứ gì?
Người dùng, dự án, hóa đơn. Mỗi thứ chứa gì? Chúng nối với nhau thế nào? Một hóa đơn thuộc về
một khách hàng, và một khách hàng có nhiều hóa đơn.

Nó giống cách sắp xếp một tủ hồ sơ: có những ngăn nào, những tập hồ sơ nào, và mỗi chỗ đựng gì.

## Why it matters
Mô hình dữ liệu khó thay đổi về sau, vì dữ liệu thật đã được lưu theo nó. Một mô hình rõ ràng
giúp làm tính năng dễ hơn. Nó cũng giúp đặt được quy tắc truy cập, vì mỗi dòng dữ liệu đều biết
ai sở hữu nó.

## What goes wrong without it
Một trợ lý AI (agent) lưu tên khách hàng dưới dạng chữ trên từng hóa đơn, không nối với hồ sơ
khách hàng nào. Khi khách hàng đổi tên, hóa đơn cũ vẫn hiện tên cũ. Tệ hơn, không có gì cho biết
ai sở hữu một hóa đơn. Vì vậy không có cách an toàn nào để chỉ cho mỗi người xem hóa đơn của
chính họ.

## Your decision
Những thứ chính mà ứng dụng của bạn lưu là gì? Lựa chọn an toàn: liệt kê chúng trước khi làm. Cho
mỗi thứ một chủ sở hữu, thường là một người dùng hoặc một nhóm. Nối các bản ghi bằng ID thay vì
chép lại chữ. Giữ mô hình nhỏ, và thêm trường dữ liệu khi một tính năng cần.

## Tell your agent
"Vẽ mô hình dữ liệu của ứng dụng này thành một danh sách đơn giản: từng bảng, các trường chính,
cách các bảng nối với nhau, và ai sở hữu mỗi dòng. Chỉ ra mọi dữ liệu bị chép lại thay vì được
nối, và mọi bảng mà ta không biết ai sở hữu một dòng."
