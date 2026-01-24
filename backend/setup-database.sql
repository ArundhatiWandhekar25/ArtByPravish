-- ArtByPravish Database Setup Script
-- Run this script as MySQL root user to set up the database

-- Create the database
CREATE DATABASE IF NOT EXISTS artbypravish;

-- Create a dedicated user for the application
CREATE USER IF NOT EXISTS 'artapp'@'localhost' IDENTIFIED BY 'artapp123';

-- Grant all privileges on the database to the user
GRANT ALL PRIVILEGES ON artbypravish.* TO 'artapp'@'localhost';

-- Apply the changes
FLUSH PRIVILEGES;

-- Show databases to verify
SHOW DATABASES;

-- Use the database
USE artbypravish;

-- Show message
SELECT 'Database setup completed successfully!' AS Status;
