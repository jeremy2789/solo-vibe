---
id: domain/finance-and-accounting
title: Tài chính và kế toán
summary: Giải thích số liệu trong tháng, kiểm tra hóa đơn, phân loại chi phí và nhắc khoản trả chậm.
roles:
  - Người giữ sổ sách hoặc kế toán
  - Quản lý tài chính
  - Nhà sáng lập hoặc quản lý văn phòng tự làm sổ sách
tasks:
  - { task: Viết ghi chú về số liệu cuối tháng, frequency: monthly, minutes: 120, playbook: playbook/month-end-commentary }
  - { task: Đối chiếu hóa đơn nhà cung cấp với đơn đặt hàng, frequency: weekly, minutes: 60, playbook: playbook/invoice-against-purchase-order }
  - { task: Phân loại chi phí theo nhóm, frequency: monthly, minutes: 90, playbook: playbook/categorize-expenses }
  - { task: Viết nháp lời nhắc cho khoản trả chậm, frequency: weekly, minutes: 30, playbook: playbook/payment-reminder-email }
  - { task: Viết bản tóm tắt chi tiêu hằng tháng, frequency: monthly, minutes: 60, playbook: playbook/monthly-spend-summary }
data_cautions:
  - Không bao giờ dán số tài khoản ngân hàng, số thẻ, mật khẩu hay mã số thuế
  - Xóa lương và thông tin cá nhân của nhân viên, trừ khi công cụ của bạn đã được duyệt cho việc đó
  - Duyệt chi, trả tiền hay xóa nợ vẫn do con người quyết định
  - Câu hỏi về thuế và pháp lý thì hỏi kế toán hoặc cố vấn của bạn
expert_reviewer: null
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Việc tài chính lặp lại mỗi tuần và mỗi tháng. Một trợ lý AI có thể giải thích số liệu, phát hiện
hóa đơn không khớp và viết nháp lời nhắc. Nó không bao giờ duyệt hay trả bất cứ khoản nào. Bạn tự
quyết mọi việc liên quan đến tiền.
