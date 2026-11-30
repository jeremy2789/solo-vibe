---
id: playbook/invoice-against-purchase-order
title: Đối chiếu hóa đơn với đơn đặt hàng
summary: So hóa đơn của nhà cung cấp với đơn đặt hàng và phiếu giao hàng, rồi đánh dấu mọi chỗ lệch để một người xử lý.
domain: domain/finance-and-accounting
role: Nhân viên ghi sổ kế toán, nhân viên kế toán hoặc quản lý văn phòng
task: Đối chiếu hóa đơn của nhà cung cấp với đơn đặt hàng
ladder_level: 2
inputs:
  - Hóa đơn của nhà cung cấp
  - Đơn đặt hàng tương ứng, tức đơn bạn đã gửi nhà cung cấp
  - Phiếu giao hàng hoặc giấy tờ khác cho thấy hàng nào đã đến, nếu bạn có
tools_needed:
  - Một trợ lý được công ty bạn cho phép dùng, đọc được hóa đơn và đơn đặt hàng của bạn
time_saved: 10 phút cho mỗi hóa đơn
review: draft
last_reviewed: 2026-12-01
---
## When to use
Trước khi hóa đơn được gửi đi duyệt. Đơn đặt hàng (purchase order, PO) là đơn bạn đã gửi nhà cung
cấp. Đây là bậc 2 trên thang AI (giúp việc với tệp của bạn): trợ lý đọc các giấy tờ. Nó chỉ đánh
dấu chỗ lệch. Nó không bao giờ duyệt, trả tiền hay từ chối một hóa đơn. Việc đó do một người có
quyền duyệt làm.

## Steps
1. Đọc hóa đơn, đơn đặt hàng và phiếu giao hàng.
2. So các giấy tờ: tên nhà cung cấp, số PO, mặt hàng, số lượng, đơn giá, thuế và tổng tiền.
3. Kiểm tra phiếu giao hàng. Chỉ những mặt hàng đã đến mới được tính tiền.
4. Tính lại các phép tính trên hóa đơn: từng dòng, tiền thuế và tổng tiền.
5. Đánh dấu mọi ghi chú nói rằng thông tin ngân hàng của nhà cung cấp đã đổi. Đây có thể là dấu
   hiệu lừa đảo. Một người phải gọi điện xác nhận, bằng số điện thoại bạn đã có từ trước.
6. Liệt kê mọi chỗ lệch kèm cả hai giá trị. Không bao giờ quyết định bên nào đúng.

## Output format
Một bảng, mỗi mục kiểm tra một dòng:

| Mục kiểm tra | Hóa đơn | PO hoặc phiếu giao hàng | Khớp? |
| --- | --- | --- | --- |

Sau đó là một danh sách tên "Chỗ lệch": từng chỗ, cả hai giá trị và số tiền chênh. Rồi "Thông tin
ngân hàng đã đổi": có, không hoặc chưa chắc. Kết thúc bằng dòng "Sẵn sàng để một người xem xét.
Chưa được duyệt."

## Review checklist
- Đã so từng dòng, không chỉ so tổng tiền.
- Mọi chỗ lệch đều có thật. Tự đối chiếu hai chỗ với giấy tờ.
- Mọi thay đổi về thông tin ngân hàng đều được gọi điện xác nhận trước khi ai đó trả tiền.
- Một người có quyền duyệt đưa ra quyết định.

## Data rules
- Chỉ dùng trợ lý được công ty bạn cho phép dùng với dữ liệu tài chính.
- Chỉ cho nó quyền đọc hóa đơn và đơn đặt hàng. Không bao giờ kết nối nó với ngân hàng hay công cụ
  thanh toán.
- Không bao giờ dán số tài khoản ngân hàng, số thẻ, mật khẩu hay mã số thuế vào khung chat. Hãy che
  chúng trên giấy tờ trước, trừ khi công cụ của bạn được duyệt cho các thông tin đó.

## Tell your agent
"Hãy giúp tôi đối chiếu một hóa đơn của nhà cung cấp với đơn đặt hàng của nó. Bạn đánh dấu chỗ
lệch. Bạn không bao giờ duyệt, trả tiền hay từ chối bất cứ thứ gì.

Đầu tiên, hãy hỏi tôi ba thứ. Một: hóa đơn của nhà cung cấp. Hai: đơn đặt hàng tương ứng. Ba: phiếu
giao hàng hoặc giấy tờ khác cho thấy hàng nào đã đến, nếu tôi có. Hãy chờ đến khi có đủ các thứ
này.

Trước khi tôi chia sẻ bất cứ thứ gì, hãy nhắc tôi về quy tắc dữ liệu. Chỉ đọc hóa đơn và đơn đặt
hàng, và không bao giờ kết nối với ngân hàng hay công cụ thanh toán của chúng tôi. Không bao giờ
nhận số tài khoản ngân hàng, số thẻ, mật khẩu hay mã số thuế trong khung chat. Tôi sẽ che chúng
trước, trừ khi công cụ của tôi được duyệt cho các thông tin đó.

Sau đó, hãy so các giấy tờ: tên nhà cung cấp, số PO, mặt hàng, số lượng, đơn giá, thuế và tổng
tiền. Chỉ những mặt hàng có trên phiếu giao hàng mới được tính tiền. Tính lại các phép tính trên
hóa đơn: từng dòng, tiền thuế và tổng tiền. Đánh dấu mọi ghi chú nói rằng thông tin ngân hàng của
nhà cung cấp đã đổi. Hãy báo tôi đây có thể là dấu hiệu lừa đảo. Một người phải gọi điện xác nhận,
bằng số điện thoại chúng tôi đã có từ trước. Liệt kê mọi chỗ lệch kèm cả hai giá trị, và không bao
giờ quyết định bên nào đúng.

Hãy cho tôi xem một bảng, mỗi mục kiểm tra một dòng, với các cột Mục kiểm tra, Hóa đơn, PO hoặc
phiếu giao hàng, và Khớp. Sau đó là một danh sách tên Chỗ lệch, có cả hai giá trị và số tiền chênh.
Rồi Thông tin ngân hàng đã đổi: có, không hoặc chưa chắc. Kết thúc bằng dòng: Sẵn sàng để một người
xem xét. Chưa được duyệt.

Cuối cùng, hãy nhắc tôi tự đối chiếu hai chỗ lệch với giấy tờ. Nhắc tôi rằng một người có quyền
duyệt sẽ đưa ra quyết định."

## Last step: human check
Bạn chịu trách nhiệm về lần đối chiếu này. Hãy tự xem từng chỗ lệch, gọi điện xác nhận mọi thay
đổi về thông tin ngân hàng, và chuyển hóa đơn cho người có quyền duyệt.
