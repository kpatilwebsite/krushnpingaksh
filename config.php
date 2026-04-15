<?php
// ============================================================
// config.php — Database & Email configuration
// Place in: public_html/config.php
// ⚠  NEVER commit this file with real credentials to Git
// ============================================================

define('DB_HOST',      'localhost');         // Hostinger default
define('DB_NAME',      'your_database_name'); // e.g. u123456789_kp
define('DB_USER',      'your_db_user');       // e.g. u123456789_kpuser
define('DB_PASS',      'your_db_password');   // set in Hostinger panel

define('OWNER_EMAIL',  'owner@yourdomain.com'); // receives enquiry alerts
define('FROM_EMAIL',   'noreply@yourdomain.com'); // must match your domain
