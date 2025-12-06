CREATE DATABASE IF NOT EXISTS t99_db;
USE t99_db;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

-- Initial user 'T' with password 'T'
INSERT IGNORE INTO users (username, password) VALUES ('T', '$2b$12$9DZlFM6zBec7Y7jLTtArPen1NGpVj1SvuDAtcsCkopSUhCMOa25e6');
