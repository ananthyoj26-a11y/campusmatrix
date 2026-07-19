# CampusMatrix API Documentation

## Overview

CampusMatrix API is a RESTful service built with Express.js and TypeScript. All endpoints require authentication (JWT token) except public endpoints.

**Base URL:** `http://localhost:5000/api/v1`

**API Version:** v1

## Authentication

### Headers

All authenticated requests must include:
```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

### Response Format

All responses follow this format:

```json
{
  "success": true/false,
  "message": "Description of result",
  "data": {},
  "error": {}
}
```

---

## 📝 Authentication Endpoints

### Sign Up

Create a new user account.

```
POST /auth/signup
```

**Request Body:**
```json
{
  "email": "student@university.edu",
  "firstName": "John",
  "lastName": "Doe",
  "password": "SecurePassword123!",
  "role": "STUDENT"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "user": {
      "id": "uuid",
      "email": "student@university.edu",
      "firstName": "John",
      "lastName": "Doe",
      "role": "STUDENT"
    },
    "accessToken": "eyJhbGc...",
    "refreshToken": "eyJhbGc..."
  }
}
```

### Login

Authenticate user and receive tokens.

```
POST /auth/login
```

**Request Body:**
```json
{
  "email": "student@university.edu",
  "password": "SecurePassword123!"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": { ... },
    "accessToken": "eyJhbGc...",
    "refreshToken": "eyJhbGc..."
  }
}
```

### Refresh Token

Get a new access token using refresh token.

```
POST /auth/refresh
```

**Request Body:**
```json
{
  "refreshToken": "eyJhbGc..."
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Token refreshed successfully",
  "data": {
    "accessToken": "eyJhbGc...",
    "refreshToken": "eyJhbGc..."
  }
}
```

### Logout

```
POST /auth/logout
```

**Response (200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

## 👤 User Endpoints

### Get User Profile

```
GET /users/profile
```

**Required:** Authentication

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "student@university.edu",
    "firstName": "John",
    "lastName": "Doe",
    "phone": "+1234567890",
    "avatar": "https://...",
    "role": "STUDENT",
    "bio": "...",
    "isVerified": true,
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

### Update User Profile

```
PUT /users/profile
```

**Request Body:**
```json
{
  "firstName": "Jane",
  "phone": "+1234567890",
  "bio": "Computer Science Student"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": { ... }
}
```

### Get User by ID

```
GET /users/:userId
```

**Response (200):**
```json
{
  "success": true,
  "data": { ... }
}
```

---

## 🤖 AI Mentor Endpoints

### Create Conversation

Start a new AI conversation.

```
POST /ai/conversation
```

**Request Body:**
```json
{
  "title": "Career Guidance Session",
  "context": "I'm interested in Data Science"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "Career Guidance Session",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

### Send Message to AI

```
POST /ai/message
```

**Request Body:**
```json
{
  "conversationId": "uuid",
  "message": "How should I prepare for a data science career?",
  "context": {}
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "response": "Based on your background...",
    "metadata": {
      "model": "gemini-pro",
      "tokens": 250
    }
  }
}
```

### Get Conversations

```
GET /ai/conversations
```

**Query Parameters:**
- `limit`: 10 (default)
- `offset`: 0 (default)

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "title": "Career Guidance Session",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

## 📊 Dashboard Endpoints

### Student Dashboard

```
GET /dashboard/student
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "attendance": {
      "present": 45,
      "absent": 5,
      "percentage": 90
    },
    "gpa": 3.8,
    "assignments": 12,
    "codingProblems": {
      "solved": 45,
      "total": 150,
      "streak": 7
    },
    "internshipProgress": {
      "applied": 5,
      "interviews": 2,
      "offers": 1
    },
    "placementReadiness": 75,
    "recommendations": [ ... ],
    "upcomingInterviews": [ ... ]
  }
}
```

---

## 🎓 Career Endpoints

### Get All Career Paths

```
GET /career/paths
```

**Query Parameters:**
- `category`: "Technology", "Finance", "Healthcare"
- `sort`: "salary", "demand", "growth"

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "Full Stack Web Developer",
      "avgSalary": 120000,
      "demandTrend": 95,
      "skills": ["JavaScript", "React", "Node.js"],
      "learningResources": [ ... ]
    }
  ]
}
```

### Get Career Roadmap

```
GET /career/roadmap/:careerPathId
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "careerPath": "Full Stack Web Developer",
    "phases": [
      {
        "phase": 1,
        "title": "Foundation",
        "skills": ["HTML", "CSS", "JavaScript"],
        "resources": [ ... ],
        "estimatedHours": 100
      }
    ],
    "totalDuration": "6 months",
    "successRate": 85
  }
}
```

---

## 💼 Job Portal Endpoints

### Get Job Postings

```
GET /jobs/postings
```

**Query Parameters:**
- `jobType`: "Full-time", "Internship", "Contract"
- `salary_min`: 50000
- `salary_max`: 200000
- `location`: "Remote", "New York"
- `sort`: "latest", "salary", "relevance"
- `page`: 1
- `limit`: 10

**Response (200):**
```json
{
  "success": true,
  "data": {
    "total": 150,
    "page": 1,
    "jobs": [
      {
        "id": "uuid",
        "title": "Senior Developer",
        "company": "Tech Corp",
        "location": "Remote",
        "salaryMin": 120000,
        "salaryMax": 150000,
        "requiredSkills": ["React", "Node.js"],
        "postedAt": "2024-01-15T10:30:00Z"
      }
    ]
  }
}
```

### Apply for Job

```
POST /jobs/apply
```

**Request Body:**
```json
{
  "jobPostingId": "uuid",
  "resumeVersionId": "uuid"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Application submitted successfully",
  "data": {
    "applicationId": "uuid",
    "status": "APPLIED",
    "appliedAt": "2024-01-15T10:30:00Z"
  }
}
```

### Get My Applications

```
GET /jobs/applications
```

**Query Parameters:**
- `status`: "APPLIED", "SHORTLISTED", "REJECTED", etc.
- `sort`: "recent", "status"

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "jobTitle": "Senior Developer",
      "company": "Tech Corp",
      "status": "INTERVIEW_SCHEDULED",
      "appliedAt": "2024-01-15T10:30:00Z",
      "nextInterview": {
        "type": "TECHNICAL",
        "scheduledAt": "2024-01-20T14:00:00Z"
      }
    }
  ]
}
```

---

## 💻 Coding Practice Endpoints

### Get Coding Problems

```
GET /coding/problems
```

**Query Parameters:**
- `difficulty`: "Easy", "Medium", "Hard"
- `category`: "Array", "String", "Tree", "Graph"
- `sort`: "difficulty", "acceptance_rate"

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "title": "Two Sum",
      "difficulty": "Easy",
      "category": "Array",
      "acceptance": 45.3,
      "attempts": 1500
    }
  ]
}
```

### Submit Coding Solution

```
POST /coding/submit
```

**Request Body:**
```json
{
  "problemId": "uuid",
  "code": "function twoSum(nums, target) { ... }",
  "language": "JavaScript"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "status": "Accepted",
    "executionTime": "45ms",
    "memoryUsed": "42MB",
    "testsPassed": 50,
    "totalTests": 50
  }
}
```

---

## 📌 Error Handling

### Error Response Format

```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

### Common Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Missing/invalid token |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource not found |
| 409 | Conflict - Resource already exists |
| 422 | Unprocessable Entity - Validation error |
| 500 | Server Error - Internal server error |

---

## 🔑 Available Roles

- `STUDENT` - Regular student user
- `FACULTY` - Faculty member
- `PLACEMENT_OFFICER` - Placement officer
- `CLUB_ADMIN` - Club administrator
- `ALUMNI` - Alumni user
- `RECRUITER` - Recruiter from company
- `ADMIN` - Platform administrator

---

## 📱 Rate Limiting

All endpoints are rate limited:
- **Global Limit:** 100 requests per 15 minutes
- **Auth Endpoints:** 5 requests per minute

Rate limit info is included in response headers:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1234567890
```

---

## 📚 Additional Resources

- [Architecture Documentation](ARCHITECTURE.md)
- [Database Schema](DATABASE.md)
- [Deployment Guide](DEPLOYMENT.md)
- [Contributing Guide](../CONTRIBUTING.md)

---

**Last Updated:** 2024-01-15
**API Version:** v1.0.0
