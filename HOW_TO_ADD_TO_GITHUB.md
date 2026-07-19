# 🚀 How to Add CampusMatrix to GitHub Repositories

Complete step-by-step guide to push your project to GitHub.

---

## 📋 PREREQUISITES

Before you start, you need:

✅ **Git installed** - [Download here](https://git-scm.com/download/win)
✅ **GitHub account** - [Create here](https://github.com/join)
✅ **GitHub Desktop (Optional)** - [Download here](https://desktop.github.com/)

---

## 🎯 OPTION 1: Using Git Commands (Recommended)

### Step 1: Open PowerShell in CampusMatrix folder

```powershell
cd C:\CampusMatrix
```

### Step 2: Initialize Git (if not already initialized)

```powershell
git init
```

### Step 3: Check current status

```powershell
git status
```

Expected output: Shows untracked files

### Step 4: Add all files to Git

```powershell
git add .
```

### Step 5: Create your first commit

```powershell
git commit -m "Initial commit: CampusMatrix Phase 1 - Complete backend, frontend, and database setup"
```

Expected output: Shows number of files changed

### Step 6: Create a GitHub Repository

1. Go to [GitHub.com](https://github.com)
2. Click **"New repository"** button (top right)
3. **Repository name:** `campusmatrix` (or your preferred name)
4. **Description:** "AI-Powered Student Success & Career Ecosystem"
5. **Public or Private:** Choose your preference
6. ⚠️ **DO NOT** check "Initialize with README" (you already have one)
7. Click **"Create repository"**

### Step 7: Add Remote URL to your local repository

After creating the repo on GitHub, it will show you the commands. Copy and run:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/campusmatrix.git
```

Replace `YOUR_USERNAME` with your actual GitHub username.

### Step 8: Set branch to main (if needed)

```powershell
git branch -M main
```

### Step 9: Push to GitHub

```powershell
git push -u origin main
```

You may be prompted to authenticate. Enter your GitHub credentials.

### Step 10: Verify

Go to `https://github.com/YOUR_USERNAME/campusmatrix` to see your code online!

---

## 🎯 OPTION 2: Using GitHub Desktop (GUI - Easier)

### Step 1: Download & Install GitHub Desktop

[Download here](https://desktop.github.com/)

### Step 2: Sign in to GitHub

- Open GitHub Desktop
- Click **File → Options → Accounts**
- Sign in with your GitHub account

### Step 3: Create a local repository

- Click **File → New Repository**
- **Name:** `campusmatrix`
- **Local Path:** `C:\CampusMatrix`
- Click **Create Repository**

### Step 4: Commit your changes

- GitHub Desktop will show all files
- Enter **Summary:** `Initial commit: Phase 1 complete`
- Click **Commit to main**

### Step 5: Publish to GitHub

- Click **Publish repository** (top right)
- **Name:** `campusmatrix`
- **Description:** `AI-Powered Student Success & Career Ecosystem`
- Choose **Public** or **Private**
- Click **Publish Repository**

### Step 6: Done!

Your code is now on GitHub! 🎉

---

## 🎯 OPTION 3: Using VS Code

### Step 1: Open VS Code

```powershell
code C:\CampusMatrix
```

### Step 2: Open Terminal in VS Code

- Press: `Ctrl + ``
- or go to **Terminal → New Terminal**

### Step 3: Initialize Git

```powershell
git init
```

### Step 4: Add and commit

```powershell
git add .
git commit -m "Initial commit: CampusMatrix Phase 1"
```

### Step 5: Create GitHub repository (on GitHub.com)

Go to [GitHub.com](https://github.com) and create new repository

### Step 6: Add remote and push

```powershell
git remote add origin https://github.com/YOUR_USERNAME/campusmatrix.git
git branch -M main
git push -u origin main
```

---

## ✅ COMPLETE STEP-BY-STEP (Fastest)

**Run these commands in order:**

```powershell
# 1. Navigate to project
cd C:\CampusMatrix

# 2. Initialize Git
git init

# 3. Add all files
git add .

# 4. Create commit
git commit -m "Initial commit: CampusMatrix Phase 1 - Complete backend, frontend, and database setup"

# 5. Set branch to main
git branch -M main
```

**Then:**
1. Create repository on GitHub.com
2. Copy the URL from GitHub
3. Run these commands:

```powershell
# Replace YOUR_USERNAME and REPO_NAME
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git push -u origin main
```

---

## 🔑 Important: GitHub Authentication

### If you get authentication errors:

#### Option A: Use Personal Access Token (Recommended)

1. Go to [GitHub Settings → Developer Settings](https://github.com/settings/tokens)
2. Click **"Generate new token"**
3. Select scopes: `repo`, `workflow`
4. Click **"Generate token"**
5. Copy the token
6. When prompted for password, paste the token instead

#### Option B: Use SSH Key (Advanced)

```powershell
# Generate SSH key
ssh-keygen -t rsa -b 4096 -f "$env:USERPROFILE\.ssh\id_rsa"

# Add to GitHub: https://github.com/settings/keys
# Then use SSH URL instead of HTTPS
git remote add origin git@github.com:YOUR_USERNAME/campusmatrix.git
```

---

## 🎯 CREATE MULTIPLE REPOSITORIES

If you want separate repos for frontend and backend:

### Repo 1: Frontend Only

```powershell
# Repo for apps/web only
cd C:\CampusMatrix\apps\web
git init
git add .
git commit -m "Initial commit: CampusMatrix Frontend"
git remote add origin https://github.com/YOUR_USERNAME/campusmatrix-frontend.git
git branch -M main
git push -u origin main
```

### Repo 2: Backend Only

```powershell
# Repo for apps/server only
cd C:\CampusMatrix\apps\server
git init
git add .
git commit -m "Initial commit: CampusMatrix Backend"
git remote add origin https://github.com/YOUR_USERNAME/campusmatrix-backend.git
git branch -M main
git push -u origin main
```

### Repo 3: Complete Project

```powershell
# Entire project
cd C:\CampusMatrix
git init
git add .
git commit -m "Initial commit: CampusMatrix Complete"
git remote add origin https://github.com/YOUR_USERNAME/campusmatrix.git
git branch -M main
git push -u origin main
```

---

## 📊 VERIFY YOUR CODE IS ON GITHUB

After pushing:

1. Go to `https://github.com/YOUR_USERNAME/campusmatrix`
2. You should see:
   - ✅ All your folders (apps/, docs/, docker/, etc.)
   - ✅ README.md displayed
   - ✅ All files listed

---

## 🔄 DAILY GIT WORKFLOW

After initial setup, here's what you do daily:

```powershell
# Check what changed
git status

# Add your changes
git add .

# Commit with message
git commit -m "Description of what changed"

# Push to GitHub
git push
```

---

## 📝 GOOD COMMIT MESSAGES

✅ Good:
```
git commit -m "Add: Landing page component with animations"
git commit -m "Fix: Database connection timeout issue"
git commit -m "Docs: Update deployment guide for Vercel"
git commit -m "Refactor: Simplify authentication middleware"
```

❌ Bad:
```
git commit -m "fix"
git commit -m "update"
git commit -m "changes"
```

---

## 🆘 COMMON ISSUES

### Issue 1: "fatal: not a git repository"
```powershell
cd C:\CampusMatrix
git init
```

### Issue 2: "remote origin already exists"
```powershell
# Remove existing remote
git remote remove origin

# Add new one
git remote add origin https://github.com/YOUR_USERNAME/campusmatrix.git
```

### Issue 3: "refused to merge unrelated histories"
```powershell
git pull origin main --allow-unrelated-histories
```

### Issue 4: Authentication failed
- Use Personal Access Token (see GitHub Authentication section)
- Or use SSH key (see GitHub Authentication section)

### Issue 5: Files too large
Add to `.gitignore`:
```
node_modules/
.env.local
.next/
dist/
```

Then:
```powershell
git rm --cached <filename>
git commit -m "Remove large files"
```

---

## 🎯 WHAT TO COMMIT

### ✅ DO Commit:
- Source code (apps/, docs/, docker/)
- Configuration files (*.json, *.yml, etc.)
- .env.example (NOT .env.local)
- Documentation files

### ❌ DON'T Commit:
- `node_modules/` (reinstall with `pnpm install`)
- `.env.local` (has secrets)
- `.next/` (build artifacts)
- `dist/` (build artifacts)
- `.DS_Store` (Mac files)
- `pnpm-lock.yaml` (optional - usually commit this)

Check `.gitignore` file - important files are already listed there.

---

## 📚 USEFUL GIT COMMANDS

```powershell
# See commit history
git log

# See commits in one line
git log --oneline

# See all branches
git branch

# Create new branch
git checkout -b feature/my-feature

# Switch branch
git checkout main

# Merge branch
git merge feature/my-feature

# See what changed
git diff

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1
```

---

## ✅ COMPLETION CHECKLIST

After pushing to GitHub:

- [ ] Repository created on GitHub.com
- [ ] Code pushed successfully
- [ ] Can see files on GitHub website
- [ ] README.md is visible
- [ ] All folders (apps/, docs/, etc.) visible
- [ ] Can make a new commit
- [ ] Can push new commits

---

## 🎉 YOU'RE DONE!

Your CampusMatrix code is now on GitHub! 

**Next:**
1. Share the repository link
2. Invite collaborators
3. Setup CI/CD (GitHub Actions)
4. Continue development

---

## 📞 NEED HELP?

- **Git not installed?** → Download from [git-scm.com](https://git-scm.com)
- **GitHub account?** → Create at [github.com](https://github.com)
- **Git commands?** → See "Useful Git Commands" section above
- **Issues?** → See "Common Issues" section above

---

Co-authored-by: Copilot App <223556219+Copilot@users.noreply.github.com>
