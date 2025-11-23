# Server Setup & Configuration

## Installation

### 1. Install Dependencies

```bash
cd server
npm install
```

This will install:
- **express** - Web framework
- **mongoose** - MongoDB ODM
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **dotenv** - Environment variables
- **cors** - Cross-origin resource sharing
- **nodemon** - Development auto-reload (dev only)

### 2. Configure Environment Variables

Create a `.env` file in the server directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/gym_management
JWT_SECRET=your_super_secret_jwt_key_change_in_production
NODE_ENV=development
```

**Important**: Change `JWT_SECRET` to a strong random string in production!

### 3. Database Setup

#### Option A: Local MongoDB

Install MongoDB locally or use Docker:

```bash
# Using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

#### Option B: MongoDB Atlas (Cloud)

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/gym_management
   ```

#### SQL Alternative (Postgres / MySQL)

This project is implemented with MongoDB and Mongoose by default. If you prefer SQL (Postgres or MySQL), you can map the Mongoose models to Sequelize (or another ORM) and use SQL DDL scripts. Below is a concise example of the corresponding SQL tables:

- `users(id, username, email, password)`
- `roles(id, name)`
- `user_roles(user_id, role_id)`
- `members(id, user_id, name, dob, email, address, phone, bmi, reg_fee, subscription_id)`
- `trainers(id, user_id, name, email, phone, bio, specialties)`
- `schedules(id, trainer_id, member_id, start_date, end_date, time, status)`
- `payments(id, member_id, amount, date, method, ext_id, status)`
- `subscriptions(id, name, price, duration_days, status)`

If you'd like, I can generate full SQL DDL scripts for Postgres or MySQL and provide Sequelize model definitions and migration files.

### 4. Seed Database (Optional)

Pre-populate database with test data:

```bash
npm run seed
```

This creates:
- 3 roles (admin, trainer, member)
- 1 admin user
- 2 trainers
- 2 members

### 5. Start Server

#### Development Mode (with auto-reload)
```bash
npm run dev
```

#### Production Mode
```bash
npm start
```

Server will run on `http://localhost:5000`

## API Testing

### Using cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@gym.com","password":"pass123","role":"member"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@gym.com","password":"admin123"}'

# Get Members (requires token)
curl -X GET http://localhost:5000/api/members \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Using Postman

1. Create collection "Gym Management API"
2. Set base URL to `http://localhost:5000`
3. Import endpoints and test

## Project Structure

```
server/
├── src/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js  # Auth logic
│   │   ├── membersController.js
│   │   ├── trainersController.js
│   │   ├── scheduleController.js
│   │   └── paymentController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Role.js
│   │   ├── Member.js
│   │   ├── Trainer.js
│   │   ├── Schedule.js
│   │   ├── Payment.js
│   │   └── Subscription.js
│   ├── middleware/
│   │   ├── auth.js            # JWT verification
│   │   └── roles.js           # Role-based access control
│   ├── routes/
│   │   ├── auth.js
│   │   ├── members.js
│   │   ├── trainers.js
│   │   ├── schedule.js
│   │   └── payments.js
│   ├── utils/
│   │   └── seed.js            # Database seeding
│   └── index.js               # Entry point
├── .env                       # Environment variables
├── package.json
└── node_modules/
```

## Middleware

### Authentication (auth.js)

Verifies JWT token from request headers:

```javascript
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  // Validates and sets req.user
};
```

Usage:
```javascript
router.get('/members', authMiddleware, getAllMembers);
```

### Role-Based Access Control (roles.js)

Checks user role permissions:

```javascript
const roleMiddleware = (...allowedRoles) => {
  // Validates user role against allowed roles
};
```

Usage:
```javascript
router.post('/members', authMiddleware, roleMiddleware('admin'), createMember);
```

## Database Models

### User Model
- Email, password (hashed), role
- Profile information
- Active status

### Member Model
- Links to User
- Fitness metrics (height, weight, body fat)
- Subscription info
- Assigned trainers

### Trainer Model
- Links to User
- Specializations and certifications
- Hourly rate
- Availability schedule
- Assigned members

### Schedule Model
- Member and Trainer links
- Session date and time
- Status tracking
- Notes

### Payment Model
- Member and Subscription links
- Amount and payment method
- Status and transaction details
- Invoice number

### Subscription Model
- Member link
- Plan type (basic/standard/premium)
- Pricing and dates
- Auto-renewal option

### Role Model
- Role name (admin/trainer/member)
- Permissions configuration

## Common Issues & Solutions

### MongoDB Connection Error
```
Error connecting to MongoDB: connect ECONNREFUSED
```
**Solution**: Ensure MongoDB is running (local or Atlas accessible)

### JWT_SECRET Not Set
```
TypeError: Cannot read property 'sign' of undefined
```
**Solution**: Add `JWT_SECRET` to `.env` file

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution**: Change PORT in `.env` or kill process on port 5000

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| PORT | 5000 | Server port |
| MONGODB_URI | mongodb://localhost:27017/gym_management | MongoDB connection |
| JWT_SECRET | Required | JWT signing key |
| NODE_ENV | development | Environment mode |

## Running Tests

(To be implemented with Jest/Mocha)

```bash
npm test
```

## Deployment

### Heroku

1. Create `Procfile`:
   ```
   web: node src/index.js
   ```

2. Deploy:
   ```bash
   heroku create gym-management-api
   heroku config:set JWT_SECRET=your_production_secret
   git push heroku main
   ```

### Other Platforms

Set environment variables on your hosting platform and deploy as Node.js application.

## Performance Considerations

- MongoDB indexes on frequently queried fields
- JWT token validation caching
- Connection pooling for database
- CORS configuration for specific origins

## Security Checklist

- [ ] Change JWT_SECRET in production
- [ ] Use HTTPS in production
- [ ] Enable MongoDB authentication
- [ ] Implement rate limiting
- [ ] Add input validation
- [ ] Use environment-specific configurations
- [ ] Implement CORS properly
- [ ] Add request logging
- [ ] Regular security updates

## API Monitoring

Monitor API health:

```bash
curl http://localhost:5000/api/health
```

Response: `{"message":"API is running"}`

---

For more information, see the main [README.md](../README.md)
