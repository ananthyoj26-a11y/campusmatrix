# ⚡ CampusMatrix - QUICK START GUIDE (5 Minutes)

## 🎯 Goal: Get CampusMatrix Running on Your Computer

This guide assumes you have Node.js installed. If not, download it first: https://nodejs.org

---

## 📋 QUICK COMMAND REFERENCE

Copy and run these commands in order:

### 1️⃣ Install pnpm Package Manager
```bash
npm install -g pnpm
```
**Time:** 30 seconds

---

### 2️⃣ Navigate to Project & Install Dependencies
```bash
cd C:\CampusMatrix
pnpm install
```
**Time:** 3-5 minutes

---

### 3️⃣ Setup Environment Files

#### Backend Config:
```bash
cd apps/server
cp .env.example .env.local
```

Edit `apps/server/.env.local` and set:
```
NODE_ENV=development
PORT=5000
DATABASE_URL=mysql://root:@localhost:3306/campusmatrix
JWT_SECRET=dev_secret_key_123
JWT_REFRESH_SECRET=dev_refresh_key_456
FRONTEND_URL=http://localhost:3000
LOG_LEVEL=debug
```

#### Frontend Config:
```bash
cd ../web
cp .env.example .env.local
```

Edit `apps/web/.env.local` and set:
```
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
NEXT_PUBLIC_FEATURE_AI_MENTOR=true
NEXT_PUBLIC_FEATURE_CAREER_EXPLORER=true
```

**Time:** 1 minute

---

### 4️⃣ Create Database

**Option A: Using MySQL Command Line**

```bash
# Open MySQL
mysql -u root -p

# Press Enter if no password (local setup)

# Create database
CREATE DATABASE campusmatrix;

# Exit
EXIT;
```

**Option B: Using MySQL Workbench**
- Open MySQL Workbench
- Run: `CREATE DATABASE campusmatrix;`

**Time:** 1 minute

---

### 5️⃣ Setup Database Tables

```bash
# From C:\CampusMatrix

# Generate Prisma client
pnpm run db:generate

# Create all tables
pnpm run db:push
```

**Time:** 1-2 minutes

---

### 6️⃣ Start Backend (Terminal 1)

```bash
# From C:\CampusMatrix

cd apps/server
pnpm dev
```

**Expected output:**
```
✅ Server running on port 5000
📍 Environment: development
🔗 API Base: http://localhost:5000/api/v1
```

**Keep this terminal open!** ⬅️ Don't close it

---

### 7️⃣ Start Frontend (Terminal 2)

**Open a NEW terminal window**

```bash
cd C:\CampusMatrix\apps\web
pnpm dev
```

**Expected output:**
```
▲ Next.js 16.0.0
- Local: http://localhost:3000
- Environments: .env.local
```

---

## ✅ Test Everything Works

### Open in Browser
```
http://localhost:3000
```

You should see a blank page (landing page comes in Phase 2).

### Test API
Open another terminal and run:

```bash
# Test health check
curl http://localhost:5000/health

# Expected:
# {"status":"ok","timestamp":"2024-01-15T...","environment":"development"}
```

### Create Test User
```bash
curl -X POST http://localhost:5000/api/v1/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@test.com",
    "firstName": "John",
    "lastName": "Doe",
    "password": "Password123!",
    "role": "STUDENT"
  }'
```

---

## 🎉 Success!

If you see:
- ✅ Backend running on port 5000
- ✅ Frontend running on port 3000
- ✅ API responds to requests
- ✅ Database connected

**Then you're all set!** The application is ready for development.

---

## ⚡ Daily Development Commands

Once setup is complete, just run this every day:

**Terminal 1:**
```bash
cd C:\CampusMatrix\apps\server
pnpm dev
```

**Terminal 2:**
```bash
cd C:\CampusMatrix\apps\web
pnpm dev
```

Then open: http://localhost:3000

---

## 🐛 Quick Troubleshooting

### ❌ "Port 5000 already in use"
```bash
# Kill the process
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or use different port
PORT=5001 pnpm dev
```

### ❌ "MySQL connection refused"
```bash
# Start MySQL (Windows)
# Services app → MySQL80 → Right-click → Start

# Or verify it's running
mysql -u root -p
```

### ❌ "Cannot find module"
```bash
# Reinstall dependencies
rm -rf node_modules
pnpm install
```

### ❌ "Database doesn't exist"
```bash
# Recreate it
mysql -u root -p
CREATE DATABASE campusmatrix;
EXIT;

# Run migrations again
pnpm run db:push
```

---

## 🚀 Next: Deploy to Web

Once local development is working, follow **SETUP_AND_DEPLOY.md** for:
- ☁️ Deploy frontend to Vercel
- ☁️ Deploy backend to Render
- 💾 Deploy database to Railway
- 🌐 Setup custom domain

---

## 📊 Project Structure

```
C:\CampusMatrix\
├── apps/
│   ├── web/              ← Frontend (Next.js)
│   │   ├── src/
│   │   ├── public/
│   │   ├── package.json
│   │   ├── next.config.js
│   │   └── .env.local
│   │
│   └── server/           ← Backend (Express)
│       ├── src/
│       ├── prisma/
│       ├── package.json
│       └── .env.local
│
├── docker/               ← Docker files
├── docs/                 ← Documentation
└── docker-compose.yml    ← Docker setup
```

---

## 📞 Need Help?

- **Local setup:** Read `/docs/DEPLOYMENT.md`
- **Database:** Read `/docs/DATABASE.md`
- **API:** Read `/docs/API.md`
- **Architecture:** Read `/docs/ARCHITECTURE.md`
- **General:** Read `/README.md`

---

## ⏱️ Total Setup Time: ~10 Minutes

1. Install pnpm: 30 sec
2. Install dependencies: 3-5 min
3. Setup env files: 1 min
4. Create database: 1 min
5. Setup tables: 1-2 min
6. Start servers: 1 min
7. Test: 1 min

✅ Done!

---

**Status:** Ready for development! 🚀

Next steps: Read SETUP_AND_DEPLOY.md for production deployment
