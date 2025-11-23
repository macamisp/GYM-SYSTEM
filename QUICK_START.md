# Quick Start Guide

## 🚀 Get Running in 5 Minutes

### Step 1: Setup MongoDB

**Option A - Local MongoDB**
```powershell
# Using Docker (recommended)
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

**Option B - MongoDB Atlas**
- Go to https://www.mongodb.com/cloud/atlas
- Create cluster and get connection string
- Update MONGODB_URI in `.env`

### Database Notes & SQL Alternative

The default implementation uses MongoDB with Mongoose. If you prefer SQL (Postgres or MySQL), the same data model can be mapped to SQL tables and an ORM such as Sequelize. Example SQL table summaries:

- `users(id, username, email, password)`
- `roles(id, name)`
- `user_roles(user_id, role_id)`
- `members(id, user_id, name, dob, email, address, phone, bmi, reg_fee, subscription_id)`
- `trainers(id, user_id, name, email, phone, bio, specialties)`
- `schedules(id, trainer_id, member_id, start_date, end_date, time, status)`
- `payments(id, member_id, amount, date, method, ext_id, status)`
- `subscriptions(id, name, price, duration_days, status)`

If you want full SQL DDL or Sequelize models and migrations, tell me and I will generate them.

### Example `.env` (additional keys)

Create or extend your `.env` in `server/` with these additional placeholders if you plan to integrate payment gateways or connect the client origin:

```
MONGO_URI=mongodb://localhost:27017/gymdb
JWT_SECRET=your_jwt_secret
STRIPE_KEY=sk_test_...      # only if using Stripe
CLIENT_URL=http://localhost:3000
```

### Step 2: Start Backend

```powershell
cd server
npm install
npm run dev
```

Server runs on `http://localhost:5000`

### Step 3: Start Frontend (New Terminal)

```powershell
cd client
npm install
npm start
```

Client opens at `http://localhost:3000`

## 🔐 Login Credentials

After running `npm run seed` in server:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@gym.com | admin123 |
| Trainer | trainer1@gym.com | trainer123 |
| Member | member1@gym.com | member123 |

## 📝 Seed Database

```powershell
# In server directory
npm run seed
```

Creates:
- Admin user
- 2 Trainers
- 2 Members
- Sample subscriptions

## ✅ Verify Setup

### Check Server
```powershell
curl http://localhost:5000/api/health
# Response: {"message":"API is running"}
```

### Check Client
Open `http://localhost:3000` in browser - should see login page

## 📚 Key Files to Know

### Server
- `server/src/index.js` - Main app entry
- `server/src/models/` - Database schemas
- `server/src/controllers/` - Business logic
- `server/.env` - Configuration

### Client
- `client/src/App.js` - Main app component
- `client/src/api/api.js` - API calls
- `client/src/pages/` - Page components
- `client/src/components/PrivateRoute.jsx` - Auth protection

## 🐛 Troubleshooting

### MongoDB Connection Failed
```
Error connecting to MongoDB
```
**Fix**: Ensure MongoDB is running (check Docker or local service)

### Port Already in Use
```
EADDRINUSE: address already in use :::5000
```
**Fix**: Change PORT in `.env` or kill process:
```powershell
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### CORS Errors
**Fix**: Check that:
1. Backend is running on http://localhost:5000
2. Client API URL is correct in `api.js`
3. Backend has CORS enabled

### Token Expired
**Fix**: Clear localStorage and login again:
```javascript
localStorage.clear()
```

## 🔄 Development Workflow

### Making Changes

1. **Backend Changes**
   - Edit files in `server/src/`
   - Nodemon auto-reloads

2. **Frontend Changes**
   - Edit files in `client/src/`
   - React auto-reloads

### Testing API Manually

```powershell
# Login
$token = (curl -X POST http://localhost:5000/api/auth/login `
  -H "Content-Type: application/json" `
  -Body '{"email":"admin@gym.com","password":"admin123"}' | 
  ConvertFrom-Json).token

# Get members
curl -X GET http://localhost:5000/api/members `
  -H "Authorization: Bearer $token"
```

## 📦 Project Structure Quick Reference

```
gym-management/
├── server/          # Node.js + Express + MongoDB
│   ├── src/
│   │   ├── models/  # Database schemas
│   │   ├── controllers/  # Business logic
│   │   ├── routes/  # API endpoints
│   │   ├── middleware/  # Auth & roles
│   │   └── index.js # Main file
│   └── .env        # Config
│
├── client/          # React + Axios
│   ├── src/
│   │   ├── pages/   # Components
│   │   ├── api/     # API client
│   │   └── App.js   # Main app
│   └── package.json
│
├── README.md                # Full documentation
├── SERVER_SETUP.md          # Detailed server guide
├── CLIENT_SETUP.md          # Detailed client guide
└── QUICK_START.md           # This file
```

## 🎯 Next Steps

1. **Explore the API**
   - Use Postman or Thunder Client
   - Test endpoints with different roles

2. **Customize**
   - Add more pages
   - Implement payment gateway
   - Add email notifications

3. **Deploy**
   - Backend: Heroku, Railway, Render
   - Frontend: Vercel, Netlify, GitHub Pages

4. **Extend**
   - Add reporting features
   - Implement mobile app
   - Add calendar integration

## 📖 Full Documentation

- [README.md](README.md) - Complete overview
- [SERVER_SETUP.md](SERVER_SETUP.md) - Backend details
- [CLIENT_SETUP.md](CLIENT_SETUP.md) - Frontend details

## ❓ Still Stuck?

1. Check the detailed setup guides
2. Verify environment variables
3. Check browser console (F12) for errors
4. Check terminal for backend errors
5. Check MongoDB connection

---

**You're all set! Happy coding! 🎉**
