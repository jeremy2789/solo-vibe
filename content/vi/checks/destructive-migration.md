---
id: check/destructive-migration
title: Thay đổi cơ sở dữ liệu làm mất dữ liệu mà không có bản thay đổi (migration)
severity: high
stage: evolve
detect:
  guidance: true
concept: concept/migrations
review: draft
last_reviewed: 2026-12-01
---
## What's wrong
Một thay đổi trong cấu trúc cơ sở dữ liệu (schema) xóa hoặc đổi tên một bảng hay một cột. Lại không
có bản thay đổi (migration), tức là một kịch bản (script) được lưu lại, chạy từng bước để chuyển dữ liệu cũ một
cách an toàn.

## How to tell
- So sánh các tệp cấu trúc với bản đã lưu gần nhất (ví dụ `schema.prisma`, `schema.sql`,
  `models.py`, hoặc các tệp mô hình của thư viện cơ sở dữ liệu). Tìm bảng hay cột bị xóa hoặc đổi
  tên, hoặc một kiểu dữ liệu bị thu hẹp lại.
- Xem thư mục migrations. Nếu cấu trúc đổi mà không có bản thay đổi mới, cơ sở dữ liệu sẽ bị thay
  đổi bằng một lệnh push hoặc sync.
- Tìm trong các script hoặc các bước đưa lên mạng (deploy) những lệnh dựng lại cơ sở dữ liệu từ
  tệp cấu trúc, như `prisma db push`, `drizzle-kit push`, `--force-reset` hoặc `--accept-data-loss`.
- Trong một bản thay đổi, `DROP TABLE`, `DROP COLUMN`, hoặc việc đổi tên bằng cách xóa rồi thêm
  lại, sẽ làm mất dữ liệu bên trong.

## Why it matters
Một lần đổi tên mà thật ra là "xóa, rồi thêm" sẽ xóa sạch mọi giá trị trong cột đó. Trên ứng dụng
đang chạy thật, việc này làm mất dữ liệu thật của người dùng trong vài giây. Chỉ có bản sao lưu
(backup) mới lấy lại được.

## How to fix
1. Tạo mọi thay đổi cấu trúc dưới dạng một bản thay đổi và lưu nó trong git.
2. Khi đổi tên, hãy dùng lệnh đổi tên thật. Hoặc thêm cột mới, chép dữ liệu sang, rồi sau này mới
   xóa cột cũ.
3. Chạy bản thay đổi trên một bản sao của dữ liệu trước.
4. Sao lưu ngay trước khi chạy nó trên cơ sở dữ liệu thật.

## Tell your agent
"Hãy so sánh cấu trúc cơ sở dữ liệu hiện tại với bản đã lưu vào git (commit) gần nhất. Liệt kê mọi
bảng hoặc cột sẽ bị xóa hay đổi tên, và cho biết dữ liệu có bị mất không. Sau đó viết một
bản thay đổi an toàn giữ lại dữ liệu, và chỉ tôi cách thử nó trên một bản sao trước."
