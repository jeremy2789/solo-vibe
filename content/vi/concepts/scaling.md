---
id: concept/scaling
title: Phục vụ nhiều người dùng hơn (scaling)
summary: Thay đổi cách ứng dụng chạy để nó vẫn nhanh khi người dùng tăng, và chỉ làm khi con số thật cho thấy cần.
stage: evolve
level: advanced
related: [concept/costs, concept/database, concept/non-functional-needs, concept/uptime-monitoring]
review: draft
last_reviewed: 2026-12-01
---
## In plain words
Mở rộng (scaling) nghĩa là ứng dụng vẫn chạy tốt khi có nhiều người dùng hơn. Bạn có thể dùng một
máy mạnh hơn, chạy nhiều bản cùng lúc, hoặc lưu sẵn những câu trả lời hay gặp để ứng dụng làm ít
việc hơn (caching). Phần lớn chỗ chậm trong ứng dụng nhỏ đến từ cơ sở dữ liệu (database), không
phải từ máy chủ.

Nó giống một quán cà phê đang đông khách. Trước hết bạn làm nhanh bước chậm nhất. Chỉ sau đó bạn
mới thuê thêm người hay mở thêm quầy thứ hai.

## Why it matters
Ứng dụng chậm làm mất người dùng, còn ứng dụng sập làm mất lòng tin. Nhưng lên kế hoạch cho hàng
triệu người dùng khi bạn chưa có tới một trăm thì vừa tốn tiền, vừa làm ứng dụng khó thay đổi
hơn.

## What goes wrong without it
Một trang tải mọi đơn hàng từ cơ sở dữ liệu chỉ để hiện ra con số tổng. Với 50 đơn, nó hiện ngay.
Với 50.000 đơn, nó mất mười giây và bị treo vào những ngày đông khách.

Làm quá tay cũng tốn kém. Có người chia một ứng dụng nhỏ thành mười dịch vụ "để mở rộng". Giờ có
mười thứ có thể hỏng, và hóa đơn cao gấp năm lần.

## Your decision
Khi nào bạn mở rộng, và bằng cách nào? Lựa chọn an toàn: đợi đến khi một con số thật cho bạn
biết, như trang chậm hay cơ sở dữ liệu chạm giới hạn. Khi đó, sửa bước chậm nhất trước, thường là
thiếu chỉ mục (index) trong cơ sở dữ liệu hoặc một trang tải quá nhiều. Nâng cấp máy trước khi
thêm máy.

## Tell your agent
"Tìm những trang và truy vấn cơ sở dữ liệu chậm nhất trong ứng dụng này. Với mỗi cái, cho tôi biết
vì sao nó chậm và cách sửa nhỏ nhất, như thêm chỉ mục, chia trang hoặc lưu sẵn. Ước
tính hôm nay mình phục vụ được bao nhiêu người dùng trước khi có gì đó hỏng."
