-- =====================================================
-- Military Asset Management System - Full Database Setup
-- Prefix: mrt_
-- created_at uses DATETIME
-- =====================================================

-- =====================================================
-- 1. CREATE DATABASE
-- =====================================================
CREATE DATABASE IF NOT EXISTS military_assets;
USE military_assets;

-- =====================================================
-- 2. USERS TABLE
-- =====================================================
CREATE TABLE mrt_users (
    mrt_usr_id INT PRIMARY KEY AUTO_INCREMENT,
    mrt_usr_username VARCHAR(100) UNIQUE NOT NULL,
    mrt_usr_password VARCHAR(255) NOT NULL,
    mrt_usr_role ENUM('admin','base_commander','logistics_officer') NOT NULL,
    mrt_bas_id INT NULL,
    mrt_usr_created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- 3. BASES TABLE
-- =====================================================
CREATE TABLE mrt_bases (
    mrt_bas_id INT PRIMARY KEY AUTO_INCREMENT,
    mrt_bas_name VARCHAR(100) NOT NULL,
    mrt_bas_location VARCHAR(255),
    mrt_bas_created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- 4. EQUIPMENT TYPES TABLE
-- =====================================================
CREATE TABLE mrt_equipment_types (
    mrt_eqt_id INT PRIMARY KEY AUTO_INCREMENT,
    mrt_eqt_name VARCHAR(100) NOT NULL,
    mrt_eqt_category VARCHAR(50),
    mrt_eqt_created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- 5. PURCHASES TABLE
-- =====================================================
CREATE TABLE mrt_purchases (
    mrt_pur_id INT PRIMARY KEY AUTO_INCREMENT,
    mrt_bas_id INT NOT NULL,
    mrt_eqt_id INT NOT NULL,
    mrt_pur_quantity INT NOT NULL,
    mrt_pur_purchase_date DATE NOT NULL,
    mrt_usr_id INT NOT NULL,
    mrt_pur_created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (mrt_bas_id) REFERENCES mrt_bases(mrt_bas_id),
    FOREIGN KEY (mrt_eqt_id) REFERENCES mrt_equipment_types(mrt_eqt_id),
    FOREIGN KEY (mrt_usr_id) REFERENCES mrt_users(mrt_usr_id)
);

-- =====================================================
-- 6. TRANSFERS TABLE
-- =====================================================
CREATE TABLE mrt_transfers (
    mrt_trf_id INT PRIMARY KEY AUTO_INCREMENT,
    mrt_trf_from_bas_id INT NOT NULL,
    mrt_trf_to_bas_id INT NOT NULL,
    mrt_eqt_id INT NOT NULL,
    mrt_trf_quantity INT NOT NULL,
    mrt_trf_transfer_date DATE NOT NULL,
    mrt_usr_id INT NOT NULL,
    mrt_trf_created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (mrt_trf_from_bas_id) REFERENCES mrt_bases(mrt_bas_id),
    FOREIGN KEY (mrt_trf_to_bas_id) REFERENCES mrt_bases(mrt_bas_id),
    FOREIGN KEY (mrt_eqt_id) REFERENCES mrt_equipment_types(mrt_eqt_id),
    FOREIGN KEY (mrt_usr_id) REFERENCES mrt_users(mrt_usr_id)
);

-- =====================================================
-- 7. ASSIGNMENTS TABLE
-- =====================================================
CREATE TABLE mrt_assignments (
    mrt_asg_id INT PRIMARY KEY AUTO_INCREMENT,
    mrt_bas_id INT NOT NULL,
    mrt_eqt_id INT NOT NULL,
    mrt_asg_quantity INT NOT NULL,
    mrt_asg_assigned_to VARCHAR(255) NOT NULL,
    mrt_asg_assignment_date DATE NOT NULL,
    mrt_usr_id INT NOT NULL,
    mrt_asg_created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (mrt_bas_id) REFERENCES mrt_bases(mrt_bas_id),
    FOREIGN KEY (mrt_eqt_id) REFERENCES mrt_equipment_types(mrt_eqt_id),
    FOREIGN KEY (mrt_usr_id) REFERENCES mrt_users(mrt_usr_id)
);

-- =====================================================
-- 8. EXPENDITURES TABLE
-- =====================================================
CREATE TABLE mrt_expenditures (
    mrt_exp_id INT PRIMARY KEY AUTO_INCREMENT,
    mrt_bas_id INT NOT NULL,
    mrt_eqt_id INT NOT NULL,
    mrt_exp_quantity INT NOT NULL,
    mrt_exp_expenditure_date DATE NOT NULL,
    mrt_exp_reason VARCHAR(255),
    mrt_usr_id INT NOT NULL,
    mrt_exp_created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (mrt_bas_id) REFERENCES mrt_bases(mrt_bas_id),
    FOREIGN KEY (mrt_eqt_id) REFERENCES mrt_equipment_types(mrt_eqt_id),
    FOREIGN KEY (mrt_usr_id) REFERENCES mrt_users(mrt_usr_id)
);

-- =====================================================
-- 9. AUDIT LOGS TABLE
-- =====================================================
CREATE TABLE mrt_audit_logs (
    mrt_aud_id INT PRIMARY KEY AUTO_INCREMENT,
    mrt_usr_id INT NOT NULL,
    mrt_aud_action VARCHAR(100) NOT NULL,
    mrt_aud_table_name VARCHAR(50) NOT NULL,
    mrt_aud_record_id INT,
    mrt_aud_details TEXT,
    mrt_aud_created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (mrt_usr_id) REFERENCES mrt_users(mrt_usr_id)
);

-- =====================================================
-- 10. ADD FOREIGN KEY FOR USERS BASE ID
-- =====================================================
ALTER TABLE mrt_users
ADD CONSTRAINT fk_users_base
FOREIGN KEY (mrt_bas_id) REFERENCES mrt_bases(mrt_bas_id);

-- =====================================================
-- 11. SAMPLE DATA - BASES
-- =====================================================
INSERT INTO mrt_bases (mrt_bas_name, mrt_bas_location) VALUES
('Base Alpha', 'Northern Region'),
('Base Bravo', 'Southern Region'),
('Base Charlie', 'Eastern Region');

-- =====================================================
-- 12. SAMPLE DATA - EQUIPMENT TYPES
-- =====================================================
INSERT INTO mrt_equipment_types (mrt_eqt_name, mrt_eqt_category) VALUES
('M4 Rifle', 'Weapons'),
('AK-47', 'Weapons'),
('Humvee', 'Vehicles'),
('Tank M1A2', 'Vehicles'),
('9mm Ammunition', 'Ammunition'),
('5.56mm Ammunition', 'Ammunition');

-- =====================================================
-- 13. SAMPLE USERS
-- =====================================================
INSERT INTO mrt_users (
    mrt_usr_username,
    mrt_usr_password,
    mrt_usr_role,
    mrt_bas_id
) VALUES
('admin', 'admin123', 'admin', NULL),
('commander1', 'commander123', 'base_commander', 1),
('logistics1', 'logistics123', 'logistics_officer', 1);

-- =====================================================
-- 14. INDEXES
-- =====================================================
CREATE INDEX idx_purchases_base ON mrt_purchases(mrt_bas_id);
CREATE INDEX idx_purchases_date ON mrt_purchases(mrt_pur_purchase_date);

CREATE INDEX idx_transfers_from_base ON mrt_transfers(mrt_trf_from_bas_id);
CREATE INDEX idx_transfers_to_base ON mrt_transfers(mrt_trf_to_bas_id);
CREATE INDEX idx_transfers_date ON mrt_transfers(mrt_trf_transfer_date);

CREATE INDEX idx_assignments_base ON mrt_assignments(mrt_bas_id);

CREATE INDEX idx_expenditures_base ON mrt_expenditures(mrt_bas_id);

CREATE INDEX idx_audit_logs_user ON mrt_audit_logs(mrt_usr_id);

-- =====================================================
-- DONE
-- =====================================================