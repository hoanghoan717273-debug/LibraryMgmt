# Mục 3: Thiết kế kiến trúc

**Người thực hiện:** Nguyễn Đình A Lâm (24110268)

## 3.1. Sơ đồ kiến trúc

![Sơ đồ kiến trúc hệ thống](../../../evidence/week1/3-1_architecture-diagram.png)

**Hình 3.1.** Sơ đồ kiến trúc tổng quát của hệ thống.

Sơ đồ mô tả hệ thống ở mức khái niệm. Người dùng mở trình duyệt để tải giao diện từ Amazon S3 Frontend và gửi các API request tới Backend chạy trên Elastic Beanstalk hoặc ECS. Backend truy vấn dữ liệu từ Amazon RDS MySQL, đồng thời lưu và truy xuất ảnh bìa trên một S3 bucket riêng. Amazon CloudWatch Alarms theo dõi cả Backend lẫn RDS. Mọi tài nguyên trong khung AWS Cloud đều được quản lý bằng một AWS CloudFormation Template, còn tài liệu API nằm ngoài AWS để các thành viên tham khảo. Sơ đồ chưa vẽ VPC, subnet, Security Group và load balancer; các thành phần mạng này được dựng thật ở mục 4.

## 3.2. Mô tả luồng hoạt động

- **Luồng truy cập Frontend:** Người dùng truy cập vào hệ thống thông qua trình duyệt. Amazon S3 lưu trữ và cung cấp giao diện Frontend cùng các tài nguyên tĩnh để hiển thị website.
- **Luồng xử lý API:** Khi người dùng thực hiện các thao tác như tìm kiếm sách, xem thông tin sách, đăng nhập hoặc quản lý tài khoản, Frontend gửi yêu cầu API đến Backend được triển khai trên Elastic Beanstalk hoặc ECS. Backend tiếp nhận, xử lý yêu cầu và trả kết quả về cho người dùng thông qua Frontend.
- **Luồng xử lý dữ liệu:** Backend kết nối với Amazon RDS MySQL để thực hiện các thao tác truy vấn, thêm, sửa và xóa dữ liệu. Sau khi xử lý, cơ sở dữ liệu trả kết quả về Backend để tiếp tục xử lý và phản hồi cho người dùng.
- **Luồng lưu trữ hình ảnh:** Hình ảnh bìa sách được lưu trữ trên Amazon S3 riêng biệt với Frontend. Backend thực hiện tải ảnh lên hoặc truy xuất hình ảnh khi cần thiết, sau đó cung cấp thông tin hình ảnh để Frontend hiển thị.
- **Luồng giám sát:** Amazon CloudWatch thu thập log và các chỉ số hoạt động từ Backend, đồng thời theo dõi các chỉ số của Amazon RDS MySQL. CloudWatch Alarms được thiết lập để phát hiện các tình trạng bất thường, chẳng hạn như tỷ lệ lỗi Backend tăng cao hoặc dung lượng lưu trữ RDS đạt ngưỡng cảnh báo.
- **Luồng triển khai hạ tầng:** AWS CloudFormation sử dụng Template để tự động tạo và cấu hình các tài nguyên AWS cần thiết, bao gồm Frontend S3, Backend, RDS MySQL, S3 lưu trữ ảnh bìa sách và CloudWatch Alarms. Điều này giúp việc triển khai và quản lý hạ tầng được nhất quán, thuận tiện hơn.
- **Luồng tài liệu API:** API Documentation mô tả các endpoint, phương thức HTTP, tham số đầu vào và dữ liệu phản hồi của Backend. Tài liệu giúp các thành viên phát triển Frontend hiểu cách giao tiếp với Backend và hỗ trợ kiểm thử, tích hợp hệ thống.

## 3.3. Các quyết định thiết kế (bảng)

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

## 3.4. Ba trụ cột Well-Architected đã chọn và lý do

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

[← Về mục lục báo cáo tuần 1](../README.md)
