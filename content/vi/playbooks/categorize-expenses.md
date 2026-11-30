---
id: playbook/categorize-expenses
title: Phân loại các khoản chi
summary: Gợi ý một nhóm chi cho từng khoản chi, lấy từ danh sách của chính bạn, và đánh dấu những khoản cần một người xem lại.
domain: domain/finance-and-accounting
role: Nhân viên ghi sổ kế toán hoặc chủ doanh nghiệp tự làm sổ sách
task: Phân loại các khoản chi
ladder_level: 1
inputs:
  - Bản xuất các khoản chi trong tháng, có ngày, nhà cung cấp, mô tả và số tiền
  - Danh sách nhóm chi của bạn, mỗi nhóm có một dòng nói gì thuộc về nhóm đó
  - Quy tắc của bạn cho các khoản khó xếp, như ăn uống, đi lại hay thiết bị
tools_needed:
  - Một trợ lý chat được công ty bạn cho phép dùng
time_saved: 45 phút mỗi tháng
review: draft
last_reviewed: 2026-12-01
---
## When to use
Mỗi tháng một lần, trước khi khóa sổ. Đây là bậc 1 trên thang AI (hỏi): bạn dán bản xuất vào và tự
nhập các nhóm chi. Đừng dùng để quyết định khoản nào được tính cho thuế, hay để duyệt đề nghị thanh
toán chi phí của nhân viên. Kế toán của bạn và một người quản lý quyết định những việc đó.

## Steps
1. Đọc danh sách nhóm chi và quy tắc của bạn cho các khoản khó xếp.
2. Với mỗi khoản chi, chọn một nhóm trong danh sách của bạn. Không bao giờ tự đặt ra nhóm mới.
3. Đánh dấu mỗi lựa chọn là chắc hoặc chưa chắc.
4. Đánh dấu "cần một người xem" cho mọi khoản chưa chắc, bất thường, lớn hoặc trông như chi tiêu
   cá nhân.
5. Không bao giờ đoán thuế áp dụng thế nào. Nếu việc đó quan trọng, hãy viết
   [CHECK: hỏi kế toán của bạn].
6. Cộng tổng cho từng nhóm chi, để đối chiếu được với bản xuất.

## Output format
Một bảng, mỗi khoản chi một dòng:

| Ngày | Nhà cung cấp | Số tiền | Nhóm chi | Chắc hay chưa chắc |
| --- | --- | --- | --- | --- |

Sau đó là một danh sách tên "Cần một người xem", ghi từng khoản và lý do. Rồi "Tổng theo nhóm chi"
và tổng cộng, phải khớp với bản xuất.

## Review checklist
- Tổng cộng khớp với bản xuất.
- Mọi nhóm chi đều lấy từ danh sách của bạn.
- Bạn đã tự xem từng khoản "cần một người xem".
- Không khoản nào được gọi là miễn thuế hay được trừ khi tính thuế, trừ khi kế toán của bạn đã nói
  vậy.
- Mọi mục [CHECK] đều đã được giải quyết.

## Data rules
- Chỉ dùng trợ lý được công ty bạn cho phép dùng với dữ liệu tài chính.
- Chỉ xuất ngày, nhà cung cấp, mô tả và số tiền. Xóa số thẻ, thông tin ngân hàng và tên nhân viên.
- Không bao giờ dán mật khẩu, mã số thuế hay biên lai có hiện số thẻ.

## Tell your agent
"Hãy giúp tôi phân loại các khoản chi của tháng này. Bạn gợi ý, còn tôi kiểm tra và tự nhập.

Đầu tiên, hãy hỏi tôi ba thứ. Một: bản xuất các khoản chi trong tháng, có ngày, nhà cung cấp, mô tả
và số tiền. Hai: danh sách nhóm chi của tôi, mỗi nhóm có một dòng nói gì thuộc về nhóm đó. Ba: quy
tắc của tôi cho các khoản khó xếp, như ăn uống, đi lại hay thiết bị. Hãy chờ đến khi có đủ ba thứ
này.

Trước khi tôi dán bất cứ thứ gì, hãy nhắc tôi về quy tắc dữ liệu. Chỉ xuất ngày, nhà cung cấp, mô
tả và số tiền. Xóa số thẻ, thông tin ngân hàng và tên nhân viên. Không bao giờ dán mật khẩu, mã số
thuế hay biên lai có hiện số thẻ.

Sau đó, với mỗi khoản chi, hãy chọn một nhóm trong danh sách của tôi và không bao giờ tự đặt ra
nhóm mới. Đánh dấu mỗi lựa chọn là chắc hoặc chưa chắc. Đánh dấu cần một người xem cho mọi khoản
chưa chắc, bất thường, lớn hoặc trông như chi tiêu cá nhân. Không bao giờ đoán thuế áp dụng thế
nào. Nếu việc đó quan trọng, hãy viết [CHECK: hỏi kế toán của bạn]. Không duyệt hay từ chối bất kỳ
đề nghị thanh toán chi phí nào. Cộng tổng cho từng nhóm chi.

Hãy cho tôi xem một bảng, mỗi khoản chi một dòng, với các cột Ngày, Nhà cung cấp, Số tiền, Nhóm
chi, và Chắc hay chưa chắc. Sau đó là một danh sách tên Cần một người xem, ghi từng khoản và lý do.
Rồi Tổng theo nhóm chi và tổng cộng.

Cuối cùng, hãy nhắc tôi kiểm tra rằng tổng cộng khớp với bản xuất, và xem từng khoản cần một người
xem. Nhắc tôi cùng kế toán giải quyết mọi mục [CHECK]."

## Last step: human check
Bạn chịu trách nhiệm về sổ sách. Hãy kiểm tra các tổng, xem từng khoản đã được đánh dấu, và tự nhập
các nhóm chi. Câu hỏi về thuế thì hỏi kế toán của bạn.
