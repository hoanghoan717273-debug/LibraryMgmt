-- =========================================================
-- Online Library Management System
-- File: constraints.sql
-- Business & integrity constraints via Triggers (MySQL 8.0+)
-- =========================================================

USE library_management;

DELIMITER $$

-- 1. Kiểm tra trước khi TẠO phiếu mượn (INSERT INTO borrow_records)
DROP TRIGGER IF EXISTS trg_borrow_records_before_insert$$
CREATE TRIGGER trg_borrow_records_before_insert
BEFORE INSERT ON borrow_records
FOR EACH ROW
BEGIN
    DECLARE v_user_status VARCHAR(20);
    DECLARE v_copy_status VARCHAR(20);
    DECLARE v_active_count INT;

    -- Mặc định borrow_date nếu truyền NULL
    IF NEW.borrow_date IS NULL THEN
        SET NEW.borrow_date = CURRENT_TIMESTAMP;
    END IF;

    -- Hạn trả phải sau ngày mượn
    IF NEW.due_date <= NEW.borrow_date THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'due_date must be greater than borrow_date';
    END IF;

    -- Kiểm tra trạng thái return_date theo status lúc insert
    IF NEW.status = 'RETURNED' AND NEW.return_date IS NULL THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'return_date is required when status is RETURNED';
    END IF;

    IF NEW.status IN ('BORROWED', 'LOST') AND NEW.return_date IS NOT NULL THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'return_date must be NULL when status is BORROWED or LOST';
    END IF;

    -- Kiểm tra tài khoản người mượn phải ACTIVE
    SELECT account_status INTO v_user_status
    FROM users
    WHERE id = NEW.user_id;

    IF v_user_status IS NULL OR v_user_status <> 'ACTIVE' THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'User account is not ACTIVE';
    END IF;

    -- Kiểm tra bản sao phải tồn tại và đang AVAILABLE
    SELECT status INTO v_copy_status
    FROM book_copies
    WHERE id = NEW.copy_id;

    IF v_copy_status IS NULL THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Book copy does not exist';
    END IF;

    IF NEW.status = 'BORROWED' AND v_copy_status <> 'AVAILABLE' THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Book copy is not AVAILABLE for borrowing';
    END IF;

    -- Đảm bảo copy_id chưa có phiếu nào khác đang BORROWED
    IF NEW.status = 'BORROWED' THEN
        SELECT COUNT(*) INTO v_active_count
        FROM borrow_records
        WHERE copy_id = NEW.copy_id
          AND status = 'BORROWED';

        IF v_active_count > 0 THEN
            SIGNAL SQLSTATE '45000'
                SET MESSAGE_TEXT = 'This copy already has an active BORROWED record';
        END IF;

        -- Cập nhật trạng thái bản sao sang BORROWED
        UPDATE book_copies
        SET status = 'BORROWED'
        WHERE id = NEW.copy_id;
    END IF;
END$$

-- 2. Kiểm tra & đồng bộ khi CẬP NHẬT phiếu mượn (UPDATE borrow_records)
DROP TRIGGER IF EXISTS trg_borrow_records_before_update$$
CREATE TRIGGER trg_borrow_records_before_update
BEFORE UPDATE ON borrow_records
FOR EACH ROW
BEGIN
    DECLARE v_active_count INT;

    IF NEW.due_date <= NEW.borrow_date THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'due_date must be greater than borrow_date';
    END IF;

    IF NEW.status = 'RETURNED' THEN
        IF NEW.return_date IS NULL THEN
            SET NEW.return_date = CURRENT_TIMESTAMP;
        END IF;

        IF NEW.return_date < NEW.borrow_date THEN
            SIGNAL SQLSTATE '45000'
                SET MESSAGE_TEXT = 'return_date cannot be earlier than borrow_date';
        END IF;

        -- Trả sách -> bản sao chuyển về AVAILABLE (nếu trước đó đang BORROWED/LOST)
        UPDATE book_copies
        SET status = 'AVAILABLE'
        WHERE id = NEW.copy_id;

    ELSEIF NEW.status = 'LOST' THEN
        SET NEW.return_date = NULL;

        UPDATE book_copies
        SET status = 'LOST'
        WHERE id = NEW.copy_id;

    ELSEIF NEW.status = 'BORROWED' THEN
        SET NEW.return_date = NULL;

        SELECT COUNT(*) INTO v_active_count
        FROM borrow_records
        WHERE copy_id = NEW.copy_id
          AND status = 'BORROWED'
          AND id <> NEW.id;

        IF v_active_count > 0 THEN
            SIGNAL SQLSTATE '45000'
                SET MESSAGE_TEXT = 'This copy already has another active BORROWED record';
        END IF;

        UPDATE book_copies
        SET status = 'BORROWED'
        WHERE id = NEW.copy_id;
    END IF;
END$$

DELIMITER ;