# 🎓 CampusMatrix - AI-Powered Student Success & Career Ecosystem

An innovative full-stack platform that unifies student resources, AI-powered recommendations, real-time collaboration, career pathfinding, and smart notifications.

## 🌟 Key Features

### 🤖 AI-Powered Recommendations
- Personalized course recommendations based on interests and career goals
- Internship/job matching with skill gap analysis
- Mentor discovery and connection suggestions
- Smart study group pairing

### 📚 Unified Resource Hub
- **Academics**: Course explorer, study materials, deadline manager
- **Career**: Job board, internship tracker, resume builder, interview prep
- **Wellness**: Mental health resources, events, community support
- **Networking**: Alumni connections, student clubs, mentorship programs

### 🚀 Real-Time Collaboration
- Live study groups and project teams
- Discussion forums with AI-powered Q&A
- Event scheduling and RSVP management
- File sharing and collaborative workspace

### 📊 Career Intelligence
- Skill tracking and gap analysis
- Career path recommendations
- Portfolio builder
- Interview preparation with AI feedback

### 🔔 Smart Notifications
- Personalized alerts for opportunities
- Deadline reminders
- Network activity updates
- Trend insights

## 🏗️ Architecture

```
campusmatrix/
├── frontend/                 # React + TypeScript + Vite
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API calls and integrations
│   │   ├── hooks/           # Custom React hooks
│   │   ├── context/         # Context providers
│   │   ├── store/           # Redux state management
│   │   └── styles/          # Global styles and themes
│   ├── public/
│   └── package.json
├── backend/                  # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── controllers/     # Route handlers
│   │   ├── services/        # Business logic
│   │   ├── models/          # Database schemas
│   │   ├── middlewares/     # Auth, validation, etc.
│   │   ├── routes/          # API endpoints
│   │   ├── config/          # Configuration
│   │   └── utils/           # Helper functions
│   ├── tests/
│   └── package.json
├── .github/
│   └── workflows/           # CI/CD pipelines
└── docker-compose.yml       # Development environment
```

## 🚀 Quick Start

See [SETUP.md](./SETUP.md) for detailed instructions.

### Prerequisites
- Node.js 18+
- npm 9+
- PostgreSQL 14+
- Docker & Docker Compose (optional)

### Basic Setup
```bash
# Install dependencies
npm install

# Start development environment
npm run dev

# Run database migrations
npm run seed
```

## 📋 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development
- **TailwindCSS** for styling
- **Redux Toolkit** for state management
- **React Query** for data fetching
- **WebSocket** for real-time features
- **Chart.js** for analytics

### Backend
- **Node.js** with Express.js
- **TypeScript** for type safety
- **PostgreSQL** with Prisma ORM
- **JWT** for authentication
- **Socket.io** for real-time communication
- **OpenAI API** for AI recommendations
- **Redis** for caching and sessions

## 🔐 Security Features
- JWT-based authentication
- Role-based access control (RBAC)
- Rate limiting
- CORS configuration
- Input validation and sanitization
- Environment variable management

## 📈 Performance Optimizations
- Code splitting and lazy loading
- Image optimization
- Database indexing
- Redis caching
- CDN integration ready
- Service worker for PWA capabilities

## 🧪 Testing
```bash
npm run test
```

## 📦 Deployment

### Docker
```bash
docker-compose up -d
```

### Cloud Platforms
- [Vercel](./docs/deployment/VERCEL.md) - Frontend
- [Railway](./docs/deployment/RAILWAY.md) - Backend
- [Heroku](./docs/deployment/HEROKU.md) - Alternative

## 🤝 Contributing
This project is open for hackathon participation. See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

## 📞 Support
- GitHub Issues for bug reports
- Discussions for feature requests
- Email: support@campusmatrix.dev

---

**Built with ❤️ for students, by students.**
