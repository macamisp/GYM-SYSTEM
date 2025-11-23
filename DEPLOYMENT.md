# Deployment Guide

Guide for deploying Gym Management System to production.

## Prerequisites

- Git account (GitHub, GitLab, etc.)
- Cloud platform account (Heroku, Railway, Render, Vercel, Netlify, etc.)
- MongoDB Atlas account (for cloud database)
- Domain name (optional, but recommended)

## Architecture Overview

```
┌─────────────────┐
│  Client (React) │
│  (Vercel/      │
│  Netlify)      │
└────────┬────────┘
         │ HTTPS
         ▼
┌─────────────────┐
│ Backend (Node)  │
│ (Railway/      │
│ Render/Heroku) │
└────────┬────────┘
         │ Connection
         ▼
┌─────────────────┐
│ MongoDB Atlas   │
│ (Cloud DB)      │
└─────────────────┘
```

---

## 🗄️ Step 1: Setup MongoDB Atlas (Cloud Database)

### 1.1 Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free account
3. Create organization and project

### 1.2 Create Cluster
1. Click "Create Cluster"
2. Choose Free tier
3. Select region closest to users
4. Wait for cluster to initialize

### 1.3 Create Database User
1. In cluster, go to "Database Access"
2. Click "Add New Database User"
3. Create username and password
4. Set privileges to "Read and write to any database"
5. Save credentials securely

### 1.4 Get Connection String
1. Go to "Databases" → Click cluster
2. Click "Connect"
3. Choose "Drivers"
4. Copy connection string
5. Replace `<password>` with your database password
6. Replace `myFirstDatabase` with `gym_management`

**Example:**
```
mongodb+srv://username:password@cluster.mongodb.net/gym_management?retryWrites=true&w=majority
```

### 1.5 Whitelist IPs
1. Go to "Network Access"
2. Click "Add IP Address"
3. Add your server IP or use `0.0.0.0/0` (not recommended for production)

---

## 🚀 Step 2: Deploy Backend

### Option A: Deploy to Railway (Easiest)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/gym-management.git
   git push -u origin main
   ```

2. **Create Railway Account**
   - Go to https://railway.app
   - Sign up with GitHub
   - Create new project

3. **Connect Repository**
   - Select "Deploy from GitHub"
   - Choose your repository
   - Select main branch

4. **Configure Environment**
   - In Railway dashboard, add Variables:
     ```
     MONGODB_URI=mongodb+srv://username:password@cluster...
     JWT_SECRET=your_super_secret_key_12345
     NODE_ENV=production
     PORT=5000
     ```

5. **Deploy**
   - Railway auto-deploys on GitHub push
   - Get your API URL from Railway dashboard

### Option B: Deploy to Heroku

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   heroku login
   ```

2. **Create App**
   ```bash
   heroku create gym-management-api
   ```

3. **Add Environment Variables**
   ```bash
   heroku config:set MONGODB_URI=mongodb+srv://...
   heroku config:set JWT_SECRET=your_secret_key
   heroku config:set NODE_ENV=production
   ```

4. **Create Procfile**
   ```
   web: node server/src/index.js
   ```

5. **Deploy**
   ```bash
   git push heroku main
   ```

### Option C: Deploy to Render

1. Go to https://render.com
2. Sign up and create new Web Service
3. Connect GitHub repository
4. Set build command: `npm install && npm run build` (if applicable)
5. Set start command: `npm start`
6. Add environment variables
7. Deploy

---

## 🎨 Step 3: Deploy Frontend

### Option A: Deploy to Vercel (Recommended)

1. **Sign Up**
   - Go to https://vercel.com
   - Sign up with GitHub account

2. **Import Project**
   - Click "New Project"
   - Select your GitHub repository
   - Select root: `./client`

3. **Configure**
   - Framework: React
   - Build command: `npm run build`
   - Output directory: `build`

4. **Environment Variables**
   ```
   REACT_APP_API_URL=https://your-backend-api.com/api
   ```

5. **Deploy**
   - Click "Deploy"
   - Vercel auto-deploys on GitHub push

### Option B: Deploy to Netlify

1. **Build Frontend**
   ```bash
   cd client
   npm run build
   ```

2. **Deploy with Netlify CLI**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=build
   ```

3. **Or Drag & Drop**
   - Go to https://app.netlify.com
   - Drag `client/build` folder
   - Configure domain

### Option C: GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/gym-management",
     "scripts": {
       "deploy": "npm run build && gh-pages -d build"
     }
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

---

## 🔒 Step 4: Configure Environment Variables

### Backend Variables
| Variable | Example Value | Notes |
|----------|---------------|-------|
| `MONGODB_URI` | `mongodb+srv://user:pass@...` | MongoDB Atlas connection |
| `JWT_SECRET` | `your_long_random_secret_key_123` | Change for production! |
| `NODE_ENV` | `production` | Set to production |
| `PORT` | `5000` | Port (auto-assigned by platform) |
| `CORS_ORIGIN` | `https://your-frontend.com` | Frontend URL |

### Frontend Variables
| Variable | Example Value | Notes |
|----------|---------------|-------|
| `REACT_APP_API_URL` | `https://your-backend.com/api` | Backend API URL |

---

## 🔗 Step 5: Connect Frontend to Backend

### Update API URL

**File:** `client/src/api/api.js`

```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
```

### Configure CORS on Backend

**File:** `server/src/index.js`

```javascript
const cors = require('cors');

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true
}));
```

---

## 🧪 Step 6: Test Deployment

### Test Backend API
```bash
curl https://your-backend.com/api/health
# Response: {"message":"API is running"}
```

### Test Frontend
1. Open `https://your-frontend.com`
2. Try logging in with test credentials
3. Verify API calls in browser console

### Monitor Logs
- **Railway**: Dashboard → Logs
- **Heroku**: `heroku logs --tail`
- **Render**: Dashboard → Logs
- **Vercel**: Dashboard → Logs
- **Netlify**: Dashboard → Deploys → Logs

---

## 🔐 Security Checklist

- [ ] Changed `JWT_SECRET` to strong random value
- [ ] Enabled HTTPS on all endpoints
- [ ] Configured CORS to specific origin only
- [ ] Set `NODE_ENV=production`
- [ ] Enabled MongoDB authentication
- [ ] Whitelisted server IPs in MongoDB
- [ ] Removed sensitive data from code
- [ ] Configured rate limiting (recommended)
- [ ] Set up error logging
- [ ] Enabled HTTPS redirects

---

## 📊 Domain & SSL

### Add Custom Domain

**Vercel:**
1. Dashboard → Settings → Domains
2. Add domain
3. Update DNS records (instructions provided)

**Netlify:**
1. Dashboard → Domains
2. Add custom domain
3. Update DNS records

**Heroku:**
```bash
heroku domains:add www.yourdomain.com
heroku certs:auto:enable
```

### SSL Certificate

Most platforms (Vercel, Netlify, Railway, Heroku) provide free SSL certificates automatically.

---

## 🔄 CI/CD Pipeline (Optional)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to Production
        run: |
          # Your deployment commands
          echo "Deploying to production..."
```

---

## 📈 Monitoring & Maintenance

### Set Up Alerts
- Backend uptime monitoring (UptimeRobot, Pingdom)
- Error tracking (Sentry, LogRocket)
- Performance monitoring (DataDog, New Relic)

### Regular Tasks
- Check logs weekly
- Update dependencies monthly
- Review database backups
- Monitor costs
- Test disaster recovery

---

## 🆘 Troubleshooting Deployment

### API Connection Error
```
Failed to fetch from API
```
**Solution:**
1. Check backend is running
2. Verify API URL in frontend
3. Check CORS settings
4. Verify network connectivity

### Database Connection Failed
```
MongoNetworkError: connection refused
```
**Solution:**
1. Check MongoDB Atlas cluster is running
2. Verify connection string
3. Check IP whitelist
4. Verify credentials

### Blank Frontend Page
```
Blank page / 404 error
```
**Solution:**
1. Check build was successful
2. Verify `package.json` homepage
3. Check environment variables
4. Clear browser cache

### CORS Errors
```
Access to XMLHttpRequest blocked by CORS
```
**Solution:**
1. Update CORS origin on backend
2. Redeploy backend
3. Clear frontend cache
4. Verify frontend URL

---

## 📝 Production Checklist

- [ ] Database backed up
- [ ] SSL certificate installed
- [ ] Environment variables configured
- [ ] Logging enabled
- [ ] Error tracking configured
- [ ] Monitoring alerts set up
- [ ] Rate limiting enabled
- [ ] CORS properly configured
- [ ] Security headers set
- [ ] API documentation updated

---

## 🚀 Post-Deployment

### Monitor Performance
```bash
# Check response times
curl -o /dev/null -s -w "%{time_total}s\n" https://api.yourdomain.com/api/health
```

### Update Seed Script for Production
```bash
# Only run once to seed production database
npm run seed
```

### Scale if Needed
- Increase database resources
- Add CDN for static files
- Implement caching
- Load balancing

---

## 💰 Cost Estimates (Monthly)

| Service | Free Tier | Paid Tier |
|---------|-----------|-----------|
| MongoDB Atlas | $0-200 storage | Varies |
| Railway | $5 credit | $5/month+ |
| Vercel | Free | $20/month+ |
| Heroku | Retired | $7/month+ |
| Netlify | Free | $19/month+ |

---

## 🎉 Success!

Your Gym Management System is now live in production!

### Next Steps:
1. Share with users
2. Collect feedback
3. Plan improvements
4. Monitor metrics
5. Scale infrastructure as needed

---

For troubleshooting and more details, see [README.md](README.md) and [SERVER_SETUP.md](SERVER_SETUP.md)
