---
id: archetype/automation
title: Tự động hóa
summary: Một chuỗi việc tự chuyển dữ liệu giữa các công cụ bạn đang dùng, như từ biểu mẫu sang bảng tính rồi sang email.
example: Một biểu mẫu tự thêm một dòng vào bảng tính và gửi email cho cả nhóm
order: 3
match:
  - when: { connects: [email, calendar, payments, crm, spreadsheets, other] }
    points: 3
    because: nó chuyển dữ liệu giữa các công cụ bạn đang dùng
  - when: { login: [none] }
    points: 2
    because: không ai cần đăng nhập vào nó
  - when: { audience: [just-me, my-team] }
    points: 2
    because: nó chạy cho bạn hoặc nhóm của bạn
  - when: { ai: [acts] }
    points: 2
    because: AI tự làm các bước trong một chuỗi việc
  - when: { live: [yes] }
    points: -3
    because: người dùng cần màn hình cập nhật ngay lập tức
  - when: { login: [roles] }
    points: -4
    because: người dùng cần tài khoản và vai trò riêng
  - when: { audience: [public] }
    points: -2
    because: mọi người sẽ dùng nó trực tiếp
stack_tiers:
  simplest:
    summary: Một công cụ tự động hóa không cần viết code, nối các ứng dụng của bạn với nhau
    parts:
      - what: Công cụ tự động hóa
        examples: [vendor/zapier, vendor/make]
    monthly_cost: { min_usd: 0, max_usd: 30 }
  standard:
    summary: Các hàm nhỏ chạy theo lịch, lưu trong Git, khóa được giữ như thông tin bí mật (secret)
    parts:
      - what: Hàm chạy theo lịch
        examples: [vendor/github-actions, vendor/cloudflare-workers]
      - what: Cảnh báo lỗi
        examples: [vendor/sentry]
    monthly_cost: { min_usd: 0, max_usd: 20 }
  custom:
    summary: Một máy chủ tự động hóa bạn tự chạy, chỉ nên làm khi có lập trình viên
    parts:
      - what: Công cụ tự động hóa tự chạy
        examples: [vendor/n8n]
      - what: Dịch vụ chạy ứng dụng (host)
        examples: [vendor/render, vendor/fly-io]
    monthly_cost: { min_usd: 5, max_usd: 50 }
outgrow_signals:
  - Chuỗi việc có quá nhiều nhánh, không ai theo dõi nổi
  - Mọi người muốn có màn hình để xem hoặc sửa dữ liệu
  - Hóa đơn của công cụ tăng theo mỗi lần chạy
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Tự động hóa là một chuỗi bước tự chạy: khi việc này xảy ra, thì làm việc kia. Hãy nghĩ tới một
người phụ việc chép mỗi đơn hàng mới vào bảng tính và gửi email cho cả nhóm.

## Trade-offs
Nó làm nhanh và không cần ứng dụng riêng. Khi phần xử lý lớn dần, nó trở nên khó theo dõi và khó
kiểm thử. Đó là dấu hiệu nên chuyển sang một ứng dụng thật.
