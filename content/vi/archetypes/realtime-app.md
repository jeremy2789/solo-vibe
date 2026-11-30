---
id: archetype/realtime-app
title: Ứng dụng thời gian thực
summary: Một ứng dụng mà màn hình của mọi người cập nhật cùng lúc, như chat nhóm hay bảng việc dùng chung.
example: Một khung chat nhóm hoặc một bảng việc dùng chung
order: 8
match:
  - when: { live: [yes] }
    points: 8
    because: màn hình cập nhật ngay lập tức, như chat hay bảng việc dùng chung
  - when: { login: [one-role, roles] }
    points: 1
    because: người dùng có đăng nhập, nên người khác thấy được ai viết gì
  - when: { live: [no] }
    points: -3
    because: không có gì cần cập nhật ngay lập tức
stack_tiers:
  simplest:
    summary: Một phần máy chủ có sẵn (managed backend), có sẵn cập nhật thời gian thực
    parts:
      - what: Cơ sở dữ liệu, đăng nhập và cập nhật thời gian thực có sẵn
        examples: [vendor/supabase, vendor/firebase]
      - what: Dịch vụ chạy ứng dụng (host)
        examples: [vendor/vercel, vendor/netlify]
    monthly_cost: { min_usd: 0, max_usd: 50 }
  standard:
    summary: Một khung (framework) làm ứng dụng đầy đủ, Postgres có sẵn và một dịch vụ thời gian thực
    parts:
      - what: Khung làm ứng dụng đầy đủ
        examples: [vendor/nextjs, vendor/sveltekit]
      - what: Postgres có sẵn
        examples: [vendor/neon, vendor/supabase]
      - what: Dịch vụ thời gian thực
        examples: [vendor/ably, vendor/pusher, vendor/liveblocks]
    monthly_cost: { min_usd: 25, max_usd: 150 }
  custom:
    summary: Máy chủ riêng giữ các kết nối luôn mở, chỉ nên làm khi có lập trình viên
    parts:
      - what: Máy chủ giữ kết nối luôn mở
        examples: [vendor/cloudflare-durable-objects, vendor/fly-io]
      - what: Postgres có sẵn
        examples: [vendor/neon]
      - what: Theo dõi lỗi
        examples: [vendor/sentry]
    monthly_cost: { min_usd: 50, max_usd: 400 }
outgrow_signals:
  - Tin nhắn nhiều đến mức hóa đơn thời gian thực tăng vọt mỗi tháng
  - Cập nhật tới chậm hoặc sai thứ tự khi đông người dùng
  - Bạn cần giữ và tìm lại tin nhắn của nhiều năm
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Ứng dụng thời gian thực giữ một đường kết nối luôn mở tới mọi màn hình. Khi một người gõ chữ hay
kéo một thẻ, những người khác thấy ngay, không cần tải lại trang.

## Trade-offs
Cập nhật tức thì rất thích, nhưng tốn tiền hơn khi người dùng ở lại lâu. Hãy để một dịch vụ thời
gian thực lo các đường kết nối, và quyết định sớm ai được xem phòng chat hay bảng việc nào.
