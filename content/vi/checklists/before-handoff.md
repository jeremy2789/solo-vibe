---
id: checklist/before-handoff
title: Trước khi bàn giao
summary: Những gì một lập trình viên hoặc công ty phần mềm cần từ bạn để nhận lại ứng dụng một cách an toàn.
when: Chạy danh sách này trước khi một lập trình viên hoặc công ty phần mềm bắt đầu làm ứng dụng của bạn, hoặc trước khi bạn rời tay khỏi nó.
items:
  - id: check/secrets-in-repo
  - id: check/no-gitignore
  - id: concept/developer-handoff
    ask: Mọi tài khoản (dịch vụ chạy ứng dụng, tên miền, cơ sở dữ liệu, thanh toán) có đứng tên bạn, và lập trình viên chỉ được thêm vào làm thành viên không?
    severity: high
  - id: check/single-environment
  - id: check/destructive-migration
  - id: concept/agents-md
    ask: Dự án có tệp quy tắc hoặc tệp readme nói cách chạy và kiểm thử nó không?
    severity: medium
  - id: concept/testing-basics
    ask: Các bài kiểm thử có chạy được bằng một lệnh, và có đạt hết không?
    severity: medium
  - id: concept/costs
    ask: Bạn có danh sách mọi dịch vụ trả phí, mỗi tháng tốn bao nhiêu và thẻ của ai đang trả không?
    severity: medium
  - id: concept/architecture-decision-record
    ask: Các lựa chọn công nghệ lớn đã được ghi lại, mỗi lựa chọn kèm lý do chưa?
    severity: low
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Một lập trình viên mới phải chạy được ứng dụng của bạn ngay ngày đầu, không phải đoán. Họ cũng cần
quyền truy cập mà bạn không phải đưa mật khẩu của mình.

Danh sách này kiểm tra code được lưu ở một chỗ, không có khóa nào nằm trong đó, và những điều cơ
bản đã được ghi lại. Sửa những gì bạn có thể trước khi họ bắt đầu. Phần còn lại giao cho họ làm
việc đầu tiên.

Giữ các tài khoản đứng tên bạn. Thêm lập trình viên vào làm thành viên, và xóa họ ra khi xong việc.
