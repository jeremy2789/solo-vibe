---
id: archetype/subscription-saas
title: Ứng dụng thuê bao (SaaS)
summary: Một công cụ trực tuyến người dùng trả tiền hằng tháng, có tài khoản riêng cho từng khách hàng và email thanh toán.
example: Một công cụ làm báo cáo mà các công ty nhỏ trả tiền hằng tháng
order: 7
match:
  - when: { money: [subscriptions] }
    points: 6
    because: người dùng trả phí hằng tháng
  - when: { login: [roles] }
    points: 2
    because: có nhiều vai trò khác nhau, như quản trị viên và khách hàng
  - when: { audience: [public] }
    points: 1
    because: nó dành cho mọi người
  - when: { money: [none] }
    points: -3
    because: nó không nhận tiền
stack_tiers:
  simplest:
    summary: Một phần máy chủ có sẵn (managed backend) kèm đăng nhập, cộng với một trang thanh toán có sẵn
    parts:
      - what: Cơ sở dữ liệu và đăng nhập có sẵn
        examples: [vendor/supabase, vendor/firebase]
      - what: Thu tiền thuê bao
        examples: [vendor/stripe, vendor/paddle]
      - what: Email gửi từ ứng dụng
        examples: [vendor/resend, vendor/postmark]
    monthly_cost: { min_usd: 0, max_usd: 75 }
  standard:
    summary: Một khung (framework) làm ứng dụng đầy đủ, giữ dữ liệu từng khách hàng tách riêng (multi-tenant)
    parts:
      - what: Khung làm ứng dụng đầy đủ
        examples: [vendor/nextjs, vendor/sveltekit]
      - what: Postgres có sẵn
        examples: [vendor/neon, vendor/supabase]
      - what: Dịch vụ đăng nhập
        examples: [vendor/clerk, vendor/auth0]
      - what: Thu tiền thuê bao
        examples: [vendor/stripe, vendor/paddle]
      - what: Email gửi từ ứng dụng
        examples: [vendor/resend, vendor/postmark]
    monthly_cost: { min_usd: 25, max_usd: 150 }
  custom:
    summary: Cách tính tiền riêng, nhật ký kiểm tra và đăng nhập bằng tài khoản công ty, chỉ nên làm khi có lập trình viên
    parts:
      - what: Đăng nhập một lần bằng tài khoản công ty
        examples: [vendor/auth0]
      - what: Nơi chạy ứng dụng và các tiến trình chạy nền
        examples: [vendor/fly-io, vendor/render]
      - what: Theo dõi lỗi
        examples: [vendor/sentry]
    monthly_cost: { min_usd: 100, max_usd: 500 }
outgrow_signals:
  - Khách hàng lớn đòi đăng nhập bằng tài khoản công ty (SSO) hoặc nhật ký kiểm tra
  - Khách hàng hỏi dữ liệu của họ được lưu ở đâu
  - Cách tính tiền có quá nhiều trường hợp đặc biệt, công cụ thanh toán không diễn tả nổi
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Ứng dụng thuê bao là một ứng dụng web có quầy thu tiền. Mỗi khách hàng có không gian riêng, và một
dịch vụ thanh toán thu tiền họ mỗi tháng. Khách hàng này không bao giờ được thấy dữ liệu của khách
hàng khác.

## Trade-offs
Thanh toán định kỳ kéo theo thẻ bị từ chối, hoàn tiền và hóa đơn. Hãy để một dịch vụ thanh toán lo
việc đó. Giữ dữ liệu từng khách hàng tách riêng là phần đáng nhờ người kiểm tra nhất.
