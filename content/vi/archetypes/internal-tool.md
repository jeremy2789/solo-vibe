---
id: archetype/internal-tool
title: Công cụ nội bộ
summary: Một ứng dụng đơn giản cho bạn hoặc nhóm của bạn, như công cụ theo dõi hàng tồn kho, dùng cơ sở dữ liệu có sẵn và đăng nhập.
example: Công cụ theo dõi hàng tồn kho cho một cửa hàng nhỏ
order: 4
match:
  - when: { audience: [just-me, my-team] }
    points: 4
    because: chỉ bạn hoặc nhóm của bạn dùng nó
  - when: { users: [under-100] }
    points: 2
    because: dưới 100 người dùng nó cùng một lúc
  - when: { login: [one-role, roles] }
    points: 1
    because: người dùng có đăng nhập
  - when: { maintainer: [me] }
    points: 1
    because: bạn sẽ tự chăm sóc nó, nên càng ít việc bảo trì càng tốt
  - when: { audience: [public] }
    points: -5
    because: nó dành cho mọi người, không chỉ nhóm của bạn
  - when: { money: [subscriptions, payouts] }
    points: -4
    because: nó xử lý tiền thanh toán của khách hàng
stack_tiers:
  simplest:
    summary: Một ứng dụng không cần viết code, chạy trên một cơ sở dữ liệu dạng bảng tính
    parts:
      - what: Cơ sở dữ liệu và công cụ dựng ứng dụng
        examples: [vendor/airtable, vendor/glide]
    monthly_cost: { min_usd: 0, max_usd: 30 }
  standard:
    summary: Một phần máy chủ có sẵn (managed backend) kèm đăng nhập, cộng với một màn hình đơn giản
    parts:
      - what: Cơ sở dữ liệu và đăng nhập có sẵn
        examples: [vendor/supabase, vendor/firebase]
      - what: Công cụ dựng công cụ nội bộ hoặc một ứng dụng web nhỏ
        examples: [vendor/retool, vendor/nextjs]
    monthly_cost: { min_usd: 0, max_usd: 50 }
  custom:
    summary: Một ứng dụng web đầy đủ với quy tắc truy cập riêng, chỉ nên làm khi có lập trình viên
    parts:
      - what: Khung (framework) làm ứng dụng đầy đủ
        examples: [vendor/nextjs, vendor/sveltekit]
      - what: Postgres có sẵn
        examples: [vendor/neon, vendor/supabase]
      - what: Dịch vụ chạy ứng dụng (host)
        examples: [vendor/vercel, vendor/render]
    monthly_cost: { min_usd: 20, max_usd: 100 }
outgrow_signals:
  - Nhiều nhóm cùng dùng, mỗi nhóm có quy tắc riêng
  - Quy tắc truy cập trở nên phức tạp (ai được xem những dòng nào)
  - Nó phải nối với nhiều hệ thống khác
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Công cụ nội bộ là một ứng dụng riêng cho những người bạn quen, giống một cuốn sổ chung có khóa. Một
phần máy chủ có sẵn (dịch vụ chạy giúp bạn cơ sở dữ liệu và đăng nhập) lo những phần khó.

## Trade-offs
Nó làm nhanh và chạy rẻ. Vì chỉ nhóm của bạn dùng, vài chỗ chưa hoàn hảo cũng không sao. Nó vẫn
cần đăng nhập và sao lưu (backup) nếu chứa bất cứ thứ gì riêng tư.
