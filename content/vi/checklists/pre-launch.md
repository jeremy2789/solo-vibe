---
id: checklist/pre-launch
title: Trước khi ra mắt
summary: Những mục cần đạt trước khi người thật dùng ứng dụng của bạn, mục nghiêm trọng nhất ở trên cùng.
when: Chạy danh sách này trước khi đưa ứng dụng cho người dùng thật, và chạy lại trước mỗi thay đổi lớn.
items:
  - id: check/secrets-in-repo
  - id: check/open-database
  - id: check/no-gitignore
  - id: check/vulnerable-dependencies
  - id: check/no-backups
  - id: check/no-auth-payment-tests
  - id: check/no-error-tracking
  - id: check/no-privacy-policy
  - id: concept/authentication
    ask: Người dùng có đăng nhập qua một dịch vụ đăng nhập đáng tin cậy, không phải loại bạn tự làm? Chọn có nếu không ai phải đăng nhập.
    severity: high
  - id: concept/domain-and-https
    ask: Mọi trang của ứng dụng đang chạy thật có hiện biểu tượng ổ khóa trên thanh địa chỉ (https://) không?
    severity: high
  - id: concept/payments
    ask: Bạn đã thử trả tiền một lần và hoàn tiền một lần trên ứng dụng thật chưa? Chọn có nếu ứng dụng không nhận tiền.
    severity: high
  - id: concept/uptime-monitoring
    ask: Bạn có nhận được tin báo trong vài phút nếu ứng dụng ngừng chạy không?
    severity: low
review: draft
last_reviewed: 2026-11-30
---
## In plain words
Hãy đi qua danh sách này trước khi người thật dùng ứng dụng của bạn. Mỗi mục là đã xong, chưa xong,
hoặc "chưa chắc".

Một mục nghiêm trọng (critical) hoặc mức cao (high) mà chưa xong nghĩa là "Chưa được": hãy sửa nó
trước. Bạn cũng phải chờ nếu chưa chắc về một mục nghiêm trọng. Mục mức trung bình và mức thấp không
bao giờ chặn việc ra mắt. Hãy sửa chúng trong vài tuần đầu.

Hỏi trợ lý AI của bạn "Tôi ra mắt được chưa?" để cùng chạy danh sách. Nó kiểm tra code, hỏi bạn
những mục còn lại, rồi cho bạn kết luận kèm các việc cần sửa theo thứ tự.
