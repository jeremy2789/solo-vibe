---
id: archetype/static-site
title: Trang web tĩnh
summary: Các trang ai xem cũng giống nhau, như trang giới thiệu bản thân hay trang quảng bá. Không đăng nhập, không lưu dữ liệu.
example: Trang giới thiệu bản thân, hoặc trang quảng bá có ô đăng ký nhận tin
order: 1
match:
  - when: { login: [none] }
    points: 3
    because: không ai cần đăng nhập
  - when: { data: [public] }
    points: 2
    because: trang chỉ hiện thông tin công khai
  - when: { money: [none, one-off] }
    points: 1
    because: trang không nhận tiền, hoặc chỉ nhận tiền một lần qua đường dẫn thanh toán
  - when: { audience: [public] }
    points: 1
    because: trang dành cho mọi người
  - when: { login: [one-role, roles] }
    points: -6
    because: người dùng cần đăng nhập, mà trang web tĩnh tự nó không làm được
  - when: { data: [personal, sensitive] }
    points: -4
    because: trang giữ dữ liệu cá nhân, việc này cần một cơ sở dữ liệu
  - when: { money: [subscriptions, payouts] }
    points: -5
    because: trang xử lý các khoản thanh toán định kỳ
  - when: { live: [yes] }
    points: -4
    because: nội dung cần cập nhật ngay lập tức
  - when: { ai: [call-model, search-docs, acts] }
    points: -3
    because: trang dùng AI, việc này cần một máy chủ để giữ khóa của bạn an toàn
stack_tiers:
  simplest:
    summary: Một công cụ dựng trang web hoặc dịch vụ lưu trữ trang tĩnh, cộng với một dịch vụ biểu mẫu
    parts:
      - what: Lưu trữ trang tĩnh
        examples: [vendor/netlify, vendor/github-pages]
      - what: Dịch vụ biểu mẫu
        examples: [vendor/formspree, vendor/tally]
    monthly_cost: { min_usd: 0, max_usd: 10 }
  standard:
    summary: Một khung dựng trang tĩnh (framework) lưu trong Git, tự đưa lên mạng mỗi khi có thay đổi
    parts:
      - what: Khung dựng trang
        examples: [vendor/astro]
      - what: Lưu trữ trang tĩnh
        examples: [vendor/cloudflare-pages, vendor/netlify]
      - what: Dịch vụ biểu mẫu
        examples: [vendor/formspree]
    monthly_cost: { min_usd: 0, max_usd: 20 }
  custom:
    summary: Một trang web tự dựng với các bước build riêng, chỉ nên làm khi có lập trình viên
    parts:
      - what: Khung dựng trang và các script build
        examples: [vendor/astro, vendor/nextjs]
      - what: Lưu trữ ở biên mạng (edge), gần người dùng
        examples: [vendor/cloudflare-pages]
    monthly_cost: { min_usd: 0, max_usd: 50 }
outgrow_signals:
  - Mọi người muốn đăng nhập hoặc lưu lại thứ gì đó
  - Bạn cần lưu dữ liệu, không chỉ hiển thị
  - Mỗi tuần bạn phải tự tay chép cùng một thay đổi vào nhiều trang
review: draft
last_reviewed: 2026-11-30
---
## In plain words
Trang web tĩnh là một bộ trang làm sẵn, giống một tờ rơi in sẵn nhưng đặt trên mạng. Ai cũng thấy
nội dung như nhau. Không có cơ sở dữ liệu để kẻ xấu tấn công, và gần như không có gì phải chăm sóc.

## Trade-offs
Đây là hình dạng rẻ nhất và an toàn nhất. Nó không nhớ được ai là ai, cũng không lưu được những gì
người dùng gõ vào, trừ khi qua một dịch vụ biểu mẫu gửi email cho bạn.
