# CampusMatrix Deployment Guide

Complete step-by-step guide for deploying CampusMatrix to production environments.

## 📋 Pre-Deployment Checklist

- [ ] All code reviewed and tested
- [ ] Environment variables configured
- [ ] Database migrations tested locally
- [ ] Security audit completed
- [ ] Performance benchmarks acceptable
- [ ] Documentation updated
- [ ] Monitoring set up
- [ ] Backup strategy in place

---

## 🚀 Deployment Environments

### Development
- **Frontend:** http://localhost:3000
- **Backend:** http://localhost:5000
- **Database:** Local MySQL

### Staging
- **Frontend:** https://staging.campusmatrix.dev (Vercel)
- **Backend:** https://api-staging.campusmatrix.dev (Render)
- **Database:** Staging MySQL (Railway)

### Production
- **Frontend:** https://campusmatrix.dev (Vercel)
- **Backend:** https://api.campusmatrix.dev (Render)
- **Database:** Production MySQL (Railway)

---

## 🌐 Frontend Deployment (Next.js on Vercel)

### Step 1: Prepare Repository

```bash
# Ensure code is clean
git status

# Push to main branch
git add .
git commit -m "feat: Prepare for production deployment"
git push origin main
```

### Step 2: Create Vercel Project

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New" → "Project"
3. Connect GitHub repository
4. Select `apps/web` as root directory
5. Click "Deploy"

### Step 3: Configure Environment Variables

In Vercel Dashboard → Settings → Environment Variables:

```
NEXT_PUBLIC_APP_URL=https://campusmatrix.dev
NEXT_PUBLIC_API_URL=https://api.campusmatrix.dev/api/v1

NEXT_PUBLIC_FIREBASE_API_KEY=xxx
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=xxx.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=xxx
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=xxx.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=xxx
NEXT_PUBLIC_FIREBASE_APP_ID=xxx

NEXT_PUBLIC_GOOGLE_CLIENT_ID=xxx.apps.googleusercontent.com
NEXT_PUBLIC_GEMINI_API_KEY=xxx

NEXT_PUBLIC_FEATURE_AI_MENTOR=true
NEXT_PUBLIC_FEATURE_CAREER_EXPLORER=true
NEXT_PUBLIC_FEATURE_RESUME_BUILDER=true
NEXT_PUBLIC_FEATURE_CODING_PRACTICE=true
NEXT_PUBLIC_FEATURE_JOB_PORTAL=true
NEXT_PUBLIC_FEATURE_COMMUNITY_FORUM=true

NEXT_PUBLIC_GA_ID=UA-xxx (optional)
```

### Step 4: Configure Build Settings

**Build Command:**
```bash
pnpm install && pnpm run build
```

**Output Directory:**
```
.next
```

**Install Command:**
```bash
pnpm install
```

### Step 5: Domain Configuration

1. Add custom domain in Vercel
2. Update DNS records:
   ```
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```
3. Wait for DNS propagation (5-30 minutes)
4. Enable SSL/TLS in Vercel

### Step 6: Enable Production Deployment

In Vercel Dashboard → Settings → Git:
- Set Production Branch: `main`
- Add Branch Protection: Require pull request reviews

---

## 🔧 Backend Deployment (Express on Render)

### Step 1: Prepare Backend Code

Ensure your backend is ready:
```bash
cd apps/server

# Test locally
pnpm dev

# Build
pnpm build

# Check dist folder exists
ls dist/
```

### Step 2: Create Render Web Service

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click "New" → "Web Service"
3. Connect GitHub repository
4. Configuration:
   - **Name:** campusmatrix-api
   - **Region:** Choose closest to your users
   - **Runtime:** Node
   - **Build Command:** `cd apps/server && pnpm install && pnpm run build`
   - **Start Command:** `cd apps/server && node dist/index.js`
   - **Root Directory:** `.`

### Step 3: Configure Environment Variables

In Render Dashboard → Service Settings → Environment:

```
NODE_ENV=production
PORT=5000

# Database
DATABASE_URL=mysql://user:password@host:3306/campusmatrix

# JWT
JWT_SECRET=<generate-strong-secret>
JWT_REFRESH_SECRET=<generate-strong-secret>

# Firebase
FIREBASE_API_KEY=xxx
FIREBASE_AUTH_DOMAIN=xxx.firebaseapp.com
FIREBASE_PROJECT_ID=xxx
FIREBASE_STORAGE_BUCKET=xxx.appspot.com
FIREBASE_MESSAGING_SENDER_ID=xxx
FIREBASE_APP_ID=xxx

# Google OAuth
GOOGLE_CLIENT_ID=xxx
GOOGLE_CLIENT_SECRET=xxx
GOOGLE_CALLBACK_URL=https://api.campusmatrix.dev/api/v1/auth/google/callback

# Google Gemini
GEMINI_API_KEY=xxx

# Frontend URL
FRONTEND_URL=https://campusmatrix.dev

# Redis
REDIS_URL=redis://default:password@host:port

# Cloudinary
CLOUDINARY_CLOUD_NAME=xxx
CLOUDINARY_API_KEY=xxx
CLOUDINARY_API_SECRET=xxx

# Stripe (for future payment features)
STRIPE_SECRET_KEY=sk_live_xxx
STRIPE_PUBLISHABLE_KEY=pk_live_xxx

# Email
EMAIL_SERVICE=sendgrid
SENDGRID_API_KEY=xxx

# Logging
LOG_LEVEL=info
```

### Step 4: Set Health Check

In Render → Settings → Health Check:
- **Path:** `/health`
- **Interval:** 30 seconds
- **Timeout:** 10 seconds

### Step 5: Enable Auto-Deploy

In Render → Settings → Deploy:
- **Auto-Deploy:** On
- **Branch:** main

---

## 💾 Database Deployment (MySQL on Railway)

### Step 1: Create Railway Project

1. Go to [Railway Dashboard](https://railway.app/dashboard)
2. Click "New Project"
3. Add MySQL service
4. Configuration:
   - **Database Name:** campusmatrix
   - **Username:** admin
   - **Password:** <generate-strong-password>

### Step 2: Get Connection String

In Railway → MySQL → Connect:

```
DATABASE_URL=mysql://admin:password@region.railway.app:3306/campusmatrix
```

Copy this and add to your environment variables.

### Step 3: Run Migrations

From your local machine:

```bash
# Install dependencies
pnpm install

# Set environment variable locally (for testing)
export DATABASE_URL="mysql://admin:password@region.railway.app:3306/campusmatrix"

# Run migrations
pnpm run db:push

# Seed data
pnpm run db:seed

# Verify
pnpm run db:migrate status
```

### Step 4: Backup Configuration

In Railway → MySQL → Settings:
- **Backup:** Enabled (Automatic daily backups)
- **Retention:** 7 days

### Step 5: Connection Pooling (Optional but Recommended)

For production with many concurrent connections:

```
DATABASE_URL="mysql://admin:password@region.railway.app:3306/campusmatrix?connection_limit=5"
```

---

## 🗄️ Redis Setup (Upstash)

### Option 1: Upstash (Serverless Redis)

1. Go to [Upstash Dashboard](https://console.upstash.com)
2. Create new Redis database
3. Copy connection string:
   ```
   redis://default:password@host:port
   ```
4. Add to environment variables

### Option 2: Self-Hosted (Advanced)

For full control, deploy Redis on Railway or your own server.

---

## 📁 Storage Setup (Cloudinary)

### Step 1: Create Cloudinary Account

1. Go to [Cloudinary](https://cloudinary.com)
2. Sign up for free account
3. Navigate to Settings

### Step 2: Get Credentials

- **Cloud Name:** From Dashboard
- **API Key:** From API Keys section
- **API Secret:** From API Keys section (keep private!)

### Step 3: Add to Environment

```
CLOUDINARY_CLOUD_NAME=xxx
CLOUDINARY_API_KEY=xxx
CLOUDINARY_API_SECRET=xxx
```

### Step 4: Configure Upload Settings

In Cloudinary Settings:
- Enable image optimization
- Set upload presets for profile pictures, resumes, etc.
- Enable security policies for authenticated uploads

---

## 🔒 Security Hardening for Production

### 1. HTTPS/SSL

✅ Automatic with Vercel and Render

### 2. Environment Variables

```bash
# NEVER commit .env files
echo ".env.local" >> .gitignore
echo ".env.production.local" >> .gitignore

# Use separate secrets for each environment
# Prod secrets different from staging
```

### 3. Database Security

```sql
-- Create read-only user for backups
CREATE USER 'backup'@'localhost' IDENTIFIED BY 'strong_password';
GRANT SELECT ON campusmatrix.* TO 'backup'@'localhost';

-- Enable SSL for MySQL connections
-- In connection string: mysql+ssl://...
```

### 4. API Rate Limiting

Already configured in `src/app.ts`:
```typescript
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});
```

### 5. CORS Configuration

```typescript
cors({
  origin: 'https://campusmatrix.dev',
  credentials: true,
})
```

### 6. Headers Security

Helmet.js already configured:
```typescript
app.use(helmet());
```

---

## 📊 Monitoring & Logging

### Frontend Monitoring (Vercel)

Automatic:
- Performance metrics
- Error tracking
- Deployment analytics

### Backend Monitoring (Render)

1. Enable logging in Render Dashboard
2. Use Winston or Pino for structured logging

```typescript
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});
```

### Third-Party APM (Optional)

- **New Relic:** https://newrelic.com
- **DataDog:** https://datadoghq.com
- **Sentry:** https://sentry.io (for error tracking)

---

## 📧 Email Service Setup

### Option 1: SendGrid (Recommended)

1. Create SendGrid account
2. Get API key
3. Add to environment:
   ```
   SENDGRID_API_KEY=xxx
   ```

### Option 2: Gmail

```
EMAIL_SERVICE=gmail
EMAIL_USER=noreply@campusmatrix.dev
EMAIL_PASSWORD=<app-specific-password>
```

---

## 🚨 Deployment Checklist

### Before Deployment

- [ ] All tests passing
- [ ] Code reviewed
- [ ] Dependencies up to date
- [ ] No security vulnerabilities
- [ ] Documentation updated

### Deployment Process

- [ ] Create deploy branch
- [ ] Run full test suite
- [ ] Build and test Docker images locally
- [ ] Create pull request for review
- [ ] Merge to main after approval
- [ ] Monitor deployment in real-time

### Post-Deployment

- [ ] Verify all endpoints working
- [ ] Check database connections
- [ ] Test authentication flows
- [ ] Monitor error logs
- [ ] Check performance metrics
- [ ] Verify email notifications working
- [ ] Test file uploads to Cloudinary
- [ ] Verify AI Mentor working

---

## 🔄 CI/CD Pipeline (GitHub Actions)

### Create `.github/workflows/deploy.yml`

```yaml
name: Deploy CampusMatrix

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
          cache: 'pnpm'
      
      - run: pnpm install
      - run: pnpm run lint
      - run: pnpm run test
      - run: pnpm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy Frontend to Vercel
        run: vercel deploy --prod --token=${{ secrets.VERCEL_TOKEN }}
      
      - name: Deploy Backend to Render
        run: |
          curl -X POST https://api.render.com/deploy/srv-xxxx \
            -H "Authorization: Bearer ${{ secrets.RENDER_API_KEY }}"
```

---

## 🆘 Troubleshooting

### Frontend Won't Deploy

```bash
# Check build locally
pnpm run build

# Clear cache
rm -rf .next
pnpm run build

# Check environment variables in Vercel
# Verify API_URL is correct
```

### Backend Won't Start

```bash
# Check logs in Render
# Verify DATABASE_URL is correct
# Check JWT_SECRET is set
# Ensure all required env vars exist

# Test locally first
export DATABASE_URL="..."
pnpm dev
```

### Database Connection Issues

```bash
# Test connection
mysql -h host -u user -p password -e "SELECT 1"

# Check Prisma connection
pnpm exec prisma db execute --stdin < query.sql

# Verify firewall allows connections
# Check IP whitelist in Railway
```

### Performance Issues

```bash
# Check slow queries
pnpm exec prisma generate
# Review generated Prisma client

# Add database indexes if missing
# Increase cache TTL values
# Monitor Redis memory usage
```

---

## 📈 Scaling Strategy

### Current Capacity (Single Server)
- **Users:** 10k-50k
- **Requests/sec:** 1k-5k
- **Data:** 100GB

### Scale to 100k Users

1. **Database Replication**
   - Primary: Write operations
   - Replica: Read operations
   - Connection pooling

2. **Load Balancing**
   - Multiple Render instances
   - Nginx/HAProxy load balancer
   - Geographic distribution

3. **Caching Strategy**
   - Redis cluster
   - CDN for static assets
   - API response caching

4. **Async Processing**
   - Bull queue for jobs
   - Email notifications async
   - Report generation async

---

## 🆕 Creating a Production Release

```bash
# 1. Update version
npm version minor

# 2. Create release branch
git checkout -b release/v1.1.0

# 3. Update changelog
echo "## v1.1.0 - 2024-01-15" >> CHANGELOG.md

# 4. Commit
git add .
git commit -m "chore: Release v1.1.0"

# 5. Create pull request
git push origin release/v1.1.0

# 6. Merge after approval
# 7. Tag release
git tag -a v1.1.0 -m "Release v1.1.0"
git push origin v1.1.0

# 8. Deploy automatically (GitHub Actions)
```

---

## 📞 Support & Maintenance

### Monitoring Checklist (Daily)

- [ ] No error spikes in logs
- [ ] Database performance normal
- [ ] API response times < 500ms
- [ ] Cache hit rate > 80%
- [ ] Uptime monitoring green

### Weekly Maintenance

- [ ] Review security alerts
- [ ] Check dependency updates
- [ ] Backup verification
- [ ] Performance analysis
- [ ] User feedback review

### Monthly Tasks

- [ ] Security audit
- [ ] Database optimization
- [ ] Capacity planning
- [ ] Cost analysis
- [ ] Feature planning

---

**Last Updated:** 2024-01-15
**Version:** 1.0.0
