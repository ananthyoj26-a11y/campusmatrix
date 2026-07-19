-- CampusMatrix Database Initialization Script

-- Create Database
CREATE DATABASE IF NOT EXISTS campusmatrix;
USE campusmatrix;

-- Enable foreign key constraints
SET FOREIGN_KEY_CHECKS = 1;

-- Index optimization settings
SET SESSION sql_mode='STRICT_TRANS_TABLES';

-- Create indexes for better query performance
ALTER TABLE User ADD INDEX idx_email (email);
ALTER TABLE User ADD INDEX idx_role (role);
ALTER TABLE User ADD INDEX idx_created_at (createdAt);

ALTER TABLE Student ADD INDEX idx_user_id (userId);
ALTER TABLE Student ADD INDEX idx_is_placed (isPlaced);
ALTER TABLE Student ADD INDEX idx_branch (branch);

ALTER TABLE GpaHistory ADD INDEX idx_student_id (studentId);
ALTER TABLE Attendance ADD INDEX idx_student_id (studentId);
ALTER TABLE Attendance ADD INDEX idx_course_id (courseId);

ALTER TABLE Course ADD INDEX idx_branch (branch);
ALTER TABLE Course ADD INDEX idx_semester (semester);

ALTER TABLE JobPosting ADD INDEX idx_company_id (companyId);
ALTER TABLE JobPosting ADD INDEX idx_is_active (isActive);
ALTER TABLE JobPosting ADD INDEX idx_created_at (createdAt);

ALTER TABLE JobApplication ADD INDEX idx_user_id (userId);
ALTER TABLE JobApplication ADD INDEX idx_job_posting_id (jobPostingId);
ALTER TABLE JobApplication ADD INDEX idx_status (status);

ALTER TABLE CodingProblem ADD INDEX idx_difficulty (difficulty);
ALTER TABLE CodingProblem ADD INDEX idx_category (category);

ALTER TABLE ForumPosting ADD INDEX idx_user_id (userId);
ALTER TABLE ForumPosting ADD INDEX idx_type (type);
ALTER TABLE ForumPosting ADD INDEX idx_created_at (createdAt);

ALTER TABLE Event ADD INDEX idx_type (type);
ALTER TABLE Event ADD INDEX idx_status (status);
ALTER TABLE Event ADD INDEX idx_start_date (startDate);

ALTER TABLE Notification ADD INDEX idx_user_id (userId);
ALTER TABLE Notification ADD INDEX idx_is_read (isRead);

ALTER TABLE AuditLog ADD INDEX idx_user_id (userId);
ALTER TABLE AuditLog ADD INDEX idx_action (action);
ALTER TABLE AuditLog ADD INDEX idx_created_at (createdAt);

-- Complete! Database is ready for use
PRINT 'Database initialization complete!';
