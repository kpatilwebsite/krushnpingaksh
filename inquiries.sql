-- ============================================================
-- Krushnpingaksh Event Venue — Enquiry Submissions Table
-- Run this once in your Hostinger MySQL database
-- ============================================================

CREATE TABLE IF NOT EXISTS `inquiries` (
    `id`          INT UNSIGNED     NOT NULL AUTO_INCREMENT,
    `name`        VARCHAR(120)     NOT NULL,
    `phone`       VARCHAR(20)      NOT NULL,
    `email`       VARCHAR(180)     DEFAULT NULL,
    `event_type`  VARCHAR(80)      NOT NULL,
    `guests`      VARCHAR(30)      NOT NULL,
    `theme`       VARCHAR(120)     DEFAULT NULL,
    `message`     TEXT             DEFAULT NULL,
    `event_date`  DATE             DEFAULT NULL,
    `status`      ENUM('New','Viewed','Replied','Closed') NOT NULL DEFAULT 'New',
    `created_at`  DATETIME         NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_status`     (`status`),
    KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;
