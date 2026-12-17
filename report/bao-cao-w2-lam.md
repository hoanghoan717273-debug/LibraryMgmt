# BÁO CÁO CÔNG VIỆC TUẦN 2

**Người thực hiện:** Nguyễn Đình A Lâm (24110268) - Phụ trách Backend và Elastic Beanstalk

## 1. Worklog

| STT | Công việc | Kết quả | Giờ |
|---|---|---|---|
| 1 | Kiểm tra mã nguồn Backend trên GitHub, xác định cấu trúc và công nghệ | Backend sẵn sàng triển khai | 1 |
| 2 | Cấu hình Backend kết nối RDS MySQL | Backend giao tiếp được với Database | 1.5 |
| 3 | Cấu hình Elastic Beanstalk và môi trường triển khai | Tạo thành công môi trường Backend | 1.5 |
| 4 | Cấu hình IAM Instance Profile `LabInstanceProfile` | EC2 dùng đúng quyền được cấp | 1 |
| 5 | Cấu hình Environment properties và Secrets Manager | Backend lấy thông tin kết nối an toàn | 1 |
| 6 | Triển khai Backend lên Elastic Beanstalk | Backend chạy thành công trên AWS | 1.5 |
| 7 | Kiểm tra API cơ bản và xử lý lỗi triển khai | API phản hồi đúng, truy cập được từ bên ngoài | 1 |
| 8 | Cập nhật báo cáo, Git commit, phối hợp tích hợp | Có commit riêng theo từng hạng mục | 1 |

**Tổng: 9.5 giờ**

## 2. Công việc đã thực hiện

**Kiểm tra mã nguồn (việc 1).** Backend viết bằng Node.js 20+ và Express, dùng `mysql2` kết nối MySQL, JWT và `bcryptjs` để xác thực, `helmet`, `cors`, `express-rate-limit` để bảo mật. Các nhóm API gồm `/health`, `/api/auth`, `/api/books`, `/api/authors`, `/api/categories`, `/api/book-copies`, `/api/borrow-records`, `/api/users`.

**Kết nối RDS (việc 2).** Backend đọc thông tin kết nối từ biến môi trường. Security Group của RDS mở cổng 3306 chỉ cho Security Group của EC2 Beanstalk, không mở ra Internet.

**Môi trường Elastic Beanstalk (việc 3).** Tạo môi trường Web server, nền tảng Node.js trên Amazon Linux 2023, preset Single instance, cùng VPC với RDS, bật Public IP. Mã nguồn đóng gói thành file zip, không kèm `node_modules` và `.env`.

**IAM (việc 4).** Dùng `LabRole` làm service role và `LabInstanceProfile` làm instance profile có sẵn, không tạo IAM mới. Instance EC2 ở trạng thái Running với đúng role.

**Environment properties và Secrets Manager (việc 5).** Secret `librarymgmt/backend` chứa `username`, `password`, `host`, `port`, `dbname`, `jwt_secret`. Environment properties chỉ có `NODE_ENV=production`, `AWS_REGION=us-east-1`, `DB_SECRET_ID=librarymgmt/backend`. Mật khẩu và khóa JWT không nằm trong mã nguồn hay cấu hình môi trường. Khi khởi động, Backend gọi Secrets Manager bằng quyền của `LabInstanceProfile`.

**Triển khai (việc 6).** Tải file zip lên làm phiên bản `v1`, mở cổng 3306 cho Security Group của Beanstalk, khởi động lại app server. Môi trường đạt Health Ok.

**Kiểm thử API (việc 7).** Kiểm thử từ bên ngoài qua domain Beanstalk: `/health` báo `database: connected`, `/api/books` trả danh sách sách, đăng ký, đăng nhập và `/api/auth/me` hoạt động đúng.

## 3. Minh chứng

Ảnh nằm trong `evidence/w2/backend/`:

| Ảnh | Nội dung |
|---|---|
| `01-git-commit.png` | Các commit Backend, working tree clean |
| `02-rds-security-group.png` | Rule cổng 3306 của RDS |
| `03-secret.png` | Secret `librarymgmt/backend` |
| `04-beanstalk-health.png` | Môi trường Beanstalk, Health Ok |
| `05-env-variables.png` | Environment properties |
| `06-ec2-iam-role.png` | EC2 Running, role `LabInstanceProfile` |
| `07-api-health.png` | `/health` kết nối database thành công |
| `08-api-books.png` | Kết quả `/api/books` |
| `09-api-auth.png` | Đăng ký, đăng nhập, `/api/auth/me` |

## 4. Khó khăn và cách xử lý

- [Điền khó khăn thực tế bạn gặp, ví dụ lỗi kết nối RDS, lỗi đọc secret, cách xử lý]

## 5. Kế hoạch tuần 3

- Tích hợp với Frontend trên S3, cấu hình CORS theo domain S3.
- Thiết lập CloudWatch Alarm cho tỷ lệ lỗi Backend, gửi thông báo qua SNS.
- Chuẩn bị đưa cấu hình Beanstalk vào CloudFormation.
