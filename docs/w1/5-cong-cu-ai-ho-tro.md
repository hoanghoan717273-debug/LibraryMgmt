# Mục 5: Công cụ sử dụng, AI hỗ trợ

**Người thực hiện:** Nguyễn Đình A Lâm (24110268)

## 5.1. Công cụ đã sử dụng

| Nhóm | Công cụ | Mục đích |
|---|---|---|
| Nền tảng đám mây | AWS Academy Sandbox (Vocareum), region us-east-1 | Môi trường thực hành AWS |
| Quản trị AWS | AWS Management Console (VPC, EC2, S3) | Tạo VPC, Security Group, S3 bucket |
| Dòng lệnh | AWS CloudShell (AWS CLI) | Kiểm tra danh tính và LabRole |
| Thiết kế | Sơ đồ kiến trúc [vẽ bằng Claude / draw.io] | Mô tả kiến trúc hệ thống |
| Tài liệu | Microsoft Word | Soạn báo cáo và chèn screenshot |
| Hỗ trợ AI | Claude (Anthropic) | Xem mục 5.2 |

## 5.2. Phần có AI hỗ trợ

Nhóm sử dụng **Claude** trong tuần 1 cho các công việc dưới đây và gồm phần nhóm tự thực hiện lại:

- **Tìm hiểu dịch vụ (mục 2):** Gợi ý bản nháp mô tả các dịch vụ VPC, S3, Beanstalk, RDS, Secrets Manager, CloudWatch, SNS, CloudFormation và bảng so sánh Beanstalk với ECS. **Nhóm tự thực hiện kiểm chứng lại và đối chiếu với tài liệu AWS.**
- **Thiết kế kiến trúc (mục 3):** Đề xuất kiến trúc (2 AZ, backend ở public subnet, RDS ở private subnet, không dùng NAT Gateway) và vẽ sơ đồ. **Nhóm tự xem xét từng quyết định, chọn 3 trụ cột Well-Architected.**
- **Xử lý lỗi:** Chẩn đoán lỗi khi tạo Security Group (outbound rule, nhập tag) và cảnh báo HTTPS của S3. **Nhóm tự sửa trên console và tạo mới lại tài nguyên.**

**Nguyên tắc:**

- Mọi tài nguyên đều được tạo và chạy thật trên tài khoản AWS của nhóm, không chép kết quả từ AI.
- Các thành viên đã đọc lại phần có AI hỗ trợ và có thể giải thích từng cấu hình khi vấn đáp, ví dụ vì sao RDS đặt ở private subnet và vì sao Security Group tham chiếu lẫn nhau.
- Phần nào nhóm không hiểu hoặc không thực hiện thì không đưa vào báo cáo.

---

[← Về mục lục báo cáo tuần 1](../README.md)
