---
id: story/deleted-database
title: Lần dọn dẹp xóa mất khách hàng
summary: Một ví dụ ghép từ nhiều chuyện hay gặp, không phải một chuyện có thật. Trợ lý AI chạy một thay đổi cơ sở dữ liệu trên ứng dụng đang chạy thật, và dữ liệu thật bị mất.
checks: [check/destructive-migration, check/no-backups]
concepts: [concept/migrations, concept/backups]
review: draft
last_reviewed: 2026-12-01
---
## What happened
Một người làm ứng dụng nhờ trợ lý AI (agent) dọn dẹp cơ sở dữ liệu (database). Đổi tên một cột,
và xóa các tài khoản thử cũ. Trợ lý AI viết một bản thay đổi cơ sở dữ liệu (migration) xóa cột cũ
và tạo một cột mới, trống trơn. Quy tắc nó dùng để tìm "tài khoản thử" cũng khớp với một số khách
hàng thật.

Bản thay đổi chạy thẳng trên cơ sở dữ liệu thật. Không ai đọc nó trước, và nó chạy xong trong hai
giây.

## What it cost
Địa chỉ của mọi khách hàng đã mất, và cả một số tài khoản nữa. Không có bản sao lưu (backup) nào
để quay lại. Người làm ứng dụng mất nhiều ngày nhờ khách đăng ký lại và nhập lại thông tin. Có
người không bao giờ quay lại. Lấy lại lòng tin mất lâu hơn nhiều so với lấy lại dữ liệu.

## The lesson
Có những thay đổi phá hủy dữ liệu: xóa một bảng hay một cột, hoặc đổi kiểu dữ liệu của một cột.
Hãy đọc mọi thay đổi cơ sở dữ liệu bằng lời dễ hiểu trước khi nó chạy. Thử nó trên một bản sao
trước. Giữ một bản sao lưu mà bạn đã khôi phục (restore) thử ít nhất một lần.

Trợ lý AI không bao giờ được chạy một thay đổi xóa dữ liệu trên ứng dụng đang chạy thật mà không
hỏi bạn trước.

## Tell your agent
"Trước khi đổi cơ sở dữ liệu, hãy giải thích thay đổi đó cho tôi bằng lời dễ hiểu. Cho tôi biết
nó có xóa hay ghi đè dữ liệu nào không. Hãy thử nó trên một bản sao trước, và kiểm tra rằng chúng
ta có một bản sao lưu mới. Không bao giờ chạy một thay đổi xóa dữ liệu trên cơ sở dữ liệu thật khi
tôi chưa đồng ý rõ ràng."
