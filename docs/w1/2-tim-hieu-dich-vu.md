# Mục 2 (phần của Người 2): Tìm hiểu dịch vụ – S3, Beanstalk, CloudWatch, CloudFormation, SNS

**Người thực hiện:** Hoàng Trọng Hoàn (24110214)

## 2.1. Amazon S3 (Simple Storage Service)

Amazon S3 là dịch vụ lưu trữ đối tượng (Object Storage) của AWS, cho phép lưu trữ và truy xuất dữ liệu thông qua Internet. Trong dự án, S3 được sử dụng để lưu trữ mã nguồn frontend đã build và các hình ảnh bìa sách. Việc sử dụng S3 giúp quản lý tài nguyên tĩnh tập trung, dễ dàng truy cập và mở rộng khi số lượng sách tăng lên.

## 2.2. AWS Elastic Beanstalk

AWS Elastic Beanstalk là dịch vụ triển khai và quản lý ứng dụng web, hỗ trợ tự động cấu hình các tài nguyên cần thiết như EC2, Load Balancer và Auto Scaling. Trong dự án, Elastic Beanstalk được sử dụng để triển khai backend, xử lý các yêu cầu từ frontend và thực hiện các nghiệp vụ quản lý thư viện thông qua API.

## 2.3. Amazon RDS (Relational Database Service)

Amazon RDS là dịch vụ cơ sở dữ liệu quan hệ được quản lý bởi AWS, hỗ trợ nhiều hệ quản trị cơ sở dữ liệu, trong đó có MySQL. Trong dự án, nhóm sử dụng RDS MySQL để lưu trữ dữ liệu của hệ thống như thông tin sách, tác giả, thể loại, tài khoản người dùng và các dữ liệu quản lý thư viện khác. RDS giúp đơn giản hóa việc quản lý cơ sở dữ liệu, sao lưu và phục hồi dữ liệu.

## 2.4. Amazon CloudWatch

Amazon CloudWatch là dịch vụ giám sát và theo dõi hoạt động của các tài nguyên AWS thông qua Metrics, Logs và Alarms. Trong dự án, CloudWatch được sử dụng để theo dõi tỷ lệ lỗi của backend và mức sử dụng tài nguyên của RDS. Nhóm thiết lập các cảnh báo khi hệ thống vượt ngưỡng cho phép, từ đó kịp thời phát hiện và xử lý sự cố.

## 2.5. AWS CloudFormation

AWS CloudFormation là dịch vụ hỗ trợ quản lý hạ tầng theo mô hình Infrastructure as Code (IaC), cho phép định nghĩa và triển khai các tài nguyên AWS thông qua template. Trong dự án, CloudFormation được sử dụng để quản lý các thành phần hạ tầng như VPC, Security Group, S3, RDS và các tài nguyên liên quan. Nhóm hướng đến việc đưa toàn bộ hệ thống vào một template nhằm đảm bảo tính nhất quán và thuận tiện khi triển khai lại.

## 2.6. AWS Secrets Manager

AWS Secrets Manager là dịch vụ quản lý và bảo vệ các thông tin nhạy cảm như mật khẩu database, API key và thông tin xác thực. Trong dự án, Secrets Manager được sử dụng để lưu trữ thông tin đăng nhập RDS MySQL và hỗ trợ backend truy xuất thông tin kết nối một cách an toàn. Điều này giúp hạn chế việc lưu trực tiếp mật khẩu trong mã nguồn hoặc các tệp cấu hình công khai.

## 2.7. Amazon SNS (Simple Notification Service)

Amazon SNS là dịch vụ gửi thông báo theo mô hình Publish/Subscribe, hỗ trợ phân phối thông điệp đến các đối tượng nhận thông qua Email, SMS hoặc các dịch vụ AWS khác. Trong dự án, SNS được kết hợp với CloudWatch để gửi thông báo khi các cảnh báo được kích hoạt, chẳng hạn khi tỷ lệ lỗi backend tăng cao hoặc dung lượng lưu trữ RDS đạt ngưỡng cảnh báo. Qua đó, nhóm có thể nhanh chóng nắm bắt tình trạng và xử lý sự cố của hệ thống.

## 2.8. Amazon VPC (Virtual Private Cloud)

Amazon VPC là dịch vụ cho phép tạo một mạng riêng ảo trên AWS, giúp kiểm soát địa chỉ IP, subnet, bảng định tuyến và các quy tắc truy cập mạng. Trong dự án, VPC được sử dụng để xây dựng môi trường mạng riêng cho hệ thống, phân chia Public Subnet và Private Subnet. Backend và cơ sở dữ liệu RDS được bố trí trong các vùng mạng phù hợp, trong đó RDS được đặt trong Private Subnet nhằm hạn chế truy cập trực tiếp từ Internet.

## 2.9. Lý do lựa chọn Elastic Beanstalk thay vì ECS

Nhóm lựa chọn AWS Elastic Beanstalk thay vì Amazon ECS để triển khai backend vì Elastic Beanstalk cung cấp môi trường triển khai ứng dụng web đơn giản, tự động quản lý nhiều thành phần hạ tầng như EC2, Load Balancer và Auto Scaling. Điều này giúp giảm thời gian cấu hình, hạn chế độ phức tạp trong quá trình triển khai và cho phép nhóm tập trung vào phát triển các chức năng chính của hệ thống quản lý thư viện.

Trong khi đó, Amazon ECS là dịch vụ quản lý và điều phối container, phù hợp với các ứng dụng được đóng gói bằng Docker và cần khả năng kiểm soát sâu hơn đối với môi trường triển khai. Với phạm vi dự án và thời gian thực hiện 4 tuần, Elastic Beanstalk là lựa chọn phù hợp hơn vì dễ triển khai, thuận tiện quản lý và đáp ứng được yêu cầu xây dựng ứng dụng full-stack trên AWS.

---

[← Về mục lục báo cáo tuần 1](../README.md)
