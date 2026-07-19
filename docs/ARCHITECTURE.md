# CampusMatrix Architecture Documentation

## System Architecture Overview

CampusMatrix is built using a **modern microservices-ready architecture** with clean separation of concerns, following **Clean Architecture** and **SOLID principles**.

```
┌─────────────────────────────────────────────────────────────┐
│                     CLIENT LAYER                             │
│  ┌──────────────────┐         ┌───────────────────┐         │
│  │  Web Browser     │         │   Mobile App      │         │
│  │  (Next.js 16)    │         │   (Future)        │         │
│  └─────────┬────────┘         └─────────┬─────────┘         │
└──────────────┼──────────────────────────┼──────────────────┘
               │                          │
               │     HTTPS/REST           │
               │                          │
┌──────────────┴──────────────────────────┴──────────────────┐
│                   API GATEWAY LAYER                        │
│  ┌────────────────────────────────────────────────────┐   │
│  │  Reverse Proxy / Load Balancer (Future)           │   │
│  │  Rate Limiting, Request Validation, CORS          │   │
│  └────────────────────┬───────────────────────────────┘   │
└───────────────────────┼────────────────────────────────────┘
                        │
┌───────────────────────┴────────────────────────────────────┐
│              APPLICATION LAYER (Express.js)                │
│  ┌──────────────────────────────────────────────────────┐ │
│  │ Authentication & Authorization Middleware           │ │
│  │ - Firebase Auth                                      │ │
│  │ - JWT Verification                                   │ │
│  │ - RBAC Enforcement                                   │ │
│  └──────────────────────────────────────────────────────┘ │
│                                                            │
│  ┌─────────────┐ ┌──────────┐ ┌────────┐ ┌─────────────┐ │
│  │   Auth      │ │  Users   │ │   AI   │ │   Dashboard │ │
│  │  Module     │ │  Module  │ │ Module │ │   Module    │ │
│  └────┬────────┘ └────┬─────┘ └───┬────┘ └─────┬───────┘ │
│       │                │           │            │          │
│  ┌────┴────────────────┴───────────┴────────────┴────────┐ │
│  │ Business Logic Layer (Services & Repositories)        │ │
│  │ - User Service       - Resume Service                 │ │
│  │ - AI Service         - Job Service                    │ │
│  │ - Career Service     - Coding Service                 │ │
│  └────────────────┬──────────────────────────────────────┘ │
│                   │                                         │
│                   │ Prisma ORM                              │
│  ┌────────────────┴──────────────────────────────────────┐ │
│  │        Data Access Layer (Prisma ORM)                │ │
│  │ - Query Building     - Data Validation                │ │
│  │ - Relationship Mgmt  - Transaction Support            │ │
│  └────────────────┬──────────────────────────────────────┘ │
└───────────────────┼──────────────────────────────────────────┘
                    │
     ┌──────────────┼──────────────┬──────────────────┐
     │              │              │                  │
┌────┴─────┐  ┌───┴─────┐  ┌───┴──────┐  ┌────────┴────┐
│  MySQL   │  │  Redis  │  │ Cloudinary│  │ Google     │
│Database  │  │  Cache  │  │   CDN     │  │ Gemini API │
│          │  │         │  │           │  │            │
└──────────┘  └─────────┘  └───────────┘  └────────────┘
```

## Layer-by-Layer Architecture

### 1. **Presentation Layer (Frontend)**

**Technology:** Next.js 16, React 19, TypeScript, Tailwind CSS

**Responsibilities:**
- Server-side rendering and static generation
- Client-side state management (Zustand)
- Component-based UI architecture
- User authentication flow
- Real-time data fetching (TanStack Query)

**Structure:**
```
apps/web/src/
├── app/                    # App Router pages
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/       # Dashboard pages
│   └── api/               # API routes
├── components/            # Reusable UI components
│   ├── common/           # Shared components
│   ├── layouts/          # Layout components
│   └── ui/               # shadcn/ui components
├── modules/              # Feature modules
│   ├── auth/             # Auth feature
│   ├── dashboard/        # Dashboard feature
│   ├── career/           # Career feature
│   └── ...
├── hooks/                # Custom React hooks
├── lib/                  # Utilities and helpers
├── services/             # API client functions
├── store/                # Zustand stores
└── types/                # TypeScript types
```

### 2. **API Gateway & Middleware Layer (Express.js)**

**Technology:** Express.js, Helmet, CORS, Rate Limiting

**Key Middleware:**
1. **Security Middleware**
   - Helmet: Security headers
   - CORS: Cross-origin resource sharing
   - Rate Limiting: Prevent abuse

2. **Authentication Middleware**
   - JWT verification
   - Firebase authentication
   - Token refresh logic

3. **RBAC Middleware**
   - Role-based access control
   - Permission enforcement

4. **Validation Middleware**
   - Request validation (Zod)
   - Input sanitization

5. **Logging Middleware**
   - Request/response logging
   - Audit trail

### 3. **Application Layer (Express Routes & Controllers)**

**Structure:**
```
apps/server/src/
├── modules/              # Feature modules
│   ├── auth/            # Authentication
│   │   ├── routes.ts
│   │   ├── service.ts
│   │   ├── controller.ts
│   │   └── validation.ts
│   ├── users/           # User management
│   ├── ai/              # AI Mentor
│   ├── dashboard/       # Dashboard
│   ├── career/          # Career paths
│   ├── jobs/            # Job portal
│   ├── coding/          # Coding practice
│   ├── forum/           # Community forum
│   ├── events/          # Events & hackathons
│   └── clubs/           # Club management
├── middleware/          # Express middleware
├── utils/               # Helper functions
├── types/               # TypeScript types
└── config/              # Configuration
```

**Module Pattern (Feature-Based):**

Each feature module follows this pattern:
```
module/
├── routes.ts           # Express routes
├── service.ts          # Business logic
├── controller.ts       # Request handlers
├── validation.ts       # Input validation
├── types.ts            # TypeScript types
└── repository.ts       # Data access (if needed)
```

### 4. **Business Logic Layer (Services)**

**Services handle:**
- Business logic implementation
- Data transformation
- Third-party API calls
- Validation of complex rules
- Caching strategies

**Example: AI Service**
```typescript
class AIService {
  async generateConversation(userId: string)
  async sendMessage(conversationId: string, message: string)
  async getCareerRoadmap(careerPathId: string)
  async generateResumeFeedback(resumeContent: string)
}
```

### 5. **Data Access Layer (Prisma ORM)**

**Prisma ORM provides:**
- Type-safe database queries
- Automatic migrations
- Relationship management
- Query optimization
- Transaction support

**Prisma Schema Features:**
- 40+ models covering all domains
- Defined relationships
- Automatic timestamps
- Field validation at DB level
- Indexes for performance

### 6. **Data Layer (MySQL Database)**

**Database Structure:**

**Core Tables:**
```
- User (Authentication & Core Info)
- Student (Student-specific data)
- Faculty (Faculty-specific data)
- Recruiter (Recruiter-specific data)
- Alumni (Alumni-specific data)
```

**Academic Tables:**
```
- Course
- CourseEnrollment
- Assignment
- StudentAssignment
- Attendance
- GpaHistory
```

**Career Tables:**
```
- Skill
- SkillProgression
- Certification
- UserCertification
- CareerPath
- CareerPathSkill
- LearningResource
```

**Job Portal Tables:**
```
- Company
- JobPosting
- JobApplication
- InterviewSchedule
- HiringStatistic
```

**Community Tables:**
```
- ForumPosting
- PostingComment
- PostingVote
- Club
- ClubMembership
- ClubAnnouncement
```

**Events & Activities Tables:**
```
- Event
- EventRegistration
- Team
- EventCertificate
```

**System Tables:**
```
- Notification
- AuditLog
```

### 7. **Caching Layer (Redis)**

**Purpose:**
- Session management
- Token blacklisting
- Frequently accessed data
- Rate limit counters

**Strategies:**
- Cache-aside pattern
- TTL-based expiration
- Cache invalidation on updates

### 8. **External Services**

**Firebase Authentication:**
- User authentication
- Google OAuth integration
- Multi-factor authentication (future)

**Google Gemini AI:**
- Conversational AI for mentoring
- Resume analysis
- Interview preparation
- Career guidance

**Cloudinary:**
- Image storage and CDN
- Profile pictures
- Resume documents
- Event certificates

---

## Design Patterns Used

### 1. **Module Pattern**
Each feature is self-contained with its own routes, services, and validation.

### 2. **Service Layer Pattern**
Business logic is separated from routes, making it testable and reusable.

### 3. **Repository Pattern**
Data access is abstracted through Prisma, allowing easy testing and switching databases.

### 4. **Dependency Injection**
Services accept dependencies as parameters, improving testability.

### 5. **Factory Pattern**
Used for creating instances of services with dependencies.

### 6. **Observer Pattern**
Event listeners for notifications and audit logs.

---

## Authentication & Authorization Flow

```
┌─────────────────────────────────────────────────┐
│   1. User Signs Up                               │
│   - Email/Password or OAuth                     │
│   - Firebase creates account                    │
│   - Sync with MySQL                             │
└──────────────────┬──────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────┐
│   2. User Logs In                                │
│   - Firebase verifies credentials               │
│   - Generate JWT tokens                         │
│   - Store in secure cookies                     │
└──────────────────┬──────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────┐
│   3. API Requests                                │
│   - Include JWT in Authorization header        │
│   - Middleware verifies token                   │
│   - Extract user info from token                │
│   - Check RBAC permissions                      │
└──────────────────┬──────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────┐
│   4. Token Refresh                               │
│   - Refresh token expires every 7 days          │
│   - Generate new tokens                         │
│   - Update stored tokens                        │
└──────────────────┬──────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────┐
│   5. Logout                                      │
│   - Clear tokens from storage                   │
│   - Blacklist token in Redis (future)           │
│   - Redirect to login                           │
└─────────────────────────────────────────────────┘
```

---

## Data Flow Examples

### User Registration Flow

```
Frontend (Signup Form)
      ↓
      POST /api/v1/auth/signup
      ├─ Validate input (Zod)
      ├─ Create Firebase account
      ├─ Create MySQL user record
      ├─ Create role-specific profile (Student/Faculty/etc)
      ├─ Generate JWT tokens
      └─ Return tokens + user data
      ↓
Frontend (Store tokens, Redirect to dashboard)
```

### Job Application Flow

```
Frontend (Job listing page)
      ↓
      User clicks "Apply"
      ↓
      POST /api/v1/jobs/apply
      ├─ Authenticate user (JWT)
      ├─ Verify job posting exists
      ├─ Check if already applied (prevent duplicates)
      ├─ Validate eligibility criteria
      ├─ Create JobApplication record
      ├─ Send notification to recruiter
      ├─ Log audit trail
      └─ Return confirmation
      ↓
Frontend (Show "Application Submitted" message)
```

### AI Mentor Conversation Flow

```
Frontend (Chat interface)
      ↓
      User sends message
      ↓
      POST /api/v1/ai/message
      ├─ Authenticate user (JWT)
      ├─ Validate conversation exists
      ├─ Get conversation history from DB
      ├─ Build context from user data (GPA, skills, etc)
      ├─ Call Google Gemini API
      ├─ Save message to DB
      ├─ Cache response in Redis
      ├─ Log usage for analytics
      └─ Stream response to frontend
      ↓
Frontend (Display AI response with animations)
```

---

## Security Architecture

### 1. **Input Validation**
- All user inputs validated with Zod
- Server-side validation
- Type checking at compile time

### 2. **SQL Injection Prevention**
- Prisma ORM (parameterized queries)
- No string concatenation in queries

### 3. **XSS Prevention**
- Output encoding
- Content Security Policy headers
- React's automatic escaping

### 4. **CSRF Prevention**
- Token-based CSRF protection
- SameSite cookie attribute

### 5. **Authentication**
- JWT with expiration
- Secure refresh tokens
- Firebase integration

### 6. **Authorization**
- RBAC at middleware level
- Database-level permissions check
- Audit logging of sensitive operations

### 7. **Rate Limiting**
- Express rate-limit middleware
- Per-user and global limits
- Redis-backed for distributed systems

### 8. **Secrets Management**
- Environment variables
- No secrets in code
- Different secrets per environment

---

## Scalability Considerations

### Horizontal Scaling

**Stateless Design:**
- No session storage on server
- JWT for authentication
- All state in database or Redis

**Load Balancing:**
- Multiple API servers behind load balancer
- Database connection pooling
- Redis for shared cache

### Vertical Scaling

**Optimization:**
- Database indexing
- Query optimization
- Caching strategies
- CDN for static assets

### Database Scaling

**Current (MySQL):**
- Suitable for 10k-100k concurrent users
- Proper indexing implemented
- Connection pooling

**Future (if needed):**
- Database replication
- Sharding strategies
- Read replicas

---

## Performance Optimization

### Frontend Optimization
- Image lazy loading (Cloudinary)
- Code splitting (Next.js)
- Skeleton loading states
- Memoization (React.memo, useMemo)

### Backend Optimization
- Database query optimization
- Redis caching
- API response compression
- CDN for static assets

### Database Optimization
- Strategic indexes
- Denormalization where needed
- Query analysis and tuning
- Connection pooling

---

## Monitoring & Observability

### Logging
- Request/response logging
- Error tracking
- Audit trails

### Metrics
- API response times
- Database query times
- Cache hit rates
- Error rates

### Future Enhancements
- APM (Application Performance Monitoring)
- Distributed tracing
- Custom dashboards
- Alert systems

---

## Technology Rationale

| Component | Technology | Why |
|-----------|-----------|-----|
| Frontend | Next.js 16 | SSR, SSG, built-in API routes, Vercel deployment |
| Backend | Express.js | Lightweight, flexible, extensive middleware ecosystem |
| Database | MySQL | ACID compliance, relational data, proven reliability |
| ORM | Prisma | Type-safe, great DX, automatic migrations |
| Auth | Firebase | Managed service, Google OAuth, no hassle |
| AI | Gemini | State-of-the-art, good API, cost-effective |
| Caching | Redis | Fast, reliable, versatile |
| UI Framework | shadcn/ui | Customizable, accessible, great components |
| Styling | Tailwind CSS | Utility-first, fast development, consistent |
| Animations | Framer Motion | Smooth, performant, React-native |
| State | Zustand | Lightweight, TypeScript support, simple API |

---

## Future Architecture Enhancements

1. **Microservices:**
   - Separate services for each domain
   - Message queue (RabbitMQ) for async processing
   - Service discovery

2. **Event-Driven Architecture:**
   - Kafka for event streaming
   - Webhook support
   - Real-time notifications

3. **GraphQL:**
   - Potential migration from REST
   - Better query flexibility
   - Automatic client code generation

4. **Serverless Functions:**
   - AWS Lambda for background jobs
   - Email notifications
   - Data processing

5. **Kubernetes:**
   - Container orchestration
   - Auto-scaling
   - Self-healing

---

**Last Updated:** 2024-01-15
**Version:** 1.0.0
