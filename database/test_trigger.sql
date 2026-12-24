-- Test borrow/return triggers. Run one block at a time. Ends with ROLLBACK, so no data is kept.
USE library_database;
SELECT TRIGGER_NAME, ACTION_TIMING, EVENT_MANIPULATION, EVENT_OBJECT_TABLE
FROM information_schema.TRIGGERS WHERE TRIGGER_SCHEMA='library_database';

-- Block 1: pick an active user and an available copy
START TRANSACTION;
SET @uid  = (SELECT id FROM users WHERE account_status='ACTIVE' LIMIT 1);
SET @copy = (SELECT id FROM book_copies WHERE status='AVAILABLE' LIMIT 1);
SELECT @uid AS user_id, id, barcode, status FROM book_copies WHERE id=@copy;

-- Block 2: borrow, the copy must become BORROWED
INSERT INTO borrow_records(user_id,copy_id,due_date,status)
VALUES(@uid,@copy,DATE_ADD(NOW(), INTERVAL 7 DAY),'BORROWED');
SET @rec = LAST_INSERT_ID();
SELECT id, barcode, status FROM book_copies WHERE id=@copy;

-- Block 3: borrow the same copy again, this MUST fail with an error
INSERT INTO borrow_records(user_id,copy_id,due_date,status)
VALUES(@uid,@copy,DATE_ADD(NOW(), INTERVAL 7 DAY),'BORROWED');

-- Block 4: return, the copy must become AVAILABLE
UPDATE borrow_records SET status='RETURNED' WHERE id=@rec;
SELECT br.id, br.status AS record_status, br.return_date, bc.status AS copy_status
FROM borrow_records br JOIN book_copies bc ON bc.id=br.copy_id WHERE br.id=@rec;

-- Block 5: clean up
ROLLBACK;