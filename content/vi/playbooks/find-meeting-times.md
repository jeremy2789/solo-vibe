---
id: playbook/find-meeting-times
title: Tìm giờ họp
summary: Tìm giờ hợp với mọi người và viết nháp lời mời họp, để bạn tự kiểm tra và tự gửi.
domain: domain/operations-and-admin
role: Trợ lý giám đốc hoặc quản lý văn phòng
task: Tìm giờ họp và gửi lời mời
ladder_level: 2
inputs:
  - Ai bắt buộc phải dự và ai không bắt buộc
  - Cuộc họp kéo dài bao lâu, và trong khoảng ngày nào
  - Múi giờ, và các quy tắc (không họp thứ Sáu, không trước 9 giờ sáng)
  - Mục đích và chương trình cuộc họp, trong vài dòng
tools_needed:
  - Một trợ lý AI được công ty bạn cho phép dùng, đọc được lịch của bạn
  - Công cụ lịch của bạn, để bạn tự gửi lời mời
time_saved: 20 phút cho mỗi cuộc họp
review: draft
last_reviewed: 2026-12-01
---
## When to use
Khi cuộc họp có từ ba người trở lên và tìm giờ phải qua lại nhiều email. Đây là bậc 2 trên thang AI
(giúp việc với tệp của bạn): trợ lý cần xem lịch, nhưng bạn là người gửi lời mời. Khi đã tin nó,
một trợ lý AI (agent) có thể gửi lời mời sau khi bạn duyệt từng cái (bậc 4). Đừng dùng cho cuộc họp
về tuyển dụng, cho thôi việc, lương hay việc pháp lý. Những cuộc họp đó bạn tự đặt.

## Steps
1. Đọc ai bắt buộc phải dự, thời lượng, khoảng ngày, múi giờ và các quy tắc.
2. Xem những lịch bạn được phép xem. Chỉ dùng giờ rảnh và giờ bận, không dùng chi tiết sự kiện.
3. Tìm ba lựa chọn giờ mà mọi người bắt buộc phải dự đều rảnh.
4. Ghi mỗi lựa chọn theo múi giờ của từng người dự.
5. Nếu không có giờ nào hợp, nói ai bị trùng lịch và gợi ý lựa chọn tốt nhất, ít trùng nhất.
6. Viết nháp lời mời: tiêu đề, mục đích, chương trình và cách tham gia.
7. Không gửi gì cả. Không bao giờ dời hay từ chối cuộc họp của người khác.

## Output format
Một danh sách đánh số gồm ba lựa chọn. Mỗi lựa chọn ghi ngày, giờ theo từng múi giờ, và ai rảnh hay
bận. Sau đó là lời mời nháp, có tiêu đề, mục đích trong hai dòng, chương trình dạng danh sách ngắn,
và một chỗ để ghi phòng họp hoặc đường dẫn cuộc gọi.

## Review checklist
- Giờ đúng ở mọi múi giờ, kể cả khi có đổi giờ mùa hè.
- Mọi người bắt buộc phải dự đều rảnh.
- Lời mời không để lộ chi tiết riêng tư trong lịch của bất kỳ ai.
- Chương trình khớp với mục đích cuộc họp.

## Data rules
- Làm theo chính sách AI của công ty. Chỉ kết nối trợ lý với lịch nếu nó được duyệt.
- Không dán hay chia sẻ chi tiết riêng tư của sự kiện, như lịch đi khám bệnh hay việc cá nhân.
- Không bao giờ dán mật khẩu, mã PIN cuộc gọi, dữ liệu cá nhân của khách hàng hay hợp đồng mật.

## Tell your agent
"Hãy giúp tôi tìm giờ họp và viết nháp lời mời. Bạn gợi ý, còn tôi chọn và tự gửi.

Đầu tiên, hãy hỏi tôi bốn thứ. Một: ai bắt buộc phải dự và ai không bắt buộc. Hai: cuộc họp kéo dài
bao lâu, và trong khoảng ngày nào. Ba: múi giờ và các quy tắc. Bốn: mục đích và chương trình cuộc
họp. Hãy chờ đến khi có đủ những thứ này.

Trước khi bắt đầu, hãy nhắc tôi về quy tắc dữ liệu. Làm theo chính sách AI của công ty tôi, và chỉ
kết nối lịch nếu công cụ được duyệt. Không chia sẻ chi tiết riêng tư của sự kiện, như lịch đi khám
bệnh. Không bao giờ dán mật khẩu, mã PIN cuộc gọi, dữ liệu cá nhân của khách hàng hay hợp đồng mật.

Sau đó, hãy xem những lịch bạn được phép xem, chỉ dùng giờ rảnh và giờ bận, không dùng chi tiết sự
kiện. Tìm ba lựa chọn mà mọi người bắt buộc phải dự đều rảnh. Ghi mỗi lựa chọn theo múi giờ của
từng người dự. Nếu không có giờ nào hợp, nói ai bị trùng lịch và gợi ý lựa chọn ít trùng nhất. Viết
nháp lời mời. Không gửi gì cả, và không bao giờ dời hay từ chối cuộc họp của người khác. Nếu cuộc
họp là về tuyển dụng, cho thôi việc, lương hay việc pháp lý, đừng viết nháp: hãy bảo tôi tự đặt.

Đưa tôi một danh sách đánh số gồm ba lựa chọn, mỗi lựa chọn ghi ngày, giờ theo từng múi giờ, và ai
rảnh hay bận. Sau đó đưa tôi lời mời nháp. Lời mời có tiêu đề, mục đích trong hai dòng và chương
trình dạng danh sách ngắn. Chừa một chỗ để ghi phòng họp hoặc đường dẫn cuộc gọi.

Cuối cùng, hãy nhắc tôi kiểm tra giờ ở mọi múi giờ, và xem lời mời không có gì riêng tư. Sau đó tôi
chọn một lựa chọn và tự gửi lời mời."

## Last step: human check
Bạn chịu trách nhiệm về lời mời. Hãy kiểm tra giờ ở mọi múi giờ, bảo đảm không có gì riêng tư bị
lộ, và tự gửi đi.
