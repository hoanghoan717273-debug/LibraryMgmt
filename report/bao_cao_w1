# BÁO CÁO CÔNG VIỆC TUẦN 1

## ĐỀ TÀI: ONLINE LIBRARY MANAGEMENT SYSTEM (FULL-STACK ON AWS)

- **Môn học:** Cloud Computing – Đợt 2 – HK1 2026–2027
- **Nhóm:** Capstone
- **Giảng viên hướng dẫn:** Huỳnh Xuân Phụng
- **Thời gian thực hiện:** Tuần 1
- **Số lượng thành viên:** 2 sinh viên

---

## Giới thiệu đề tài

Đề tài "Online Library Management System (full-stack on AWS)" thuộc môn Cloud Computing, đợt 2, học kỳ 1 năm học 2026-2027, do giảng viên Huỳnh Xuân Phụng hướng dẫn. Nhóm Capstone gồm hai thành viên là Hoàng Trọng Hoàn (MSSV 24110214) và Nguyễn Đình A Lâm (MSSV 24110268), thực hiện trong 4 tuần. Báo cáo này ghi lại kết quả của tuần 1.

Đề tài yêu cầu vận dụng kiến thức tổng hợp về điện toán đám mây để xây dựng một hệ thống quản lý thư viện trực tuyến hoàn chỉnh trên Amazon Web Services (AWS). Hệ thống gồm giao diện web, máy chủ xử lý, cơ sở dữ liệu, nơi lưu ảnh bìa sách, phần giám sát và cơ chế triển khai tự động. Cụ thể, frontend được đặt trên Amazon S3, backend chạy trên AWS Elastic Beanstalk, dữ liệu lưu trong Amazon RDS for MySQL, ảnh bìa sách lưu trên S3, cảnh báo dùng Amazon CloudWatch và SNS, mật khẩu được quản lý bằng AWS Secrets Manager, toàn bộ hạ tầng được mô tả bằng CloudFormation, kèm theo tài liệu API. Thiết kế phải đáp ứng ít nhất ba trụ cột của AWS Well-Architected Framework và được giải thích trong báo cáo.

Vì đề tài này đã được thực hiện ở vòng trước, vòng này bổ sung bốn yêu cầu nâng cao. Thứ nhất là cảnh báo CloudWatch cho tỷ lệ lỗi của backend và dung lượng RDS, kèm đường báo động qua SNS. Thứ hai là bật Multi-AZ cho RDS (hoặc tối thiểu cho frontend) và mô tả cách hệ thống phục hồi khi gặp sự cố. Thứ ba là chạy kiểm thử tải có kiểm soát trên toàn hệ thống, tìm ra điểm nghẽn và báo cáo cấu hình tối ưu. Thứ tư là gom toàn bộ hệ thống vào một CloudFormation template duy nhất và thêm một bước CI/CD triển khai đơn giản.

Nhóm làm việc trong môi trường AWS Academy Sandbox, region `us-east-1`, sử dụng `LabRole` và `LabInstanceProfile` có sẵn, không tạo IAM user hay role mới theo đúng quy định của đề.

### Mục tiêu

Mục tiêu chung của đề tài là xây dựng và vận hành thành công hệ thống quản lý thư viện trên AWS, đáp ứng cả yêu cầu cơ bản lẫn bốn yêu cầu nâng cao, đồng thời giải thích được các quyết định thiết kế theo Well-Architected Framework.

Riêng tuần 1, mục tiêu là hoàn thành giai đoạn chuẩn bị và dựng nền tảng. Trước hết, nhóm tìm hiểu các dịch vụ AWS sẽ dùng và chọn giữa Elastic Beanstalk với ECS để chạy backend. Tiếp theo, nhóm thiết kế kiến trúc, vẽ sơ đồ và chọn ba trụ cột Well-Architected làm định hướng. Sau đó, nhóm dựng phần nền tảng gồm VPC trải trên hai Availability Zone, các Security Group, hai S3 bucket cho frontend và ảnh bìa sách, đồng thời xác nhận môi trường đã có sẵn `LabRole`. Cuối cùng, nhóm gắn tag `Project` và `Owner` cho tài nguyên, ghi worklog và nêu rõ những phần có AI hỗ trợ.

Kết quả đạt được: nhóm đã chốt kiến trúc dùng Elastic Beanstalk, dựng xong VPC trên hai Availability Zone, ba Security Group và hai S3 bucket, xác nhận môi trường có sẵn `LabRole`, đồng thời gắn tag `Project` và `Owner` cho các tài nguyên (xem mục 4).

---

## 1. Phân công và worklog tuần 1

**Người 1: Hoàng Trọng Hoàn (24110214)**

| STT | Công việc | Mục trong báo cáo | Giờ |
|---|---|---|---|
| 1 | Tìm hiểu VPC, subnet, Security Group, RDS, Secrets Manager, LabRole | 2 | 3 |
| 2 | Dựng VPC (2 public + 2 private subnet, Internet Gateway, route table) | 4.1 | 3 |
| 3 | Tạo Security Group cho backend và RDS | 4.2 | 1.5 |
| 4 | Xác nhận dùng LabRole, gắn tag Project/Owner cho tài nguyên | 4.4, 4.5 | 1 |
| 5 | Viết phần dựng nền tảng (4.1, 4.2, 4.4, 4.5) và chụp screenshot | 4 | 1 |
| 6 | Họp nhóm chốt kiến trúc | 3 | 1 |

**Tổng: 10.5 giờ**

**Người 2: Nguyễn Đình A Lâm (24110268)**

| STT | Công việc | Mục trong báo cáo | Giờ |
|---|---|---|---|
| 1 | Tìm hiểu S3, Elastic Beanstalk vs ECS, CloudWatch, SNS, CloudFormation | 2 | 3 |
| 2 | Vẽ sơ đồ kiến trúc và viết mô tả luồng, quyết định thiết kế, 3 trụ cột | 3 | 2.5 |
| 3 | Tạo 2 S3 bucket, gắn tag, chụp screenshot | 4.3 | 1.5 |
| 4 | Khởi tạo Git repo và cấu trúc thư mục | 5 | 1 |
| 5 | Viết phần tìm hiểu dịch vụ, phần AI hỗ trợ, khó khăn và kế hoạch tuần 2 | 2, 6, 7 | 1.5 |
| 6 | Họp nhóm chốt kiến trúc | 3 | 1 |

**Tổng: 10.5 giờ**

---

## 2. Tìm hiểu dịch vụ

### 2.1. Amazon S3 (Simple Storage Service)

Amazon S3 là dịch vụ lưu trữ đối tượng (Object Storage) của AWS, cho phép lưu trữ và truy xuất dữ liệu thông qua Internet. Trong dự án, S3 được sử dụng để lưu trữ mã nguồn frontend đã build và các hình ảnh bìa sách. Việc sử dụng S3 giúp quản lý tài nguyên tĩnh tập trung, dễ dàng truy cập và mở rộng khi số lượng sách tăng lên.

### 2.2. AWS Elastic Beanstalk

AWS Elastic Beanstalk là dịch vụ triển khai và quản lý ứng dụng web, hỗ trợ tự động cấu hình các tài nguyên cần thiết như EC2, Load Balancer và Auto Scaling. Trong dự án, Elastic Beanstalk được sử dụng để triển khai backend, xử lý các yêu cầu từ frontend và thực hiện các nghiệp vụ quản lý thư viện thông qua API.

### 2.3. Amazon RDS (Relational Database Service)

Amazon RDS là dịch vụ cơ sở dữ liệu quan hệ được quản lý bởi AWS, hỗ trợ nhiều hệ quản trị cơ sở dữ liệu, trong đó có MySQL. Trong dự án, nhóm sử dụng RDS MySQL để lưu trữ dữ liệu của hệ thống như thông tin sách, tác giả, thể loại, tài khoản người dùng và các dữ liệu quản lý thư viện khác. RDS giúp đơn giản hóa việc quản lý cơ sở dữ liệu, sao lưu và phục hồi dữ liệu.

### 2.4. Amazon CloudWatch

Amazon CloudWatch là dịch vụ giám sát và theo dõi hoạt động của các tài nguyên AWS thông qua Metrics, Logs và Alarms. Trong dự án, CloudWatch được sử dụng để theo dõi tỷ lệ lỗi của backend và mức sử dụng tài nguyên của RDS. Nhóm thiết lập các cảnh báo khi hệ thống vượt ngưỡng cho phép, từ đó kịp thời phát hiện và xử lý sự cố.

### 2.5. AWS CloudFormation

AWS CloudFormation là dịch vụ hỗ trợ quản lý hạ tầng theo mô hình Infrastructure as Code (IaC), cho phép định nghĩa và triển khai các tài nguyên AWS thông qua template. Trong dự án, CloudFormation được sử dụng để quản lý các thành phần hạ tầng như VPC, Security Group, S3, RDS và các tài nguyên liên quan. Nhóm hướng đến việc đưa toàn bộ hệ thống vào một template nhằm đảm bảo tính nhất quán và thuận tiện khi triển khai lại.

### 2.6. AWS Secrets Manager

AWS Secrets Manager là dịch vụ quản lý và bảo vệ các thông tin nhạy cảm như mật khẩu database, API key và thông tin xác thực. Trong dự án, Secrets Manager được sử dụng để lưu trữ thông tin đăng nhập RDS MySQL và hỗ trợ backend truy xuất thông tin kết nối một cách an toàn. Điều này giúp hạn chế việc lưu trực tiếp mật khẩu trong mã nguồn hoặc các tệp cấu hình công khai.

### 2.7. Amazon SNS (Simple Notification Service)

Amazon SNS là dịch vụ gửi thông báo theo mô hình Publish/Subscribe, hỗ trợ phân phối thông điệp đến các đối tượng nhận thông qua Email, SMS hoặc các dịch vụ AWS khác. Trong dự án, SNS được kết hợp với CloudWatch để gửi thông báo khi các cảnh báo được kích hoạt, chẳng hạn khi tỷ lệ lỗi backend tăng cao hoặc dung lượng lưu trữ RDS đạt ngưỡng cảnh báo. Qua đó, nhóm có thể nhanh chóng nắm bắt tình trạng và xử lý sự cố của hệ thống.

### 2.8. Amazon VPC (Virtual Private Cloud)

Amazon VPC là dịch vụ cho phép tạo một mạng riêng ảo trên AWS, giúp kiểm soát địa chỉ IP, subnet, bảng định tuyến và các quy tắc truy cập mạng. Trong dự án, VPC được sử dụng để xây dựng môi trường mạng riêng cho hệ thống, phân chia Public Subnet và Private Subnet. Backend và cơ sở dữ liệu RDS được bố trí trong các vùng mạng phù hợp, trong đó RDS được đặt trong Private Subnet nhằm hạn chế truy cập trực tiếp từ Internet.

### 2.9. Lý do lựa chọn Elastic Beanstalk thay vì ECS

Nhóm lựa chọn AWS Elastic Beanstalk thay vì Amazon ECS để triển khai backend vì Elastic Beanstalk cung cấp môi trường triển khai ứng dụng web đơn giản, tự động quản lý nhiều thành phần hạ tầng như EC2, Load Balancer và Auto Scaling. Điều này giúp giảm thời gian cấu hình, hạn chế độ phức tạp trong quá trình triển khai và cho phép nhóm tập trung vào phát triển các chức năng chính của hệ thống quản lý thư viện.

Trong khi đó, Amazon ECS là dịch vụ quản lý và điều phối container, phù hợp với các ứng dụng được đóng gói bằng Docker và cần khả năng kiểm soát sâu hơn đối với môi trường triển khai. Với phạm vi dự án và thời gian thực hiện 4 tuần, Elastic Beanstalk là lựa chọn phù hợp hơn vì dễ triển khai, thuận tiện quản lý và đáp ứng được yêu cầu xây dựng ứng dụng full-stack trên AWS.

---

## 3. Thiết kế kiến trúc

### 3.1. Sơ đồ kiến trúc

![Sơ đồ kiến trúc hệ thống](../evidence/week1/3-1_architecture-diagram.png)

**Hình 3.1.** Sơ đồ kiến trúc tổng quát của hệ thống.

Sơ đồ mô tả hệ thống ở mức khái niệm. Người dùng mở trình duyệt để tải giao diện từ Amazon S3 Frontend và gửi các API request tới Backend chạy trên Elastic Beanstalk hoặc ECS. Backend truy vấn dữ liệu từ Amazon RDS MySQL, đồng thời lưu và truy xuất ảnh bìa trên một S3 bucket riêng. Amazon CloudWatch Alarms theo dõi cả Backend lẫn RDS. Mọi tài nguyên trong khung AWS Cloud đều được quản lý bằng một AWS CloudFormation Template, còn tài liệu API nằm ngoài AWS để các thành viên tham khảo. Sơ đồ chưa vẽ VPC, subnet, Security Group và load balancer; các thành phần mạng này được dựng thật ở mục 4.

### 3.2. Mô tả luồng hoạt động

- **Luồng truy cập Frontend:** Người dùng truy cập vào hệ thống thông qua trình duyệt. Amazon S3 lưu trữ và cung cấp giao diện Frontend cùng các tài nguyên tĩnh để hiển thị website.
- **Luồng xử lý API:** Khi người dùng thực hiện các thao tác như tìm kiếm sách, xem thông tin sách, đăng nhập hoặc quản lý tài khoản, Frontend gửi yêu cầu API đến Backend được triển khai trên Elastic Beanstalk hoặc ECS. Backend tiếp nhận, xử lý yêu cầu và trả kết quả về cho người dùng thông qua Frontend.
- **Luồng xử lý dữ liệu:** Backend kết nối với Amazon RDS MySQL để thực hiện các thao tác truy vấn, thêm, sửa và xóa dữ liệu. Sau khi xử lý, cơ sở dữ liệu trả kết quả về Backend để tiếp tục xử lý và phản hồi cho người dùng.
- **Luồng lưu trữ hình ảnh:** Hình ảnh bìa sách được lưu trữ trên Amazon S3 riêng biệt với Frontend. Backend thực hiện tải ảnh lên hoặc truy xuất hình ảnh khi cần thiết, sau đó cung cấp thông tin hình ảnh để Frontend hiển thị.
- **Luồng giám sát:** Amazon CloudWatch thu thập log và các chỉ số hoạt động từ Backend, đồng thời theo dõi các chỉ số của Amazon RDS MySQL. CloudWatch Alarms được thiết lập để phát hiện các tình trạng bất thường, chẳng hạn như tỷ lệ lỗi Backend tăng cao hoặc dung lượng lưu trữ RDS đạt ngưỡng cảnh báo.
- **Luồng triển khai hạ tầng:** AWS CloudFormation sử dụng Template để tự động tạo và cấu hình các tài nguyên AWS cần thiết, bao gồm Frontend S3, Backend, RDS MySQL, S3 lưu trữ ảnh bìa sách và CloudWatch Alarms. Điều này giúp việc triển khai và quản lý hạ tầng được nhất quán, thuận tiện hơn.
- **Luồng tài liệu API:** API Documentation mô tả các endpoint, phương thức HTTP, tham số đầu vào và dữ liệu phản hồi của Backend. Tài liệu giúp các thành viên phát triển Frontend hiểu cách giao tiếp với Backend và hỗ trợ kiểm thử, tích hợp hệ thống.

### 3.3. Các quyết định thiết kế

**Phân chia hệ thống thành các thành phần riêng biệt**

Thay vì xây dựng toàn bộ hệ thống thành một khối, ta chia thành các thành phần như Frontend, Backend, Database, Monitoring... Việc phân chia này giúp:

- Dễ dàng quản lý và phát triển từng phần.
- Khi một thành phần cần nâng cấp, không nhất thiết phải thay đổi toàn bộ hệ thống.
- Dễ xác định vị trí xảy ra lỗi khi hệ thống gặp sự cố.

**Lựa chọn dịch vụ AWS phù hợp với từng chức năng**

Mỗi thành phần được gắn với một dịch vụ AWS có nhiệm vụ phù hợp:

- Amazon S3: Lưu trữ giao diện website và hình ảnh bìa sách.
- Elastic Beanstalk hoặc ECS: Triển khai và vận hành Backend.
- Amazon RDS MySQL: Quản lý dữ liệu sách, người dùng và hoạt động thư viện.
- Amazon CloudWatch: Theo dõi hệ thống và gửi cảnh báo.
- AWS CloudFormation: Quản lý tài nguyên AWS bằng template.

Nhờ đó, hệ thống tận dụng được các dịch vụ có sẵn của AWS thay vì phải tự xây dựng toàn bộ cơ sở hạ tầng.

**Tách biệt Frontend, Backend và Database**

Đây là lý do quan trọng trong thiết kế hệ thống:

- Frontend chịu trách nhiệm hiển thị giao diện và tương tác với người dùng.
- Backend xử lý nghiệp vụ, kiểm tra dữ liệu và cung cấp API.
- Database lưu trữ và quản lý dữ liệu.

Việc tách biệt giúp dễ bảo trì, nâng cấp và mở rộng từng phần độc lập.

**Tách riêng hình ảnh bìa sách**

Hình ảnh bìa sách được lưu trên Amazon S3 thay vì lưu trực tiếp trong Database vì:

- S3 phù hợp để lưu trữ các tệp hình ảnh.
- Không làm Database phải lưu trữ quá nhiều dữ liệu dạng tệp.
- Dễ dàng quản lý, truy xuất và mở rộng dung lượng lưu trữ.

Database chỉ cần lưu thông tin liên kết đến hình ảnh tương ứng.

**Bổ sung Monitoring và Infrastructure**

Hai thành phần này giúp hệ thống không chỉ hoạt động được mà còn dễ quản lý:

- Monitoring: CloudWatch Alarms giúp phát hiện các vấn đề như CPU sử dụng quá cao hoặc tài nguyên vượt ngưỡng quy định.
- Infrastructure: CloudFormation giúp định nghĩa và triển khai tài nguyên AWS thông qua template, hạn chế việc cấu hình thủ công.

**Bổ sung tài liệu API**

API Documentation giúp các thành viên trong nhóm hiểu cách Backend giao tiếp với Frontend, bao gồm:

- Danh sách API.
- Phương thức HTTP như GET, POST, PUT, DELETE.
- Các tham số đầu vào và dữ liệu trả về.
- Cách sử dụng từng API.

Điều này đặc biệt cần thiết khi nhiều người cùng phát triển hệ thống.

### 3.4. Ba trụ cột Well-Architected đã chọn và lý do

**1. Security – Bảo mật**

*Lý do lựa chọn:* Hệ thống quản lý thư viện lưu trữ nhiều dữ liệu quan trọng như thông tin tài khoản người dùng, thông tin sách và dữ liệu mượn – trả sách. Vì vậy, bảo mật là yếu tố cần được ưu tiên để tránh truy cập trái phép, mất mát hoặc rò rỉ dữ liệu.

*Giải pháp áp dụng:*

- Sử dụng AWS IAM để quản lý người dùng và phân quyền truy cập tài nguyên AWS.
- Sử dụng Security Groups để kiểm soát lưu lượng truy cập vào hệ thống.
- Sử dụng Amazon RDS để quản lý dữ liệu tập trung và áp dụng các biện pháp bảo vệ dữ liệu.
- Phân quyền truy cập Amazon S3 để bảo vệ giao diện website và hình ảnh bìa sách.

**2. Reliability – Độ tin cậy**

*Lý do lựa chọn:* Hệ thống cần hoạt động ổn định để người dùng có thể tra cứu sách, quản lý thông tin và thực hiện các nghiệp vụ thư viện. Nếu hệ thống gặp sự cố hoặc dữ liệu bị mất, hoạt động quản lý thư viện sẽ bị ảnh hưởng.

*Giải pháp áp dụng:*

- Sử dụng Amazon RDS để quản lý cơ sở dữ liệu và có thể cấu hình sao lưu dữ liệu.
- Sử dụng Amazon CloudWatch Alarms để theo dõi tài nguyên và cảnh báo khi phát sinh sự cố.
- Triển khai Backend trên Elastic Beanstalk hoặc ECS để thuận tiện quản lý và mở rộng khi cần.
- Sử dụng AWS CloudFormation để quản lý hạ tầng thống nhất, hạn chế sai sót khi triển khai.

**3. Performance Efficiency – Hiệu quả hoạt động**

*Lý do lựa chọn:* Hệ thống cần đáp ứng tốt khi nhiều người dùng cùng truy cập, tìm kiếm thông tin sách hoặc sử dụng các chức năng quản lý thư viện. Việc lựa chọn dịch vụ phù hợp giúp cải thiện tốc độ phản hồi và sử dụng tài nguyên hiệu quả.

*Giải pháp áp dụng:*

- Sử dụng Amazon S3 để lưu trữ và phân phối giao diện website, hình ảnh bìa sách.
- Sử dụng Amazon RDS MySQL để quản lý và truy vấn dữ liệu có cấu trúc.
- Triển khai Backend bằng Elastic Beanstalk hoặc ECS để có khả năng mở rộng tài nguyên khi nhu cầu tăng.
- Sử dụng Amazon CloudWatch để theo dõi hiệu suất và điều chỉnh tài nguyên khi cần.

---

## 4. Dựng nền tảng

### 4.1. VPC, subnet, route table, Internet Gateway

![Hình 4.1](../../evidence/4-1_create-vpc-success.png)

**Hình 4.1.** Kết quả tạo VPC bằng wizard "VPC and more" trong region us-east-1 (Account ID 6039-1336-4046): hệ thống tạo thành công VPC library-vpc, 4 subnet, Internet Gateway, 1 route table public và 2 route table private, đồng thời bật DNS hostnames và DNS resolution.

**Thực hiện:** vào VPC, chọn Create VPC, dùng chế độ "VPC and more" với tên `library`, CIDR `10.0.0.0/16`, hai Availability Zone, hai public subnet và hai private subnet. Nhóm không tạo NAT Gateway và không tạo VPC endpoint để tránh chi phí.

**Minh chứng cho thấy:**

- Trạng thái **Success**, VPC `vpc-0aaeddae08162fcea` được tạo cùng bốn subnet và Internet Gateway `igw-0f0be86e51fb95175` đã được gắn vào VPC.
- Một route table public `rtb-0d1b8df36e9aa3b99` và hai route table private `rtb-0650faf7cf152f472`, `rtb-0e609840e7875f660`, mỗi bảng đã được liên kết với subnet tương ứng.
- Danh sách các bước không có NAT Gateway nào, đúng với thiết kế tiết kiệm chi phí.
- Account ID 6039-1336-4046, region N. Virginia và giờ máy 11:23 ngày 11/12/2026.

![Hình 4.2](../../evidence/4-2_subnets-1.png)

![Hình 4.3](../../evidence/4-3_subnets-2.png)

**Hình 4.2, 4.3.** Danh sách subnet của library-vpc: gồm 2 public subnet (public1-us-east-1a, public2-us-east-1b) và 2 private subnet (private1-us-east-1a, private2-us-east-1b), trải trên hai Availability Zone để phục vụ thiết kế đa AZ.

**Thực hiện:** vào VPC, chọn Subnets và lọc theo từ khóa `library` để chỉ hiển thị các subnet của hệ thống. Hình 4.2 là các cột đầu của bảng, Hình 4.3 là các cột bên phải sau khi cuộn ngang.

**Minh chứng cho thấy:**

- Có đúng bốn subnet, đều ở trạng thái Available và thuộc `vpc-0aaeddae08162fcea | library-vpc`.
- Hình 4.2: `library-subnet-public1-us-east-1a` (`subnet-05e4d5c1b15e2fda6`), `library-subnet-public2-us-east-1b` (`subnet-0c3e0f4ef39a6add8`), `library-subnet-private1-us-east-1a` (`subnet-0d2f54e6687e35ecc`) và `library-subnet-private2-us-east-1b` (`subnet-04dcae82565737470`).
- Hình 4.3: mỗi subnet có dải /20 với 4091 địa chỉ IPv4 khả dụng. Cụ thể public1 là `10.0.0.0/20`, public2 là `10.0.16.0/20`, private1 là `10.0.128.0/20` và private2 là `10.0.144.0/20`.
- Mỗi loại subnet có một cái ở `us-east-1a` và một cái ở `us-east-1b`, nên hạ tầng đã sẵn sàng cho việc triển khai đa AZ.

![Hình 4.4](../../evidence/4-4_route-table-public.png)

**Hình 4.4.** Bảng định tuyến library-rtb-public, liên kết với 2 public subnet: route 0.0.0.0/0 trỏ tới Internet Gateway cho lưu lượng ra internet, route 10.0.0.0/16 là local cho lưu lượng nội bộ VPC.

**Thực hiện:** vào VPC, chọn Route tables, chọn `library-rtb-public` và mở tab Routes.

**Minh chứng cho thấy:**

- Route `0.0.0.0/0` trỏ tới `igw-0f0be86e51fb95175` ở trạng thái Active, nên các subnet gắn với bảng này đi ra internet qua Internet Gateway.
- Route `10.0.0.0/16` trỏ tới `local` cho lưu lượng nội bộ trong VPC.
- Cột Explicit subnet associations ghi "2 subnets", tức hai public subnet đã được liên kết với bảng này.
- Theo thiết kế, hai route table private `library-rtb-private1-us-east-1a` và `library-rtb-private2-us-east-1b` không có route tới Internet Gateway.

![Hình 4.5](../../evidence/4-5_internet-gateway.png)

**Hình 4.5.** Internet Gateway library-igw ở trạng thái Attached, gắn vào library-vpc, cho phép các public subnet kết nối ra internet.

**Thực hiện:** Internet Gateway được wizard tạo cùng VPC và tự gắn vào `library-vpc`. Ảnh chụp từ trang Internet gateways, chọn `library-igw`.

**Minh chứng cho thấy:** Internet Gateway `igw-0f0be86e51fb95175` tên `library-igw`, trạng thái **Attached**, gắn với `vpc-0aaeddae08162fcea | library-vpc` và thuộc tài khoản 603913364046. Đây chính là đích của route `0.0.0.0/0` trong Hình 4.4.

### 4.2. Security Group (backend và RDS)

![Hình 4.6](../../evidence/4-6_security-groups.png)

**Hình 4.6.** Danh sách ba Security Group của library-vpc: library-alb-sg, library-backend-sg và library-rds-sg, được tạo trong region us-east-1.

**Thực hiện:** vào EC2, chọn Security Groups và tạo ba Security Group trong `library-vpc`, theo thứ tự `library-alb-sg`, `library-backend-sg`, `library-rds-sg`. Chỉ `library-alb-sg` nhận HTTP từ internet; hai nhóm còn lại tham chiếu Security Group đứng trước thay vì dùng dải IP.

**Minh chứng cho thấy:** danh sách lọc theo `library` có đúng ba Security Group là `library-rds-sg` (`sg-0f5b7089f6e5840f0`), `library-backend-sg` (`sg-05c3629c08a1f6991`) và `library-alb-sg` (`sg-079a926ad63f9dd5b`), cùng thuộc VPC `vpc-0aaeddae08162fcea`. Cột mô tả cho thấy mục đích từng nhóm (cho phép MySQL từ backend, cho phép HTTP từ ALB, cho phép HTTP từ internet).

![Hình 4.7](../../evidence/4-7_backend-sg-inbound.png)

**Hình 4.7.** Inbound rule của library-backend-sg: chỉ cho phép HTTP (TCP 80) từ Security Group library-alb-sg, nên người dùng không thể truy cập trực tiếp vào backend mà phải đi qua load balancer.

**Minh chứng cho thấy:** tab Inbound rules của `library-backend-sg` chỉ có một rule (`sgr-024472759a33033e0`) với Type HTTP, giao thức TCP, cổng 80 và nguồn là `sg-079a926ad63f9dd5b`, chính là `library-alb-sg`. Không có rule nào mở cho `0.0.0.0/0`, nên mọi truy cập vào backend bắt buộc đi qua load balancer.

![Hình 4.8](../../evidence/4-8_rds-sg-inbound.png)

**Hình 4.8.** Inbound rule của library-rds-sg: chỉ cho phép MySQL (TCP 3306) từ Security Group library-backend-sg, nên chỉ backend mới kết nối được tới cơ sở dữ liệu, đáp ứng nguyên tắc phân tầng của trụ cột Security.

**Minh chứng cho thấy:** tab Inbound rules của `library-rds-sg` chỉ có một rule (`sgr-0774e76a03f6757ce`) với Type MYSQL/Aurora, giao thức TCP, cổng 3306 và nguồn là `sg-05c3629c08a1f6991`, chính là `library-backend-sg`.

Ba Security Group tạo thành chuỗi phân tầng: internet vào `library-alb-sg`, `library-alb-sg` vào `library-backend-sg`, `library-backend-sg` vào `library-rds-sg`. Mỗi lớp chỉ nhận lưu lượng từ lớp ngay trước nó, nên cơ sở dữ liệu không thể bị truy cập trực tiếp từ bên ngoài.

### 4.3. S3 bucket (frontend và ảnh bìa)

![Hình 4.9](../../evidence/4-9_s3-buckets.png)

**Hình 4.9.** Hai S3 bucket của hệ thống: library-frontend-603913364046 chứa giao diện web và library-covers-603913364046 chứa ảnh bìa sách.

**Thực hiện:** vào S3, chọn Create bucket, tạo hai bucket ở region us-east-1. Tên bucket có kèm Account ID để không trùng với bucket của người khác trên toàn cầu.

**Minh chứng cho thấy:** danh sách General purpose buckets (2) gồm `library-frontend-603913364046` (tạo lúc 11:59:11) và `library-covers-603913364046` (tạo lúc 12:06:13), cùng ở US East (N. Virginia) us-east-1, ngày 11/12/2026.

![Hình 4.10](../../evidence/4-10_s3-static-website.png)

**Hình 4.10.** Bucket frontend đã bật Static website hosting với index document là index.html.

**Thực hiện:** trong bucket frontend, mở tab Properties, bật Static website hosting và đặt index document là `index.html`.

**Minh chứng cho thấy:** mục Static website hosting ở trạng thái **Enabled**, Hosting type là Bucket hosting và website endpoint là `http://library-frontend-603913364046.s3-website-us-east-1.amazonaws.com`.

![Hình 4.11](../../evidence/4-11_s3-bucket-policy.png)

**Hình 4.11.** Bucket frontend cho phép đọc công khai (s3:GetObject) để người dùng tải được giao diện web.

**Thực hiện:** trong tab Permissions của bucket frontend, tắt Block all public access và thêm bucket policy cho phép đọc object.

**Minh chứng cho thấy:**

- Block all public access ở trạng thái **Off** (chỉ riêng bucket frontend).
- Bucket policy có Sid `PublicReadForWebsite`, Effect Allow, Principal `*`, Action `s3:GetObject` và Resource `arn:aws:s3:::library-frontend-603913364046/*`. Policy chỉ cho phép đọc object, không cho ghi, xóa hay liệt kê.

![Hình 4.12](../../evidence/4-12_s3-covers-block-public.png)

**Hình 4.12.** Bucket ảnh bìa bật Block all public access, nên ảnh chỉ truy cập được thông qua backend (presigned URL).

**Thực hiện:** bucket ảnh bìa được tạo với Block all public access giữ nguyên chế độ bật, không bật static website hosting và không thêm bucket policy công khai.

**Minh chứng cho thấy:** tab Permissions của `library-covers-603913364046` ghi Block all public access ở trạng thái **On**, kèm thông báo "Public access is blocked because Block Public Access settings are turned on for this bucket" và chưa có bucket policy nào. Như vậy ảnh bìa không thể truy cập trực tiếp từ internet, và ở các tuần sau backend sẽ cấp presigned URL khi cần hiển thị ảnh.

![Hình 4.13](../../evidence/4-13_s3-website-page.png)

**Hình 4.13.** Trang thử được phục vụ từ endpoint static website của S3.

**Thực hiện:** tải một file `index.html` thử lên bucket frontend rồi mở website endpoint trong trình duyệt.

**Minh chứng cho thấy:** địa chỉ `library-frontend-603913364046.s3-website-us-east-1.amazonaws.com` hiển thị dòng tiêu đề "Online Library - Week 1" của file thử, tức là bucket policy và static website hosting đã hoạt động. Trình duyệt hiện cảnh báo "Not secure" vì endpoint static website của S3 chỉ hỗ trợ HTTP; nhóm chấp nhận ở giai đoạn này vì HTTPS cần thêm CloudFront. Giờ máy lúc chụp là 12:09 ngày 11/12/2026.

### 4.4. Xác nhận dùng LabRole

![Hình 4.14a](../../evidence/4-14a_cloudshell-identity.png)

**Hình 4.14a.** Danh tính đang dùng trong CloudShell: tài khoản 603913364046 truy cập bằng role voclabs được cấp sẵn, nhóm không tạo IAM user hay role mới.

**Thực hiện:** mở CloudShell trên console và chạy lệnh `aws sts get-caller-identity; date`.

**Minh chứng cho thấy:** trường Account là `603913364046`, trường Arn là `arn:aws:sts::603913364046:assumed-role/voclabs/user5777808=24110214@student.hcmute.edu.vn`, tức là nhóm đăng nhập bằng role `voclabs` do môi trường lab cấp. Dòng `date` cho thấy thời điểm chạy lệnh là Fri Dec 11 05:15:28 UTC 2026, tương ứng 12:15 theo giờ Việt Nam trên taskbar.

![Hình 4.14b](../../evidence/4-14b_labrole.png)

**Hình 4.14b.** LabRole và LabInstanceProfile có sẵn trong tài khoản. Hai tài nguyên này sẽ được gán cho Elastic Beanstalk và EC2 ở các tuần sau, đúng quy định của đề.

**Thực hiện:** trong CloudShell, chạy `aws iam get-role --role-name LabRole --query "Role.[RoleName,Arn]"` và `aws iam list-instance-profiles --query "InstanceProfiles[].InstanceProfileName"`.

**Minh chứng cho thấy:** lệnh đầu trả về `LabRole` và ARN `arn:aws:iam::603913364046:role/LabRole`. Lệnh thứ hai liệt kê các instance profile, trong đó có `LabInstanceProfile`. Hai thành phần này sẽ được gán cho Elastic Beanstalk và EC2 ở tuần 2, nên nhóm không cần và không tạo IAM user hay role mới.

### 4.5. Tag Project và Owner

Nhóm dùng hai tag thống nhất cho mọi tài nguyên: `Project = LibraryMgmt` và `Owner = Hoan`. Các công cụ tra cứu tag theo tài khoản (Resource Explorer và Tag Editor) bị chính sách của môi trường sandbox chặn với thông báo not authorized do explicit deny trong service control policy, nên nhóm gắn và kiểm tra tag trực tiếp trên từng loại tài nguyên bằng tab Tags hoặc nút Manage tags. Bốn hình dưới đây là đại diện cho các loại tài nguyên đã gắn tag.

![Hình 4.15](../../evidence/4-15_tags-1.png)

**Hình 4.15.** Tag của subnet `library-subnet-private2-us-east-1b` (`subnet-04dcae82565737470`): hệ thống báo "Tags successfully updated", phần Tags có Name, `Project = LibraryMgmt` và `Owner = Hoan`.

![Hình 4.16](../../evidence/4-16_tags-2.png)

**Hình 4.16.** Tag của VPC `library-vpc` (`vpc-0aaeddae08162fcea`, trạng thái Available): phần Tags có Name `library-vpc`, Project và `Owner = Hoan`.

![Hình 4.17](../../evidence//4-17_tags-3.png)

**Hình 4.17.** Tag của Internet Gateway `library-igw` (`igw-0f0be86e51fb95175`): hệ thống báo "Tags successfully updated", Tags (3) gồm Name `library-igw`, `Owner = Hoan` và `Project = LibraryMgmt`.

![Hình 4.18](../../evidence/4-18_tags-4.png)

**Hình 4.18.** Tag của Security Group `library-backend-sg` (`sg-05c3629c08a1f6991`): tab Tags có `Owner = Hoan` và `Project = LibraryMgmt`.

Nhờ hai tag này, nhóm có thể lọc và theo dõi chi phí theo dự án, và dễ nhận ra tài nguyên nào thuộc nhóm khi dọn dẹp ở cuối vòng.

---

## 5. Công cụ sử dụng, AI hỗ trợ

### 5.1. Công cụ đã sử dụng

| Nhóm | Công cụ | Mục đích |
|---|---|---|
| Nền tảng đám mây | AWS Academy Sandbox (Vocareum), region us-east-1 | Môi trường thực hành AWS |
| Quản trị AWS | AWS Management Console (VPC, EC2, S3) | Tạo VPC, Security Group, S3 bucket |
| Dòng lệnh | AWS CloudShell (AWS CLI) | Kiểm tra danh tính và LabRole |
| Thiết kế | Sơ đồ kiến trúc [vẽ bằng Claude / draw.io] | Mô tả kiến trúc hệ thống |
| Tài liệu | Microsoft Word | Soạn báo cáo và chèn screenshot |
| Hỗ trợ AI | Claude (Anthropic) | Xem mục 5.2 |

### 5.2. Phần có AI hỗ trợ

Nhóm sử dụng **Claude** trong tuần 1 cho các công việc dưới đây và gồm phần nhóm tự thực hiện lại:

- **Tìm hiểu dịch vụ (mục 2):** Gợi ý bản nháp mô tả các dịch vụ VPC, S3, Beanstalk, RDS, Secrets Manager, CloudWatch, SNS, CloudFormation và bảng so sánh Beanstalk với ECS. **Nhóm tự thực hiện kiểm chứng lại và đối chiếu với tài liệu AWS.**
- **Thiết kế kiến trúc (mục 3):** Đề xuất kiến trúc (2 AZ, backend ở public subnet, RDS ở private subnet, không dùng NAT Gateway) và vẽ sơ đồ. **Nhóm tự xem xét từng quyết định, chọn 3 trụ cột Well-Architected.**
- **Xử lý lỗi:** Chẩn đoán lỗi khi tạo Security Group (outbound rule, nhập tag) và cảnh báo HTTPS của S3. **Nhóm tự sửa trên console và tạo mới lại tài nguyên.**

**Nguyên tắc:**

- Mọi tài nguyên đều được tạo và chạy thật trên tài khoản AWS của nhóm, không chép kết quả từ AI.
- Các thành viên đã đọc lại phần có AI hỗ trợ và có thể giải thích từng cấu hình khi vấn đáp, ví dụ vì sao RDS đặt ở private subnet và vì sao Security Group tham chiếu lẫn nhau.
- Phần nào nhóm không hiểu hoặc không thực hiện thì không đưa vào báo cáo.

