# Giai đoạn 3 -- Triển khai Amazon RDS MySQL trên AWS

## 1. Mục tiêu

Triển khai cơ sở dữ liệu MySQL trên Amazon RDS cho hệ thống **Online
Library Management System**, sử dụng VPC và các Private Subnet đã được
tạo ở tuần 1. RDS được cấu hình để không public ra Internet; Backend sẽ
kết nối thông qua mạng VPC và Security Group.

## 2. Tài nguyên AWS đã triển khai

  -------------------------------------------------------------------------------------------------
  Thành phần                          Giá trị
  ----------------------------------- -------------------------------------------------------------
  AWS Region                          `us-east-1` (US East -- N. Virginia)

  VPC                                 `library-vpc`

  DB Subnet Group                     `online-library-db-subnet-group`

  Private Subnets                     `library-subnet-private1-us-east-1a`,
                                      `library-subnet-private2-us-east-1b`

  DB instance identifier              `library-database`

  Database engine                     MySQL

  Database name                       `library_db`

  Port                                `3306`

  RDS Endpoint                        `library-database.cbbowq0bmv7w.us-east-1.rds.amazonaws.com`

  Secrets Manager secret              `online-library/rds/mysql`
  -------------------------------------------------------------------------------------------------

> **Lưu ý bảo mật:** Không đưa mật khẩu, giá trị đầy đủ của Secret hoặc
> thông tin đăng nhập nhạy cảm vào README/GitHub. Secret được lưu trong
> AWS Secrets Manager. Backend cần được cấp quyền IAM phù hợp để đọc
> Secret khi triển khai.

## 3. Các bước thực hiện

### 3.1. Tạo DB Subnet Group

Tạo DB Subnet Group `online-library-db-subnet-group`, liên kết với
`library-vpc` và chọn hai Private Subnet thuộc hai Availability Zone
`us-east-1a` và `us-east-1b`.

### 3.2. Tạo Amazon RDS MySQL

Tạo RDS instance `library-database` sử dụng MySQL và database ban đầu
`library_db`. RDS được đặt trong VPC của dự án, sử dụng DB Subnet Group
đã tạo và cấu hình không public access. Security Group gắn với RDS được
kiểm tra để chỉ cho phép nguồn Backend phù hợp truy cập MySQL qua TCP
port `3306`.

**Hình 1 -- RDS MySQL ở trạng thái Available**

![Hình 1 -- RDS Available](../evidence/w2/cau_hinh-aws/2026-12-17-RDS_Available.png)

### 3.3. Kiểm tra thông tin kết nối

Tại tab **Connectivity & security**, kiểm tra Endpoint, Port, VPC và
Security Group được gắn với RDS. Endpoint được sử dụng làm địa chỉ máy
chủ Database trong cấu hình Backend.

**Hình 2 -- Cấu hình RDS**

![Hình 3 -- RDS Configuration](../evidence/w2/cau_hinh-aws/2026-12-17-Configuration.png)

**Hình 3 -- Thông tin kết nối RDS**

![Hình 3 -- RDS Connectivity](../evidence/w2/cau_hinh-aws/2026-12-17-RDS_Connectivity.png)

### 3.4. Lưu thông tin đăng nhập bằng AWS Secrets Manager

Do thông tin đăng nhập Master được tự quản lý khi tạo RDS, một Secret
được tạo thủ công trong AWS Secrets Manager với tên
`online-library/rds/mysql`. Secret lưu các trường cấu hình kết nối cần
thiết như engine, username, password, host, port, dbname và
dbInstanceIdentifier.

**Hình 4 -- Secret lưu thông tin kết nối RDS**

![Hình 4 -- AWS Secrets Manager](../evidence/w2/cau_hinh-aws/2026-12-17-Secrets_Manager.png)

> Khi chụp hoặc chia sẻ minh chứng, cần che giá trị password và không
> công khai nội dung Secret. Không commit mật khẩu hoặc Secret value vào
> Git.

## 4. Thông tin bàn giao cho Backend

  -------------------------------------------------------------------------------------------------
  Nội dung                            Thông tin bàn giao
  ----------------------------------- -------------------------------------------------------------
  Endpoint                            `library-database.cbbowq0bmv7w.us-east-1.rds.amazonaws.com`

  Port                                `3306`

  Database name                       `library_db`

  AWS Region                          `us-east-1`

  Secret name                         `online-library/rds/mysql`

  DB Subnet Group                     `online-library-db-subnet-group`

  Security Group                      Security Group đang gắn với RDS trong tab Connectivity &
                                      security
  -------------------------------------------------------------------------------------------------

Backend cần được cấp IAM permission `secretsmanager:GetSecretValue` đối
với đúng Secret. Security Group của RDS cần có inbound rule TCP `3306`
với source là Security Group của Backend. Không mở port `3306` cho
`0.0.0.0/0`.

## 5. Trạng thái và phạm vi hoàn thành

-   [x] Tạo DB Subnet Group từ hai Private Subnet.
-   [x] Tạo RDS MySQL.
-   [x] Lấy Endpoint và Port của RDS.
-   [x] Kiểm tra Security Group gắn với RDS.
-   [x] Tạo Secret thủ công trong AWS Secrets Manager.
-   [ ] Xác nhận đủ các key trong Secret mà không tiết lộ password.
-   [ ] Cấp và kiểm tra quyền IAM cho Backend đọc Secret.
-   [ ] Kiểm thử kết nối từ Backend đến RDS và truy vấn dữ liệu.

**Phạm vi bàn giao:** Giai đoạn này hoàn thành phần triển khai RDS và
lưu trữ thông tin kết nối. Việc cấu hình IAM cho Backend, kết nối ứng
dụng, import schema/seed và kiểm thử API được phối hợp thực hiện ở giai
đoạn tiếp theo.

