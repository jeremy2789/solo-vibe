---
id: check/no-gitignore
title: Không quản lý phiên bản hoặc không có .gitignore
severity: high
stage: setup
detect:
  script: scripts/vibe-scan.js
concept: concept/version-control
review: draft
last_reviewed: 2026-12-01
---
## What's wrong
Dự án này không được lưu trong Git. Hoặc nó không có tệp `.gitignore` để báo cho Git biết những
tệp nào cần bỏ ra ngoài.

## Why it matters
Không có Git, bạn không thể hoàn tác một thay đổi sai, và mất một chiếc máy tính là mất cả dự án.
Không có `.gitignore`, Git sẽ lưu cả mật khẩu trong các tệp `.env` và những thư mục khổng lồ như
`node_modules`. Việc này làm lộ thông tin bí mật (secret) và khiến dự án chậm khi chia sẻ.

## How to fix
1. Biến thư mục thành một kho code (repo) Git và đẩy nó lên một kho riêng tư ở nơi lưu code.
2. Thêm một tệp `.gitignore` hợp với ngôn ngữ và khung (framework) của bạn. Ghi vào đó `.env`,
   `.env.*` và `node_modules/`.
3. Lưu vào git (commit) sau mỗi bước chạy được.

## Tell your agent
"Hãy cài Git cho dự án này với một tệp .gitignore hợp với ngôn ngữ và khung của chúng ta. Đảm bảo
các tệp .env bị bỏ qua, và làm lần commit đầu tiên. Sau đó chỉ tôi cách đẩy nó lên một kho riêng
tư ở nơi lưu code."
