---
id: domain/sales
title: Bán hàng
summary: Chuẩn bị cho cuộc gọi, theo sát khách hàng tiềm năng và theo dõi các thương vụ đang mở.
roles:
  - Nhân viên bán hàng hoặc quản lý khách hàng
  - Trưởng nhóm bán hàng
  - Nhà sáng lập tự đi bán hàng
tasks:
  - { task: Tìm hiểu khách hàng tiềm năng trước cuộc gọi, frequency: daily, minutes: 20, playbook: playbook/research-a-lead }
  - { task: Viết thư tiếp nối sau cuộc gọi bán hàng, frequency: daily, minutes: 20, playbook: playbook/follow-up-after-a-call }
  - { task: Cập nhật hồ sơ thương vụ từ ghi chú cuộc gọi, frequency: daily, minutes: 25, playbook: playbook/call-notes-to-crm-update }
  - { task: Viết bản tóm tắt hằng tuần về các thương vụ đang mở, frequency: weekly, minutes: 45, playbook: playbook/weekly-pipeline-summary }
  - { task: Viết bản nháp đầu tiên của một đề xuất, frequency: weekly, minutes: 90, playbook: playbook/proposal-first-draft }
data_cautions:
  - Chỉ dùng những gì khách hàng tiềm năng đã chia sẻ và trang web công khai của công ty họ
  - Không bao giờ thu thập tự động, mua hay đào bới thông tin cá nhân của khách hàng tiềm năng
  - Không bao giờ bịa sự thật về khách hàng, sản phẩm hay thương vụ
  - Giá, giảm giá và điều khoản hợp đồng vẫn do con người quyết định
  - Bạn tự gửi mọi tin nhắn cho khách hàng tiềm năng
expert_reviewer: null
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Việc bán hàng lặp lại quanh mỗi khách hàng tiềm năng. Một trợ lý AI có thể giúp bạn chuẩn bị cho
cuộc gọi, viết nháp thư tiếp nối và tóm tắt tuần của bạn. Bạn kiểm tra từng sự thật và tự gửi mọi
tin nhắn.
