# 🛠️ CampusMatrix - Command Reference Guide

Quick reference for all common commands you'll use.

---

## 📋 TABLE OF CONTENTS

1. [Initial Setup](#initial-setup)
2. [Daily Development](#daily-development)
3. [Database Commands](#database-commands)
4. [Testing & Validation](#testing--validation)
5. [Build & Deploy](#build--deploy)
6. [Git & Version Control](#git--version-control)
7. [Troubleshooting](#troubleshooting)
8. [Docker Commands](#docker-commands)

---

## 🚀 INITIAL SETUP

### Install Global Tools
```bash
# Install pnpm (package manager)
npm install -g pnpm

# Verify pnpm installed
pnpm -v
```

### Clone & Setup Project
```bash
# Navigate to project
cd C:\CampusMatrix

# Install all dependencies
pnpm install

# This installs both frontend and backend
# (pnpm workspace automatically handles both)
```

### Create Environment Files
```bash
# Backend config
cd apps/server
cp .env.example .env.local

# Frontend config
cd ../web
cp .env.example .env.local

# Edit both .env.local files with your values
```

### Create Database
```bash
# Connect to MySQL
mysql -u root -p

# Create database (no password = just press Enter)
CREATE DATABASE campusmatrix;

# Verify it exists
SHOW DATABASES;

# Exit MySQL
EXIT;
```

### Setup Database Tables
```bash
# From C:\CampusMatrix root directory

# Generate Prisma client
pnpm run db:generate

# Create all tables (run migrations)
pnpm run db:push

# View the schema in Prisma Studio (visual interface)
pnpm run db:studio
```

---

## 💻 DAILY DEVELOPMENT

### Start Backend Server
```bash
# From C:\CampusMatrix\apps\server
pnpm dev

# Expected: Server running on http://localhost:5000
# Keep this terminal open while developing

# Alternative: With debug mode
DEBUG=* pnpm dev
```

### Start Frontend Server
```bash
# From C:\CampusMatrix\apps\web
pnpm dev

# Expected: Next.js running on http://localhost:3000
# Keep this terminal open while developing

# Alternative: With verbose output
pnpm dev --verbose
```

### Access the Application
```bash
# Open in browser
http://localhost:3000

# API base URL
http://localhost:5000/api/v1

# Health check
curl http://localhost:5000/health
```

### Restart Servers
```bash
# In the terminal running the server:
# Press: Ctrl + C
# Then run: pnpm dev again

# Or kill the process (PowerShell)
Stop-Process -Name node
```

---

## 🗄️ DATABASE COMMANDS

### Connect to Database
```bash
# Connect to MySQL command line
mysql -u root -p

# Connect to specific database
mysql -u root -p campusmatrix

# No password (local development)
mysql -u root -p
# Press Enter when prompted for password
```

### View Database
```bash
# In MySQL command line:

# Show all databases
SHOW DATABASES;

# Select a database
USE campusmatrix;

# Show all tables
SHOW TABLES;

# Show table structure
DESCRIBE User;
DESC User;

# Show table info
SHOW CREATE TABLE User;

# Count records
SELECT COUNT(*) FROM User;
```

### Backup Database
```bash
# Create backup file
mysqldump -u root -p campusmatrix > backup_campusmatrix.sql

# Restore from backup
mysql -u root -p campusmatrix < backup_campusmatrix.sql
```

### Reset Database
```bash
# From C:\CampusMatrix

# Drop all tables and recreate (destructive!)
pnpm run db:reset

# WARNING: This deletes all data!
# Only use in development
```

### Seed Database
```bash
# Add sample data (when seed script exists)
pnpm run db:seed

# View sample data
pnpm run db:studio
```

### Prisma Studio
```bash
# Visual database browser & editor
pnpm run db:studio

# Opens http://localhost:5555
# Can see/edit all tables visually
```

---

## ✅ TESTING & VALIDATION

### Test API Endpoints
```bash
# Health check
curl http://localhost:5000/health

# Create user (signup)
curl -X POST http://localhost:5000/api/v1/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@test.com",
    "firstName": "John",
    "lastName": "Doe",
    "password": "Password123!",
    "role": "STUDENT"
  }'

# Login
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@test.com",
    "password": "Password123!"
  }'

# Get profile (requires token)
curl http://localhost:5000/api/v1/users/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Lint Code
```bash
# Check for style issues
pnpm run lint

# Fix style issues automatically
pnpm run lint:fix

# Check TypeScript
pnpm run type-check
```

### Format Code
```bash
# Format with Prettier
pnpm run format

# Check formatting
pnpm run format:check
```

### Run Tests (when available)
```bash
# Run all tests
pnpm run test

# Run tests in watch mode
pnpm run test:watch

# Run specific test file
pnpm run test -- auth.test.ts

# Coverage report
pnpm run test:coverage
```

---

## 🔨 BUILD & DEPLOY

### Build Locally
```bash
# Build frontend
cd apps/web
pnpm run build

# Build backend
cd ../server
pnpm run build

# Build entire project
cd ../..
pnpm run build
```

### Production Build Preview
```bash
# Build and test production locally
cd apps/web
pnpm run build
pnpm run start

# Should run on http://localhost:3000
```

### Deploy to Vercel (Frontend)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod

# View deployments
vercel ls
```

### Deploy to Render (Backend)
```bash
# Manual deployment:
# 1. Push to GitHub
# 2. Go to render.com
# 3. Connect repository
# 4. Auto-deploys on git push

# View logs
# Render Dashboard → Events tab
```

### Deploy Database to Railway
```bash
# Manual deployment:
# 1. Go to railway.app
# 2. Create new MySQL database
# 3. Get DATABASE_URL
# 4. Set in Render environment variables
# 5. Run migrations in production

# Run production migrations
DATABASE_URL="your-railway-url" pnpm run db:push
```

---

## 📝 GIT & VERSION CONTROL

### Initialize Git (if not already)
```bash
# Initialize repository
git init

# Add all files
git add .

# Initial commit
git commit -m "Initial commit: Phase 1 CampusMatrix foundation"
```

### Basic Git Workflow
```bash
# Create new branch
git checkout -b feature/new-feature

# Make changes to files...

# Stage changes
git add .

# Commit changes
git commit -m "Add: new feature description"

# Push to GitHub
git push origin feature/new-feature

# Create Pull Request on GitHub
# (via web interface)

# Merge to main
git checkout main
git merge feature/new-feature
git push origin main
```

### View History
```bash
# See commits
git log

# See commits with visual graph
git log --oneline --graph --all

# See changes
git diff

# See status
git status

# See branches
git branch
```

### Undo Changes
```bash
# Undo unstaged changes
git checkout .

# Undo staged changes
git reset

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1
```

---

## 🆘 TROUBLESHOOTING

### Port Already in Use
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill process (replace PID with actual)
taskkill /PID 12345 /F

# Or use different port
PORT=5001 pnpm dev
```

### MySQL Connection Failed
```bash
# Verify MySQL is running
mysql -u root -p

# Start MySQL (Windows)
# Services → MySQL80 → Right-click → Start

# Or use Docker
docker run -d -p 3306:3306 -e MYSQL_ROOT_PASSWORD= mysql:8.0
```

### Dependency Issues
```bash
# Clear node_modules
rm -r node_modules
rm pnpm-lock.yaml

# Reinstall
pnpm install
```

### TypeScript Errors
```bash
# Check types
pnpm run type-check

# Clear TypeScript cache
rm -r .next
rm -r dist
pnpm run build
```

### Database Connection Failed
```bash
# Check connection string in .env.local
# Should look like:
# DATABASE_URL="mysql://root:password@localhost:3306/campusmatrix"

# Test with MySQL client
mysql -u root -p

# If database doesn't exist
CREATE DATABASE campusmatrix;
```

### Hot Reload Not Working
```bash
# Restart the development server:
# 1. Ctrl + C in terminal
# 2. pnpm dev

# Or use different port
PORT=3001 pnpm dev
```

---

## 🐳 DOCKER COMMANDS

### Run Full Stack with Docker
```bash
# From C:\CampusMatrix root

# Start all services
docker-compose up

# Run in background
docker-compose up -d

# View logs
docker-compose logs

# View specific service logs
docker-compose logs server
docker-compose logs web
docker-compose logs mysql

# Stop services
docker-compose down

# Rebuild images
docker-compose up --build
```

### Build Docker Image Manually
```bash
# Build frontend image
docker build -t campusmatrix-web -f docker/Dockerfile.web .

# Build backend image
docker build -t campusmatrix-server -f docker/Dockerfile.server .

# List images
docker images

# Remove image
docker rmi campusmatrix-web
```

### Run Docker Container Manually
```bash
# Run backend
docker run -p 5000:5000 \
  -e DATABASE_URL="mysql://root:@mysql:3306/campusmatrix" \
  campusmatrix-server

# Run frontend
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_API_URL="http://localhost:5000/api/v1" \
  campusmatrix-web
```

### Docker Cleanup
```bash
# Remove stopped containers
docker container prune

# Remove unused images
docker image prune

# Remove everything (careful!)
docker system prune
```

---

## 📊 USEFUL SCRIPTS

### View All Available Scripts
```bash
# In C:\CampusMatrix
pnpm run

# Shows all scripts defined in package.json files
```

### Common Scripts
```bash
# Development
pnpm dev              # Start all servers
pnpm dev:server       # Start only backend
pnpm dev:web          # Start only frontend

# Building
pnpm build            # Build all
pnpm build:server     # Build backend
pnpm build:web        # Build frontend

# Database
pnpm db:push          # Run migrations
pnpm db:generate      # Generate Prisma client
pnpm db:reset         # Reset database (destructive!)
pnpm db:studio        # Open visual database editor

# Quality
pnpm lint             # Check code style
pnpm format           # Format code
pnpm type-check       # Check TypeScript

# Testing
pnpm test             # Run tests
pnpm test:coverage    # Coverage report

# Production
pnpm build            # Build for production
pnpm start            # Run production build
```

---

## 🔗 QUICK REFERENCE TABLE

| What | Command |
|------|---------|
| Install deps | `pnpm install` |
| Start dev | `pnpm dev` (Terminal 1 & 2) |
| Backend only | `cd apps/server && pnpm dev` |
| Frontend only | `cd apps/web && pnpm dev` |
| Access app | http://localhost:3000 |
| Test API | `curl http://localhost:5000/health` |
| View DB | `pnpm run db:studio` |
| Format code | `pnpm run format` |
| Check types | `pnpm run type-check` |
| Build | `pnpm run build` |
| Docker | `docker-compose up` |
| Database reset | `pnpm run db:reset` |
| Kill process | `taskkill /PID <id> /F` |

---

## 📖 WHEN TO USE WHAT

### Development
```bash
# Daily work
pnpm dev (x2 terminals)

# Check code quality
pnpm run lint
pnpm run format
pnpm run type-check

# Test changes
curl or browser
```

### Before Committing
```bash
# Fix issues
pnpm run format:fix
pnpm run lint:fix

# Type check
pnpm run type-check

# Run tests
pnpm run test
```

### Before Deploying
```bash
# Build production
pnpm run build

# Test production build
pnpm run start

# Verify everything works
# Manual testing in browser
```

### When Something Breaks
```bash
# Check logs
# (Terminal output or browser console)

# Stop servers
Ctrl + C

# Check status
pnpm run type-check
pnpm run lint

# Restart
pnpm dev
```

---

## 💾 FILE LOCATIONS

```bash
# Frontend code
C:\CampusMatrix\apps\web\src

# Backend code
C:\CampusMatrix\apps\server\src

# Database schema
C:\CampusMatrix\apps\server\prisma\schema.prisma

# Configuration
C:\CampusMatrix\apps\server\.env.local
C:\CampusMatrix\apps\web\.env.local

# Docker
C:\CampusMatrix\docker-compose.yml
C:\CampusMatrix\docker\Dockerfile.*
```

---

## 🎯 COMMON WORKFLOWS

### Add New Backend Endpoint
```bash
# 1. Create route file in apps/server/src/modules/[feature]/routes.ts
# 2. Add controller in apps/server/src/modules/[feature]/controllers.ts
# 3. Add service in apps/server/src/modules/[feature]/services.ts
# 4. Register in apps/server/src/app.ts
# 5. Test with curl
# 6. Git commit & push
```

### Add New Frontend Page
```bash
# 1. Create page in apps/web/src/pages/[path].tsx
# 2. Add components in apps/web/src/components
# 3. Call API from apps/web/src/services
# 4. Test in browser http://localhost:3000
# 5. Git commit & push
```

### Deploy Changes
```bash
# 1. Make changes locally
# 2. Test with pnpm dev
# 3. Git commit & push
# 4. Services auto-deploy (5-10 min)
# 5. Verify on production URL
```

---

## ✅ QUICK CHECKLIST

Use this when setting up:

```
Development Environment
[ ] Node.js installed (node -v)
[ ] pnpm installed (pnpm -v)
[ ] MySQL running
[ ] Dependencies installed (pnpm install)
[ ] .env files created and filled
[ ] Database created (CREATE DATABASE campusmatrix)
[ ] Tables created (pnpm run db:push)
[ ] Backend running (Terminal 1)
[ ] Frontend running (Terminal 2)
[ ] App accessible (http://localhost:3000)
[ ] API responding (curl health check)

Before Committing
[ ] Code formatted (pnpm run format)
[ ] Linting passed (pnpm run lint)
[ ] Types checked (pnpm run type-check)
[ ] Tests passing (pnpm run test)
[ ] No console errors
[ ] Changes tested manually

Before Deploying
[ ] All commits pushed to GitHub
[ ] Production build works (pnpm run build && pnpm run start)
[ ] Environment variables configured
[ ] Database migrations run
[ ] SSL certificate valid
[ ] All services responding
```

---

## 🆘 NEED HELP?

- See error? → Check SETUP_AND_DEPLOY.md Troubleshooting
- Lost? → Read QUICK_START.md
- Confused? → Read START_HERE.md
- Need details? → Check docs/ folder
- Command not working? → Try `pnpm run` to see all available commands

---

**Remember:** When in doubt, check the docs or the error message! 🚀

Co-authored-by: Copilot App <223556219+Copilot@users.noreply.github.com>
