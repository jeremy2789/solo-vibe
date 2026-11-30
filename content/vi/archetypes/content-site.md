---
id: archetype/content-site
title: Trang nội dung
summary: Nhiều trang bạn viết và cập nhật thường xuyên, như blog, tài liệu hay tin địa phương. Nhiều người đọc, không đăng nhập.
example: Một blog, một trung tâm trợ giúp hoặc một trang tin cộng đồng
order: 2
match:
  - when: { users: [thousands] }
    points: 3
    because: bạn chờ hàng nghìn người đọc, như một blog hay trang tin đông khách
  - when: { audience: [public] }
    points: 2
    because: trang dành cho mọi người
  - when: { login: [none] }
    points: 2
    because: người đọc không cần đăng nhập
  - when: { data: [public] }
    points: 2
    because: trang chỉ hiện thông tin công khai
  - when: { login: [one-role, roles] }
    points: -4
    because: người dùng cần đăng nhập, tức là phải có khu vực thành viên
  - when: { data: [personal, sensitive] }
    points: -3
    because: trang giữ dữ liệu cá nhân, việc này cần một cơ sở dữ liệu
  - when: { money: [subscriptions, payouts] }
    points: -4
    because: trang xử lý các khoản thanh toán định kỳ
  - when: { live: [yes] }
    points: -3
    because: nội dung cần cập nhật ngay lập tức
  - when: { ai: [call-model, search-docs, acts] }
    points: -3
    because: trang dùng AI, việc này cần một máy chủ để giữ khóa của bạn an toàn
stack_tiers:
  simplest:
    summary: Một nền tảng blog hoặc làm trang web có sẵn, kèm trình soạn thảo
    parts:
      - what: Nền tảng blog có sẵn
        examples: [vendor/ghost, vendor/wordpress-com]
    monthly_cost: { min_usd: 0, max_usd: 30 }
  standard:
    summary: Một trình soạn nội dung (headless CMS) cấp bài cho một khung (framework) dựng trang tĩnh
    parts:
      - what: Trình soạn nội dung (headless CMS)
        examples: [vendor/sanity, vendor/decap-cms]
      - what: Khung dựng trang
        examples: [vendor/astro, vendor/nextjs]
      - what: Lưu trữ trang tĩnh
        examples: [vendor/cloudflare-pages, vendor/netlify]
    monthly_cost: { min_usd: 0, max_usd: 50 }
  custom:
    summary: Các trang dựng ở biên mạng với cách tổ chức nội dung riêng, chỉ nên làm khi có lập trình viên
    parts:
      - what: Trình soạn nội dung (headless CMS)
        examples: [vendor/contentful, vendor/strapi]
      - what: Trang dựng ở biên mạng (edge), gần người dùng
        examples: [vendor/cloudflare-workers, vendor/vercel]
    monthly_cost: { min_usd: 20, max_usd: 400 }
outgrow_signals:
  - Người đọc muốn có khu vực thành viên hoặc lưu cài đặt riêng
  - Mỗi người đọc cần thấy các trang khác nhau
  - Bạn muốn có bình luận, lượt thích hoặc những thứ khác do người đọc viết
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Trang nội dung là một trang web tĩnh có thêm trình soạn thảo. Bạn viết và sửa trang trong một
trình soạn thảo đơn giản, rồi trang web tự dựng lại. Người đọc có trang tải nhanh và không bao giờ
phải đăng nhập.

## Trade-offs
Nó vẫn rẻ và an toàn ngay cả khi có rất nhiều người đọc. Hãy chọn trình soạn thảo cẩn thận, vì sau
này chuyển hàng trăm trang sang một trình mới là việc rất chậm.
