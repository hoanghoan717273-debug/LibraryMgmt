# BÁO CÁO TIẾN ĐỘ TUẦN 2 — ONLINE LIBRARY MANAGEMENT SYSTEM

## Phân công công việc Tuần 2

### Người 1: Hoàng Trọng Hoàn (24110214) — Phụ trách Database và AWS Security

| STT | Công việc | Kết quả cần đạt | Giờ dự kiến |
| :---: | :--- | :--- | :---: |
| 1 | Tạo DB Subnet Group từ 2 private subnet đã tạo ở tuần 1 | DB Subnet Group hoạt động trên 2 AZ | 1 |
| 2 | Tạo Amazon RDS MySQL trong VPC, sử dụng `library-rds-sg` | RDS tạo thành công, không public access | 1.5 |
| 3 | Cấu hình Multi-AZ cho RDS nếu tài nguyên Lab hỗ trợ | Có khả năng dự phòng giữa các AZ | 1 |
| 4 | Thiết kế và triển khai Database Schema MySQL | Có đầy đủ bảng, khóa chính, khóa ngoại và quan hệ | 2 |
| 5 | Khởi tạo dữ liệu mẫu cho hệ thống thư viện | Database có dữ liệu để kiểm thử | 1 |
| 6 | Cấu hình AWS Secrets Manager lưu thông tin đăng nhập RDS | Backend có thể lấy thông tin kết nối an toàn | 1 |
| 7 | Kiểm tra kết nối RDS, quyền truy cập và ghi nhận screenshot | Xác nhận database hoạt động | 1 |
| 8 | Cập nhật báo cáo, Git commit và phối hợp tích hợp | Có commit riêng theo từng hạng mục | 1 |
| **Tổng** | | | **9.5 giờ** |

**Sản phẩm bàn giao:**
- RDS MySQL đã triển khai trên AWS.
- Database Schema hoàn chỉnh.
- Dữ liệu mẫu.
- Secrets Manager lưu thông tin kết nối.
- Screenshot cấu hình RDS, Multi-AZ, Database và kết quả kiểm tra kết nối.

---

### Người 2: Nguyễn Đình A Lâm (24110268) — Phụ trách Backend và Elastic Beanstalk

| STT | Công việc | Kết quả cần đạt | Giờ dự kiến |
| :---: | :--- | :--- | :---: |
| 1 | Kiểm tra mã nguồn Backend trong GitHub, xác định cấu trúc và công nghệ sử dụng | Backend sẵn sàng triển khai | 1 |
| 2 | Cấu hình Backend để kết nối RDS MySQL | Backend có thể giao tiếp với Database | 1.5 |
| 3 | Cấu hình AWS Elastic Beanstalk và môi trường triển khai | Tạo thành công môi trường Backend | 1.5 |
| 4 | Cấu hình IAM Instance Profile sử dụng `LabInstanceProfile` có sẵn | EC2 trong Beanstalk sử dụng đúng quyền được cấp | 1 |
| 5 | Cấu hình Environment Variables và Secrets Manager cho Backend | Backend lấy được thông tin kết nối an toàn | 1 |
| 6 | Triển khai Backend lên Elastic Beanstalk | Backend chạy thành công trên AWS | 1.5 |
| 7 | Kiểm tra các API cơ bản và xử lý lỗi triển khai | API phản hồi đúng, có thể truy cập từ bên ngoài | 1 |
| 8 | Cập nhật báo cáo, Git commit và phối hợp tích hợp | Có commit riêng theo từng hạng mục | 1 |
| **Tổng** | | | **9.5 giờ** |

**Sản phẩm bàn giao:**
- Backend được triển khai thành công trên Elastic Beanstalk.
- Cấu hình kết nối RDS MySQL.
- Cấu hình sử dụng Secrets Manager và `LabInstanceProfile`.
- Các API cơ bản hoạt động.
- Screenshot môi trường Elastic Beanstalk, trạng thái EC2 và kết quả kiểm thử API.
## 1. Tổng quan công việc Tuần 2

Trong Tuần 2, nhóm đã hoàn thành ba hạng mục cốt lõi để đưa hệ thống **Online Library Management System (`LibraryMgmt`)** vào vận hành thực tế trên nền tảng AWS:
1. **Hạ tầng Cơ sở dữ liệu (Amazon RDS MySQL):** Khởi tạo DB Subnet Group, triển khai RDS MySQL trong Private Subnet và lưu trữ thông tin xác thực an toàn bằng AWS Secrets Manager.
2. **Thiết kế & Khởi tạo Cơ sở dữ liệu (`library_management`):** Xây dựng lược đồ quan hệ 8 bảng, ràng buộc toàn vẹn qua Trigger, nạp dữ liệu mẫu và kiểm thử truy vấn.
3. **Triển khai Backend & Elastic Beanstalk:** Đóng gói, cấu hình biến môi trường/IAM Role, triển khai ứng dụng Node.js/Express lên Elastic Beanstalk và kiểm thử API kết nối thực tế tới RDS.

---

## 2. Triển khai Amazon RDS MySQL trên AWS

### 2.1. Mục tiêu
Triển khai cơ sở dữ liệu MySQL trên Amazon RDS cho hệ thống **Online Library Management System**, sử dụng VPC và các Private Subnet đã được tạo ở tuần 1. RDS được cấu hình để không public ra Internet; Backend sẽ kết nối thông qua mạng VPC và Security Group.

### 2.2. Tài nguyên AWS đã triển khai

| Thành phần | Giá trị |
| :--- | :--- |
| AWS Region | `us-east-1` (US East -- N. Virginia) |
| VPC | `library-vpc` |
| DB Subnet Group | `online-library-db-subnet-group` |
| Private Subnets | `library-subnet-private1-us-east-1a`, `library-subnet-private2-us-east-1b` |
| DB instance identifier | `library-database` |
| Database engine | MySQL |
| Database name | `library_db` |
| Port | `3306` |
| RDS Endpoint | `library-database.cbbowq0bmv7w.us-east-1.rds.amazonaws.com` |
| Secrets Manager secret | `online-library/rds/mysql` |

> **Lưu ý bảo mật:** Không đưa mật khẩu, giá trị đầy đủ của Secret hoặc thông tin đăng nhập nhạy cảm vào README/GitHub. Secret được lưu trong AWS Secrets Manager. Backend cần được cấp quyền IAM phù hợp để đọc Secret khi triển khai.

### 2.3. Các bước thực hiện

#### Tạo DB Subnet Group
Tạo DB Subnet Group `online-library-db-subnet-group`, liên kết với `library-vpc` và chọn hai Private Subnet thuộc hai Availability Zone `us-east-1a` và `us-east-1b`.

#### Tạo Amazon RDS MySQL
Tạo RDS instance `library-database` sử dụng MySQL và database ban đầu `library_db`. RDS được đặt trong VPC của dự án, sử dụng DB Subnet Group đã tạo và cấu hình không public access. Security Group gắn với RDS được kiểm tra để chỉ cho phép nguồn Backend phù hợp truy cập MySQL qua TCP port `3306`.

| Minh chứng | Nội dung xác nhận | Ảnh |
| :--- | :--- | :--- |
| Hình 1 -- RDS Available | Xác nhận RDS MySQL ở trạng thái `Available`. | ![Hình 1 -- RDS Available](/evidence/w2/cau_hinh_aws/2026-12-17-RDS_Available.png) |

#### Kiểm tra thông tin kết nối
Tại tab **Connectivity & security**, kiểm tra Endpoint, Port, VPC và Security Group được gắn với RDS. Endpoint được sử dụng làm địa chỉ máy chủ Database trong cấu hình Backend.

| Minh chứng | Nội dung xác nhận | Ảnh |
| :--- | :--- | :--- |
| Hình 2 -- RDS Configuration | Xác nhận thông số cấu hình của RDS instance. | ![Hình 2 -- RDS Configuration](/evidence/w2/cau_hinh_aws/2026-12-17-Configuration.png) |
| Hình 3 -- RDS Connectivity | Xác nhận Endpoint, Port, VPC và Security Group của RDS. | ![Hình 3 -- RDS Connectivity](/evidence/w2/cau_hinh_aws/2026-12-17-RDS_Connectivity.png) |

#### Lưu thông tin đăng nhập bằng AWS Secrets Manager
Do thông tin đăng nhập Master được tự quản lý khi tạo RDS, một Secret được tạo thủ công trong AWS Secrets Manager với tên `online-library/rds/mysql`. Secret lưu các trường cấu hình kết nối cần thiết như `engine`, `username`, `password`, `host`, `port`, `dbname` và `dbInstanceIdentifier`.

| Minh chứng | Nội dung xác nhận | Ảnh |
| :--- | :--- | :--- |
| Hình 4 -- AWS Secrets Manager | Xác nhận Secret lưu thông tin kết nối RDS đã được tạo. | ![Hình 4 -- AWS Secrets Manager](/evidence/w2/cau_hinh_aws/2026-12-17-Secrets_Manager.png) |

> Khi chụp hoặc chia sẻ minh chứng, cần che giá trị password và không công khai nội dung Secret. Không commit mật khẩu hoặc Secret value vào Git.

### 2.4. Thông tin bàn giao cho Backend

| Nội dung | Thông tin bàn giao |
| :--- | :--- |
| Endpoint | `library-database.cbbowq0bmv7w.us-east-1.rds.amazonaws.com` |
| Port | `3306` |
| Database name | `library_db` |
| AWS Region | `us-east-1` |
| Secret name | `online-library/rds/mysql` |
| DB Subnet Group | `online-library-db-subnet-group` |
| Security Group | Security Group đang gắn với RDS trong tab Connectivity & security |

---

## 3. Thiết kế & Khởi tạo Cơ sở dữ liệu (`library_management`)

### 3.1. Cấu trúc thư mục `database/`

| Tên file | Mục đích |
| :--- | :--- |
| `schema.sql` | Khởi tạo database `library_management` (InnoDB, UTF-8) và định nghĩa 8 bảng cốt lõi cùng khóa chính, khóa ngoại, khóa duy nhất và chỉ mục. |
| `constraints.sql` | Cài đặt các Trigger kiểm tra điều kiện nghiệp vụ và tự động đồng bộ trạng thái bản sao sách khi phát sinh giao dịch mượn/trả. |
| `seed.sql` | Dọn dẹp dữ liệu cũ (tương thích Safe Update Mode), đặt lại `AUTO_INCREMENT` và nạp dữ liệu mẫu (người dùng, tác giả, thể loại, đầu sách, bản sao vật lý và giao dịch mượn). |
| `verify.sql` | Tập hợp các câu lệnh `SHOW TABLES` và `SELECT ... JOIN` để kiểm tra cấu trúc bảng, liên kết tác giả và thống kê tình trạng mượn/trả sau khi nạp dữ liệu. |

### 3.2. Thiết kế lược đồ cơ sở dữ liệu (8 bảng)

#### Nhóm thực thể chính
1. **`users`**: Lưu thông tin tài khoản hệ thống (`id`, `username`, `email`, `password_hash`, `full_name`, `phone`, `role`, `account_status`, `created_at`, `updated_at`).
   - Vai trò (`role`): `MEMBER`, `LIBRARIAN`, `ADMIN`.
   - Trạng thái (`account_status`): `ACTIVE`, `INACTIVE`, `SUSPENDED`.
2. **`authors`**: Danh mục tác giả (`id`, `author_name`, `biography`, `created_at`).
3. **`categories`**: Danh mục thể loại sách (`id`, `category_name`, `description`, `created_at`).
4. **`books`**: Thông tin chung của từng đầu sách (`id`, `title`, `isbn`, `publisher`, `publication_year`, `language`, `description`, `cover_url`, `created_at`, `updated_at`).
5. **`book_copies`**: Quản lý từng bản sao vật lý của mỗi đầu sách (`id`, `book_id`, `barcode`, `status`, `acquired_at`, `created_at`, `updated_at`).
   - Trạng thái bản sao (`status`): `AVAILABLE`, `BORROWED`, `LOST`, `MAINTENANCE`.
6. **`borrow_records`**: Lưu lịch sử và trạng thái các lượt mượn/trả (`id`, `user_id`, `copy_id`, `borrow_date`, `due_date`, `return_date`, `status`, `created_at`, `updated_at`).
   - Trạng thái phiếu mượn (`status`): `BORROWED`, `RETURNED`, `LOST`.

#### Nhóm bảng quan hệ nhiều-nhiều (N-N)
7. **`book_authors`**: Liên kết đầu sách với tác giả (`book_id`, `author_id` — khóa chính kép).
8. **`book_categories`**: Liên kết đầu sách với thể loại (`book_id`, `category_id` — khóa chính kép).

### 3.3. Các ràng buộc toàn vẹn & nghiệp vụ

#### Ràng buộc mức cấu trúc bảng
- **Khóa chính (`PRIMARY KEY`) & Định danh duy nhất (`UNIQUE`):** Chống trùng lặp `username`, `email`, `isbn`, `barcode`, tên tác giả và tên thể loại; ngăn gán trùng tác giả/thể loại vào cùng một đầu sách bằng khóa chính kép.
- **Toàn vẹn tham chiếu (`FOREIGN KEY`):**
  - `ON DELETE RESTRICT` trên `users`, `book_copies`, `authors`, `categories` khi đã có dữ liệu liên kết để bảo toàn lịch sử giao dịch.
  - `ON DELETE CASCADE` trên bảng nối `book_authors`, `book_categories` khi xóa đầu sách.
  - `ON UPDATE CASCADE` trên các khóa ngoại để đồng bộ khi khóa chính thay đổi.

#### Ràng buộc nghiệp vụ qua Trigger (`constraints.sql`)
- **Kiểm tra thời gian mượn/trả:** Hạn trả (`due_date`) bắt buộc lớn hơn thời điểm mượn (`borrow_date`); ngày trả (`return_date`) không được sớm hơn `borrow_date`.
- **Kiểm tra tính nhất quán của `return_date`:** Bắt buộc có `return_date` khi phiếu ở trạng thái `RETURNED`; bắt buộc để `NULL` khi phiếu ở trạng thái `BORROWED` hoặc `LOST`.
- **Điều kiện tạo phiếu mượn (`BEFORE INSERT`):**
  - Tài khoản người mượn phải có `account_status = 'ACTIVE'`.
  - Bản sao vật lý phải tồn tại, có `status = 'AVAILABLE'` và chưa có phiếu nào khác đang `BORROWED`.
  - Tự động chuyển `book_copies.status` sang `'BORROWED'` khi phiếu mượn được tạo.
- **Đồng bộ trạng thái khi cập nhật phiếu (`BEFORE UPDATE`):**
  - Chuyển phiếu sang `RETURNED` -> tự động gán `return_date` (nếu chưa truyền) và đưa bản sao về `'AVAILABLE'`.
  - Chuyển phiếu sang `LOST` -> cập nhật trạng thái bản sao thành `'LOST'`.

### 3.4. Hướng dẫn cài đặt và chạy script
Thực hiện chạy các file SQL trong **MySQL Workbench** hoặc MySQL CLI theo đúng thứ tự:
1. Chạy `schema.sql` để tạo cấu trúc bảng.
2. Chạy `constraints.sql` để gắn trigger ràng buộc nghiệp vụ.
3. Chạy `seed.sql` để nạp dữ liệu mẫu *(lưu ý: nếu đã bật trigger tự động chuyển trạng thái bản sao sang `BORROWED` khi thêm phiếu mượn, không chạy lệnh `UPDATE book_copies SET status = 'BORROWED'` trước khi `INSERT INTO borrow_records`)*.
4. Chạy `verify.sql` để đối chiếu số lượng bản ghi, danh sách tác giả theo sách, số bản sao khả dụng và phiếu mượn đang hoạt động.

### 3.5. Minh chứng kiểm thử cơ sở dữ liệu
Các ảnh minh chứng dưới đây xác nhận cấu trúc bảng và dữ liệu mẫu sau khi chạy các script SQL cho `library_management` trên nhánh `feature/hoan`:

| Minh chứng | Nội dung xác nhận | Ảnh |
| :--- | :--- | :--- |
| Hình 5 -- Danh sách bảng | Xác nhận các bảng trong `library_management` đã được tạo đầy đủ. | ![Database Tables](/evidence/w2/database/2026-12-17-database-tables.png) |
| Hình 6 -- Dữ liệu đầu sách (`books`) | Xác nhận các bản ghi sách mẫu đã được nạp đúng thông tin. | ![Books Records](/evidence/w2/database/2026-12-17-books-records.png) |
| Hình 7 -- Bản sao sách (`book_copies`) | Xác nhận các bản sao vật lý (`LIB-0001` ... `LIB-0010`) và trạng thái tương ứng. | ![Book Copies](/evidence/w2/database/2026-12-17-book-copies.png) |
| Hình 8 -- Liên kết sách - tác giả (`book_authors`) | Xác nhận quan hệ nhiều-nhiều giữa đầu sách và tác giả hoạt động chính xác. | ![Books Authors](/evidence/w2/database/2026-12-17-books-authors.png) |

---

## 4. Triển khai Backend & Elastic Beanstalk

**Người thực hiện:** Nguyễn Đình A Lâm (24110268) — Phụ trách Backend và Elastic Beanstalk

### 4.1. Worklog

| STT | Công việc | Kết quả | Giờ |
| :---: | :--- | :--- | :---: |
| 1 | Kiểm tra mã nguồn Backend trên GitHub, xác định cấu trúc và công nghệ | Backend sẵn sàng triển khai | 1.0 |
| 2 | Cấu hình Backend kết nối RDS MySQL | Backend giao tiếp được với Database | 1.5 |
| 3 | Cấu hình Elastic Beanstalk và môi trường triển khai | Tạo thành công môi trường Backend | 1.5 |
| 4 | Cấu hình IAM Instance Profile `LabInstanceProfile` | EC2 dùng đúng quyền được cấp | 1.0 |
| 5 | Cấu hình Environment properties và Secrets Manager | Backend lấy thông tin kết nối an toàn | 1.0 |
| 6 | Triển khai Backend lên Elastic Beanstalk | Backend chạy thành công trên AWS | 1.5 |
| 7 | Kiểm tra API cơ bản và xử lý lỗi triển khai | API phản hồi đúng, truy cập được từ bên ngoài | 1.0 |
| 8 | Cập nhật báo cáo, Git commit, phối hợp tích hợp | Có commit riêng theo từng hạng mục | 1.0 |

**Tổng thời gian:** 9.5 giờ

### 4.2. Chi tiết công việc đã thực hiện

- **Kiểm tra mã nguồn:** Backend viết bằng Node.js 20+ và Express, dùng `mysql2` kết nối MySQL, JWT và `bcryptjs` để xác thực, `helmet`, `cors`, `express-rate-limit` để bảo mật. Các nhóm API gồm `/health`, `/api/auth`, `/api/books`, `/api/authors`, `/api/categories`, `/api/book-copies`, `/api/borrow-records`, `/api/users`.
- **Kết nối RDS:** Backend đọc thông tin kết nối từ biến môi trường. Security Group của RDS mở cổng `3306` chỉ cho Security Group của EC2 Beanstalk, không mở ra Internet (`0.0.0.0/0`).
- **Môi trường Elastic Beanstalk:** Tạo môi trường Web server, nền tảng Node.js trên Amazon Linux 2023, preset Single instance, cùng VPC với RDS, bật Public IP. Mã nguồn đóng gói thành file zip, không kèm `node_modules` và `.env`.
- **IAM:** Dùng `LabRole` làm service role và `LabInstanceProfile` làm instance profile có sẵn, không tạo IAM mới. Instance EC2 ở trạng thái Running với đúng role.
- **Environment properties và Secrets Manager:** Secret `librarymgmt/backend` chứa `username`, `password`, `host`, `port`, `dbname`, `jwt_secret`. Environment properties chỉ gồm `NODE_ENV=production`, `AWS_REGION=us-east-1`, `DB_SECRET_ID=librarymgmt/backend`. Mật khẩu và khóa JWT không nằm trong mã nguồn hay cấu hình môi trường. Khi khởi động, Backend gọi Secrets Manager bằng quyền của `LabInstanceProfile`.
- **Triển khai:** Tải file zip lên làm phiên bản `v1`, mở cổng `3306` cho Security Group của Beanstalk, khởi động lại app server. Môi trường đạt trạng thái **Health Ok**.
- **Kiểm thử API:** Kiểm thử từ bên ngoài qua domain Beanstalk: `/health` báo `database: connected`, `/api/books` trả danh sách sách, đăng ký, đăng nhập và `/api/auth/me` hoạt động đúng.

### 4.3. Minh chứng Backend & Elastic Beanstalk

| Minh chứng | Nội dung xác nhận | Ảnh |
| :--- | :--- | :--- |
| Hình 9 -- Git commit | Các commit Backend, working tree clean. | ![Git commit](/evidence/w2/backend/01-git-commit.png) |
| Hình 10 -- RDS Security Group | Rule cổng `3306` của RDS chỉ mở cho Beanstalk. | ![RDS Security Group](/evidence/w2/backend/02-rds-security-group.png) |
| Hình 11 -- Secret | Secret `librarymgmt/backend` trong Secrets Manager. | ![Secret](/evidence/w2/backend/03-secret.png) |
| Hình 12 -- Beanstalk Health | Môi trường Beanstalk đạt trạng thái Health Ok. | ![Beanstalk Health](/evidence/w2/backend/04-beanstalk-health.png) |
| Hình 13 -- Environment variables | Environment properties cấu hình trên Beanstalk. | ![Environment variables](/evidence/w2/backend/05-env-variables.png) |
| Hình 14 -- EC2 IAM Role | EC2 Running, gắn đúng role `LabInstanceProfile`. | ![EC2 IAM Role](/evidence/w2/backend/06-ec2-iam-role.png) |
| Hình 15 -- API Health | `/health` kết nối database thành công. | ![API Health](/evidence/w2/backend/07-test-api-health.png) |

### 4.4. Khó khăn và cách xử lý
- [Điền khó khăn thực tế bạn gặp, ví dụ lỗi kết nối RDS, lỗi đọc secret, cách xử lý]

---

## 5. Trạng thái hoàn thành & Kế hoạch Tuần 3

### 5.1. Trạng thái hạng mục Tuần 2
- [x] Tạo DB Subnet Group từ hai Private Subnet.
- [x] Tạo Amazon RDS MySQL (`library-database`) và lấy Endpoint/Port.
- [x] Cấu hình Security Group của RDS chỉ cho phép truy cập nội bộ từ Backend qua cổng `3306`.
- [x] Thiết kế schema 8 bảng, trigger nghiệp vụ, seed dữ liệu mẫu và kiểm thử SQL (`library_management`).
- [x] Lưu trữ thông tin kết nối an toàn trên AWS Secrets Manager.
- [x] Triển khai Backend lên Elastic Beanstalk (Health Ok) và kiểm thử các API cơ bản (`/health`, `/api/books`, `/api/auth`).

### 5.2. Kế hoạch Tuần 3
- **Integration (Tích hợp):** Đồng bộ tên Database/Secret giữa RDS và Backend (`library_db`/`online-library/rds/mysql` vs `library_management`/`librarymgmt/backend`), tích hợp Frontend (S3) với Backend (Elastic Beanstalk), cấu hình CORS theo domain S3 và kiểm thử end-to-end luồng đăng nhập, xem sách, mượn/trả (xác nhận Trigger cập nhật trạng thái tự động).
- **Security (Bảo mật):** Rà soát Security Group của RDS (chỉ mở cổng `3306` cho SG của Beanstalk, không public), kiểm tra repo không lộ secret/mật khẩu, dùng `LabInstanceProfile` để đọc Secrets Manager và kiểm thử phân quyền JWT (`401`/`403`) cùng `helmet`/`express-rate-limit`.
- **Monitoring (CloudWatch & SNS):** Bật CloudWatch Logs cho Elastic Beanstalk, tạo Dashboard theo dõi tài nguyên EC2/RDS (`CPUUtilization`, `5xx`, `DatabaseConnections`, `FreeStorageSpace`) và thiết lập CloudWatch Alarm gửi cảnh báo qua SNS khi tỷ lệ lỗi Backend hoặc tải CPU vượt ngưỡng.
- **Automation / IaC (CloudFormation):** Đóng gói cấu hình hạ tầng chính (Elastic Beanstalk, Security Group, CloudWatch Alarm, SNS) thành template CloudFormation (`template.yaml`), lưu trong thư mục `infra/` trên GitHub (không hardcode mật khẩu) và chạy kiểm thử validate/deploy.
