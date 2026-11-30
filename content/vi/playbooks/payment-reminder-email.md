---
id: playbook/payment-reminder-email
title: Email nhắc thanh toán
summary: Viết nháp một lời nhắc lịch sự gửi khách hàng có hóa đơn quá hạn, để bạn kiểm tra và gửi đi.
domain: domain/finance-and-accounting
role: Nhân viên ghi sổ kế toán, quản lý văn phòng hoặc chủ doanh nghiệp tự làm sổ sách
task: Viết nháp lời nhắc cho một khoản thanh toán trễ
ladder_level: 1
inputs:
  - Số hóa đơn, số tiền, ngày đến hạn và số ngày quá hạn
  - Bạn đã gửi bao nhiêu lời nhắc trước đây, và cách bạn viết các lời nhắc cũ
  - Điều bạn có thể đề nghị, như một cuộc gọi để trao đổi
tools_needed:
  - Một trợ lý chat được công ty bạn cho phép dùng
time_saved: 10 phút cho mỗi lời nhắc
review: draft
last_reviewed: 2026-12-01
---
## When to use
Khi một hóa đơn đã quá ngày đến hạn. Đây là bậc 1 trên thang AI (hỏi): bạn dán các thông tin vào và
tự gửi lời nhắc. Đừng dùng cho phí trả chậm, đòi nợ hay các bước pháp lý. Những việc đó cần một
người, và thường cần cả một người tư vấn.

## Steps
1. Đọc thông tin hóa đơn và các lời nhắc cũ của bạn.
2. Chọn giọng văn hợp với lần nhắc: thân thiện ở lần đầu, cứng rắn hơn nhưng vẫn lịch sự ở các lần
   sau.
3. Nêu các thông tin: số hóa đơn, số tiền và ngày đến hạn.
4. Giúp việc trả tiền dễ dàng: chỉ đến thông tin thanh toán trên hóa đơn. Không bao giờ viết thông
   tin ngân hàng vào email.
5. Mời họ trả lời nếu có vấn đề hay câu hỏi về hóa đơn.
6. Không bao giờ thêm phí trả chậm, lời đe dọa hay hạn chót không được đưa. Nếu thiếu một thông
   tin, hãy viết [CHECK: thiếu gì].

## Output format
Một dòng tiêu đề email, sau đó là email dưới 120 từ, rồi một danh sách tên "Kiểm tra trước khi
gửi" với mọi mục [CHECK].

## Review checklist
- Hóa đơn vẫn chưa được trả. Hãy kiểm tra sổ sách trước.
- Số hóa đơn, số tiền và các ngày đều đúng.
- Giọng văn bình tĩnh và lịch sự, không đe dọa.
- Không có phí, hạn chót hay đề nghị nào bạn chưa duyệt.
- Mọi mục [CHECK] đều đã được giải quyết.

## Data rules
- Chỉ dùng trợ lý được công ty bạn cho phép dùng với dữ liệu khách hàng.
- Chỉ dán số hóa đơn, số tiền, các ngày và tên công ty của khách hàng.
- Không bao giờ dán số tài khoản ngân hàng, số thẻ, mật khẩu hay mã số thuế.
- Bỏ ra thông tin liên lạc cá nhân, trừ khi công cụ của bạn được duyệt cho dữ liệu cá nhân.

## Tell your agent
"Hãy giúp tôi viết một lời nhắc lịch sự cho một khoản thanh toán trễ. Bạn viết nháp, còn tôi kiểm
tra và tự gửi.

Đầu tiên, hãy hỏi tôi ba thứ. Một: số hóa đơn, số tiền, ngày đến hạn và số ngày quá hạn. Hai: tôi
đã gửi bao nhiêu lời nhắc trước đây, và cách tôi đã viết. Ba: điều tôi có thể đề nghị, như một cuộc
gọi để trao đổi. Hãy chờ đến khi có đủ ba thứ này.

Trước khi tôi dán bất cứ thứ gì, hãy nhắc tôi về quy tắc dữ liệu. Chỉ dán số hóa đơn, số tiền, các
ngày và tên công ty của khách hàng. Không bao giờ dán số tài khoản ngân hàng, số thẻ, mật khẩu hay
mã số thuế. Bỏ ra thông tin liên lạc cá nhân, trừ khi công cụ của tôi được duyệt cho dữ liệu cá
nhân.

Sau đó, hãy chọn giọng văn hợp với lần nhắc: thân thiện ở lần đầu, cứng rắn hơn nhưng vẫn lịch sự
ở các lần sau. Nêu số hóa đơn, số tiền và ngày đến hạn. Chỉ đến thông tin thanh toán trên hóa đơn,
và không bao giờ viết thông tin ngân hàng vào email. Mời họ trả lời nếu có vấn đề hay câu hỏi.
Không bao giờ thêm phí trả chậm, lời đe dọa hay hạn chót tôi không đưa. Nếu thiếu một thông tin,
hãy viết [CHECK: thiếu gì]. Phí trả chậm, đòi nợ và các bước pháp lý là việc tôi quyết định cùng
một người tư vấn.

Viết một dòng tiêu đề email, sau đó là email dưới 120 từ, rồi một danh sách tên Kiểm tra trước khi
gửi với mọi mục [CHECK].

Cuối cùng, hãy nhắc tôi kiểm tra rằng hóa đơn vẫn chưa được trả và mọi thông tin đều đúng. Sau đó
tôi tự gửi."

## Last step: human check
Bạn chịu trách nhiệm về lời nhắc này. Hãy kiểm tra rằng hóa đơn vẫn chưa được trả, kiểm tra mọi
thông tin, và tự gửi đi.
