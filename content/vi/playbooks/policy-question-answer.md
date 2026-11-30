---
id: playbook/policy-question-answer
title: Trả lời câu hỏi về chính sách
summary: Trả lời câu hỏi của nhân viên bằng cách trích chính sách của chính công ty bạn, và nói nên hỏi ai khi chính sách không nói đến.
domain: domain/hr-and-recruiting
role: Chuyên viên nhân sự tổng hợp, đối tác nhân sự hoặc quản lý văn phòng
task: Trả lời câu hỏi của nhân viên về chính sách công ty
ladder_level: 2
inputs:
  - Câu hỏi của nhân viên, đã xóa tên và thông tin cá nhân
  - Các tài liệu chính sách hoặc sổ tay nhân viên của công ty bạn
  - Mọi người nên hỏi ai khi chính sách không trả lời được
tools_needed:
  - Một trợ lý được công ty bạn cho phép dùng, đọc được các tài liệu chính sách của bạn
time_saved: 15 phút cho mỗi câu hỏi
review: draft
last_reviewed: 2026-12-01
---
## When to use
Cho các câu hỏi hằng ngày về nghỉ phép, chi phí, làm việc từ xa hay các quy định đã viết khác. Đây
là bậc 2 trên thang AI (giúp việc với tệp của bạn): trợ lý đọc các tài liệu chính sách của bạn. Nó
trích chính sách của bạn, và không bao giờ đưa ra lời khuyên pháp lý. Đừng dùng cho khiếu nại, sức
khỏe, kỷ luật, tranh chấp về lương hay bất cứ việc gì có thể ra tòa. Hãy chuyển ngay những việc đó
cho nhân sự (HR).

## Steps
1. Đọc câu hỏi. Nói rõ người hỏi muốn biết gì, trong một câu.
2. Tìm những phần của tài liệu chính sách áp dụng cho câu hỏi.
3. Trả lời bằng lời lẽ đơn giản. Sau đó trích nguyên văn chính sách, kèm tên tài liệu và mục.
4. Nếu chính sách không nói đến câu hỏi, hoặc nói chưa rõ, hãy nói thẳng. Viết "Chính sách của
   chúng tôi không nói đến việc này. Vui lòng hỏi" rồi ghi tên người liên hệ bạn được đưa. Không
   bao giờ lấp chỗ trống bằng phỏng đoán hay luật chung chung.
5. Nếu câu hỏi về khiếu nại, sức khỏe, kỷ luật, lương hay một vấn đề pháp lý, đừng trả lời. Hãy nói
   việc này cần nhân sự xử lý.
6. Ghi ngày của chính sách, để người đọc thấy nó còn hiệu lực hay không.

## Output format
- "Trả lời ngắn": hai hoặc ba câu.
- "Chính sách nói gì": phần trích, kèm tên tài liệu, mục và ngày.
- "Nên hỏi ai": người liên hệ bạn đã đưa, hiện ra khi chính sách không nói đến câu hỏi hoặc chủ đề
  cần một người xử lý.

Giữ cả câu trả lời dưới 200 từ.

## Review checklist
- Phần trích là thật và lấy từ chính sách hiện hành.
- Phần trả lời ngắn nói đúng như phần trích, không hơn.
- Chỗ nào chính sách không nói đến đều ghi tên người liên hệ bạn đã đưa, không đoán gì cả.
- Các chủ đề nhạy cảm đã được chuyển cho nhân sự, không giao cho trợ lý.
- Không có gì đọc lên giống lời khuyên pháp lý.

## Data rules
- Chỉ dùng trợ lý được công ty bạn cho phép dùng với dữ liệu nhân sự.
- Chỉ cho nó quyền đọc thư mục chính sách, không cho vào hồ sơ nhân viên.
- Xóa tên, thông tin sức khỏe và lương của người hỏi trước khi dán câu hỏi.
- Không bao giờ dán giấy tờ tùy thân hay mật khẩu.

## Tell your agent
"Hãy giúp tôi trả lời câu hỏi của một nhân viên về chính sách công ty. Bạn viết nháp dựa trên chính
sách của chính chúng tôi, còn tôi kiểm tra và tự trả lời. Đây không phải lời khuyên pháp lý.

Đầu tiên, hãy hỏi tôi ba thứ. Một: câu hỏi, đã xóa tên và thông tin cá nhân. Hai: các tài liệu chính
sách hoặc sổ tay nhân viên của chúng tôi. Ba: mọi người nên hỏi ai khi chính sách không trả lời
được. Hãy chờ đến khi có đủ ba thứ này.

Trước khi tôi dán bất cứ thứ gì, hãy nhắc tôi về quy tắc dữ liệu. Chỉ đọc các tài liệu chính sách,
không đọc hồ sơ nhân viên. Xóa tên, thông tin sức khỏe và lương của người hỏi khỏi câu hỏi. Không
bao giờ dán giấy tờ tùy thân hay mật khẩu.

Sau đó, hãy nói rõ người hỏi muốn biết gì, trong một câu. Tìm những phần của chính sách áp dụng cho
câu hỏi. Trả lời bằng lời lẽ đơn giản, rồi trích nguyên văn chính sách, kèm tên tài liệu, mục và
ngày. Nếu chính sách không nói đến câu hỏi, hoặc nói chưa rõ, hãy viết: Chính sách của chúng tôi
không nói đến việc này. Vui lòng hỏi, rồi ghi tên người liên hệ tôi đã đưa. Không bao giờ lấp chỗ
trống bằng phỏng đoán hay luật chung chung. Nếu câu hỏi về khiếu nại, sức khỏe, kỷ luật, lương hay
một vấn đề pháp lý, đừng trả lời. Hãy nói việc này cần nhân sự xử lý.

Viết phần Trả lời ngắn, gồm hai hoặc ba câu. Sau đó là phần Chính sách nói gì, có phần trích, tên
tài liệu, mục và ngày. Rồi phần Nên hỏi ai, ghi tên người liên hệ của tôi, khi chính sách không nói
đến hoặc cần một người xử lý. Giữ dưới 200 từ.

Cuối cùng, hãy nhắc tôi đối chiếu phần trích với chính sách hiện hành, và chuyển mọi việc nhạy cảm
cho nhân sự. Sau đó tôi tự trả lời."

## Last step: human check
Bạn chịu trách nhiệm về câu trả lời này. Hãy đối chiếu phần trích với chính sách hiện hành, chuyển
mọi việc nhạy cảm cho nhân sự, và tự trả lời.
