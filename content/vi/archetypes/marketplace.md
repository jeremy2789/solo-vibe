---
id: archetype/marketplace
title: Sàn giao dịch
summary: Một ứng dụng kết nối người mua với người bán, như gia sư với học sinh, và trả cho người bán phần của họ.
example: Một trang nơi học sinh đặt lịch và trả tiền cho gia sư ở gần
order: 10
match:
  - when: { money: [payouts] }
    points: 6
    because: nó trả tiền cho người bán hoặc người khác
  - when: { login: [roles] }
    points: 2
    because: người mua và người bán thấy những thứ khác nhau
  - when: { audience: [public] }
    points: 1
    because: nó dành cho mọi người
  - when: { money: [none] }
    points: -3
    because: nó không nhận tiền
  - when: { audience: [just-me, my-team] }
    points: -4
    because: chỉ bạn hoặc nhóm của bạn dùng nó, nên không có người mua hay người bán
stack_tiers:
  simplest:
    summary: Một công cụ dựng sàn giao dịch làm sẵn, có sẵn thanh toán
    parts:
      - what: Công cụ dựng sàn giao dịch
        examples: [vendor/sharetribe]
    monthly_cost: { min_usd: 40, max_usd: 300 }
  standard:
    summary: Một khung (framework) làm ứng dụng đầy đủ, có chia tiền cho người bán, tìm kiếm và cách báo tin đăng xấu
    parts:
      - what: Khung làm ứng dụng đầy đủ
        examples: [vendor/nextjs, vendor/rails]
      - what: Postgres và đăng nhập có sẵn
        examples: [vendor/supabase, vendor/neon]
      - what: Chia tiền và trả tiền cho người bán
        examples: [vendor/stripe-connect]
      - what: Tìm kiếm
        examples: [vendor/algolia, vendor/meilisearch]
    monthly_cost: { min_usd: 50, max_usd: 250 }
  custom:
    summary: Tự kiểm tra gian lận, xử lý tranh chấp và tìm kiếm riêng, chỉ nên làm khi có lập trình viên
    parts:
      - what: Nơi chạy ứng dụng và các tiến trình chạy nền
        examples: [vendor/fly-io, vendor/render]
      - what: Tìm kiếm
        examples: [vendor/meilisearch]
      - what: Theo dõi lỗi
        examples: [vendor/sentry]
    monthly_cost: { min_usd: 200, max_usd: 1000 }
outgrow_signals:
  - Người bán giả hoặc thẻ bị đánh cắp làm bạn mất tiền mỗi tuần
  - Tranh chấp giữa người mua và người bán ngốn của bạn hàng giờ
  - Tìm kiếm chậm hoặc kém đi khi tin đăng nhiều lên
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Sàn giao dịch là một cửa hàng nơi người khác bán. Người mua trả tiền cho bạn, bạn giữ một phần, phần
còn lại về tay người bán. Bạn cũng quyết định ai được bán, và ra tay khi có chuyện.

## Trade-offs
Trả tiền cho người khác kéo theo việc xác minh danh tính, giấy tờ thuế và hoàn tiền. Hãy để một dịch
vụ thanh toán lo việc trả tiền cho người bán. Ngay từ ngày đầu, hãy tính cách mọi người báo người bán
hoặc tin đăng xấu.
