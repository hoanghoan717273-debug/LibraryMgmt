# BÁO CÁO TIẾN ĐỘ TUẦN 4 — ONLINE LIBRARY MANAGEMENT SYSTEM

## Phân công công việc Tuần 4

### Người 1: Hoàng Trọng Hoàn (24110214) — Phụ trách Backend, Database và AWS

| STT | Công việc | Kết quả cần đạt |
| :---: | :--- | :--- |
| 1 | Kiểm thử toàn bộ Backend API | Các API hoạt động đúng, trả về kết quả chính xác |
| 2 | Kiểm thử kết nối Backend – RDS MySQL | Dữ liệu được truy vấn và cập nhật chính xác |
| 3 | Kiểm tra tính toàn vẹn dữ liệu Database | Không phát sinh dữ liệu sai hoặc mất liên kết |
| 4 | Kiểm tra log và xử lý lỗi Backend | Hạn chế lỗi trong quá trình vận hành |
| 5 | Kiểm tra chi phí sử dụng AWS | Xác định các dịch vụ phát sinh chi phí |
| 6 | Tối ưu tài nguyên AWS | Hạn chế tài nguyên dư thừa |
| 7 | Dọn dẹp tài nguyên AWS không cần thiết | Xóa tài nguyên thử nghiệm và tài nguyên không còn sử dụng |
| 8 | Tổng hợp minh chứng Backend, Database và AWS | Có hình ảnh, kết quả kiểm thử phục vụ báo cáo |

**Sản phẩm bàn giao:**
- Danh sách API đã kiểm thử.
- Kết quả kiểm tra Database.
- Bảng tổng hợp các tài nguyên AWS và chi phí.
- Danh sách tài nguyên đã tối ưu hoặc dọn dẹp.
- Ảnh minh chứng trong thư mục `/evidence/w4/hoan/`.

---

### Người 2: Nguyễn Đình A Lâm (24110268) — Phụ trách Frontend, tích hợp và Demo

| STT | Công việc | Kết quả cần đạt |
| :---: | :--- | :--- |
| 1 | Kiểm thử toàn bộ giao diện Frontend | Các trang hiển thị chính xác |
| 2 | Kiểm thử chức năng người dùng | Các chức năng chính hoạt động đúng |
| 3 | Kiểm thử tích hợp Frontend – Backend | Giao diện lấy và hiển thị dữ liệu từ API |
| 4 | Kiểm tra lỗi giao diện và trải nghiệm người dùng | Hạn chế lỗi hiển thị và thao tác |
| 5 | Kiểm tra hình ảnh, tài nguyên trên S3 | Các tài nguyên được tải đúng |
| 6 | Chuẩn bị kịch bản Demo | Có luồng trình diễn hoàn chỉnh |
| 7 | Quay video hoặc chụp ảnh Demo | Có minh chứng hệ thống hoạt động |
| 8 | Tổng hợp minh chứng Frontend | Phục vụ báo cáo cuối kỳ |

**Sản phẩm bàn giao:**
- Danh sách chức năng Frontend đã kiểm thử.
- Kết quả kiểm thử tích hợp.
- Kịch bản Demo.
- Video hoặc ảnh minh chứng trong thư mục `/evidence/w4/lam/`.

---

## 1. Tổng quan công việc Tuần 4

Trong Tuần 4, nhóm hoàn tất giai đoạn kiểm thử tổng thể, rà soát chi phí, tối ưu và dọn dẹp tài nguyên AWS không cần thiết, đồng thời tổng hợp minh chứng phục vụ Demo và báo cáo cuối kỳ cho hệ thống **Online Library Management System (`LibraryMgmt`)**:
1. **Backend, Database & AWS:** Kiểm thử toàn bộ API, kết nối RDS MySQL, tính toàn vẹn dữ liệu, kết quả E2E, phân tích chi phí trên Cost Explorer, dọn dẹp tài nguyên thử nghiệm và ghi nhận trạng thái cuối cùng.
2. **Frontend, tích hợp & Demo:** Kiểm thử kết nối Frontend–Backend, xác minh object và đường dẫn ảnh bìa trên Amazon S3, kiểm thử luồng nghiệp vụ người dùng và ghi nhận các trường hợp lỗi phát sinh để xử lý.

---

## 2. Kiểm thử Backend, Database, Chi phí & Dọn dẹp AWS

**Người thực hiện:** Hoàng Trọng Hoàn (24110214) — Phụ trách Backend, Database và AWS

### 2.1. Mục tiêu
Xác nhận hệ thống Backend và Database hoạt động ổn định sau tích hợp, đảm bảo tính toàn vẹn dữ liệu, đối chiếu chi phí sử dụng AWS và thu hồi các tài nguyên thử nghiệm không còn sử dụng.

### 2.2. Liên kết GitHub & Commit
- **Repository chung:** `https://github.com/hoanghoan717273-debug/LibraryMgmt.git`
- **Thư mục minh chứng:** `https://github.com/hoanghoan717273-debug/LibraryMgmt/tree/feature/hoan/evidence/w4/hoan`
- **Commit:** `4c33f61` — `docs(w4): add testing, cost review and cleanup evidence - Hoan`

### 2.3. Các bước thực hiện

#### Kiểm thử Backend, kết nối RDS & tính toàn vẹn dữ liệu
Xác nhận tiến trình khởi động Backend, kết nối tới Database/RDS MySQL, kết quả kiểm thử API/E2E và kiểm tra tính toàn vẹn dữ liệu trước khi ghi nhận trạng thái nghiệm thu cuối cùng.

| Minh chứng | Nội dung xác nhận | Ảnh |
| :--- | :--- | :--- |
| Hình 1 -- Backend Startup | Backend khởi động thành công, sẵn sàng phục vụ. | ![Hình 1 -- Backend Startup](/evidence/w4/hoan/H01_Backend_Startup.png) |
| Hình 2 -- Database Connection | Xác nhận kết nối tới cơ sở dữ liệu hoạt động. | ![Hình 2 -- Database Connection](/evidence/w4/hoan/H02_Database_Connection.png) |
| Hình 3 -- API Testing | Các endpoint API phản hồi đúng kết quả. | ![Hình 3 -- API Testing](/evidence/w4/hoan/H03_API_Testing.png) |
| Hình 4 -- E2E Test Result | Luồng kiểm thử tích hợp đầu-cuối đạt yêu cầu. | ![Hình 4 -- E2E Test Result](/evidence/w4/hoan/H04_E2E_Test_Result.png) |
| Hình 5 -- RDS Connection | Kiểm tra kết nối trực tiếp tới instance RDS. | ![Hình 5 -- RDS Connection](/evidence/w4/hoan/H05_RDS_Connection.png) |
| Hình 6 -- Database Integrity | Không phát sinh dữ liệu sai hoặc mất liên kết. | ![Hình 6 -- Database Integrity](/evidence/w4/hoan/H06_Database_Integrity.png) |

#### Kiểm tra chi phí, rà soát & dọn dẹp tài nguyên AWS
Đối chiếu chi phí trên Cost Explorer, rà soát danh sách tài nguyên hiện có, thực hiện xóa/thu hồi tài nguyên không còn sử dụng và đối chiếu trạng thái cuối cùng của Backend/Database.

| Minh chứng | Nội dung xác nhận | Ảnh |
| :--- | :--- | :--- |
| Hình 7 -- AWS Cost Explorer | Theo dõi và xác định dịch vụ phát sinh chi phí. | ![Hình 7 -- AWS Cost Explorer](/evidence/w4/hoan/H07_AWS_Cost_Explorer.png) |
| Hình 8 -- AWS Resource Review | Danh sách tài nguyên AWS trước khi dọn dẹp. | ![Hình 8 -- AWS Resource Review](/evidence/w4/hoan/H09_AWS_Resource_Review.png) |
| Hình 9 -- AWS Cleanup | Thao tác xóa/thu hồi tài nguyên không cần thiết. | ![Hình 9 -- AWS Cleanup](/evidence/w4/hoan/H10_AWS_Cleanup.png) |
| Hình 10 -- AWS Cleanup Result | Xác nhận tài nguyên dư thừa đã được loại bỏ. | ![Hình 10 -- AWS Cleanup Result](/evidence/w4/hoan/H11_AWS_Cleanup_Result.png) |
| Hình 11 -- Final Backend Result | Trạng thái nghiệm thu cuối cùng của Backend. | ![Hình 11 -- Final Backend Result](/evidence/w4/hoan/H12_Final_Backend_Result.png) |
| Hình 12 -- Final Database Result | Trạng thái nghiệm thu cuối cùng của Database. | ![Hình 12 -- Final Database Result](/evidence/w4/hoan/H13_Final_Database_Result.png) |

### 2.4. Khó khăn và cách xử lý
- **Rà soát chi phí và dọn dẹp tài nguyên:** Cần tách biệt rõ tài nguyên thử nghiệm dư thừa với các thành phần cần giữ lại để đối chiếu nghiệm thu; đã chụp ảnh trước và sau khi dọn dẹp.
- **Tệp rác trong thư mục minh chứng:** Thư mục trên GitHub có tệp `desktop.ini` phát sinh từ Windows; cần thêm vào `.gitignore` ở các lần cập nhật sau.

---

## 3. Kiểm thử Frontend, Tài nguyên S3 & Luồng người dùng

**Người thực hiện:** Nguyễn Đình A Lâm (24110268) — Phụ trách Frontend, tích hợp và Demo

### 3.1. Liên kết GitHub & Commit
- **Repository chung:** `https://github.com/hoanghoan717273-debug/LibraryMgmt.git`
- **Thư mục minh chứng:** `https://github.com/hoanghoan717273-debug/LibraryMgmt/tree/main/evidence/w4/lam`
- **Commit gần nhất:** `8dc9714` — `test:giao dien` (kèm `test: verify S3 assets and book covers`)

### 3.2. Chi tiết công việc đã thực hiện
- **Tích hợp Frontend – Backend & S3:** Kiểm tra kết nối giữa giao diện và API, xác minh object ảnh bìa trên S3, hiển thị bìa sách trên web, mã phản hồi HTTP `200` trong Network tab và tính khớp của `cover_url`.
- **Kiểm thử chức năng & ghi nhận lỗi:** Thực hiện kiểm thử đăng ký/đăng nhập, nhập sai mật khẩu, tìm sách, mượn sách, trả sách; đồng thời ghi nhận riêng các trường hợp lỗi (`lỗi trả sách.png`, `lỗi đăng ký.png`) để khoanh vùng xử lý.

### 3.3. Minh chứng Frontend, S3 & Kiểm thử người dùng

| Minh chứng | Nội dung xác nhận | Ảnh |
| :--- | :--- | :--- |
| Hình 13 -- Check Frontend Backend | Xác minh kết nối giữa Frontend và Backend. | ![Hình 13 -- Check Frontend Backend](/evidence/w4/lam/03_check_frontend_backend.png) |
| Hình 14 -- S3 Objects | Xác nhận tệp ảnh bìa đã được tải lên S3. | ![Hình 14 -- S3 Objects](/evidence/w4/lam/05a-s3-objects.png) |
| Hình 15 -- Web Covers | Ảnh bìa sách hiển thị đúng trên giao diện web. | ![Hình 15 -- Web Covers](/evidence/w4/lam/05b-web-covers.png) |
| Hình 16 -- Network 200 | Request tải tài nguyên trả về HTTP `200`. | ![Hình 16 -- Network 200](/evidence/w4/lam/05c-network-200.png) |
| Hình 17 -- Cover URL | Đường dẫn `cover_url` khớp với dữ liệu lưu trữ. | ![Hình 17 -- Cover URL](/evidence/w4/lam/05d-cover-url.png) |
| Hình 18 -- Đăng ký & đăng nhập | Kiểm thử luồng đăng ký và đăng nhập. | ![Hình 18 -- Đăng ký & đăng nhập](/evidence/w4/lam/test%20%C4%91%C4%83ng%20k%C3%BD%20%C4%91%C4%83ng%20nh%E1%BA%ADp.png) |
| Hình 19 -- Nhập sai mật khẩu | Kiểm thử phản hồi khi nhập sai mật khẩu. | ![Hình 19 -- Nhập sai mật khẩu](/evidence/w4/lam/test%20nh%E1%BA%ADp%20sai%20m%E1%BA%ADt%20kh%E1%BA%A9u.png) |
| Hình 20 -- Tìm sách | Kiểm thử chức năng tìm kiếm sách. | ![Hình 20 -- Tìm sách](/evidence/w4/lam/test%20t%C3%ACm%20s%C3%A1ch.png) |
| Hình 21 -- Mượn sách | Kiểm thử luồng mượn sách. | ![Hình 21 -- Mượn sách](/evidence/w4/lam/test%20m%C6%B0%E1%BB%A3n%20s%C3%A1ch.png) |
| Hình 22 -- Trả sách | Kiểm thử luồng trả sách. | ![Hình 22 -- Trả sách](/evidence/w4/lam/test%20tr%E1%BA%A3%20s%C3%A1ch.png) |
| Hình 23 -- Lỗi đăng ký | Ghi nhận trường hợp lỗi phát sinh khi đăng ký. | ![Hình 23 -- Lỗi đăng ký](/evidence/w4/lam/l%E1%BB%97i%20%C4%91%C4%83ng%20k%C3%BD.png) |
| Hình 24 -- Lỗi trả sách | Ghi nhận trường hợp lỗi phát sinh khi trả sách. | ![Hình 24 -- Lỗi trả sách](/evidence/w4/lam/l%E1%BB%97i%20tr%E1%BA%A3%20s%C3%A1ch.png) |

### 3.4. Khó khăn và cách xử lý
- **Lỗi phát sinh ở luồng đăng ký và trả sách:** Đã ghi nhận ảnh minh chứng lỗi để đối chiếu payload Frontend, phản hồi API và điều kiện ràng buộc/trigger ở Database trước khi chốt kịch bản Demo.

---

## 4. Trạng thái hoàn thành Tuần 4

- [x] Kiểm thử toàn bộ Backend API, kết nối RDS MySQL, tính toàn vẹn dữ liệu và kết quả E2E.
- [x] Kiểm tra chi phí AWS, rà soát tài nguyên, tối ưu và dọn dẹp tài nguyên không cần thiết.
- [x] Kiểm thử tích hợp Frontend–Backend, xác minh tài nguyên ảnh bìa trên S3.
- [x] Kiểm thử các chức năng người dùng và ghi nhận các trường hợp lỗi phát sinh.
- [x] Tổng hợp đầy đủ minh chứng hình ảnh của cả hai thành viên trên GitHub phục vụ Demo và báo cáo cuối kỳ.

---

## 5. Sử dụng AI hỗ trợ nhóm

Trong Tuần 4, nhóm sử dụng AI như công cụ hỗ trợ rà soát checklist kiểm thử, tổng hợp cấu trúc báo cáo và đối chiếu các đầu mục minh chứng; toàn bộ thao tác thực tế, kiểm thử hệ thống, quản lý chi phí/dọn dẹp AWS và nghiệm thu đều do thành viên nhóm trực tiếp thực hiện.

### 5.1. Các hạng mục AI hỗ trợ hướng dẫn
- Hỗ trợ sắp xếp và đối chiếu danh mục kiểm thử (API, E2E, S3, luồng người dùng) và cách trình bày bảng ghi nhận lỗi.
- Hỗ trợ rà soát bố cục báo cáo tổng hợp cuối kỳ và liên kết minh chứng.

### 5.2. Các hạng mục nhóm tự thực hiện và kiểm chứng
- **Hoàng Trọng Hoàn:** Thực hiện kiểm thử Backend/Database, kiểm tra Cost Explorer, dọn dẹp tài nguyên AWS, xác nhận trạng thái cuối cùng và commit minh chứng (`4c33f61`).
- **Nguyễn Đình A Lâm:** Thực hiện kiểm thử giao diện/luồng người dùng, xác minh S3/cover URL, ghi nhận lỗi phát sinh, chuẩn bị minh chứng Demo và commit (`8dc9714`).

---

## 6. Tổng kết & Bàn giao cuối kỳ

Tuần 4 đã khép lại chuỗi triển khai và kiểm thử hệ thống **Online Library Management System (`LibraryMgmt`)** với đầy đủ minh chứng về vận hành, tích hợp S3/Backend/Database, rà soát chi phí, dọn dẹp tài nguyên AWS và ghi nhận lỗi để phục vụ buổi Demo và báo cáo cuối kỳ[cite: 6, 7, 8, 9].
