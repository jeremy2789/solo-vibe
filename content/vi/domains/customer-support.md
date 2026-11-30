---
id: domain/customer-support
title: Chăm sóc khách hàng
summary: Trả lời khách hàng, phân loại yêu cầu hỗ trợ và giữ các trang trợ giúp luôn mới.
roles:
  - Nhân viên chăm sóc khách hàng
  - Trưởng nhóm chăm sóc khách hàng
  - Chủ cửa hàng nhỏ tự trả lời khách
tasks:
  - { task: Viết nháp trả lời tin nhắn của khách, frequency: daily, minutes: 60, playbook: playbook/reply-to-customer-in-our-tone }
  - { task: Phân loại và gắn nhãn yêu cầu hỗ trợ mới, frequency: daily, minutes: 30, playbook: playbook/sort-and-tag-tickets }
  - { task: Viết bản tóm tắt các yêu cầu trong ngày, frequency: daily, minutes: 20, playbook: playbook/daily-ticket-digest }
  - { task: Cập nhật trang trợ giúp từ các câu hỏi gần đây, frequency: monthly, minutes: 90, playbook: playbook/faq-from-recent-tickets }
  - { task: Viết bản tóm tắt hằng tuần về các vấn đề hay gặp nhất, frequency: weekly, minutes: 45, playbook: playbook/weekly-top-issues-summary }
data_cautions:
  - Xóa tên, email, địa chỉ và mã đơn hàng trước khi dán vào công cụ chưa được duyệt
  - Không bao giờ dán số thẻ, mật khẩu hay giấy tờ tùy thân
  - Hoàn tiền, đóng tài khoản và mọi chuyện pháp lý vẫn do con người quyết định
expert_reviewer: null
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Việc chăm sóc khách hàng lặp lại cả ngày. Một trợ lý AI có thể viết nháp câu trả lời, phân loại
yêu cầu hỗ trợ và tóm tắt cả ngày. Bạn kiểm tra từng câu trả lời trước khi nó tới tay khách.
