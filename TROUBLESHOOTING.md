# Troubleshooting Guide

Common issues and solutions for the Gym Management System.

---

## Installation Issues

### Issue: npm ERR! Cannot find module

**Error Message:**
```
npm ERR! Cannot find module 'express'
```

**Solutions:**
1. Ensure you're in the correct directory:
   ```bash
   cd server
   # or
   cd client
   ```

2. Delete node_modules and reinstall:
   ```bash
   rm -r node_modules package-lock.json
   npm install
   ```

3. Update npm:
   ```bash
   npm install -g npm@latest
   ```

---

### Issue: Python required for node-gyp

**Error Message:**
```
node-gyp: command not found
```

**Solution:**
- Windows: Install Microsoft Visual C++ Build Tools
- Mac: Install Xcode Command Line Tools
- Linux: Install build-essential

```bash
# Linux
sudo apt-get install build-essential
```

---

## Database Issues

### Issue: MongoDB Connection Refused

**Error Message:**
```
Error connecting to MongoDB: connect ECONNREFUSED 127.0.0.1:27017
```

**Solutions:**

1. **If using local MongoDB:**
   - Start MongoDB service:
     ```bash
     # Windows
     mongod
     
     # Mac (Homebrew)
     brew services start mongodb-community
     
     # Linux
     sudo systemctl start mongod
     ```

2. **If using Docker:**
   ```bash
   docker run -d -p 27017:27017 --name mongodb mongo:latest
   ```

3. **If using MongoDB Atlas (cloud):**
   - Verify connection string in `.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/gym_management
   ```
   - Check IP whitelist in MongoDB Atlas
   - Verify username/password

---

### Issue: MongoDB Atlas Connection Timeout

**Error Message:**
```
MongoNetworkError: connection timed out
```

**Solutions:**
1. Add your IP to Network Access in MongoDB Atlas
2. Use `0.0.0.0/0` for development only (not secure)
3. Check internet connection
4. Verify connection string format

---

### Issue: Authentication Error on MongoDB

**Error Message:**
```
MongoAuthenticationError: authentication failed
```

**Solutions:**
1. Check username/password in connection string
2. Verify user has access to database
3. Ensure special characters are URL encoded
4. Create new database user in MongoDB Atlas

---

## Backend Issues

### Issue: Port Already in Use

**Error Message:**
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solutions:**

1. **Windows - Kill process on port:**
   ```powershell
   netstat -ano | findstr :5000
   taskkill /PID <PID> /F
   ```

2. **Mac/Linux - Kill process:**
   ```bash
   lsof -ti:5000 | xargs kill -9
   ```

3. **Change PORT in .env:**
   ```
   PORT=5001
   ```

---

### Issue: JWT_SECRET Not Set

**Error Message:**
```
TypeError: Cannot read property 'sign' of undefined
```

**Solution:**
Add JWT_SECRET to `.env` file in server directory:
```
JWT_SECRET=your_super_secret_key_12345
```

---

### Issue: Invalid Token

**Error Message:**
```
401 Unauthorized: Invalid token
```

**Solutions:**
1. Ensure token is included in Authorization header:
   ```
   Authorization: Bearer <token>
   ```

2. Check token hasn't expired (default: 7 days)

3. Try login again to get new token:
   ```bash
   curl -X POST http://localhost:5000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"admin@gym.com","password":"admin123"}'
   ```

4. Verify JWT_SECRET matches between sessions

---

### Issue: CORS Error

**Error Message:**
```
Access to XMLHttpRequest has been blocked by CORS policy
```

**Solutions:**

1. **Check backend CORS configuration** (`server/src/index.js`):
   ```javascript
   app.use(cors({
     origin: 'http://localhost:3000',
     credentials: true
   }));
   ```

2. **Verify frontend URL matches** in backend CORS settings

3. **For production**, update CORS origin:
   ```javascript
   origin: process.env.CORS_ORIGIN || 'http://localhost:3000'
   ```

4. **Set environment variable on backend:**
   ```
   CORS_ORIGIN=https://your-frontend.com
   ```

---

### Issue: Cannot Find Module

**Error Message:**
```
Error: Cannot find module './routes/auth'
```

**Solutions:**
1. Check file path is correct (case-sensitive on Linux/Mac)
2. Verify file exists in correct directory
3. Check filename spelling
4. Restart server after adding new files

---

### Issue: Seed Script Fails

**Error Message:**
```
Error seeding database: [error details]
```

**Solutions:**
1. Ensure database is connected first
2. Check MongoDB is running
3. Delete existing data and retry:
   ```bash
   # Kill connection and delete database manually in MongoDB
   npm run seed
   ```

4. Check for duplicate unique fields (email)

---

## Frontend Issues

### Issue: Blank Page / 404

**Error Message:**
```
404 - Page not found
```

**Solutions:**
1. Check if development server is running:
   ```bash
   npm start
   ```

2. Verify localhost:3000 is accessible in browser

3. Check console for JavaScript errors (F12)

4. Clear browser cache:
   ```bash
   Ctrl+Shift+Delete (Windows/Linux)
   Cmd+Shift+Delete (Mac)
   ```

---

### Issue: React Component Not Rendering

**Error Message:**
```
Cannot read property 'data' of undefined
```

**Solutions:**
1. Add null checks before rendering:
   ```javascript
   {data && data.length > 0 ? (
     // render data
   ) : (
     <p>No data</p>
   )}
   ```

2. Add loading state:
   ```javascript
   if (loading) return <p>Loading...</p>;
   if (error) return <p>Error: {error}</p>;
   ```

3. Check API response in Network tab (F12)

---

### Issue: API Request Fails

**Error Message:**
```
Failed to fetch from API
AxiosError: Network Error
```

**Solutions:**
1. Verify backend is running:
   ```bash
   curl http://localhost:5000/api/health
   ```

2. Check API URL in `client/src/api/api.js`:
   ```javascript
   const API_BASE_URL = 'http://localhost:5000/api';
   ```

3. Check network tab in browser DevTools (F12)

4. Verify CORS is enabled on backend

5. Check firewall/antivirus blocking connection

---

### Issue: Token Not Persisting

**Error Message:**
```
Logged out after page refresh
```

**Solutions:**
1. Check localStorage is enabled in browser
2. Verify token is being saved:
   ```javascript
   localStorage.setItem('token', response.data.token);
   ```

3. Check token in DevTools:
   - Open F12
   - Application → Local Storage → localhost:3000
   - Look for 'token' key

4. Verify PrivateRoute checks token:
   ```javascript
   const token = localStorage.getItem('token');
   if (!token) return <Navigate to="/login" />;
   ```

---

### Issue: Form Data Not Submitting

**Error Message:**
```
Form submits but nothing happens
```

**Solutions:**
1. Check console for JavaScript errors (F12)
2. Verify API endpoint is correct
3. Check request payload:
   ```javascript
   console.log('Sending:', data);
   ```

4. Add error handling:
   ```javascript
   catch (error) {
     console.error('Error:', error.response?.data);
     setError(error.response?.data?.message);
   }
   ```

---

## Runtime Issues

### Issue: Infinite Loading

**Error Message:**
```
Loading... (never completes)
```

**Solutions:**
1. Check API endpoint is working:
   ```bash
   curl http://localhost:5000/api/members
   ```

2. Check network requests in DevTools:
   - F12 → Network tab
   - Make request and check response

3. Add timeout:
   ```javascript
   useEffect(() => {
     const timer = setTimeout(() => {
       setError('Request timed out');
     }, 5000);
     return () => clearTimeout(timer);
   }, []);
   ```

---

### Issue: Login Failed

**Error Message:**
```
Invalid credentials
```

**Solutions:**
1. Verify email and password are correct
2. Check if user exists in database:
   ```bash
   # In MongoDB or MongoDB Compass
   db.users.find({email: "admin@gym.com"})
   ```

3. Run seed script to create test users:
   ```bash
   npm run seed
   ```

4. Check password isn't hashed incorrectly

---

### Issue: Route Not Found

**Error Message:**
```
Cannot read property 'path' of undefined
```

**Solutions:**
1. Check all routes are defined in `App.js`
2. Verify route syntax is correct:
   ```javascript
   <Route path="/members" element={<Members />} />
   ```

3. Ensure component is imported:
   ```javascript
   import Members from './pages/Members';
   ```

---

## Performance Issues

### Issue: Slow API Response

**Error Message:**
```
Taking 10+ seconds to load data
```

**Solutions:**
1. Check database query performance
2. Add indexes to frequently queried fields
3. Implement pagination:
   ```javascript
   GET /api/members?page=1&limit=10
   ```

4. Check network speed (F12 → Network)

5. Check if API server is running smoothly

---

### Issue: High Memory Usage

**Error Message:**
```
Application becomes slow/unresponsive
```

**Solutions:**
1. Remove console.logs in production
2. Implement virtual scrolling for large lists
3. Unsubscribe from unused effects:
   ```javascript
   useEffect(() => {
     const subscription = subscribe();
     return () => subscription.unsubscribe();
   }, []);
   ```

4. Use React.memo for expensive components

---

## Debugging Tips

### 1. Check Browser Console
```
F12 → Console tab
```

### 2. Check Network Requests
```
F12 → Network tab
Make request and inspect request/response
```

### 3. Check Local Storage
```
F12 → Application → Local Storage
Verify token exists
```

### 4. Check Backend Logs
```
Look at terminal running npm run dev
```

### 5. Use Postman for API Testing
```
Test endpoints independently from frontend
```

### 6. Add Console Logs
```javascript
console.log('Data:', data);
console.log('Error:', error);
```

### 7. Check .env Files
```
Verify all required variables are set
```

---

## Getting More Help

1. **Check relevant documentation:**
   - SERVER_SETUP.md for backend
   - CLIENT_SETUP.md for frontend
   - API_DOCUMENTATION.md for API

2. **Search for error message online**

3. **Check stack traces in console**

4. **Test individual components**

5. **Try minimal reproduction**

---

## Quick Reference

### Server Won't Start
```bash
# 1. Check MongoDB is running
# 2. Check .env file exists with correct variables
# 3. Check port isn't in use
# 4. Check for syntax errors in index.js
npm run dev
```

### Frontend Won't Load
```bash
# 1. Check npm start is running
# 2. Check no errors in console (F12)
# 3. Check API URL is correct
# 4. Check backend is running
npm start
```

### Can't Login
```bash
# 1. Check credentials are correct
# 2. Run seed script to create test users
# 3. Check database connection
npm run seed
```

### API Errors
```bash
# 1. Use curl to test endpoint
# 2. Check network tab in DevTools
# 3. Verify authentication header
curl http://localhost:5000/api/health
```

---

## Still Stuck?

1. Restart both servers
2. Clear browser cache
3. Delete node_modules and reinstall
4. Check all .env files
5. Verify MongoDB is running
6. Check system logs
7. Try on different browser

---

Last updated: November 23, 2025
