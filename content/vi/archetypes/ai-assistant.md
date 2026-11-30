---
id: archetype/ai-assistant
title: Trợ lý AI
summary: Một chatbot hay trợ lý gọi tới mô hình AI, thường để trả lời câu hỏi dựa trên tài liệu của chính bạn.
example: Một chatbot trả lời câu hỏi dựa trên các trang trợ giúp của bạn
order: 5
match:
  - when: { ai: [search-docs] }
    points: 6
    because: nó trả lời câu hỏi dựa trên tài liệu của chính bạn
  - when: { ai: [call-model] }
    points: 3
    because: nó gọi tới một mô hình AI
  - when: { ai: [acts] }
    points: 2
    because: AI tự làm các việc
  - when: { ai: [none] }
    points: -6
    because: nó không dùng AI
stack_tiers:
  simplest:
    summary: Một ứng dụng web gọi API của mô hình AI, có giới hạn mức dùng
    parts:
      - what: Dịch vụ mô hình AI
        examples: [vendor/openai-api, vendor/anthropic-api]
      - what: Cơ sở dữ liệu và đăng nhập có sẵn
        examples: [vendor/supabase]
    monthly_cost: { min_usd: 5, max_usd: 50 }
  standard:
    summary: Một ứng dụng đầy đủ, có tìm kiếm theo ý nghĩa trong tài liệu của bạn và theo dõi chi phí
    parts:
      - what: Khung (framework) làm ứng dụng đầy đủ
        examples: [vendor/nextjs, vendor/sveltekit]
      - what: Dịch vụ mô hình AI
        examples: [vendor/openai-api, vendor/anthropic-api]
      - what: Tìm kiếm theo ý nghĩa (vector search)
        examples: [vendor/pgvector, vendor/pinecone]
      - what: Dịch vụ chạy ứng dụng (host)
        examples: [vendor/vercel, vendor/render]
    monthly_cost: { min_usd: 20, max_usd: 200 }
  custom:
    summary: Quy trình tìm kiếm riêng và bộ câu hỏi thử để đo chất lượng câu trả lời, chỉ nên làm khi có lập trình viên
    parts:
      - what: Tìm kiếm theo ý nghĩa (vector search)
        examples: [vendor/pgvector, vendor/pinecone]
      - what: Dịch vụ mô hình AI
        examples: [vendor/openai-api, vendor/anthropic-api]
      - what: Theo dõi lỗi
        examples: [vendor/sentry]
    monthly_cost: { min_usd: 100, max_usd: 1000 }
outgrow_signals:
  - Câu trả lời sai quá thường xuyên và bạn không biết vì sao
  - Hóa đơn AI tăng nhanh hơn số người dùng
  - Bạn cần chứng minh câu trả lời đúng trước khi mọi người dựa vào nó
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Một trợ lý AI gửi câu hỏi tới mô hình AI và hiện câu trả lời. Để trả lời dựa trên tài liệu của
bạn, nó tìm đúng trang trước (tìm kiếm theo ý nghĩa), rồi mới hỏi mô hình.

## Trade-offs
Nó có thể cho cảm giác kỳ diệu rất nhanh. Nhưng nó cũng có thể sai mà vẫn nói rất chắc chắn, và
câu hỏi nào cũng tốn tiền. Hãy đặt giới hạn chi tiêu ngay từ ngày đầu, và mỗi tuần kiểm tra vài câu
trả lời mẫu.
