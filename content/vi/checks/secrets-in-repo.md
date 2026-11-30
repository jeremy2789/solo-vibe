---
id: check/secrets-in-repo
title: Thông tin bí mật nằm trong code, hoặc tệp .env bị lưu vào git
severity: critical
stage: setup
detect:
  script: scripts/vibe-scan.js
concept: concept/secrets
review: draft
last_reviewed: 2026-11-30
---
## What's wrong
Một mật khẩu hoặc khóa API được lưu ngay trong code, hoặc tệp `.env` không có trong `.gitignore`.
Ai xem được code cũng dùng được khóa đó.

## Why it matters
Các chương trình tự động (bot) quét kho code công khai để tìm khóa chỉ trong vài phút, rồi tiêu
tiền của bạn hoặc lấy cắp dữ liệu. Ngay cả trong kho code riêng tư, mọi người và mọi công cụ có
quyền truy cập đều đọc được khóa.

## How to fix
1. Chuyển từng thông tin bí mật sang biến môi trường: tệp `.env` trên máy tính của bạn, và phần
   cài đặt của host cho ứng dụng đang chạy thật.
2. Thêm `.env` và `.env.*` vào `.gitignore`, và giữ một tệp `.env.example` với các giá trị để
   trống.
3. Nếu tệp `.env` từng được lưu vào git, chỉ thêm nó vào `.gitignore` là chưa đủ. Git vẫn tiếp tục
   theo dõi tệp đó. Hãy dừng việc này bằng lệnh `git rm --cached .env`. Công cụ quét không thấy
   được trường hợp này.
4. Đổi khóa (rotate), tức là thay mới mọi khóa từng nằm trong code hoặc trong tệp `.env` đã lưu.
   Chỉ xóa khóa đi là chưa đủ, vì Git vẫn giữ bản cũ trong lịch sử.

## Tell your agent
"Chuyển mọi thông tin bí mật trong dự án này sang biến môi trường, thêm .env vào .gitignore, tạo
tệp .env.example với các giá trị để trống. Nếu .env từng được lưu vào git (commit), hãy dừng theo dõi nó bằng
git rm --cached .env. Sau đó liệt kê những khóa tôi phải đổi."
