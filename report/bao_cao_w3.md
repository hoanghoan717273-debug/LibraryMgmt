# BÁO CÁO TIẾN ĐỘ TUẦN 3 — ONLINE LIBRARY MANAGEMENT SYSTEM

## Phân công công việc Tuần 3

### Người 1: Hoàng Trọng Hoàn (24110214) — Phụ trách Database & AWS Security

| STT | Công việc | Kết quả cần đạt | Giờ dự kiến |
| :---: | :--- | :--- | :---: |
| 1 | Rà soát Security Group, RDS và Multi-AZ | RDS không public, kiểm tra cấu hình mạng và HA | 1.5 |
| 2 | Kiểm tra Secrets Manager và quyền truy cập | Thông tin kết nối được bảo vệ | 1 |
| 3 | Kiểm tra Database và Trigger | Xác nhận trigger mượn/trả hoạt động chính xác | 1 |
| 4 | Cấu hình CloudWatch Dashboard | Theo dõi CPU, 5xx, Connections, FreeStorageSpace | 2 |
| 5 | Tạo CloudWatch Alarm và SNS | Có cảnh báo RDS và nhận Email | 2 |
| 6 | Xây dựng `infra/template.yaml` | Khai báo các tài nguyên AWS chính | 1 |
| 7 | Validate và kiểm thử CloudFormation Deploy | Template hợp lệ, có kết quả kiểm thử | 1 |
| **Tổng** | | | **9.5 giờ** |

**Sản phẩm bàn giao:**
- Báo cáo rà soát Security Group (`library-rds-sg`), RDS (không public), Multi-AZ và Secrets Manager.
- CloudWatch Dashboard theo dõi các chỉ số tài nguyên EC2/RDS (`CPUUtilization`, `5xx`, `DatabaseConnections`, `FreeStorageSpace`).
- CloudWatch Alarm và Amazon SNS đã cấu hình gửi cảnh báo qua Email.
- Template CloudFormation `infra/template.yaml` đã được kiểm tra tính hợp lệ (validate) và kiểm thử triển khai (deploy).
- Screenshot minh chứng đầy đủ các cấu hình và kết quả kiểm thử.

---

### Người 2: Nguyễn Đình A Lâm (24110268) — Phụ trách Backend & Elastic Beanstalk

| STT | Công việc | Kết quả cần đạt | Giờ dự kiến |
| :---: | :--- | :--- | :---: |
| 1 | Tích hợp Frontend S3 với Backend, cấu hình CORS | Frontend gọi API thành công | 2 |
| 2 | Kiểm thử End-to-End | Đăng nhập, xem sách, mượn/trả thành công | 2 |
| 3 | Kiểm tra JWT, Helmet và `express-rate-limit` | Đạt yêu cầu bảo mật Backend | 1.5 |
| 4 | Kiểm tra Repository không lộ Secret | Không có thông tin nhạy cảm trên GitHub | 1 |
| 5 | Bật CloudWatch Logs cho Elastic Beanstalk | Backend Logs được ghi nhận | 1 |
| 6 | Cấu hình Backend Error Rate Metric | Có metric theo dõi HTTP 5xx | 1 |
| 7 | Phối hợp kiểm thử SNS Alarm | Xác nhận cảnh báo Backend được gửi Email | 0.5 |
| 8 | Phối hợp kiểm thử CloudFormation | Backend tương thích với hạ tầng triển khai | 0.5 |
| **Tổng** | | | **9.5 giờ** |

**Sản phẩm bàn giao:**
- Giao diện Frontend (S3) tích hợp hoàn chỉnh với Backend (Elastic Beanstalk) thông qua CORS.
- Kết quả kiểm thử End-to-End các luồng nghiệp vụ cốt lõi (Đăng nhập, Xem sách, Mượn/Trả sách).
- Kết quả kiểm thử bảo mật Backend (JWT `401`/`403`, `helmet`, `express-rate-limit`) và xác nhận GitHub repository sạch secret.
- CloudWatch Logs cho Elastic Beanstalk và Metric theo dõi lỗi HTTP 5xx.
- Screenshot minh chứng đầy đủ các bước tích hợp, kiểm thử và giám sát.

---

## 1. Tổng quan công việc Tuần 3

Trong Tuần 3, nhóm đã hoàn thành các hạng mục tích hợp, bảo mật, giám sát/cảnh báo và đóng gói hạ tầng dạng mã nguồn (IaC) để hoàn thiện hệ thống **Online Library Management System (`LibraryMgmt`)** trên AWS:
1. **Bảo mật, Giám sát & Hạ tầng dạng mã (Database & AWS Security):** Rà soát Security Group, RDS, Multi-AZ và Secrets Manager; thiết lập CloudWatch Dashboard theo dõi tài nguyên; cấu hình CloudWatch Alarm gửi thông báo qua Amazon SNS; xây dựng và kiểm thử template CloudFormation (`infra/template.yaml`).
2. **Tích hợp Frontend–Backend, Kiểm thử E2E & CloudWatch Logs (Backend & Elastic Beanstalk):** Triển khai và kết nối Frontend S3 với Backend qua CORS; kiểm thử toàn trình (End-to-End) các chức năng đăng nhập, xem sách, mượn/trả; rà soát bảo mật Backend (`JWT`, `helmet`, `express-rate-limit`); bật CloudWatch Logs và theo dõi metric lỗi HTTP 5xx.

---

## 2. Bảo mật, Giám sát & Hạ tầng dạng mã (IaC)

**Người thực hiện:** Hoàng Trọng Hoàn (24110214) — Phụ trách Database & AWS Security

### 2.1. Mục tiêu
Đảm bảo hạ tầng cơ sở dữ liệu Amazon RDS MySQL tuân thủ các nguyên tắc bảo mật (không public ra Internet, chỉ cho phép kết nối nội bộ từ Backend, bảo vệ thông tin đăng nhập bằng Secrets Manager), thiết lập hệ thống giám sát/cảnh báo tự động bằng CloudWatch + SNS và đóng gói cấu hình hạ tầng chính vào file CloudFormation `infra/template.yaml`.

### 2.2. Tài nguyên AWS liên quan

| Thành phần | Giá trị / Vai trò |
| :--- | :--- |
| AWS Region | `us-east-1` (US East -- N. Virginia) |
| VPC | `library-vpc` |
| RDS Instance | `library-database` (MySQL, port `3306`, không public access) |
| Security Group (RDS) | `library-rds-sg` (chỉ mở cổng `3306` cho SG của Elastic Beanstalk) |
| Secrets Manager | Lưu thông tin kết nối RDS an toàn (`online-library/rds/mysql` / `librarymgmt/backend`) |
| Giám sát | Amazon CloudWatch Dashboard & CloudWatch Alarms |
| Cảnh báo | Amazon SNS Topic & Subscription qua Email |
| IaC Template | `infra/template.yaml` (AWS CloudFormation) |

> **Lưu ý bảo mật:** Tuyệt đối không đưa mật khẩu, giá trị đầy đủ của Secret hoặc khóa truy cập lên README/GitHub. Mọi minh chứng chụp màn hình đều cần che thông tin nhạy cảm trước khi lưu trữ.

### 2.3. Các bước thực hiện

#### Rà soát Security Group, RDS và Multi-AZ
Kiểm tra lại Inbound Rules trên `library-rds-sg` để xác nhận cổng `3306` chỉ mở cho Security Group của môi trường Elastic Beanstalk, không mở `0.0.0.0/0`. Đồng thời kiểm tra trạng thái RDS (`Publicly accessible = No`) và cấu hình dự phòng Multi-AZ (HA) giữa các Availability Zone.

| Minh chứng | Nội dung xác nhận | Ảnh |
| :--- | :--- | :--- |
| Hình 1 -- Security Group | Rà soát Inbound/Outbound Rules của Security Group gắn với RDS. | ![Hình 1 -- Security Group](/evidence/w3/hoan/H01_SecurityGroup.png) |
| Hình 2 -- RDS Configuration | Xác nhận trạng thái và cấu hình bảo mật của RDS (không public). | ![Hình 2 -- RDS Configuration](/evidence/w3/hoan/H02_RDS.png) |
| Hình 3 -- Multi-AZ | Kiểm tra cấu hình dự phòng Multi-AZ của RDS. | ![Hình 3 -- Multi-AZ](/evidence/w3/hoan/H03_MultiAZ.png) |

#### Kiểm tra Secrets Manager và quyền truy cập
Rà soát Secret trong AWS Secrets Manager đảm bảo Backend lấy được thông tin kết nối thông qua IAM Role (`LabInstanceProfile`) mà không cần lưu cứng mật khẩu trong mã nguồn.

| Minh chứng | Nội dung xác nhận | Ảnh |
| :--- | :--- | :--- |
| Hình 4 -- Secrets Manager | Kiểm tra Secret và quyền truy cập thông tin kết nối RDS. | ![Hình 4 -- Secrets Manager](/evidence/w3/hoan/H04_Secret.png) |

#### Cấu hình CloudWatch Dashboard, Alarm và Amazon SNS
Tạo CloudWatch Dashboard tập trung các chỉ số quan trọng gồm `CPUUtilization`, HTTP `5xx`, `DatabaseConnections` và `FreeStorageSpace`. Thiết lập các CloudWatch Alarm theo ngưỡng cảnh báo và liên kết với Amazon SNS Topic để tự động gửi thông báo qua Email khi hệ thống phát sinh sự cố hoặc quá tải.

| Minh chứng | Nội dung xác nhận | Ảnh |
| :--- | :--- | :--- |
| Hình 5 -- CloudWatch Dashboard | Dashboard theo dõi CPU, 5xx, DatabaseConnections và FreeStorageSpace. | ![Hình 5 -- CloudWatch Dashboard](/evidence/w3/hoan/H06_Dashboard.png) |
| Hình 6 -- CloudWatch Alarms | Danh sách các CloudWatch Alarm giám sát tài nguyên AWS. | ![Hình 6 -- CloudWatch Alarms](/evidence/w3/hoan/H07_Alarms.png) |
| Hình 7 -- Amazon SNS | Cấu hình SNS Topic & Subscription gửi cảnh báo qua Email. | ![Hình 7 -- SNS](/evidence/w3/hoan/H08_SNS.png.png) |

#### Xây dựng, Validate và kiểm thử triển khai CloudFormation
Đóng gói các tài nguyên AWS chính thành file template CloudFormation tại `infra/template.yaml` (không hardcode mật khẩu). Thực hiện kiểm tra cú pháp bằng lệnh validate và kiểm thử deploy lên AWS.

| Minh chứng | Nội dung xác nhận | Ảnh |
| :--- | :--- | :--- |
| Hình 8 -- CloudFormation Validate | Kết quả kiểm tra tính hợp lệ của file `infra/template.yaml`. | ![Hình 8 -- CloudFormation Validate](/evidence/w3/hoan/H10_CloudFormation_Validate.png) |
| Hình 9 -- CloudFormation Deploy | Kết quả kiểm thử triển khai hạ tầng bằng CloudFormation. | ![Hình 9 -- CloudFormation Deploy](/evidence/w3/hoan/H011_Check_Deploy_CloudFormation.png) |

### 2.4. Khó khăn và cách xử lý
- **Đối chiếu cấu hình Security Group và Multi-AZ:** Cần xác minh đúng Security Group nguồn của Elastic Beanstalk trước khi siết rule cổng `3306` để tránh làm gián đoạn kết nối RDS, đồng thời kiểm tra rõ trạng thái HA/Multi-AZ hiện tại của instance.
- **Thiết lập Alarm & SNS nhận Email:** Ở bước đầu cấu hình Subscription, email cảnh báo chưa được kích hoạt do chưa xác nhận liên kết; đã xác nhận subscription trên hộp thư và kiểm tra lại trạng thái Alarm.
- **Validate & Deploy CloudFormation (`infra/template.yaml`):** Một số tham số và tham chiếu tài nguyên bị báo lỗi khi kiểm tra lần đầu; đã chỉnh sửa lại khai báo trong template, chạy validate lại và xác nhận trạng thái deploy.

---

## 3. Tích hợp Frontend–Backend, Kiểm thử E2E & CloudWatch Logs

**Người thực hiện:** Nguyễn Đình A Lâm (24110268) — Phụ trách Backend & Elastic Beanstalk

### 3.1. Worklog

| STT | Công việc | Kết quả cần đạt | Giờ |
| :---: | :--- | :--- | :---: |
| 1 | Tích hợp Frontend S3 với Backend, cấu hình CORS | Frontend gọi API thành công | 2.0 |
| 2 | Kiểm thử End-to-End | Đăng nhập, xem sách, mượn/trả thành công | 2.0 |
| 3 | Kiểm tra JWT, Helmet và `express-rate-limit` | Đạt yêu cầu bảo mật Backend | 1.5 |
| 4 | Kiểm tra Repository không lộ Secret | Không có thông tin nhạy cảm trên GitHub | 1.0 |
| 5 | Bật CloudWatch Logs cho Elastic Beanstalk | Backend Logs được ghi nhận | 1.0 |
| 6 | Cấu hình Backend Error Rate Metric | Có metric theo dõi HTTP 5xx | 1.0 |
| 7 | Phối hợp kiểm thử SNS Alarm | Xác nhận cảnh báo Backend được gửi Email | 0.5 |
| 8 | Phối hợp kiểm thử CloudFormation | Backend tương thích với hạ tầng triển khai | 0.5 |

**Tổng thời gian:** 9.5 giờ

### 3.2. Chi tiết công việc đã thực hiện
- **Tích hợp Frontend S3 & CORS:** Kết nối giao diện Frontend được host trên Amazon S3 với API Backend chạy trên Elastic Beanstalk. Cấu hình CORS cho phép origin của S3 gọi các phương thức HTTP cần thiết mà không bị chặn bởi trình duyệt.
- **Kiểm thử End-to-End (E2E):** Kiểm thử toàn trình các luồng nghiệp vụ chính gồm:
  - Đăng nhập (`Login`) và nhận JWT token.
  - Xem danh sách sách (`View Books`).
  - Mượn sách (`Borrow Book`) và trả sách (`Return Book`), đồng thời xác nhận dữ liệu và trạng thái bản sao được cập nhật chính xác.
- **Kiểm tra bảo mật Backend & Repository:**
  - Xác minh các endpoint yêu cầu xác thực trả về `401 Unauthorized` khi thiếu hoặc sai JWT token.
  - Xác minh phân quyền theo vai trò trả về `403 Forbidden` khi tài khoản không đủ quyền.
  - Kiểm tra hoạt động của các middleware bảo mật `helmet` và `express-rate-limit`.
  - Rà soát toàn bộ GitHub repository đảm bảo không chứa `.env`, mật khẩu database hay JWT secret.
- **CloudWatch Logs & Metric HTTP 5xx:** Bật tính năng truyền log từ Elastic Beanstalk lên Amazon CloudWatch Logs để thuận tiện truy vết lỗi. Thiết lập metric theo dõi số lượng/tỷ lệ lỗi HTTP `5xx` của Backend làm dữ liệu đầu vào cho cảnh báo CloudWatch Alarm và SNS.

### 3.3. Minh chứng Backend, Integration & Monitoring

| Minh chứng | Nội dung xác nhận | Ảnh |
| :--- | :--- | :--- |
| Hình 10 -- Frontend S3 | Giao diện Frontend chạy trên Amazon S3. | ![Hình 10 -- Frontend S3](/evidence/w3/lam/L01_Frontend_S3.png) |
| Hình 11 -- Cấu hình CORS (a) | Cấu hình CORS phía Backend/Elastic Beanstalk. | ![Hình 11 -- CORS a](/evidence/w3/lam/L02a_CORS.png) |
| Hình 12 -- Kiểm thử CORS (b) | Kết quả kiểm tra gọi API cross-origin thành công. | ![Hình 12 -- CORS b](/evidence/w3/lam/L02b_CORS.png) |
| Hình 13 -- Đăng nhập (E2E) | Kiểm thử luồng đăng nhập thành công. | ![Hình 13 -- Login](/evidence/w3/lam/L03_Login.png) |
| Hình 14 -- Xem sách (E2E) | Kiểm thử API lấy danh sách sách. | ![Hình 14 -- View Books](/evidence/w3/lam/L04_ViewBooks.png) |
| Hình 15 -- Mượn sách (E2E) | Kiểm thử luồng tạo phiếu mượn sách. | ![Hình 15 -- Borrow Book](/evidence/w3/lam/L05_BorrowBook.png) |
| Hình 16 -- Trả sách (E2E) | Kiểm thử luồng trả sách và cập nhật trạng thái. | ![Hình 16 -- Return Book](/evidence/w3/lam/L06_ReturnBook.png) |
| Hình 17 -- Kiểm thử JWT 401 | API từ chối yêu cầu thiếu/sai token với mã `401`. | ![Hình 17 -- JWT 401](/evidence/w3/lam/L07_JWT_401.png) |
| Hình 18 -- Kiểm thử JWT 403 | API từ chối truy cập sai quyền với mã `403`. | ![Hình 18 -- JWT 403](/evidence/w3/lam/L08_JWT_403.png) |
| Hình 19 -- Security Middleware | Xác nhận cấu hình `helmet` và `express-rate-limit`. | ![Hình 19 -- Security Middleware](/evidence/w3/lam/L09_Security_Middleware.png) |
| Hình 20 -- CloudWatch Logs | Log Backend trên Elastic Beanstalk được đồng bộ lên CloudWatch. | ![Hình 20 -- CloudWatch Logs](/evidence/w3/lam/L11_CloudWatch_Logs.png) |
| Hình 21 -- Backend 5xx Metric (a) | Cấu hình metric theo dõi lỗi HTTP 5xx trên CloudWatch. | ![Hình 21 -- 5xx Metric a](/evidence/w3/lam/L12a_Backend_5xx_Metric.png) |
| Hình 22 -- Backend 5xx Metric (b) | Biểu đồ/thông số metric lỗi HTTP 5xx của Backend. | ![Hình 22 -- 5xx Metric b](/evidence/w3/lam/L12b_Backend_5xx_Metric.png) |
| Hình 23 -- Backend 5xx Metric (c) | Xác nhận metric HTTP 5xx hoạt động trên CloudWatch. | ![Hình 23 -- 5xx Metric c](/evidence/w3/lam/L12c_Backend_5xx_Metric.png) |

### 3.4. Khó khăn và cách xử lý
- **Lỗi CORS khi gọi API từ S3:** Trình duyệt chặn request do origin của bucket S3 chưa được phép đầy đủ; đã cập nhật cấu hình CORS ở Backend và kiểm tra lại preflight request.
- **Kiểm thử E2E & phân quyền JWT:** Cần rà soát lại các trường hợp thiếu token (`401`) và sai vai trò (`403`) trên các route bảo vệ, đồng thời xác nhận trạng thái mượn/trả đồng bộ với cơ sở dữ liệu.
- **Cấu hình CloudWatch Logs & Metric HTTP 5xx:** Mất thời gian đối chiếu log group và định dạng metric trên CloudWatch; đã bật đồng bộ log cho môi trường Elastic Beanstalk và xác nhận metric `5xx` hiển thị trên biểu đồ.

---

## 4. Trạng thái hoàn thành Tuần 3

- [x] Rà soát Security Group (`library-rds-sg`), RDS (không public), Multi-AZ và Secrets Manager.
- [x] Tích hợp Frontend (S3) với Backend (Elastic Beanstalk) và cấu hình CORS thành công.
- [x] Hoàn tất kiểm thử End-to-End (đăng nhập, xem sách, mượn/trả sách).
- [x] Kiểm tra bảo mật Backend (JWT `401`/`403`, `helmet`, `express-rate-limit`) và repository không lộ secret.
- [x] Bật CloudWatch Logs cho Elastic Beanstalk và cấu hình metric theo dõi lỗi HTTP 5xx.
- [x] Xây dựng CloudWatch Dashboard, CloudWatch Alarm và tích hợp cảnh báo Email qua Amazon SNS.
- [x] Xây dựng, validate và kiểm thử triển khai file CloudFormation `infra/template.yaml`.

---

## 5. Sử dụng AI hỗ trợ nhóm

Trong Tuần 3, nhóm sử dụng AI như công cụ hỗ trợ tham khảo kỹ thuật và tăng tốc độ rà soát, nhưng toàn bộ việc thao tác trên AWS Console, cấu hình hệ thống, kiểm thử thực tế, đối chiếu log/metric và chịu trách nhiệm nghiệm thu đều do thành viên nhóm trực tiếp thực hiện.

### 5.1. Các hạng mục AI hỗ trợ hướng dẫn
- **Tạo CloudWatch Alarm:** Hỗ trợ gợi ý cách chọn metric phù hợp, thiết lập ngưỡng cảnh báo (threshold) và luồng liên kết CloudWatch Alarm với Amazon SNS để gửi cảnh báo qua Email.
- **Cấu hình Backend Error Rate Metric:** Hướng dẫn cách xây dựng metric/bộ lọc theo dõi lỗi HTTP `5xx` trên CloudWatch từ log của môi trường Elastic Beanstalk.
- **Kiểm thử CloudFormation:** Hỗ trợ rà soát cấu trúc/cú pháp template, gợi ý các bước `validate` và quy trình kiểm thử deploy `infra/template.yaml`.

### 5.2. Các hạng mục nhóm tự thực hiện và kiểm chứng
- **Hạ tầng & Bảo mật AWS (Hoàng Trọng Hoàn):** Trực tiếp rà soát Security Group (`library-rds-sg`), trạng thái không public của RDS, cấu hình Multi-AZ, kiểm tra Secrets Manager và quyền truy cập; dựng CloudWatch Dashboard, tạo Alarm/SNS, nhận email cảnh báo thực tế; chỉnh sửa, validate và deploy `infra/template.yaml` trên tài khoản AWS của nhóm.
- **Tích hợp, Kiểm thử & Vận hành Backend (Nguyễn Đình A Lâm):** Trực tiếp triển khai/tích hợp Frontend S3 với Backend Elastic Beanstalk, cấu hình CORS; chạy kiểm thử End-to-End (đăng nhập, xem sách, mượn/trả); kiểm tra JWT (`401`/`403`), `helmet`, `express-rate-limit`, rà soát GitHub repository không lộ secret; bật CloudWatch Logs, cấu hình/xác nhận metric HTTP `5xx` và phối hợp kiểm thử SNS Alarm cũng như tính tương thích với CloudFormation.

| Hạng mục | AI hỗ trợ | Nhóm tự làm & xác nhận |
| :--- | :--- | :--- |
| CloudWatch Alarm & SNS | Gợi ý metric, ngưỡng cảnh báo, cách nối SNS | Tạo Alarm/Topic, đăng ký Email, kích hoạt & xác nhận nhận cảnh báo |
| Backend Error Rate Metric | Hướng dẫn cách định nghĩa metric theo dõi HTTP `5xx` | Cấu hình trên CloudWatch, đối chiếu biểu đồ/thông số thực tế |
| CloudFormation (`infra/template.yaml`) | Gợi ý cấu trúc, lưu ý validate/deploy | Viết/hoàn thiện template, chạy validate, deploy & kiểm tra trạng thái stack |
| Tích hợp, E2E, Security & Logs | Không thay thế thao tác môi trường | Cấu hình CORS, chạy E2E, test `401`/`403`, kiểm tra repo, bật Logs |

---

## 6. Kế hoạch Tuần 4

- **Overall testing (Kiểm thử tổng thể):** Rà soát và kiểm thử lại toàn bộ hệ thống (Frontend S3, Backend Elastic Beanstalk, RDS MySQL, Trigger, CloudWatch/SNS).
- **Cost optimization (Tối ưu chi phí):** Kiểm tra chi phí sử dụng các dịch vụ AWS trong quá trình thực hiện đồ án, tắt hoặc điều chỉnh các tài nguyên không cần thiết.
- **Resource cleanup (Dọn dẹp tài nguyên):** Lập kế hoạch và thực hiện xóa/dọn dẹp các tài nguyên AWS sau khi hoàn tất báo cáo và demo để tránh phát sinh chi phí.
- **Writing the report and demo (Viết báo cáo và Demo):** Tổng hợp báo cáo cuối kỳ đầy đủ minh chứng, chuẩn bị slide và kịch bản demo hệ thống.
```[cite: 1, 2, 3, 4, 5]
