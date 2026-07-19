# CampusMatrix - Complete Setup & Deployment Guide

## 🚀 PHASE 1: LOCAL DEVELOPMENT SETUP

### Prerequisites Check

Before starting, ensure you have these installed:

```bash
# Check Node.js version (need 18+)
node --version
# Expected output: v18.0.0 or higher

# Check npm version
npm --version
# Expected output: v9.0.0 or higher

# Check git is installed
git --version
```

**If any are missing:**
- **Node.js & npm:** Download from https://nodejs.org (LTS version)
- **Git:** Download from https://git-scm.com
- **MySQL:** Download from https://www.mysql.com/downloads

---

## 📦 STEP 1: Install pnpm (Package Manager)

CampusMatrix uses `pnpm` instead of `npm` for faster, more efficient package management.

```bash
# Install pnpm globally
npm install -g pnpm

# Verify installation
pnpm --version
# Expected output: 8.0.0 or higher
```

---

## 📂 STEP 2: Get the Project Files

### Option A: Clone from Git (If Published)

```bash
# Clone the repository
git clone https://github.com/yourusername/campusmatrix.git
cd CampusMatrix

# Or if already cloned, update
git pull origin main
```

### Option B: Use Existing Project (Local)

If you have the project locally (C:\CampusMatrix):

```bash
cd C:\CampusMatrix
```

---

## 🔧 STEP 3: Install All Dependencies

```bash
# Install all workspace dependencies (frontend + backend)
pnpm install

# This will:
# - Install root dependencies
# - Install apps/web dependencies
# - Install apps/server dependencies
# - Install packages/* dependencies
# - Link them all together

# Verify installation
pnpm list --depth=0
```

**⏱️ Time:** ~3-5 minutes

---

## ⚙️ STEP 4: Setup Environment Variables

Environment variables are configuration values the app needs. Create `.env.local` files:

### 4a. Backend Environment Setup

```bash
# Navigate to server directory
cd apps/server

# Copy template to create actual env file
cp .env.example .env.local

# Now edit .env.local with your values
# (Instructions below)
```

**Edit `apps/server/.env.local`:**

```env
# Environment
NODE_ENV=development
PORT=5000

# Database - For LOCAL DEVELOPMENT, use this:
DATABASE_URL="mysql://root:@localhost:3306/campusmatrix"
# Explanation:
# - mysql:// = MySQL protocol
# - root = MySQL username (default for local)
# - @ (no password) = local setup has no password
# - localhost:3306 = local MySQL
# - campusmatrix = database name

# JWT Secrets (use any random string for development)
JWT_SECRET=your_development_secret_key_123
JWT_REFRESH_SECRET=your_refresh_secret_key_456

# Firebase (skip for now - we'll use email/password)
FIREBASE_API_KEY=skip_for_now
FIREBASE_AUTH_DOMAIN=skip_for_now
FIREBASE_PROJECT_ID=skip_for_now

# Google Gemini AI (optional - skip for MVP)
GEMINI_API_KEY=skip_for_now

# Frontend URL
FRONTEND_URL=http://localhost:3000

# Redis (skip for development - optional)
REDIS_URL=redis://localhost:6379

# Cloudinary (skip for development - optional)
CLOUDINARY_CLOUD_NAME=skip_for_now
CLOUDINARY_API_KEY=skip_for_now
CLOUDINARY_API_SECRET=skip_for_now

# Logging
LOG_LEVEL=debug
```

### 4b. Frontend Environment Setup

```bash
# Navigate to web directory
cd ../web

# Copy template
cp .env.example .env.local

# Edit .env.local
```

**Edit `apps/web/.env.example` (rename to `.env.local`):**

```env
# Frontend URL
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Backend API
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1

# Firebase (skip for MVP)
NEXT_PUBLIC_FIREBASE_API_KEY=skip_for_now
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=skip_for_now
NEXT_PUBLIC_FIREBASE_PROJECT_ID=skip_for_now

# Google OAuth (skip for MVP)
NEXT_PUBLIC_GOOGLE_CLIENT_ID=skip_for_now

# Feature Flags (all enabled)
NEXT_PUBLIC_FEATURE_AI_MENTOR=true
NEXT_PUBLIC_FEATURE_CAREER_EXPLORER=true
NEXT_PUBLIC_FEATURE_RESUME_BUILDER=true
NEXT_PUBLIC_FEATURE_CODING_PRACTICE=true
NEXT_PUBLIC_FEATURE_JOB_PORTAL=true
NEXT_PUBLIC_FEATURE_COMMUNITY_FORUM=true
```

---

## 🗄️ STEP 5: Setup MySQL Database

### 5a. Create Database (First Time Only)

```bash
# Open MySQL command line
mysql -u root -p

# If prompted for password, press Enter (local has no password)
# You should see: mysql>

# Create the database
CREATE DATABASE campusmatrix;

# Verify it was created
SHOW DATABASES;
# You should see "campusmatrix" in the list

# Exit MySQL
EXIT;
```

### 5b. Run Database Migrations

```bash
# From project root: C:\CampusMatrix

# Generate Prisma client
pnpm run db:generate

# Push schema to database
pnpm run db:push

# This will:
# - Create all 40+ tables
# - Setup relationships
# - Create indexes
# - Setup constraints
```

**⏱️ Time:** ~1-2 minutes

---

## 🧪 STEP 6: Test Backend Setup

```bash
# From C:\CampusMatrix

# Start backend development server
cd apps/server
pnpm dev

# You should see output like:
# ✅ Server running on port 5000
# 📍 Environment: development
# 🔗 API Base: http://localhost:5000/api/v1
```

**Leave this terminal open!** Open a new terminal for the next step.

---

## 🧪 STEP 7: Test Frontend Setup

```bash
# Open NEW terminal window/tab

# Navigate to frontend
cd C:\CampusMatrix\apps\web

# Start frontend development server
pnpm dev

# You should see output like:
# ▲ Next.js 16.0.0
# - Local: http://localhost:3000
# - Environments: .env.local
```

---

## ✅ STEP 8: Verify Everything Works

### Test Backend API

```bash
# Open yet another terminal

# Test API health check
curl http://localhost:5000/health

# Expected response:
# {
#   "status": "ok",
#   "timestamp": "2024-01-15T...",
#   "environment": "development"
# }
```

### Test Frontend

Open browser and go to:
```
http://localhost:3000
```

You should see a mostly blank page (no landing page yet - that's Phase 2).

### Test Authentication

```bash
# Test signup endpoint
curl -X POST http://localhost:5000/api/v1/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@test.com",
    "firstName": "John",
    "lastName": "Doe",
    "password": "Password123!",
    "role": "STUDENT"
  }'

# Expected response with tokens:
# {
#   "success": true,
#   "message": "User created successfully",
#   "data": {
#     "user": {...},
#     "accessToken": "eyJ...",
#     "refreshToken": "eyJ..."
#   }
# }
```

---

## 📋 STEP 9: Using Docker for Easy Setup (Alternative)

If you have Docker installed, you can skip steps 5-8:

```bash
# From C:\CampusMatrix

# Start everything with Docker
docker-compose up

# This will automatically start:
# - MySQL database
# - Redis cache
# - Backend API
# - Frontend website

# First time takes ~2-3 minutes to build images
# Subsequent times are faster

# To stop:
# Press Ctrl+C
```

**Access same URLs:**
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- Health: http://localhost:5000/health

---

## 🎯 STEP 10: Create Your First Test User

Now that everything is running, let's create a test user through the API:

```bash
# Create a student user
curl -X POST http://localhost:5000/api/v1/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "alice@university.edu",
    "firstName": "Alice",
    "lastName": "Johnson",
    "password": "SecurePassword123!",
    "role": "STUDENT"
  }'

# Save the access token from response
# You'll use it to test protected endpoints

# Test login
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "alice@university.edu",
    "password": "SecurePassword123!"
  }'
```

---

## 🐛 TROUBLESHOOTING

### Issue: "Port 3000/5000 already in use"

```bash
# Find what's using the port (Windows)
netstat -ano | findstr :3000

# Kill the process
taskkill /PID <PID> /F

# Or use different ports
PORT=3001 pnpm dev  # Frontend
PORT=5001 node dist/index.js  # Backend
```

### Issue: "MySQL connection refused"

```bash
# Check if MySQL is running
mysql -u root -p

# If connection fails:
# 1. Install MySQL from mysql.com
# 2. Start MySQL service
# 3. Verify with: mysql -u root -p

# On Windows:
# Services app → MySQL80 → Right-click → Start
```

### Issue: "Cannot find module"

```bash
# Clear and reinstall
rm -rf node_modules
pnpm install
```

### Issue: "Database doesn't exist"

```bash
# Recreate database
mysql -u root -p
CREATE DATABASE campusmatrix;
EXIT;

# Run migrations again
pnpm run db:push
```

---

---

# 🚀 PHASE 2: PRODUCTION DEPLOYMENT

Once local development is working, deploy to production.

## ⚙️ PRE-DEPLOYMENT CHECKLIST

Before deploying, verify:

```
✅ All local tests pass
✅ No console errors
✅ Database works locally
✅ API endpoints respond
✅ Frontend loads
✅ Git changes committed
✅ Environment variables set
✅ Security hardened
```

---

## 🌐 OPTION A: DEPLOY WITH DOCKER (Recommended)

### A1. Create Docker Image

```bash
# From C:\CampusMatrix

# Build Docker images
docker-compose build

# This creates:
# - campusmatrix:web (frontend)
# - campusmatrix:server (backend)

# Push to Docker Hub (optional)
docker tag campusmatrix:web yourusername/campusmatrix:web
docker push yourusername/campusmatrix:web

docker tag campusmatrix:server yourusername/campusmatrix:server
docker push yourusername/campusmatrix:server
```

### A2. Deploy to Your Server

```bash
# SSH into your server
ssh user@yourserver.com

# Clone repository
git clone https://github.com/yourusername/campusmatrix.git
cd CampusMatrix

# Create production env files
nano apps/server/.env.production

# Set production values:
NODE_ENV=production
PORT=5000
DATABASE_URL="mysql://produser:prodpassword@prod-db.example.com:3306/campusmatrix"
JWT_SECRET=<very-secure-random-string>
FRONTEND_URL=https://yoursite.com
# ... other production values

# Start with Docker
docker-compose -f docker-compose.yml up -d

# Verify
docker ps  # Should show 4 containers running
curl http://localhost:5000/health
```

---

## ☁️ OPTION B: DEPLOY TO VERCEL (Frontend)

### B1. Prepare Repository

```bash
# Ensure all changes committed
git add .
git commit -m "feat: Prepare for Vercel deployment"
git push origin main
```

### B2. Create Vercel Account & Project

1. Go to https://vercel.com
2. Sign up with GitHub account
3. Click "Add New" → "Project"
4. Select your `campusmatrix` repository
5. Configure:
   - **Framework Preset:** Next.js
   - **Root Directory:** `apps/web`
   - **Build Command:** `pnpm install && pnpm run build`
   - **Output Directory:** `.next`

### B3. Add Environment Variables

In Vercel dashboard → Project Settings → Environment Variables:

```
NEXT_PUBLIC_APP_URL=https://yourdomain.com
NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api/v1
NEXT_PUBLIC_FIREBASE_API_KEY=your-firebase-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-firebase-domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-firebase-project
```

### B4. Deploy

1. Click "Deploy"
2. Wait for build (takes ~3-5 minutes first time)
3. Get deployment URL
4. Set custom domain (optional)

**Automatic:** Every push to `main` auto-deploys!

---

## 🔧 OPTION C: DEPLOY TO RENDER (Backend)

### C1. Create Render Account

1. Go to https://render.com
2. Sign up with GitHub
3. Click "New +" → "Web Service"
4. Connect your repository

### C2. Configure Web Service

**Settings:**
- **Name:** campusmatrix-api
- **Environment:** Node
- **Region:** (choose closest to users)
- **Branch:** main
- **Build Command:** `cd apps/server && pnpm install && pnpm run build`
- **Start Command:** `cd apps/server && node dist/index.js`
- **Root Directory:** `.`

### C3. Add Environment Variables

In Render dashboard → Environment:

```
NODE_ENV=production
PORT=5000
DATABASE_URL=mysql://user:pass@host:3306/campusmatrix
JWT_SECRET=<secure-string>
JWT_REFRESH_SECRET=<secure-string>
FRONTEND_URL=https://yourdomain.com
FIREBASE_API_KEY=...
FIREBASE_PROJECT_ID=...
GEMINI_API_KEY=...
```

### C4. Deploy

1. Click "Create Web Service"
2. Wait for build and deployment (~5 minutes)
3. Get deployment URL (e.g., `https://campusmatrix-api.onrender.com`)

**Auto-deploy:** Every push to main auto-deploys!

---

## 💾 OPTION D: DEPLOY DATABASE TO RAILWAY (MySQL)

### D1. Create Railway Account

1. Go to https://railway.app
2. Sign up with GitHub
3. Click "New Project"
4. Add MySQL service

### D2. Configure Database

**Settings:**
- **Database Name:** campusmatrix
- **Username:** admin
- **Password:** (auto-generated, copy it!)
- **Port:** 3306

### D3. Get Connection String

In Railway → MySQL → Connect tab:

```
DATABASE_URL=mysql://admin:password@region.railway.app:3306/campusmatrix
```

Copy this to your Render environment variables.

### D4. Run Migrations

```bash
# From local machine
export DATABASE_URL="mysql://admin:password@region.railway.app:3306/campusmatrix"

# Run migrations
pnpm run db:push
```

---

## 🔐 CONFIGURE CUSTOM DOMAIN

### For Vercel (Frontend)

1. Vercel Dashboard → Project Settings → Domains
2. Add Domain: `yourdomain.com`
3. Update DNS records (Vercel provides them):
   ```
   Type: CNAME
   Name: @
   Value: cname.vercel-dns.com
   ```
4. Wait 5-30 minutes for DNS propagation

### For Render (Backend)

1. Render Dashboard → Web Service → Settings
2. Add Custom Domain: `api.yourdomain.com`
3. Update DNS:
   ```
   Type: CNAME
   Name: api
   Value: api.onrender.com
   ```

---

## 🧪 TEST PRODUCTION DEPLOYMENT

```bash
# Test frontend
curl https://yourdomain.com/

# Test backend health
curl https://api.yourdomain.com/api/v1/health

# Test login
curl -X POST https://api.yourdomain.com/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'

# Test database
# Should connect and return data
```

---

## 📊 MONITOR PRODUCTION

### Vercel Monitoring
- Dashboard → Deployments (view all deploys)
- Dashboard → Analytics (performance metrics)
- Dashboard → Logs (view errors)

### Render Monitoring
- Web Service → Metrics (CPU, memory, requests)
- Web Service → Logs (real-time logs)
- Web Service → Events (deployment history)

---

## 🔄 UPDATE & REDEPLOY

```bash
# Make changes locally
# ... edit files ...

# Test locally
pnpm dev

# Commit and push
git add .
git commit -m "feat: Add new feature"
git push origin main

# Automatic:
# - Vercel builds & deploys frontend
# - Render builds & deploys backend
# - Takes 3-10 minutes depending on changes
```

---

## 📋 FULL DEPLOYMENT CHECKLIST

### Before Deployment
- [ ] All tests pass locally
- [ ] No console errors
- [ ] Database works
- [ ] API responds
- [ ] Frontend loads
- [ ] Git committed & pushed

### During Deployment
- [ ] Create accounts (Vercel, Render, Railway)
- [ ] Configure environment variables
- [ ] Setup databases
- [ ] Configure custom domains
- [ ] Enable SSL/HTTPS

### After Deployment
- [ ] Test all endpoints
- [ ] Check frontend loading
- [ ] Verify database connections
- [ ] Check logs for errors
- [ ] Test login/signup
- [ ] Performance acceptable
- [ ] SSL certificate valid

---

## 🆘 PRODUCTION TROUBLESHOOTING

### Frontend Won't Load
```bash
# Check Vercel logs
# Vercel dashboard → Logs

# Common issues:
# - Environment variables missing
# - API_URL pointing to wrong backend
# - Build failed
```

### Backend API Down
```bash
# Check Render logs
# Render dashboard → Logs

# Common issues:
# - Database connection failed
# - Environment variables missing
# - Out of memory
```

### Database Connection Error
```bash
# Verify connection string in environment
# Check database is running
# Test connection: mysql -h host -u user -p

# Common issues:
# - IP not whitelisted
# - Wrong password
# - Database doesn't exist
```

---

## 📈 NEXT STEPS

1. ✅ Local development working
2. ✅ Production deployed
3. 🔜 **Phase 2:** Build landing page & dashboard
4. 🔜 **Phase 3:** Add AI mentor & career explorer
5. 🔜 **Phase 4:** Build job portal
6. 🔜 Phase 5-7: Additional features

---

## 📞 SUPPORT & RESOURCES

- **Local Setup Issues:** Check `/docs/DEPLOYMENT.md`
- **Production Issues:** Check Vercel/Render logs
- **Database Issues:** Check MySQL logs
- **Code Issues:** Check `START_HERE.md`

---

**Build Date:** January 15, 2024  
**Last Updated:** January 15, 2024  
**Status:** Ready for Deployment ✅

Co-authored-by: Copilot App <223556219+Copilot@users.noreply.github.com>
