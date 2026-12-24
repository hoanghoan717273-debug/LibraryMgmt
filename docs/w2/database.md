# Cơ sở dữ liệu Hệ thống Quản lý Thư viện Trực tuyến (`library_database`)

Thư mục này chứa mã nguồn thiết kế cơ sở dữ liệu quan hệ (MySQL 8.0+), các ràng buộc toàn vẹn dữ liệu, dữ liệu mẫu phục vụ phát triển/kiểm thử và các truy vấn xác minh cho hệ thống **Online Library Management System (`LibraryMgmt`)**.

---

## 1. Cấu trúc thư mục `database/`

| Tên file | Mục đích |
| :--- | :--- |
| `schema.sql` | Khởi tạo database `library_management` (InnoDB, UTF-8) và định nghĩa 8 bảng cốt lõi cùng khóa chính, khóa ngoại, khóa duy nhất và chỉ mục. |
| `constraints.sql` | Cài đặt các Trigger kiểm tra điều kiện nghiệp vụ và tự động đồng bộ trạng thái bản sao sách khi phát sinh giao dịch mượn/trả. |
| `seed.sql` | Dọn dẹp dữ liệu cũ (tương thích Safe Update Mode), đặt lại `AUTO_INCREMENT` và nạp dữ liệu mẫu (người dùng, tác giả, thể loại, đầu sách, bản sao vật lý và giao dịch mượn). |
| `verify.sql` | Tập hợp các câu lệnh `SHOW TABLES` và `SELECT ... JOIN` để kiểm tra cấu trúc bảng, liên kết tác giả và thống kê tình trạng mượn/trả sau khi nạp dữ liệu. |

---

## 2. Thiết kế lược đồ cơ sở dữ liệu (8 bảng)

### Nhóm thực thể chính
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

### Nhóm bảng quan hệ nhiều-nhiều (N-N)
7. **`book_authors`**: Liên kết đầu sách với tác giả (`book_id`, `author_id` — khóa chính kép).
8. **`book_categories`**: Liên kết đầu sách với thể loại (`book_id`, `category_id` — khóa chính kép).

---

## 3. Các ràng buộc toàn vẹn & nghiệp vụ

### Ràng buộc mức cấu trúc bảng
- **Khóa chính (`PRIMARY KEY`) & Định danh duy nhất (`UNIQUE`):** Chống trùng lặp `username`, `email`, `isbn`, `barcode`, tên tác giả và tên thể loại; ngăn gán trùng tác giả/thể loại vào cùng một đầu sách bằng khóa chính kép.
- **Toàn vẹn tham chiếu (`FOREIGN KEY`):**
  - `ON DELETE RESTRICT` trên `users`, `book_copies`, `authors`, `categories` khi đã có dữ liệu liên kết để bảo toàn lịch sử giao dịch.
  - `ON DELETE CASCADE` trên bảng nối `book_authors`, `book_categories` khi xóa đầu sách.
  - `ON UPDATE CASCADE` trên các khóa ngoại để đồng bộ khi khóa chính thay đổi.

### Ràng buộc nghiệp vụ qua Trigger (`constraints.sql`)
- **Kiểm tra thời gian mượn/trả:** Hạn trả (`due_date`) bắt buộc lớn hơn thời điểm mượn (`borrow_date`); ngày trả (`return_date`) không được sớm hơn `borrow_date`.
- **Kiểm tra tính nhất quán của `return_date`:** Bắt buộc có `return_date` khi phiếu ở trạng thái `RETURNED`; bắt buộc để `NULL` khi phiếu ở trạng thái `BORROWED` hoặc `LOST`.
- **Điều kiện tạo phiếu mượn (`BEFORE INSERT`):**
  - Tài khoản người mượn phải có `account_status = 'ACTIVE'`.
  - Bản sao vật lý phải tồn tại, có `status = 'AVAILABLE'` và chưa có phiếu nào khác đang `BORROWED`.
  - Tự động chuyển `book_copies.status` sang `'BORROWED'` khi phiếu mượn được tạo.
- **Đồng bộ trạng thái khi cập nhật phiếu (`BEFORE UPDATE`):**
  - Chuyển phiếu sang `RETURNED` $\rightarrow$ tự động gán `return_date` (nếu chưa truyền) và đưa bản sao về `'AVAILABLE'`.
  - Chuyển phiếu sang `LOST` $\rightarrow$ cập nhật trạng thái bản sao thành `'LOST'`.
  - Trạng thái bản sao chỉ thay đổi khi trạng thái phiếu thay đổi.
  - Không được đổi `copy_id` của phiếu, không được mở lại phiếu đã `RETURNED`.

---

## 4. Hướng dẫn cài đặt và chạy script

Thực hiện chạy các file SQL trong **MySQL Workbench** hoặc MySQL CLI theo đúng thứ tự sau:

1. **Tạo cấu trúc bảng:** Chạy `schema.sql`.
2. **Gắn trigger ràng buộc nghiệp vụ:** Chạy `constraints.sql`.
3. **Nạp dữ liệu mẫu:** Chạy `seed.sql` *(lưu ý: nếu đã bật trigger tự động chuyển trạng thái bản sao sang `BORROWED` khi thêm phiếu mượn, không chạy lệnh `UPDATE book_copies SET status = 'BORROWED'` trước khi `INSERT INTO borrow_records`)*.
4. **Kiểm tra kết quả:** Chạy `verify.sql` (hoặc các truy vấn kiểm tra) để đối chiếu số lượng bản ghi, danh sách tác giả theo sách, số bản sao khả dụng và phiếu mượn đang hoạt động.

---

## 5. Minh chứng kiểm thử cơ sở dữ liệu (Week 2)

Các ảnh minh chứng dưới đây xác nhận cấu trúc bảng và dữ liệu mẫu sau khi chạy các script SQL cho `library_database` trên nhánh `feature/hoan`:

| Minh chứng | Nội dung xác nhận | Ảnh |
| :--- | :--- | :--- |
<<<<<<< HEAD:docs/w2/database.md
| Danh sách bảng | Xác nhận các bảng trong `library_management` đã được tạo đầy đủ. | ![Database Tables](/evidence/w2/database/2026-12-17-database-tables.png) |
| Dữ liệu đầu sách (`books`) | Xác nhận các bản ghi sách mẫu đã được nạp đúng thông tin. | ![Books Records](/evidence/w2/database/2026-12-17-books-records.png) |
| Bản sao sách (`book_copies`) | Xác nhận các bản sao vật lý (`LIB-0001` ... `LIB-0010`) và trạng thái tương ứng. | ![Book Copies](/evidence/w2/database/2026-12-17-book-copies.png) |
| Liên kết sách - tác giả (`book_authors`) | Xác nhận quan hệ nhiều-nhiều giữa đầu sách và tác giả hoạt động chính xác. | ![Books Authors](/evidence/w2/database/2026-12-17-books-authors.png) |
=======
| Danh sách bảng | Xác nhận các bảng trong `library_database` đã được tạo đầy đủ. | ![Database Tables](../evidence/w2/database/2026-12-17-database-tables.png) |
| Dữ liệu đầu sách (`books`) | Xác nhận các bản ghi sách mẫu đã được nạp đúng thông tin. | ![Books Records](../evidence/w2/database/2026-12-17-books-records.png) |
| Bản sao sách (`book_copies`) | Xác nhận các bản sao vật lý (`LIB-0001` ... `LIB-0010`) và trạng thái tương ứng. | ![Book Copies](../evidence/w2/database/2026-12-17-book-copies.png) |
| Liên kết sách - tác giả (`book_authors`) | Xác nhận quan hệ nhiều-nhiều giữa đầu sách và tác giả hoạt động chính xác. | ![Books Authors](../evidence/w2/database/2026-12-17-books-authors.png) |
>>>>>>> origin/feature/lam:database/readme.md
