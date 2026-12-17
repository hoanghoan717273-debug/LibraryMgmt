USE library_management;
SHOW TABLES;
SELECT 'users' AS table_name, COUNT(*) AS total FROM users
UNION ALL SELECT 'authors', COUNT(*) FROM authors
UNION ALL SELECT 'categories', COUNT(*) FROM categories
UNION ALL SELECT 'books', COUNT(*) FROM books
UNION ALL SELECT 'book_copies', COUNT(*) FROM book_copies
UNION ALL SELECT 'borrow_records', COUNT(*) FROM borrow_records
UNION ALL SELECT 'book_authors', COUNT(*) FROM book_authors
UNION ALL SELECT 'book_categories', COUNT(*) FROM book_categories;

SELECT b.id,b.title,GROUP_CONCAT(DISTINCT a.author_name) AS authors,
       COUNT(DISTINCT bc.id) AS total_copies,
       SUM(bc.status='AVAILABLE') AS available_copies
FROM books b
LEFT JOIN book_authors ba ON ba.book_id=b.id
LEFT JOIN authors a ON a.id=ba.author_id
LEFT JOIN book_copies bc ON bc.book_id=b.id
GROUP BY b.id,b.title;
