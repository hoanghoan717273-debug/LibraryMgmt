# Mục 4 (phần của Người 1): Dựng nền tảng – VPC, Security Group, LabRole, Tag

**Người thực hiện:** Hoàng Trọng Hoàn (24110214)

## 4.1. VPC, subnet, route table, Internet Gateway

![Hình 4.1](../../../evidence/week1/4-1_create-vpc-success.png)

**Hình 4.1.** Kết quả tạo VPC bằng wizard "VPC and more" trong region us-east-1 (Account ID 6039-1336-4046): hệ thống tạo thành công VPC library-vpc, 4 subnet, Internet Gateway, 1 route table public và 2 route table private, đồng thời bật DNS hostnames và DNS resolution.

**Thực hiện:** vào VPC, chọn Create VPC, dùng chế độ "VPC and more" với tên `library`, CIDR `10.0.0.0/16`, hai Availability Zone, hai public subnet và hai private subnet. Nhóm không tạo NAT Gateway và không tạo VPC endpoint để tránh chi phí.

**Minh chứng cho thấy:**

- Trạng thái **Success**, VPC `vpc-0aaeddae08162fcea` được tạo cùng bốn subnet và Internet Gateway `igw-0f0be86e51fb95175` đã được gắn vào VPC.
- Một route table public `rtb-0d1b8df36e9aa3b99` và hai route table private `rtb-0650faf7cf152f472`, `rtb-0e609840e7875f660`, mỗi bảng đã được liên kết với subnet tương ứng.
- Danh sách các bước không có NAT Gateway nào, đúng với thiết kế tiết kiệm chi phí.
- Account ID 6039-1336-4046, region N. Virginia và giờ máy 11:23 ngày 11/12/2026.

![Hình 4.2](../../../evidence/week1/4-2_subnets-1.png)

![Hình 4.3](../../../evidence/week1/4-3_subnets-2.png)

**Hình 4.2, 4.3.** Danh sách subnet của library-vpc: gồm 2 public subnet (public1-us-east-1a, public2-us-east-1b) và 2 private subnet (private1-us-east-1a, private2-us-east-1b), trải trên hai Availability Zone để phục vụ thiết kế đa AZ.

**Thực hiện:** vào VPC, chọn Subnets và lọc theo từ khóa `library` để chỉ hiển thị các subnet của hệ thống. Hình 4.2 là các cột đầu của bảng, Hình 4.3 là các cột bên phải sau khi cuộn ngang.

**Minh chứng cho thấy:**

- Có đúng bốn subnet, đều ở trạng thái Available và thuộc `vpc-0aaeddae08162fcea | library-vpc`.
- Hình 4.2: `library-subnet-public1-us-east-1a` (`subnet-05e4d5c1b15e2fda6`), `library-subnet-public2-us-east-1b` (`subnet-0c3e0f4ef39a6add8`), `library-subnet-private1-us-east-1a` (`subnet-0d2f54e6687e35ecc`) và `library-subnet-private2-us-east-1b` (`subnet-04dcae82565737470`).
- Hình 4.3: mỗi subnet có dải /20 với 4091 địa chỉ IPv4 khả dụng. Cụ thể public1 là `10.0.0.0/20`, public2 là `10.0.16.0/20`, private1 là `10.0.128.0/20` và private2 là `10.0.144.0/20`.
- Mỗi loại subnet có một cái ở `us-east-1a` và một cái ở `us-east-1b`, nên hạ tầng đã sẵn sàng cho việc triển khai đa AZ.

![Hình 4.4](../../../evidence/week1/4-4_route-table-public.png)

**Hình 4.4.** Bảng định tuyến library-rtb-public, liên kết với 2 public subnet: route 0.0.0.0/0 trỏ tới Internet Gateway cho lưu lượng ra internet, route 10.0.0.0/16 là local cho lưu lượng nội bộ VPC.

**Thực hiện:** vào VPC, chọn Route tables, chọn `library-rtb-public` và mở tab Routes.

**Minh chứng cho thấy:**

- Route `0.0.0.0/0` trỏ tới `igw-0f0be86e51fb95175` ở trạng thái Active, nên các subnet gắn với bảng này đi ra internet qua Internet Gateway.
- Route `10.0.0.0/16` trỏ tới `local` cho lưu lượng nội bộ trong VPC.
- Cột Explicit subnet associations ghi "2 subnets", tức hai public subnet đã được liên kết với bảng này.
- Theo thiết kế, hai route table private `library-rtb-private1-us-east-1a` và `library-rtb-private2-us-east-1b` không có route tới Internet Gateway.

![Hình 4.5](../../../evidence/week1/4-5_internet-gateway.png)

**Hình 4.5.** Internet Gateway library-igw ở trạng thái Attached, gắn vào library-vpc, cho phép các public subnet kết nối ra internet.

**Thực hiện:** Internet Gateway được wizard tạo cùng VPC và tự gắn vào `library-vpc`. Ảnh chụp từ trang Internet gateways, chọn `library-igw`.

**Minh chứng cho thấy:** Internet Gateway `igw-0f0be86e51fb95175` tên `library-igw`, trạng thái **Attached**, gắn với `vpc-0aaeddae08162fcea | library-vpc` và thuộc tài khoản 603913364046. Đây chính là đích của route `0.0.0.0/0` trong Hình 4.4.

## 4.2. Security Group (backend và RDS)

![Hình 4.6](../../../evidence/week1/4-6_security-groups.png)

**Hình 4.6.** Danh sách ba Security Group của library-vpc: library-alb-sg, library-backend-sg và library-rds-sg, được tạo trong region us-east-1.

**Thực hiện:** vào EC2, chọn Security Groups và tạo ba Security Group trong `library-vpc`, theo thứ tự `library-alb-sg`, `library-backend-sg`, `library-rds-sg`. Chỉ `library-alb-sg` nhận HTTP từ internet; hai nhóm còn lại tham chiếu Security Group đứng trước thay vì dùng dải IP.

**Minh chứng cho thấy:** danh sách lọc theo `library` có đúng ba Security Group là `library-rds-sg` (`sg-0f5b7089f6e5840f0`), `library-backend-sg` (`sg-05c3629c08a1f6991`) và `library-alb-sg` (`sg-079a926ad63f9dd5b`), cùng thuộc VPC `vpc-0aaeddae08162fcea`. Cột mô tả cho thấy mục đích từng nhóm (cho phép MySQL từ backend, cho phép HTTP từ ALB, cho phép HTTP từ internet).

![Hình 4.7](../../../evidence/week1/4-7_backend-sg-inbound.png)

**Hình 4.7.** Inbound rule của library-backend-sg: chỉ cho phép HTTP (TCP 80) từ Security Group library-alb-sg, nên người dùng không thể truy cập trực tiếp vào backend mà phải đi qua load balancer.

**Minh chứng cho thấy:** tab Inbound rules của `library-backend-sg` chỉ có một rule (`sgr-024472759a33033e0`) với Type HTTP, giao thức TCP, cổng 80 và nguồn là `sg-079a926ad63f9dd5b`, chính là `library-alb-sg`. Không có rule nào mở cho `0.0.0.0/0`, nên mọi truy cập vào backend bắt buộc đi qua load balancer.

![Hình 4.8](../../../evidence/week1/4-8_rds-sg-inbound.png)

**Hình 4.8.** Inbound rule của library-rds-sg: chỉ cho phép MySQL (TCP 3306) từ Security Group library-backend-sg, nên chỉ backend mới kết nối được tới cơ sở dữ liệu, đáp ứng nguyên tắc phân tầng của trụ cột Security.

**Minh chứng cho thấy:** tab Inbound rules của `library-rds-sg` chỉ có một rule (`sgr-0774e76a03f6757ce`) với Type MYSQL/Aurora, giao thức TCP, cổng 3306 và nguồn là `sg-05c3629c08a1f6991`, chính là `library-backend-sg`.

Ba Security Group tạo thành chuỗi phân tầng: internet vào `library-alb-sg`, `library-alb-sg` vào `library-backend-sg`, `library-backend-sg` vào `library-rds-sg`. Mỗi lớp chỉ nhận lưu lượng từ lớp ngay trước nó, nên cơ sở dữ liệu không thể bị truy cập trực tiếp từ bên ngoài.

## 4.4. Xác nhận dùng LabRole

![Hình 4.14a](../../../evidence/week1/4-14a_cloudshell-identity.png)

**Hình 4.14a.** Danh tính đang dùng trong CloudShell: tài khoản 603913364046 truy cập bằng role voclabs được cấp sẵn, nhóm không tạo IAM user hay role mới.

**Thực hiện:** mở CloudShell trên console và chạy lệnh `aws sts get-caller-identity; date`.

**Minh chứng cho thấy:** trường Account là `603913364046`, trường Arn là `arn:aws:sts::603913364046:assumed-role/voclabs/user5777808=24110214@student.hcmute.edu.vn`, tức là nhóm đăng nhập bằng role `voclabs` do môi trường lab cấp. Dòng `date` cho thấy thời điểm chạy lệnh là Fri Dec 11 05:15:28 UTC 2026, tương ứng 12:15 theo giờ Việt Nam trên taskbar.

![Hình 4.14b](../../../evidence/week1/4-14b_labrole.png)

**Hình 4.14b.** LabRole và LabInstanceProfile có sẵn trong tài khoản. Hai tài nguyên này sẽ được gán cho Elastic Beanstalk và EC2 ở các tuần sau, đúng quy định của đề.

**Thực hiện:** trong CloudShell, chạy `aws iam get-role --role-name LabRole --query "Role.[RoleName,Arn]"` và `aws iam list-instance-profiles --query "InstanceProfiles[].InstanceProfileName"`.

**Minh chứng cho thấy:** lệnh đầu trả về `LabRole` và ARN `arn:aws:iam::603913364046:role/LabRole`. Lệnh thứ hai liệt kê các instance profile, trong đó có `LabInstanceProfile`. Hai thành phần này sẽ được gán cho Elastic Beanstalk và EC2 ở tuần 2, nên nhóm không cần và không tạo IAM user hay role mới.

## 4.5. Tag Project và Owner

Nhóm dùng hai tag thống nhất cho mọi tài nguyên: `Project = LibraryMgmt` và `Owner = Hoan`. Các công cụ tra cứu tag theo tài khoản (Resource Explorer và Tag Editor) bị chính sách của môi trường sandbox chặn với thông báo not authorized do explicit deny trong service control policy, nên nhóm gắn và kiểm tra tag trực tiếp trên từng loại tài nguyên bằng tab Tags hoặc nút Manage tags. Bốn hình dưới đây là đại diện cho các loại tài nguyên đã gắn tag.

![Hình 4.15](../../../evidence/week1/4-15_tags-1.png)

**Hình 4.15.** Tag của subnet `library-subnet-private2-us-east-1b` (`subnet-04dcae82565737470`): hệ thống báo "Tags successfully updated", phần Tags có Name, `Project = LibraryMgmt` và `Owner = Hoan`.

![Hình 4.16](../../../evidence/week1/4-16_tags-2.png)

**Hình 4.16.** Tag của VPC `library-vpc` (`vpc-0aaeddae08162fcea`, trạng thái Available): phần Tags có Name `library-vpc`, Project và `Owner = Hoan`.

![Hình 4.17](../../../evidence/week1/4-17_tags-3.png)

**Hình 4.17.** Tag của Internet Gateway `library-igw` (`igw-0f0be86e51fb95175`): hệ thống báo "Tags successfully updated", Tags (3) gồm Name `library-igw`, `Owner = Hoan` và `Project = LibraryMgmt`.

![Hình 4.18](../../../evidence/week1/4-18_tags-4.png)

**Hình 4.18.** Tag của Security Group `library-backend-sg` (`sg-05c3629c08a1f6991`): tab Tags có `Owner = Hoan` và `Project = LibraryMgmt`.

Nhờ hai tag này, nhóm có thể lọc và theo dõi chi phí theo dự án, và dễ nhận ra tài nguyên nào thuộc nhóm khi dọn dẹp ở cuối vòng.

---

[← Về mục lục báo cáo tuần 1](../README.md)
