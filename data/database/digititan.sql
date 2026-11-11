-- Digititan newsletter database for phpMyAdmin / MySQL
-- users: name, email, and whether the person has unsubscribed
-- platforms: Website, Training, and Online Store
-- audiences: Learners, Clients, and Subscribers
-- user_platforms and user_audiences: which platforms and audiences each person belongs to
-- newsletters: subject, preheader, message, and uploaded PDF
-- newsletter_platforms and newsletter_audiences: who each newsletter is aimed at
-- sends: each test email or campaign send
-- send_recipients: people included in a send; delivered, bounced, and opened stay empty until a mail provider reports them
SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS send_recipients;
DROP TABLE IF EXISTS sends;
DROP TABLE IF EXISTS newsletter_audiences;
DROP TABLE IF EXISTS newsletter_platforms;
DROP TABLE IF EXISTS newsletters;
DROP TABLE IF EXISTS user_audiences;
DROP TABLE IF EXISTS user_platforms;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS audiences;
DROP TABLE IF EXISTS platforms;

CREATE TABLE platforms (
  id VARCHAR(32) NOT NULL,
  label VARCHAR(64) NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE audiences (
  id VARCHAR(32) NOT NULL,
  label VARCHAR(64) NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE users (
  id VARCHAR(64) NOT NULL,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  unsubscribed TINYINT(1) NOT NULL DEFAULT 0,
  created_at VARCHAR(40) NOT NULL,
  updated_at VARCHAR(40) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE user_platforms (
  user_id VARCHAR(64) NOT NULL,
  platform_id VARCHAR(32) NOT NULL,
  PRIMARY KEY (user_id, platform_id),
  CONSTRAINT fk_user_platforms_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_user_platforms_platform FOREIGN KEY (platform_id) REFERENCES platforms (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE user_audiences (
  user_id VARCHAR(64) NOT NULL,
  audience_id VARCHAR(32) NOT NULL,
  PRIMARY KEY (user_id, audience_id),
  CONSTRAINT fk_user_audiences_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_user_audiences_audience FOREIGN KEY (audience_id) REFERENCES audiences (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE newsletters (
  id VARCHAR(64) NOT NULL,
  subject VARCHAR(255) NOT NULL DEFAULT '',
  preheader VARCHAR(255) NOT NULL DEFAULT '',
  body TEXT NOT NULL,
  pdf_name VARCHAR(255) NOT NULL DEFAULT '',
  pdf_url VARCHAR(255) NOT NULL DEFAULT '',
  exclude_unsubscribed TINYINT(1) NOT NULL DEFAULT 1,
  created_at VARCHAR(40) NOT NULL,
  updated_at VARCHAR(40) NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE newsletter_platforms (
  newsletter_id VARCHAR(64) NOT NULL,
  platform_id VARCHAR(32) NOT NULL,
  PRIMARY KEY (newsletter_id, platform_id),
  CONSTRAINT fk_newsletter_platforms_newsletter FOREIGN KEY (newsletter_id) REFERENCES newsletters (id) ON DELETE CASCADE,
  CONSTRAINT fk_newsletter_platforms_platform FOREIGN KEY (platform_id) REFERENCES platforms (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE newsletter_audiences (
  newsletter_id VARCHAR(64) NOT NULL,
  audience_id VARCHAR(32) NOT NULL,
  PRIMARY KEY (newsletter_id, audience_id),
  CONSTRAINT fk_newsletter_audiences_newsletter FOREIGN KEY (newsletter_id) REFERENCES newsletters (id) ON DELETE CASCADE,
  CONSTRAINT fk_newsletter_audiences_audience FOREIGN KEY (audience_id) REFERENCES audiences (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE sends (
  id VARCHAR(64) NOT NULL,
  newsletter_id VARCHAR(64) NOT NULL,
  type VARCHAR(16) NOT NULL,
  sent_at VARCHAR(40) NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT fk_sends_newsletter FOREIGN KEY (newsletter_id) REFERENCES newsletters (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE send_recipients (
  send_id VARCHAR(64) NOT NULL,
  email VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  user_id VARCHAR(64) NULL,
  delivered TINYINT(1) NULL,
  bounced TINYINT(1) NULL,
  opened TINYINT(1) NULL,
  PRIMARY KEY (send_id, email),
  CONSTRAINT fk_send_recipients_send FOREIGN KEY (send_id) REFERENCES sends (id) ON DELETE CASCADE,
  CONSTRAINT fk_send_recipients_user FOREIGN KEY (user_id) REFERENCES users (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO platforms (id, label) VALUES ('store', 'Online Store');
INSERT INTO platforms (id, label) VALUES ('training', 'Training');
INSERT INTO platforms (id, label) VALUES ('website', 'Website');
INSERT INTO audiences (id, label) VALUES ('client', 'Clients');
INSERT INTO audiences (id, label) VALUES ('learner', 'Learners');
INSERT INTO audiences (id, label) VALUES ('subscriber', 'Subscribers');
INSERT INTO users (id, name, email, unsubscribed, created_at, updated_at) VALUES ('c1', 'Amahle Dlamini', 'amahle@example.com', '0', '2026-11-11T12:02:05.189Z', '2026-11-11T12:02:05.189Z');
INSERT INTO users (id, name, email, unsubscribed, created_at, updated_at) VALUES ('c9', 'Fatima Essop', 'fatima@example.com', '1', '2026-11-11T12:02:05.189Z', '2026-11-11T12:02:05.189Z');
INSERT INTO users (id, name, email, unsubscribed, created_at, updated_at) VALUES ('c6', 'Johan Venter', 'johan@example.com', '0', '2026-11-11T12:02:05.189Z', '2026-11-11T12:02:05.189Z');
INSERT INTO users (id, name, email, unsubscribed, created_at, updated_at) VALUES ('c10', 'Karabo Molefe', 'karabo@example.com', '1', '2026-11-11T12:02:05.189Z', '2026-11-11T12:02:05.189Z');
INSERT INTO users (id, name, email, unsubscribed, created_at, updated_at) VALUES ('c3', 'Lerato Mokoena', 'lerato@example.com', '0', '2026-11-11T12:02:05.189Z', '2026-11-11T12:02:05.189Z');
INSERT INTO users (id, name, email, unsubscribed, created_at, updated_at) VALUES ('c5', 'Nomsa Pillay', 'nomsa@example.com', '0', '2026-11-11T12:02:05.189Z', '2026-11-11T12:02:05.189Z');
INSERT INTO users (id, name, email, unsubscribed, created_at, updated_at) VALUES ('c8', 'Peter Naidoo', 'peter@example.com', '1', '2026-11-11T12:02:05.189Z', '2026-11-11T12:02:05.189Z');
INSERT INTO users (id, name, email, unsubscribed, created_at, updated_at) VALUES ('c4', 'Sipho Khumalo', 'sipho@example.com', '0', '2026-11-11T12:02:05.189Z', '2026-11-11T12:02:05.189Z');
INSERT INTO users (id, name, email, unsubscribed, created_at, updated_at) VALUES ('c2', 'Thabo Nkosi', 'thabo@example.com', '0', '2026-11-11T12:02:05.189Z', '2026-11-11T12:02:05.189Z');
INSERT INTO users (id, name, email, unsubscribed, created_at, updated_at) VALUES ('c7', 'Zanele Mthembu', 'zanele@example.com', '0', '2026-11-11T12:02:05.189Z', '2026-11-11T12:02:05.189Z');
INSERT INTO user_platforms (user_id, platform_id) VALUES ('c1', 'website');
INSERT INTO user_platforms (user_id, platform_id) VALUES ('c10', 'website');
INSERT INTO user_platforms (user_id, platform_id) VALUES ('c2', 'training');
INSERT INTO user_platforms (user_id, platform_id) VALUES ('c3', 'store');
INSERT INTO user_platforms (user_id, platform_id) VALUES ('c4', 'training');
INSERT INTO user_platforms (user_id, platform_id) VALUES ('c4', 'website');
INSERT INTO user_platforms (user_id, platform_id) VALUES ('c5', 'store');
INSERT INTO user_platforms (user_id, platform_id) VALUES ('c5', 'website');
INSERT INTO user_platforms (user_id, platform_id) VALUES ('c6', 'store');
INSERT INTO user_platforms (user_id, platform_id) VALUES ('c6', 'training');
INSERT INTO user_platforms (user_id, platform_id) VALUES ('c7', 'store');
INSERT INTO user_platforms (user_id, platform_id) VALUES ('c7', 'training');
INSERT INTO user_platforms (user_id, platform_id) VALUES ('c7', 'website');
INSERT INTO user_platforms (user_id, platform_id) VALUES ('c8', 'training');
INSERT INTO user_platforms (user_id, platform_id) VALUES ('c9', 'store');
INSERT INTO user_audiences (user_id, audience_id) VALUES ('c1', 'subscriber');
INSERT INTO user_audiences (user_id, audience_id) VALUES ('c10', 'subscriber');
INSERT INTO user_audiences (user_id, audience_id) VALUES ('c2', 'learner');
INSERT INTO user_audiences (user_id, audience_id) VALUES ('c3', 'client');
INSERT INTO user_audiences (user_id, audience_id) VALUES ('c4', 'learner');
INSERT INTO user_audiences (user_id, audience_id) VALUES ('c4', 'subscriber');
INSERT INTO user_audiences (user_id, audience_id) VALUES ('c5', 'client');
INSERT INTO user_audiences (user_id, audience_id) VALUES ('c5', 'subscriber');
INSERT INTO user_audiences (user_id, audience_id) VALUES ('c6', 'client');
INSERT INTO user_audiences (user_id, audience_id) VALUES ('c6', 'learner');
INSERT INTO user_audiences (user_id, audience_id) VALUES ('c7', 'client');
INSERT INTO user_audiences (user_id, audience_id) VALUES ('c7', 'learner');
INSERT INTO user_audiences (user_id, audience_id) VALUES ('c7', 'subscriber');
INSERT INTO user_audiences (user_id, audience_id) VALUES ('c8', 'learner');
INSERT INTO user_audiences (user_id, audience_id) VALUES ('c9', 'client');

SET FOREIGN_KEY_CHECKS = 1;
