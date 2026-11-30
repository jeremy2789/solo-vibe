---
id: check/vulnerable-dependencies
title: Các gói phần mềm (dependency) có lỗ hổng bảo mật đã biết
severity: high
stage: evolve
detect:
  guidance: true
concept: concept/dependency-updates
review: draft
last_reviewed: 2026-12-01
---
## What's wrong
Một số gói phần mềm (dependency) mà ứng dụng của bạn dựa vào có lỗ hổng bảo mật đã biết, và đã có
bản sửa.

## How to tell
- Công cụ quét đi kèm không chạy gì cả. Bạn, trợ lý AI (agent), chạy lệnh kiểm tra (audit) của
  trình quản lý gói trong thư mục dự án, sau khi người dùng đồng ý. Lệnh này đọc tệp khóa phiên bản
  (lock file) và so với một danh sách công khai các lỗ hổng đã biết.
- Một số lệnh kiểm tra có thể chạy code của chính dự án, như một phiên bản trình quản lý gói mà dự
  án ghim lại. Chỉ chạy kiểm tra trong dự án bạn vốn đã cài và chạy. Nếu không, hãy báo nó là một
  bước làm tay.
- Chọn lệnh theo tệp khóa phiên bản:
  - `package-lock.json` → `npm audit --package-lock-only`
  - `pnpm-lock.yaml` → `pnpm audit`
  - `yarn.lock` → `yarn npm audit` (hoặc `yarn audit` với Yarn 1)
  - `Cargo.lock` → `cargo audit`
  - `composer.lock` → `composer audit`
  - `go.sum` → `govulncheck ./...`
  - Python → `pip-audit`, chạy bên trong môi trường ảo của dự án. Chạy `pip-audit` trần sẽ kiểm tra
    môi trường nào đang bật.
- Đọc phần tóm tắt: mỗi lỗ hổng có một mức (nghiêm trọng, cao, vừa, thấp) và một phiên bản đã sửa.
  Báo mức nghiêm trọng và cao trước, nói rõ gói nào và phiên bản nào sửa được.
- Lỗ hổng trong gói chỉ dùng lúc dựng ứng dụng (dev dependency) ít quan trọng hơn lỗ hổng trong
  code chạy cho người dùng. Nói rõ mỗi lỗ hổng thuộc loại nào.
- Có lỗ hổng nghiêm trọng hoặc cao trong gói chạy cho người dùng: mức cao.
- Mọi lỗ hổng khác (chỉ trong gói dùng lúc dựng ứng dụng, hoặc chỉ mức thấp hay vừa): mức trung bình.
- Không có tệp khóa phiên bản: báo "không kiểm tra được các gói" ở mức thấp, và gợi ý lưu tệp khóa
  vào git (commit).

## Why it matters
Kẻ tấn công quét khắp internet để tìm ứng dụng dùng gói có lỗ hổng đã biết. Một số lỗ hổng cho họ
đọc dữ liệu hoặc chạy code của họ trên máy chủ của bạn. Hầu hết bản sửa chỉ là một lần nâng phiên
bản nhỏ.

## How to fix
1. Cập nhật các gói đã có bản sửa, bắt đầu từ thay đổi nhỏ nhất.
2. Chạy ứng dụng và các bài kiểm thử sau mỗi lần cập nhật.
3. Nếu chưa có bản sửa, hãy xem bạn có dùng phần bị lỗi không, và chờ bản sửa.
4. Chạy lại lệnh kiểm tra mỗi tháng, hoặc bật tính năng tự gửi yêu cầu cập nhật (pull request).

## Tell your agent
"Hãy chạy lệnh audit của trình quản lý gói trong dự án này và cho tôi xem kết quả bằng lời dễ hiểu:
gói nào, nghiêm trọng đến đâu, và phiên bản nào sửa được. Hỏi tôi trước khi chạy. Sau đó cập nhật
từng gói mức nghiêm trọng và cao một, và chạy kiểm thử sau mỗi lần."
