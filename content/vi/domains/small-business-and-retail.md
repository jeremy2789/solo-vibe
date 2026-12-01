---
id: domain/small-business-and-retail
title: Kinh doanh nhỏ và bán lẻ
summary: Viết tin đăng sản phẩm, nhắc nhà cung cấp, tóm tắt doanh số, trả lời đánh giá của khách và lên danh sách hàng cần đặt thêm.
roles:
  - Chủ hoặc quản lý cửa hàng
  - Người bán hàng trên mạng
  - Nhân viên cửa hàng phụ giúp việc giấy tờ
tasks:
  - { task: Viết tin đăng sản phẩm, frequency: weekly, minutes: 30, playbook: playbook/product-listing }
  - { task: Nhắc nhà cung cấp, frequency: weekly, minutes: 20, playbook: playbook/supplier-follow-up }
  - { task: Viết bản tóm tắt doanh số hằng tuần, frequency: weekly, minutes: 45, playbook: playbook/weekly-sales-recap }
  - { task: Trả lời đánh giá của khách, frequency: daily, minutes: 15, playbook: playbook/reply-to-a-review }
  - { task: Lên danh sách hàng cần đặt thêm từ số hàng trong kho, frequency: weekly, minutes: 40, playbook: playbook/reorder-list-from-stock }
data_cautions:
  - Không bao giờ dán số thẻ, hay tên, email, số điện thoại, địa chỉ của khách
  - Một người xác nhận mọi giá, đơn hàng và khoản hoàn tiền trước khi gửi đi
  - Không bao giờ để trợ lý tự bịa lời quảng cáo sản phẩm về sức khỏe, an toàn hay nguồn gốc
  - Thư trả lời đánh giá không bao giờ hứa hoàn tiền hay nhận lỗi pháp lý nếu chưa có người quyết định
expert_reviewer: null
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Mở cửa hàng là có rất nhiều việc viết lặt vặt. Một trợ lý AI có thể viết nháp tin đăng sản phẩm,
tin nhắn cho nhà cung cấp, bản tóm tắt doanh số, thư trả lời đánh giá và danh sách hàng cần đặt
thêm. Bạn kiểm tra từng thứ. Giá, đơn hàng, hoàn tiền và mọi chuyện pháp lý vẫn do bạn quyết định.
