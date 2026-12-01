---
id: playbook/reorder-list-from-stock
title: Danh sách hàng cần đặt thêm từ số hàng trong kho
summary: Đọc danh sách hàng trong kho và doanh số gần đây, rồi viết nháp danh sách hàng cần đặt thêm để bạn kiểm tra trước khi đặt.
domain: domain/small-business-and-retail
role: Chủ cửa hàng, quản lý hoặc người phụ trách mua hàng
task: Viết nháp danh sách hàng cần đặt thêm từ số hàng trong kho của chúng tôi
ladder_level: 2
inputs:
  - Danh sách hàng trong kho hiện tại dạng bảng tính, gồm từng món, số lượng còn và nhà cung cấp
  - Doanh số từng món trong bốn tuần qua
  - Quy tắc đặt hàng của bạn, như mức tồn thấp nhất, cỡ thùng và mỗi nhà cung cấp giao mất bao lâu
tools_needed:
  - Một trợ lý được cửa hàng bạn cho phép dùng, đọc được bảng tính hàng trong kho của bạn
time_saved: 30 phút mỗi tuần
review: draft
last_reviewed: 2026-12-01
---
## When to use
Mỗi tuần, trước khi bạn đặt hàng. Đây là bậc 2 trên thang AI (giúp việc với tệp của bạn): trợ lý
đọc tệp hàng trong kho, nên bạn không phải gõ lại. Nó viết nháp danh sách; nó không bao giờ đặt hàng
hay liên hệ nhà cung cấp. Với đồ tươi sống có hạn dùng ngắn, hãy tự kiểm tra số lượng bằng tay nữa.

## Steps
1. Đọc danh sách hàng trong kho, doanh số và quy tắc đặt hàng. Làm việc trên một bản sao của tệp.
2. Tính doanh số trung bình mỗi tuần của từng món: tổng bốn tuần qua chia cho bốn.
3. Tính số tuần hàng còn đủ bán: số lượng còn chia cho doanh số trung bình mỗi tuần.
4. Đánh dấu các món dưới mức tồn thấp nhất, hoặc sẽ hết trước lần giao hàng tới.
5. Gợi ý số lượng cần đặt. Số này phải đủ cho mức tồn thấp nhất cộng với lượng bán dự kiến trước lần
   giao hàng tới. Làm tròn lên cho đủ một thùng. Ghi rõ phép tính.
6. Không bao giờ đoán một con số còn thiếu. Thay vào đó, hãy viết [CHECK: con số còn thiếu].
7. Đừng gợi ý đặt thêm những món không bán được. Liệt kê chúng trong phần Bán chậm.

## Output format
Một bảng chia theo nhà cung cấp, gồm món hàng, số lượng còn, doanh số mỗi tuần, số tuần còn đủ bán,
số lượng cần đặt và lý do. Sau đó:

- "Bán chậm": các món bán được ít hoặc không bán được.
- "Phép tính": cách tính từng số lượng.
- "Kiểm tra trước khi đặt hàng": mọi mục [CHECK].

## Review checklist
- Số hàng trong kho khớp với lần kiểm đếm thật hoặc hệ thống bán hàng của bạn.
- Các phép tính đều đúng. Tự tính lại hai phép bằng tay.
- Số lượng hợp với tiền mặt, chỗ chứa và mọi thỏa thuận với nhà cung cấp của bạn.
- Chưa có gì được đặt: bạn tự đặt từng đơn hàng.
- Mọi mục [CHECK] đều đã được giải quyết.

## Data rules
- Chỉ dùng trợ lý được cửa hàng bạn cho phép dùng.
- Chỉ đưa số hàng trong kho và doanh số, trên một bản sao của tệp.
- Không bao giờ dán số thẻ, thông tin ngân hàng, thông tin của khách hay tài khoản đăng nhập của nhà
  cung cấp.

## Tell your agent
"Hãy giúp tôi viết nháp danh sách hàng cần đặt thêm từ số hàng trong kho. Bạn viết nháp, còn tôi
kiểm tra và tự đặt từng đơn hàng.

Đầu tiên, hãy hỏi tôi ba thứ. Một: danh sách hàng trong kho hiện tại, gồm từng món, số lượng còn và
nhà cung cấp. Hai: doanh số từng món trong bốn tuần qua. Ba: quy tắc đặt hàng của tôi, như mức tồn
thấp nhất, cỡ thùng và mỗi nhà cung cấp giao mất bao lâu. Hãy chờ đến khi có đủ ba thứ này.

Trước khi tôi đưa bất cứ thứ gì, hãy nhắc tôi về quy tắc dữ liệu. Chỉ đưa số hàng trong kho và doanh
số, trên một bản sao của tệp. Không bao giờ dán số thẻ, thông tin ngân hàng, thông tin của khách hay
tài khoản đăng nhập của nhà cung cấp.

Sau đó, hãy tính doanh số trung bình mỗi tuần của từng món: tổng bốn tuần qua chia cho bốn. Tính số
tuần hàng còn đủ bán. Đánh dấu các món dưới mức tồn thấp nhất, hoặc sẽ hết trước lần giao hàng tới.
Gợi ý số lượng đủ cho mức tồn thấp nhất cộng với lượng bán dự kiến trước lần giao tới, làm tròn lên
cho đủ một thùng. Ghi rõ phép tính. Không bao giờ đoán một con số còn thiếu; thay vào đó, hãy viết
[CHECK: con số còn thiếu]. Đừng gợi ý đặt thêm những món không bán được. Không bao giờ đặt hàng, đổi
giá hay liên hệ nhà cung cấp.

Viết một bảng chia theo nhà cung cấp, gồm món hàng, số lượng còn, doanh số mỗi tuần, số tuần còn đủ
bán, số lượng cần đặt và lý do. Sau đó thêm các phần Bán chậm và Phép tính. Kết thúc bằng phần Kiểm
tra trước khi đặt hàng, liệt kê mọi mục [CHECK].

Cuối cùng, hãy nhắc tôi kiểm tra số hàng trong kho, tự tính lại hai phép bằng tay, và giải quyết mọi
mục [CHECK]. Sau đó tôi tự quyết định và đặt từng đơn hàng."

## Last step: human check
Bạn chịu trách nhiệm về đơn hàng. Hãy kiểm tra các con số, đổi số lượng nào chưa hợp, và tự đặt từng
đơn hàng. Các quyết định về tiền và nhà cung cấp vẫn do bạn đưa ra.
