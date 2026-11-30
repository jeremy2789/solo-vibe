---
id: playbook/call-notes-to-crm-update
title: Từ ghi chú cuộc gọi đến cập nhật CRM
summary: Biến ghi chú cuộc gọi thành các thay đổi đề xuất cho hồ sơ thương vụ, và chỉ lưu sau khi bạn duyệt.
domain: domain/sales
role: Nhân viên bán hàng hoặc trưởng nhóm bán hàng
task: Cập nhật hồ sơ thương vụ trong CRM từ ghi chú cuộc gọi
ladder_level: 4
inputs:
  - Ghi chú của bạn từ cuộc gọi
  - Hồ sơ thương vụ hiện có trong CRM của bạn
  - Các trường nhóm bạn điền sau mỗi cuộc gọi
tools_needed:
  - Một trợ lý AI được công ty bạn cho phép dùng, đọc và sửa được hồ sơ thương vụ trong CRM
time_saved: 10 phút cho mỗi cuộc gọi
review: draft
last_reviewed: 2026-12-01
---
## When to use
Sau mỗi cuộc gọi bán hàng. CRM (phần mềm quản lý khách hàng) là công cụ nơi nhóm bạn lưu khách
hàng tiềm năng và các thương vụ. Đây là bậc 4 trên thang AI (trợ lý AI tự làm việc). Trợ lý AI
(agent) sửa hồ sơ, nên bạn duyệt mọi thay đổi trước khi nó lưu. Tuần đầu, chỉ cho nó đề xuất và
bạn tự chép vào. Không bao giờ để nó xóa hay gộp hồ sơ, hoặc gửi email cho khách.

## Steps
1. Đọc các trường nhóm bạn cần điền và hồ sơ thương vụ hiện có.
2. Đọc ghi chú cuộc gọi. Với mỗi trường, chỉ đề xuất giá trị mới nếu ghi chú có căn cứ.
3. Viết một ghi chú cuộc gọi ngắn: đã nói gì, đã thống nhất gì, và bước tiếp theo kèm ngày. Nếu
   ghi chú không có ngày, hãy viết [CHECK: ngày].
4. Nếu ghi chú không nói đến, hãy để nguyên trường đó. Không bao giờ đoán một giá trị, một ngày hay
   một giai đoạn.
5. Hiện mọi thay đổi đề xuất cạnh giá trị hiện tại, rồi chờ. Chưa thay đổi gì cả.
6. Sau khi được duyệt, chỉ lưu những thay đổi đã duyệt. Báo lại những gì đã thay đổi.

## Output format
Một bảng, mỗi trường một dòng:

| Trường | Hiện tại | Đề xuất | Theo ghi chú |
| --- | --- | --- | --- |

Sau đó là ghi chú cuộc gọi dưới 80 từ. Rồi một danh sách tên "Không có trong ghi chú" với mọi
trường được để nguyên. Sau khi bạn duyệt, một báo cáo ngắn về những gì đã lưu và chỗ nào bị lỗi.

## Review checklist
- Mọi thay đổi đều có căn cứ từ điều được nói trong cuộc gọi.
- Giai đoạn, giá trị và ngày dự kiến chốt đều đúng, hoặc được để nguyên.
- Ghi chú cuộc gọi chỉ có thông tin công việc mà khách sẽ hiểu là bạn lưu lại.
- Không có gì bị xóa, bị gộp hay bị gửi đi.

## Data rules
- Làm theo chính sách AI của công ty. Chỉ kết nối trợ lý AI nếu nó được duyệt cho dữ liệu khách
  hàng.
- Chỉ cho trợ lý AI quyền vào hồ sơ thương vụ: đọc và sửa, không bao giờ xóa hay xuất dữ liệu.
- Chỉ giữ thông tin công việc trong ghi chú. Bỏ ra chuyện sức khỏe, gia đình hay chuyện riêng khác
  mà khách có nhắc đến.
- Không bao giờ dán hay chia sẻ mật khẩu hoặc số thẻ.

## Tell your agent
"Hãy giúp tôi cập nhật một hồ sơ thương vụ trong CRM từ ghi chú cuộc gọi. Bạn đề xuất, còn tôi
duyệt trước khi có gì thay đổi.

Đầu tiên, hãy hỏi tôi ba thứ. Một: ghi chú của tôi từ cuộc gọi. Hai: hồ sơ thương vụ hiện có. Ba:
các trường nhóm tôi điền sau mỗi cuộc gọi. Hãy chờ đến khi có đủ ba thứ này.

Trước khi bắt đầu, hãy nhắc tôi về quy tắc dữ liệu. Làm theo chính sách AI của công ty tôi, và chỉ
dùng công cụ được duyệt cho dữ liệu khách hàng. Chỉ cho bạn quyền đọc và sửa hồ sơ thương vụ,
không bao giờ xóa hay xuất dữ liệu. Chỉ giữ thông tin công việc trong ghi chú. Bỏ ra chuyện sức
khỏe, gia đình hay chuyện riêng khác mà khách có nhắc đến. Không bao giờ chia sẻ mật khẩu hoặc số
thẻ.

Sau đó, với mỗi trường, chỉ đề xuất giá trị mới nếu ghi chú của tôi có căn cứ. Nếu ghi chú không
nói đến, hãy để nguyên trường đó. Không bao giờ đoán một giá trị, một ngày hay một giai đoạn. Viết
một ghi chú cuộc gọi ngắn: đã nói gì, đã thống nhất gì, và bước tiếp theo kèm ngày. Nếu ghi chú
không có ngày, hãy viết [CHECK: ngày]. Không bao giờ xóa hay gộp hồ sơ, và không bao giờ gửi email
cho khách.

Hãy cho tôi xem một bảng, mỗi trường một dòng, với các cột Trường, Hiện tại, Đề xuất và Theo ghi
chú. Sau đó là ghi chú cuộc gọi dưới 80 từ. Rồi một danh sách tên Không có trong ghi chú. Không
thay đổi gì cho đến khi tôi duyệt. Sau khi tôi duyệt, chỉ lưu những thay đổi đã duyệt. Báo lại
những gì đã lưu và chỗ nào bị lỗi.

Cuối cùng, hãy nhắc tôi tự kiểm tra giai đoạn, giá trị và ngày dự kiến chốt. Nhắc tôi mở hồ sơ ra
để xác nhận các thay đổi."

## Last step: human check
Bạn chịu trách nhiệm về hồ sơ này. Hãy tự kiểm tra giai đoạn, giá trị và bước tiếp theo, mở hồ sơ
ra để xác nhận các thay đổi, và sửa chỗ nào sai.
