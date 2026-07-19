# CampusMatrix Database Schema

## Schema Overview

The CampusMatrix database consists of **40+ tables** organized into logical domains:

```
┌─────────────────────────────────────────────┐
│         Authentication & Users (5)          │
├─────────────────────────────────────────────┤
│ User, Student, Faculty, Alumni, Recruiter   │
└─────────────────────────────────────────────┘
         ↓
┌─────────────────────────────────────────────┐
│        Academic Management (7)              │
├─────────────────────────────────────────────┤
│ Course, CourseEnrollment, Assignment,       │
│ StudentAssignment, Attendance, GpaHistory   │
└─────────────────────────────────────────────┘
         ↓
┌─────────────────────────────────────────────┐
│     Career & Skills (9)                    │
├─────────────────────────────────────────────┤
│ Skill, SkillProgression, Certification,    │
│ UserCertification, CareerPath, Resume      │
└─────────────────────────────────────────────┘
         ↓
┌─────────────────────────────────────────────┐
│      Job Portal & Placement (7)            │
├─────────────────────────────────────────────┤
│ Company, JobPosting, JobApplication,       │
│ InterviewSchedule, HiringStatistic         │
└─────────────────────────────────────────────┘
         ↓
┌─────────────────────────────────────────────┐
│      AI & Communications (6)               │
├─────────────────────────────────────────────┤
│ AIConversation, AIMessage, ForumPosting,   │
│ PostingComment, Notification, Cluster      │
└─────────────────────────────────────────────┘
         ↓
┌─────────────────────────────────────────────┐
│    Community & Events (6)                  │
├─────────────────────────────────────────────┤
│ Event, EventRegistration, Team, Club,      │
│ ClubMembership, ClubAnnouncement           │
└─────────────────────────────────────────────┘
         ↓
┌─────────────────────────────────────────────┐
│      Coding Practice (3)                   │
├─────────────────────────────────────────────┤
│ CodingProblem, CodingProblemAttempt,       │
│ CodingTestCase                             │
└─────────────────────────────────────────────┘
```

## Entity Relationship Diagram (Simplified)

```
User (Root Entity)
├─ Student (1:1)
│  ├─ Attendance
│  ├─ GpaHistory
│  ├─ StudentAssignment
│  ├─ CourseEnrollment
│  ├─ JobApplication
│  │  └─ InterviewSchedule
│  ├─ SkillProgression
│  └─ CodingProblemAttempt
│
├─ Faculty (1:1)
│  └─ Course
│     ├─ Attendance
│     └─ Assignment
│
├─ Recruiter (1:1)
│  └─ JobPosting
│     └─ Company
│
├─ Alumni (1:1)
│
├─ AIConversation (1:N)
│  └─ AIMessage
│
├─ ForumPosting (1:N)
│  ├─ PostingComment
│  └─ PostingVote
│
├─ Notification (1:N)
│
└─ EventRegistration
   └─ Event
```

## Table Definitions

### User Management Domain

#### User Table
Primary user authentication and core profile

```sql
CREATE TABLE User (
  id CHAR(36) PRIMARY KEY,           -- UUID
  uid VARCHAR(255) UNIQUE,           -- Firebase UID
  email VARCHAR(255) UNIQUE,
  firstName VARCHAR(100),
  lastName VARCHAR(100),
  phone VARCHAR(20),
  avatar VARCHAR(500),               -- Profile picture URL
  bio TEXT,
  role ENUM('STUDENT', 'FACULTY', 'PLACEMENT_OFFICER', 'CLUB_ADMIN', 'ALUMNI', 'RECRUITER', 'ADMIN'),
  isVerified BOOLEAN DEFAULT false,
  isActive BOOLEAN DEFAULT true,
  emailVerifiedAt DATETIME,
  lastLogin DATETIME,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_email (email),
  INDEX idx_role (role),
  INDEX idx_createdAt (createdAt)
);
```

**Relationships:**
- One User can have at most one Student/Faculty/Alumni/Recruiter profile
- One User can have multiple notifications, conversations, and postings

#### Student Table
Student-specific information

```sql
CREATE TABLE Student (
  id CHAR(36) PRIMARY KEY,
  userId CHAR(36) UNIQUE,
  registrationNumber VARCHAR(50) UNIQUE,
  rollNumber VARCHAR(50) UNIQUE,
  branch VARCHAR(100),               -- Computer Science, Electronics, etc.
  semester INT,
  cgpa FLOAT DEFAULT 0,
  backlogs INT DEFAULT 0,
  isPlaced BOOLEAN DEFAULT false,
  placedCompany VARCHAR(255),
  placedPackage FLOAT,
  joinDate DATETIME,
  
  totalCodingProblems INT DEFAULT 0,
  solvedCodingProblems INT DEFAULT 0,
  codingStreak INT DEFAULT 0,
  certifications INT DEFAULT 0,
  internships INT DEFAULT 0,
  
  resumeScore FLOAT DEFAULT 0,       -- AI-calculated score (0-100)
  careerScore FLOAT DEFAULT 0,       -- AI-calculated score (0-100)
  readinessPercentage FLOAT DEFAULT 0,
  
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE,
  INDEX idx_userId (userId),
  INDEX idx_isPlaced (isPlaced),
  INDEX idx_branch (branch)
);
```

### Academic Domain

#### Course Table
University courses

```sql
CREATE TABLE Course (
  id CHAR(36) PRIMARY KEY,
  name VARCHAR(255),
  code VARCHAR(50) UNIQUE,
  description TEXT,
  credits INT,
  semester INT,
  branch VARCHAR(100),
  
  instructorId CHAR(36),
  FOREIGN KEY (instructorId) REFERENCES Faculty(id) ON DELETE SET NULL,
  
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_branch (branch),
  INDEX idx_semester (semester),
  INDEX idx_instructorId (instructorId)
);
```

#### Attendance Table
Track student attendance in courses

```sql
CREATE TABLE Attendance (
  id CHAR(36) PRIMARY KEY,
  studentId CHAR(36),
  courseId CHAR(36),
  
  present INT DEFAULT 0,
  absent INT DEFAULT 0,
  percentage FLOAT DEFAULT 0,        -- Calculated percentage
  
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  UNIQUE KEY unique_student_course (studentId, courseId),
  FOREIGN KEY (studentId) REFERENCES Student(id) ON DELETE CASCADE,
  FOREIGN KEY (courseId) REFERENCES Course(id) ON DELETE CASCADE,
  INDEX idx_studentId (studentId),
  INDEX idx_courseId (courseId)
);
```

### Career & Skills Domain

#### Skill Table
Taxonomy of technical and soft skills

```sql
CREATE TABLE Skill (
  id CHAR(36) PRIMARY KEY,
  name VARCHAR(100) UNIQUE,
  category VARCHAR(100),             -- "Programming", "Web Dev", "Data Science"
  description TEXT,
  
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_category (category)
);
```

#### SkillProgression Table
Track student's proficiency in each skill

```sql
CREATE TABLE SkillProgression (
  id CHAR(36) PRIMARY KEY,
  userId CHAR(36),
  skillId CHAR(36),
  
  level INT DEFAULT 0,               -- 0: Beginner, 1: Intermediate, 2: Advanced
  proficiency FLOAT DEFAULT 0,       -- 0-100%
  hoursSpent INT DEFAULT 0,
  
  lastUpdated DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  UNIQUE KEY unique_user_skill (userId, skillId),
  FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE,
  FOREIGN KEY (skillId) REFERENCES Skill(id) ON DELETE CASCADE,
  INDEX idx_userId (userId),
  INDEX idx_skillId (skillId)
);
```

#### CareerPath Table
Career track definitions with salary and demand data

```sql
CREATE TABLE CareerPath (
  id CHAR(36) PRIMARY KEY,
  name VARCHAR(255) UNIQUE,
  description LONGTEXT,
  icon VARCHAR(500),                 -- SVG or emoji
  
  avgSalaryEntry FLOAT,              -- Entry-level salary
  avgSalaryMid FLOAT,                -- Mid-level salary
  avgSalarySenior FLOAT,             -- Senior-level salary
  
  demandTrend FLOAT,                 -- 0-100: market demand
  marketGrowth FLOAT,
  
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_name (name)
);
```

### Job Portal Domain

#### JobPosting Table
Job and internship opportunities

```sql
CREATE TABLE JobPosting (
  id CHAR(36) PRIMARY KEY,
  recruiterId CHAR(36),
  companyId CHAR(36),
  
  title VARCHAR(255),
  description LONGTEXT,
  jobType VARCHAR(50),               -- "Full-time", "Internship", "Contract"
  location VARCHAR(255),
  salaryMin FLOAT,
  salaryMax FLOAT,
  currency VARCHAR(10) DEFAULT 'INR',
  
  requiredSkills JSON,               -- Array of skill IDs or names
  eligibilityCriteria JSON,          -- GPA, semester, branch requirements
  
  isActive BOOLEAN DEFAULT true,
  postedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  expiresAt DATETIME,
  
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (recruiterId) REFERENCES Recruiter(id) ON DELETE CASCADE,
  FOREIGN KEY (companyId) REFERENCES Company(id) ON DELETE CASCADE,
  INDEX idx_recruiterId (recruiterId),
  INDEX idx_companyId (companyId),
  INDEX idx_isActive (isActive),
  INDEX idx_createdAt (createdAt)
);
```

#### JobApplication Table
Student applications to jobs

```sql
CREATE TABLE JobApplication (
  id CHAR(36) PRIMARY KEY,
  userId CHAR(36),
  jobPostingId CHAR(36),
  
  status ENUM('APPLIED', 'SHORTLISTED', 'REJECTED', 'INTERVIEW_SCHEDULED', 
              'INTERVIEW_COMPLETED', 'OFFER_RECEIVED', 'OFFER_ACCEPTED', 'OFFER_DECLINED'),
  resumeVersionId CHAR(36),
  
  appliedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  UNIQUE KEY unique_application (userId, jobPostingId),
  FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE,
  FOREIGN KEY (jobPostingId) REFERENCES JobPosting(id) ON DELETE CASCADE,
  INDEX idx_userId (userId),
  INDEX idx_jobPostingId (jobPostingId),
  INDEX idx_status (status)
);
```

#### InterviewSchedule Table
Interview scheduling and tracking

```sql
CREATE TABLE InterviewSchedule (
  id CHAR(36) PRIMARY KEY,
  applicationId CHAR(36),
  userId CHAR(36),
  
  type ENUM('HR', 'TECHNICAL', 'CODING', 'BEHAVIORAL', 'GROUP_DISCUSSION', 'CASE_STUDY', 'MOCK'),
  status ENUM('SCHEDULED', 'COMPLETED', 'CANCELLED'),
  
  scheduledAt DATETIME,
  endTime DATETIME,
  meetingLink VARCHAR(500),
  location VARCHAR(255),
  notes LONGTEXT,
  
  aiRecommendations JSON,            -- AI-generated tips for interview
  
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (applicationId) REFERENCES JobApplication(id) ON DELETE CASCADE,
  FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE,
  INDEX idx_applicationId (applicationId),
  INDEX idx_userId (userId),
  INDEX idx_scheduledAt (scheduledAt)
);
```

### AI & Communication Domain

#### AIConversation Table
Chat histories with AI mentor

```sql
CREATE TABLE AIConversation (
  id CHAR(36) PRIMARY KEY,
  userId CHAR(36),
  
  title VARCHAR(255),
  context LONGTEXT,                  -- Student context, preferences
  
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE,
  INDEX idx_userId (userId),
  INDEX idx_createdAt (createdAt)
);
```

#### AIMessage Table
Individual messages in conversations

```sql
CREATE TABLE AIMessage (
  id CHAR(36) PRIMARY KEY,
  conversationId CHAR(36),
  
  role VARCHAR(50),                  -- "user" or "assistant"
  content LONGTEXT,
  metadata JSON,                     -- Timestamp, token usage, etc.
  
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (conversationId) REFERENCES AIConversation(id) ON DELETE CASCADE,
  INDEX idx_conversationId (conversationId)
);
```

### Community Domain

#### ForumPosting Table
Community forum posts

```sql
CREATE TABLE ForumPosting (
  id CHAR(36) PRIMARY KEY,
  userId CHAR(36),
  
  type ENUM('QUESTION', 'ARTICLE', 'RESOURCE', 'DISCUSSION'),
  title VARCHAR(500),
  content LONGTEXT,
  tags JSON,                         -- Array of tags
  
  viewCount INT DEFAULT 0,
  upvotes INT DEFAULT 0,
  downvotes INT DEFAULT 0,
  
  isResolved BOOLEAN DEFAULT false,
  isPinned BOOLEAN DEFAULT false,
  
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE,
  INDEX idx_userId (userId),
  INDEX idx_type (type),
  INDEX idx_createdAt (createdAt)
);
```

### Event & Club Domain

#### Event Table
Events, workshops, hackathons

```sql
CREATE TABLE Event (
  id CHAR(36) PRIMARY KEY,
  
  title VARCHAR(255),
  description LONGTEXT,
  type ENUM('WORKSHOP', 'SEMINAR', 'HACKATHON', 'PLACEMENT_DRIVE', 'TECHNICAL_TALK', 'NETWORKING', 'COMPETITION'),
  status ENUM('DRAFT', 'PUBLISHED', 'ONGOING', 'COMPLETED', 'CANCELLED'),
  
  startDate DATETIME,
  endDate DATETIME,
  location VARCHAR(255),
  bannerImage VARCHAR(500),
  
  maxParticipants INT,
  currentParticipants INT DEFAULT 0,
  
  creatorId CHAR(36),
  
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_type (type),
  INDEX idx_status (status),
  INDEX idx_startDate (startDate)
);
```

#### Club Table
Student clubs and organizations

```sql
CREATE TABLE Club (
  id CHAR(36) PRIMARY KEY,
  
  name VARCHAR(255) UNIQUE,
  description LONGTEXT,
  icon VARCHAR(500),
  banner VARCHAR(500),
  
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_name (name)
);
```

### Coding Practice Domain

#### CodingProblem Table
Coding practice problems

```sql
CREATE TABLE CodingProblem (
  id CHAR(36) PRIMARY KEY,
  
  title VARCHAR(255),
  description LONGTEXT,
  difficulty VARCHAR(50),            -- "Easy", "Medium", "Hard"
  category VARCHAR(100),             -- "Array", "String", "Tree", "Graph"
  
  templateCode LONGTEXT,
  solutionCode LONGTEXT,
  
  timeLimit INT,                     -- in milliseconds
  spaceLimit INT,                    -- in MB
  
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_difficulty (difficulty),
  INDEX idx_category (category)
);
```

#### CodingProblemAttempt Table
Track problem attempts

```sql
CREATE TABLE CodingProblemAttempt (
  id CHAR(36) PRIMARY KEY,
  userId CHAR(36),
  problemId CHAR(36),
  
  code LONGTEXT,
  language VARCHAR(50),              -- "Python", "Java", "C++", "JavaScript"
  status VARCHAR(100),               -- "Accepted", "Wrong Answer", "Time Limit Exceeded"
  
  executionTime INT,                 -- milliseconds
  memoryUsed INT,                    -- MB
  
  submittedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE,
  FOREIGN KEY (problemId) REFERENCES CodingProblem(id) ON DELETE CASCADE,
  INDEX idx_userId (userId),
  INDEX idx_problemId (problemId),
  INDEX idx_status (status)
);
```

### System Domain

#### Notification Table
User notifications

```sql
CREATE TABLE Notification (
  id CHAR(36) PRIMARY KEY,
  userId CHAR(36),
  
  title VARCHAR(255),
  message LONGTEXT,
  type VARCHAR(50),                  -- "INFO", "WARNING", "ERROR", "SUCCESS"
  actionUrl VARCHAR(500),
  
  isRead BOOLEAN DEFAULT false,
  readAt DATETIME,
  
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE,
  INDEX idx_userId (userId),
  INDEX idx_isRead (isRead),
  INDEX idx_createdAt (createdAt)
);
```

#### AuditLog Table
Audit trail for security and compliance

```sql
CREATE TABLE AuditLog (
  id CHAR(36) PRIMARY KEY,
  
  userId CHAR(36),
  action VARCHAR(100),
  module VARCHAR(100),
  description LONGTEXT,
  
  ipAddress VARCHAR(45),
  userAgent LONGTEXT,
  
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_userId (userId),
  INDEX idx_action (action),
  INDEX idx_module (module),
  INDEX idx_createdAt (createdAt)
);
```

## Key Design Decisions

### 1. **UUID Primary Keys**
All tables use UUID as primary key for:
- Distributed system compatibility
- Reduced ID enumeration attacks
- Better privacy

### 2. **Timestamps**
Every table has:
- `createdAt`: When record was created
- `updatedAt`: When last modified

### 3. **Soft Deletes (Future Enhancement)**
Can add `deletedAt` to enable soft deletes for compliance

### 4. **Indexing Strategy**
Indexes created on:
- Foreign keys (for joins)
- Frequently filtered columns
- Sorting columns
- Status/role enums

### 5. **JSON Fields**
Used for:
- Skills (array of skill IDs)
- Eligibility criteria (complex nested data)
- AI recommendations (flexible structure)

### 6. **Relationships**
- One-to-one: User → Student
- One-to-many: User → Notifications
- Many-to-many: Courses → Students (CourseEnrollment)

## Performance Optimization Tips

1. **Connection Pooling:** Use Prisma connection pooling for multiple concurrent requests
2. **Query Optimization:** Use `.select()` to only fetch needed fields
3. **Batch Operations:** Bulk insert/update for batch operations
4. **Caching:** Cache frequently accessed data in Redis
5. **Pagination:** Always paginate large result sets

## Migration Strategy

```bash
# Create new migration
pnpm run db:migrate

# Apply migrations
pnpm run db:push

# Seed sample data
pnpm run db:seed
```

---

**Last Updated:** 2024-01-15
**Version:** 1.0.0
