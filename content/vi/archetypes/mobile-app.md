---
id: archetype/mobile-app
title: Ứng dụng điện thoại
summary: Một ứng dụng người dùng cài từ chợ ứng dụng, như công cụ theo dõi thói quen, có phần máy chủ có sẵn và thông báo đẩy.
example: Một công cụ theo dõi thói quen có lời nhắc hằng ngày
order: 9
match:
  - when: { phone: [app-store] }
    points: 10
    because: người dùng tải nó từ chợ ứng dụng
  - when: { phone: [offline] }
    points: 10
    because: nó phải chạy được khi không có mạng, việc này cần một ứng dụng trên điện thoại
  - when: { login: [one-role, roles] }
    points: 1
    because: người dùng có đăng nhập, nên dữ liệu đi theo họ sang điện thoại mới
  - when: { phone: [website] }
    points: -3
    because: người dùng mở nó trong trình duyệt web
stack_tiers:
  simplest:
    summary: Một công cụ dựng ứng dụng không cần viết code, chạy trên phần máy chủ có sẵn
    parts:
      - what: Công cụ dựng ứng dụng không cần code
        examples: [vendor/flutterflow, vendor/glide]
      - what: Cơ sở dữ liệu và đăng nhập có sẵn
        examples: [vendor/firebase, vendor/supabase]
    monthly_cost: { min_usd: 10, max_usd: 75 }
  standard:
    summary: Một ứng dụng chạy trên cả hai loại điện thoại, phần máy chủ có sẵn và thông báo đẩy
    parts:
      - what: Khung (framework) làm ứng dụng cho nhiều nền tảng
        examples: [vendor/expo, vendor/flutter]
      - what: Cơ sở dữ liệu và đăng nhập có sẵn
        examples: [vendor/supabase, vendor/firebase]
      - what: Thông báo đẩy
        examples: [vendor/onesignal, vendor/firebase]
    monthly_cost: { min_usd: 10, max_usd: 100 }
  custom:
    summary: Ứng dụng riêng cho từng loại điện thoại và cách đồng bộ riêng, chỉ nên làm khi có lập trình viên
    parts:
      - what: Công cụ làm ứng dụng gốc
        examples: [vendor/swift, vendor/kotlin]
      - what: Nơi chạy phần máy chủ
        examples: [vendor/fly-io, vendor/render]
      - what: Theo dõi lỗi
        examples: [vendor/sentry]
    monthly_cost: { min_usd: 50, max_usd: 400 }
outgrow_signals:
  - Bạn cần những tính năng điện thoại mà công cụ đa nền tảng không với tới
  - Thay đổi làm lúc không có mạng bị xung đột khi điện thoại có mạng lại
  - Mỗi lần chợ ứng dụng duyệt làm chậm mọi bản sửa bạn gửi lên
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Ứng dụng điện thoại nằm trên màn hình chính của điện thoại. Nó có thể gửi lời nhắc, và vẫn chạy
trên xe buýt khi không có sóng. Một phần máy chủ có sẵn (managed backend) giữ an toàn dữ liệu của
mỗi người khi họ đổi điện thoại.

## Trade-offs
Chợ ứng dụng duyệt mọi bản cập nhật, nên bản sửa mất vài ngày chứ không phải vài phút. Cả hai chợ
đều thu phí hằng năm hoặc một lần. Hãy bắt đầu với một ứng dụng cho cả hai loại điện thoại.
