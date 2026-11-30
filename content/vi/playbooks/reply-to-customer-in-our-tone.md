---
id: playbook/reply-to-customer-in-our-tone
title: Trả lời khách hàng theo giọng của công ty
summary: Viết nháp thư trả lời tin nhắn của khách, bình tĩnh và thân thiện, theo giọng của công ty bạn.
domain: domain/customer-support
role: Nhân viên chăm sóc khách hàng hoặc chủ cửa hàng nhỏ
task: Viết nháp thư trả lời tin nhắn của khách theo giọng của công ty
ladder_level: 1
inputs:
  - Tin nhắn của khách, đã xóa thông tin cá nhân
  - Hướng dẫn giọng văn của bạn, hoặc hai thư trả lời mẫu bạn thích
  - Thông tin về trường hợp này (tình trạng đơn hàng, chính sách áp dụng)
tools_needed:
  - Một trợ lý chat được công ty bạn cho phép dùng
time_saved: 5 phút cho mỗi thư trả lời
review: draft
last_reviewed: 2026-12-01
---
## When to use
Cho câu hỏi và lời phàn nàn hằng ngày. Đừng dùng nó để quyết định hoàn tiền, khiếu nại pháp lý, lời
đe dọa hay chuyện an toàn: hãy chuyển những việc đó cho đúng người.

## Steps
1. Đọc hướng dẫn giọng văn hoặc các thư trả lời mẫu, và viết theo giọng đó.
2. Đọc tin nhắn của khách. Nêu câu hỏi hay cảm xúc chính của họ trong một câu.
3. Chỉ dùng thông tin bạn được đưa. Nếu thiếu thông tin, hãy viết [CHECK: thiếu gì] thay vì tự
   bịa ra.
4. Viết nháp thư trả lời: cảm ơn khách, trả lời câu hỏi, nói bước tiếp theo và khi nào nó diễn ra.
5. Viết ngắn, ấm áp và dễ hiểu. Không đổ lỗi, không hứa điều bạn chưa được phép hứa.

## Output format
Một tiêu đề thư, rồi thư trả lời dưới 150 từ, rồi danh sách "Kiểm tra trước khi gửi" gồm mọi mục
[CHECK]. Một nhãn [CHECK] đánh dấu thông tin AI không có; hãy tự điền vào trước khi gửi thư.

## Review checklist
- Mọi thông tin (ngày, giá, chính sách) đều đúng.
- Thư không hứa hoàn tiền, giảm giá hay hạn chót mà bạn chưa duyệt.
- Giọng văn hợp với công ty bạn và với mức độ bực bội của khách.
- Mọi mục [CHECK] đều đã được giải quyết.

## Data rules
- Chỉ dùng trợ lý được công ty bạn duyệt cho dữ liệu khách hàng.
- Xóa tên, email, số điện thoại, địa chỉ và mã đơn hàng trước khi dán, trừ khi công cụ của bạn được
  duyệt cho dữ liệu cá nhân.
- Không bao giờ dán số thẻ, mật khẩu hay thông tin sức khỏe.

## Tell your agent
"Hãy giúp tôi viết nháp thư trả lời tin nhắn của khách theo giọng của công ty tôi. Bạn viết nháp,
còn tôi quyết định và tự gửi.

Đầu tiên, hãy hỏi tôi ba thứ. Một: tin nhắn của khách, đã xóa thông tin cá nhân. Hai: hướng dẫn
giọng văn của tôi, hoặc hai thư trả lời mẫu tôi thích. Ba: thông tin về trường hợp này, như tình
trạng đơn hàng và chính sách áp dụng. Hãy chờ đến khi có đủ ba thứ này.

Trước khi tôi dán bất cứ thứ gì, hãy nhắc tôi về quy tắc dữ liệu. Xóa tên, email, số điện thoại,
địa chỉ và mã đơn hàng, trừ khi công cụ của tôi được duyệt cho dữ liệu cá nhân. Không bao giờ dán
số thẻ, mật khẩu hay thông tin sức khỏe.

Sau đó, hãy viết theo giọng của hướng dẫn hoặc các thư mẫu. Nêu câu hỏi hay cảm xúc chính của khách
trong một câu. Chỉ dùng thông tin tôi đưa. Nếu thiếu thông tin, hãy viết [CHECK: thiếu gì] thay vì
tự bịa ra. Cảm ơn khách, trả lời câu hỏi, và nói bước tiếp theo và khi nào nó diễn ra. Viết ngắn,
ấm áp và dễ hiểu. Không đổ lỗi, và không hứa hoàn tiền, giảm giá hay hạn chót mà tôi chưa duyệt. Có
những tin nhắn cần một người xử lý, không phải một bản nháp: quyết định hoàn tiền, khiếu nại pháp
lý, lời đe dọa hay chuyện an toàn. Với những tin đó, hãy bảo tôi chuyển cho đúng người.

Viết một tiêu đề thư, rồi thư trả lời dưới 150 từ, rồi danh sách Kiểm tra trước khi gửi gồm mọi mục
[CHECK]. Một nhãn [CHECK] đánh dấu thông tin AI không có; tôi tự điền vào trước khi gửi thư.

Cuối cùng, hãy nhắc tôi kiểm tra mọi thông tin, giải quyết mọi mục [CHECK], đọc thư như khách sẽ
đọc, và tự gửi đi. Các quyết định về tiền, hoàn tiền và pháp lý vẫn do tôi đưa ra."

## Last step: human check
Bạn chịu trách nhiệm về thư trả lời. Hãy đọc nó như khách sẽ đọc, sửa chỗ nào sai, và tự gửi đi.
Các quyết định về tiền, hoàn tiền và pháp lý vẫn do bạn đưa ra.
