---
id: archetype/standard-web-app
title: Ứng dụng web thông thường
summary: Một ứng dụng công khai nơi người dùng đăng nhập và lưu lại thông tin, như ứng dụng đặt lịch, dùng cơ sở dữ liệu có sẵn.
example: Một ứng dụng đặt lịch cho tiệm làm tóc
order: 6
match:
  - when: { audience: [public] }
    points: 2
    because: nó dành cho mọi người
  - when: { login: [one-role, roles] }
    points: 2
    because: người dùng có đăng nhập
  - when: { data: [personal, sensitive] }
    points: 1
    because: nó giữ dữ liệu cá nhân
  - when: { money: [one-off] }
    points: 2
    because: nó nhận tiền từng lần, như tiền đặt lịch
  - when: { users: [hundreds, thousands] }
    points: 1
    because: hàng trăm người trở lên dùng nó cùng một lúc
  - when: { money: [payouts] }
    points: -2
    because: nó trả tiền cho người khác
stack_tiers:
  simplest:
    summary: Một phần máy chủ có sẵn (managed backend) kèm đăng nhập, và phần giao diện đặt trên dịch vụ có sẵn
    parts:
      - what: Cơ sở dữ liệu và đăng nhập có sẵn
        examples: [vendor/supabase, vendor/firebase]
      - what: Dịch vụ chạy ứng dụng (host)
        examples: [vendor/vercel, vendor/netlify]
    monthly_cost: { min_usd: 0, max_usd: 50 }
  standard:
    summary: Một khung (framework) làm ứng dụng đầy đủ, Postgres có sẵn và một dịch vụ đăng nhập
    parts:
      - what: Khung làm ứng dụng đầy đủ
        examples: [vendor/nextjs, vendor/sveltekit]
      - what: Postgres có sẵn
        examples: [vendor/neon, vendor/supabase]
      - what: Dịch vụ đăng nhập
        examples: [vendor/clerk, vendor/supabase]
      - what: Dịch vụ chạy ứng dụng
        examples: [vendor/vercel, vendor/render]
    monthly_cost: { min_usd: 20, max_usd: 100 }
  custom:
    summary: Máy chủ riêng và các tiến trình chạy nền, chỉ nên làm khi có lập trình viên
    parts:
      - what: Nơi chạy ứng dụng và các tiến trình chạy nền
        examples: [vendor/fly-io, vendor/render]
      - what: Postgres có sẵn
        examples: [vendor/neon]
      - what: Theo dõi lỗi
        examples: [vendor/sentry]
    monthly_cost: { min_usd: 50, max_usd: 300 }
outgrow_signals:
  - Việc chạy lâu (báo cáo, nhập dữ liệu) làm trang bị treo
  - Lượng truy cập cao đến mức hóa đơn hoặc tốc độ thành vấn đề
  - Bạn cần những tính năng mà dịch vụ có sẵn không làm được
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Ứng dụng web thông thường là một trang web có trí nhớ. Người dùng đăng ký, đăng nhập và lưu lại
thông tin, như một lịch hẹn. Một cơ sở dữ liệu (database) có sẵn và dịch vụ đăng nhập giữ dữ liệu
và khóa chặt cửa.

## Trade-offs
Hình dạng này hợp với hầu hết sản phẩm đầu tay, và trên mạng có rất nhiều hướng dẫn. Giờ bạn đang
giữ dữ liệu của người khác, nên đăng nhập, quy tắc truy cập và sao lưu (backup) quan trọng ngay từ
ngày đầu.
