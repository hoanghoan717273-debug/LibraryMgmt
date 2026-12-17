USE library_management;

-- Register the first account through POST /api/auth/register.
-- Then promote it to ADMIN manually in a trusted local MySQL session:
-- UPDATE users SET role='ADMIN' WHERE username='your-admin-username';
-- Never store a plaintext password or an unverified password hash in this seed file.

INSERT INTO authors(author_name,biography) VALUES
('Nam Cao','Vietnamese writer.'),
('Tô Hoài','Vietnamese writer.'),
('Nguyễn Nhật Ánh','Vietnamese writer.')
ON DUPLICATE KEY UPDATE author_name=VALUES(author_name);

INSERT INTO categories(category_name,description) VALUES
('Văn học','Tác phẩm văn học.'),
('Thiếu nhi','Sách dành cho thiếu nhi.'),
('Kỹ năng sống','Sách kỹ năng và phát triển bản thân.')
ON DUPLICATE KEY UPDATE category_name=VALUES(category_name);

INSERT INTO books(title,isbn,publisher,publication_year,language,description,cover_url) VALUES
('Chí Phèo','9780000000001','Văn học',1941,'Vietnamese','Tác phẩm của Nam Cao.',NULL),
('Dế Mèn phiêu lưu ký','9780000000002','Kim Đồng',1941,'Vietnamese','Tác phẩm của Tô Hoài.',NULL),
('Mắt biếc','9780000000003','Trẻ',1990,'Vietnamese','Tác phẩm của Nguyễn Nhật Ánh.',NULL)
ON DUPLICATE KEY UPDATE title=VALUES(title);

INSERT IGNORE INTO book_authors(book_id,author_id)
SELECT b.id,a.id FROM books b JOIN authors a ON
(b.title='Chí Phèo' AND a.author_name='Nam Cao') OR
(b.title='Dế Mèn phiêu lưu ký' AND a.author_name='Tô Hoài') OR
(b.title='Mắt biếc' AND a.author_name='Nguyễn Nhật Ánh');

INSERT IGNORE INTO book_categories(book_id,category_id)
SELECT b.id,c.id FROM books b JOIN categories c ON
(b.title IN ('Chí Phèo','Mắt biếc') AND c.category_name='Văn học') OR
(b.title='Dế Mèn phiêu lưu ký' AND c.category_name='Thiếu nhi');

INSERT INTO book_copies(book_id,barcode,status,acquired_at)
SELECT b.id, x.barcode,'AVAILABLE',CURRENT_DATE
FROM books b JOIN (
  SELECT 'Chí Phèo' title,'LIB-0001' barcode UNION ALL
  SELECT 'Chí Phèo','LIB-0002' UNION ALL
  SELECT 'Dế Mèn phiêu lưu ký','LIB-0003' UNION ALL
  SELECT 'Mắt biếc','LIB-0004'
) x ON x.title=b.title
ON DUPLICATE KEY UPDATE barcode=VALUES(barcode);
