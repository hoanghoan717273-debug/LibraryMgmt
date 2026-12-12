# Mục 4.3 (phần của Người 2): S3 bucket (frontend và ảnh bìa)

**Người thực hiện:** Nguyễn Đình A Lâm (24110268)

## 4.3. S3 bucket (frontend và ảnh bìa)

![Hình 4.9](../../../evidence/week1/4-9_s3-buckets.png)

**Hình 4.9.** Hai S3 bucket của hệ thống: library-frontend-603913364046 chứa giao diện web và library-covers-603913364046 chứa ảnh bìa sách.

**Thực hiện:** vào S3, chọn Create bucket, tạo hai bucket ở region us-east-1. Tên bucket có kèm Account ID để không trùng với bucket của người khác trên toàn cầu.

**Minh chứng cho thấy:** danh sách General purpose buckets (2) gồm `library-frontend-603913364046` (tạo lúc 11:59:11) và `library-covers-603913364046` (tạo lúc 12:06:13), cùng ở US East (N. Virginia) us-east-1, ngày 11/12/2026.

![Hình 4.10](../../../evidence/week1/4-10_s3-static-website.png)

**Hình 4.10.** Bucket frontend đã bật Static website hosting với index document là index.html.

**Thực hiện:** trong bucket frontend, mở tab Properties, bật Static website hosting và đặt index document là `index.html`.

**Minh chứng cho thấy:** mục Static website hosting ở trạng thái **Enabled**, Hosting type là Bucket hosting và website endpoint là `http://library-frontend-603913364046.s3-website-us-east-1.amazonaws.com`.

![Hình 4.11](../../../evidence/week1/4-11_s3-bucket-policy.png)

**Hình 4.11.** Bucket frontend cho phép đọc công khai (s3:GetObject) để người dùng tải được giao diện web.

**Thực hiện:** trong tab Permissions của bucket frontend, tắt Block all public access và thêm bucket policy cho phép đọc object.

**Minh chứng cho thấy:**

- Block all public access ở trạng thái **Off** (chỉ riêng bucket frontend).
- Bucket policy có Sid `PublicReadForWebsite`, Effect Allow, Principal `*`, Action `s3:GetObject` và Resource `arn:aws:s3:::library-frontend-603913364046/*`. Policy chỉ cho phép đọc object, không cho ghi, xóa hay liệt kê.

![Hình 4.12](../../../evidence/week1/4-12_s3-covers-block-public.png)

**Hình 4.12.** Bucket ảnh bìa bật Block all public access, nên ảnh chỉ truy cập được thông qua backend (presigned URL).

**Thực hiện:** bucket ảnh bìa được tạo với Block all public access giữ nguyên chế độ bật, không bật static website hosting và không thêm bucket policy công khai.

**Minh chứng cho thấy:** tab Permissions của `library-covers-603913364046` ghi Block all public access ở trạng thái **On**, kèm thông báo "Public access is blocked because Block Public Access settings are turned on for this bucket" và chưa có bucket policy nào. Như vậy ảnh bìa không thể truy cập trực tiếp từ internet, và ở các tuần sau backend sẽ cấp presigned URL khi cần hiển thị ảnh.

![Hình 4.13](../../../evidence/week1/4-13_s3-website-page.png)

**Hình 4.13.** Trang thử được phục vụ từ endpoint static website của S3.

**Thực hiện:** tải một file `index.html` thử lên bucket frontend rồi mở website endpoint trong trình duyệt.

**Minh chứng cho thấy:** địa chỉ `library-frontend-603913364046.s3-website-us-east-1.amazonaws.com` hiển thị dòng tiêu đề "Online Library - Week 1" của file thử, tức là bucket policy và static website hosting đã hoạt động. Trình duyệt hiện cảnh báo "Not secure" vì endpoint static website của S3 chỉ hỗ trợ HTTP; nhóm chấp nhận ở giai đoạn này vì HTTPS cần thêm CloudFront. Giờ máy lúc chụp là 12:09 ngày 11/12/2026.

---

[← Về mục lục báo cáo tuần 1](../README.md)
