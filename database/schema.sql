-- =============================================================
-- Lakulish Library - Database Schema (MySQL/SQLite)
-- =============================================================

-- Users Table
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(80) NOT NULL UNIQUE,
    email VARCHAR(120) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(120),
    phone VARCHAR(20),
    is_admin BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_username (username),
    INDEX idx_email (email)
);

-- Membership Plans Table
CREATE TABLE membership_plans (
    id INTEGER PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL UNIQUE,
    description TEXT,
    price FLOAT NOT NULL,
    duration_days INTEGER DEFAULT 30,
    features JSON,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Subscriptions Table
CREATE TABLE subscriptions (
    id INTEGER PRIMARY KEY AUTO_INCREMENT,
    user_id INTEGER NOT NULL,
    plan_id INTEGER NOT NULL,
    start_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    end_date TIMESTAMP NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    payment_status VARCHAR(20) DEFAULT 'completed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (plan_id) REFERENCES membership_plans(id)
);

-- User Devices Table (IoT Control)
CREATE TABLE user_devices (
    id INTEGER PRIMARY KEY AUTO_INCREMENT,
    user_id INTEGER NOT NULL,
    device_name VARCHAR(50) NOT NULL,
    device_type VARCHAR(20) NOT NULL,
    status VARCHAR(20) DEFAULT 'off',
    value INTEGER DEFAULT 0,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Facilities Table
CREATE TABLE facilities (
    id INTEGER PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    availability INTEGER DEFAULT 100,
    icon VARCHAR(50),
    is_available BOOLEAN DEFAULT TRUE,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Chat Messages Table
CREATE TABLE chat_messages (
    id INTEGER PRIMARY KEY AUTO_INCREMENT,
    user_id INTEGER,
    user_message TEXT NOT NULL,
    bot_response TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Payments Table
CREATE TABLE payments (
    id INTEGER PRIMARY KEY AUTO_INCREMENT,
    subscription_id INTEGER NOT NULL,
    amount FLOAT NOT NULL,
    payment_method VARCHAR(50) DEFAULT 'upi',
    transaction_id VARCHAR(100) NOT NULL UNIQUE,
    status VARCHAR(20) DEFAULT 'completed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (subscription_id) REFERENCES subscriptions(id)
);

-- =============================================================
-- Sample Data
-- =============================================================

-- Insert Membership Plans
INSERT INTO membership_plans (name, description, price, duration_days, features, is_active) VALUES
('Basic', 'Essential library access with core facilities', 299.0, 30, 
 '["Access during business hours", "Quiet study zones", "Free WiFi", "Basic facilities"]', TRUE),
('Premium', 'Full access with smart device control and priority service', 699.0, 30,
 '["24/7 library access", "Smart device control (lights, fan)", "Priority seating", "All facilities 24/7", "Advanced study zones", "Premium support"]', TRUE);

-- Insert Facilities
INSERT INTO facilities (name, description, availability, icon, is_available) VALUES
('AC (Air Conditioning)', 'Full air conditioning throughout the library with comfortable temperature control', 100, '❄️', TRUE),
('Lighting', 'Bright LED lighting in all study areas for optimal visibility', 100, '💡', TRUE),
('Study Desks', '50+ Individual study desks with ample workspace', 95, '🖥️', TRUE),
('Comfortable Seating', 'Ergonomic chairs suitable for 6+ hours of study', 90, '🪑', TRUE),
('Silent Zones', 'Dedicated quiet areas for focused study and deep work', 100, '🤫', TRUE),
('High-Speed WiFi', 'Reliable internet connectivity throughout the library', 100, '📶', TRUE);

-- Insert Admin User (password: admin123)
INSERT INTO users (username, email, password_hash, full_name, is_admin, is_active) VALUES
('admin', 'admin@lakulish.com', 'scrypt:32768:8:1$...$...', 'Admin User', TRUE, TRUE);

-- =============================================================
-- Indexes for Performance
-- =============================================================

CREATE INDEX idx_subscription_user ON subscriptions(user_id);
CREATE INDEX idx_subscription_status ON subscriptions(is_active);
CREATE INDEX idx_device_user ON user_devices(user_id);
CREATE INDEX idx_chat_user ON chat_messages(user_id);
CREATE INDEX idx_payment_subscription ON payments(subscription_id);
