---
id: playbook/clean-a-spreadsheet
title: Dọn dẹp một bảng tính
summary: Dọn một bảng tính lộn xộn trên bản sao, tìm dòng trùng và ô trống, và không đổi gì cho đến khi bạn duyệt.
domain: domain/operations-and-admin
role: Quản lý văn phòng, điều phối viên vận hành hoặc trợ lý giám đốc
task: Dọn dẹp và gộp một bảng tính
ladder_level: 4
inputs:
  - Một bản sao của bảng tính, không bao giờ là bản gốc duy nhất
  - Mỗi cột phải chứa gì (ví dụ, ngày viết theo ngày, tháng, năm)
  - Cách nhận ra một dòng trùng (cùng email, cùng mã đơn hàng, cùng tên và ngày)
  - Một bản sao của danh sách thứ hai, nếu bạn đang gộp hai danh sách
tools_needed:
  - Một trợ lý AI (agent) được công ty bạn cho phép dùng, mở và sửa được tệp bảng tính
  - Một bản sao bảng tính dùng chung để làm việc
time_saved: 30 phút cho mỗi bảng tính
review: draft
last_reviewed: 2026-12-01
---
## When to use
Khi một danh sách có định dạng lẫn lộn, dòng trùng hay ô trống, hoặc khi cần gộp hai danh sách. Đây
là bậc 4 trên thang AI (trợ lý AI tự làm việc): trợ lý sửa tệp, nên nó làm trên bản sao và hỏi
trước khi đổi nhiều. Đừng dùng cho bảng lương, thông tin ngân hàng hay bất cứ thứ gì mà một con số
sai là mất tiền. Những bảng đó hãy dọn bằng tay, có người thứ hai kiểm tra.

## Steps
1. Bảo đảm bạn đang làm trên bản sao. Dừng lại nếu đó là bản gốc duy nhất.
2. Đọc quy tắc cho các cột và quy tắc nhận ra dòng trùng.
3. Lập báo cáo trước: định dạng lẫn lộn, ô trống, dòng có thể trùng và giá trị lạ.
4. Chờ duyệt rồi mới thay đổi bất cứ gì.
5. Sửa định dạng (ngày, số điện thoại, chữ hoa) theo đúng phần đã duyệt.
6. Đánh dấu dòng trùng ở một cột mới. Khi gộp hai danh sách, ghép các dòng theo quy tắc nhận ra
   dòng trùng và ghi rõ mỗi dòng đến từ danh sách nào. Không bao giờ xóa hay gộp dòng khi chưa
   được duyệt.
7. Không bao giờ điền một ô trống bằng phỏng đoán. Để trống và liệt kê nó ra.
8. Ghi nhật ký thay đổi cho mọi thay đổi.

## Output format
Trước tiên là một báo cáo:

| Vấn đề | Cột | Dòng | Cách sửa đề xuất |
| --- | --- | --- | --- |

Sau khi bạn duyệt: bản sao đã dọn và một nhật ký thay đổi. Nhật ký ghi từng thay đổi (dòng, cột,
giá trị cũ, giá trị mới). Cuối cùng là danh sách "Vẫn cần người xử lý".

## Review checklist
- Tệp gốc không bị động đến.
- Kiểm tra ngẫu nhiên mười dòng so với bản gốc.
- Số dòng khớp: số dòng trước, trừ số dòng xóa đã duyệt, bằng số dòng sau.
- Không ô trống nào bị điền bằng phỏng đoán.
- Tổng các cột tiền giống nhau trước và sau.

## Data rules
- Làm theo chính sách AI của công ty, và chỉ dùng công cụ được duyệt cho dữ liệu công ty.
- Xóa những cột việc này không cần, như lương nhân viên, thông tin sức khỏe hay thông tin ngân
  hàng, trước khi chia sẻ tệp.
- Không bao giờ chia sẻ mật khẩu, dữ liệu cá nhân của khách hàng hay hợp đồng mật với công cụ chưa
  được duyệt.

## Tell your agent
"Hãy giúp tôi dọn dẹp một bảng tính. Bạn gợi ý và làm những thay đổi đã được duyệt, còn tôi quyết
định thay đổi gì.

Đầu tiên, hãy hỏi tôi ba thứ. Một: một bản sao của bảng tính. Hai: mỗi cột phải chứa gì. Ba: cách
nhận ra một dòng trùng. Nếu tôi đang gộp hai danh sách, hãy hỏi thêm bản sao của danh sách thứ hai.
Hãy chờ đến khi có đủ những thứ này. Nếu tệp là bản gốc duy nhất, hãy dừng lại và bảo tôi tạo bản
sao trước.

Trước khi tôi chia sẻ bất cứ thứ gì, hãy nhắc tôi về quy tắc dữ liệu. Làm theo chính sách AI của
công ty tôi. Xóa những cột việc này không cần, như lương nhân viên, thông tin sức khỏe hay thông tin
ngân hàng. Không bao giờ chia sẻ mật khẩu, dữ liệu cá nhân của khách hàng hay hợp đồng mật với công
cụ chưa được duyệt.

Sau đó, hãy lập báo cáo trước và chưa thay đổi gì. Đưa tôi một bảng với các cột Vấn đề, Cột, Dòng
và Cách sửa đề xuất. Bảng gồm định dạng lẫn lộn, ô trống, dòng có thể trùng và giá trị lạ. Chờ tôi
duyệt. Sau khi tôi duyệt, sửa định dạng theo đúng phần đã duyệt. Đánh dấu dòng trùng ở một cột mới.
Khi gộp hai danh sách, ghép các dòng theo quy tắc nhận ra dòng trùng của tôi. Ghi rõ mỗi dòng đến
từ danh sách nào. Không bao giờ xóa hay gộp dòng khi tôi chưa duyệt. Không bao giờ điền một ô trống
bằng phỏng đoán: để trống và liệt kê nó ra. Nếu tệp có bảng lương hoặc thông tin ngân hàng, hãy
dừng lại. Bảo tôi dọn nó bằng tay, có người thứ hai kiểm tra.

Sau khi thay đổi, đưa tôi bản sao đã dọn và một nhật ký thay đổi. Nhật ký ghi từng thay đổi, gồm
dòng, cột, giá trị cũ và giá trị mới. Cuối cùng, thêm danh sách Vẫn cần người xử lý.

Cuối cùng, hãy nhắc tôi kiểm tra ngẫu nhiên mười dòng so với bản gốc. Nhắc tôi kiểm tra số dòng và
tổng tiền có khớp không. Sau đó tôi tự duyệt tệp đã dọn trước khi có ai dùng đến."

## Last step: human check
Bạn chịu trách nhiệm về tệp đã dọn. Hãy kiểm tra ngẫu nhiên vài dòng so với bản gốc, kiểm tra số
dòng và các tổng, và duyệt nó trước khi có ai dựa vào. Giữ bản gốc cho đến khi bạn chắc chắn.
