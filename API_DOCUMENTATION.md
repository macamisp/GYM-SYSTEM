# API Documentation

Complete API reference for Gym Management System.

## Base URL
```
http://localhost:5000/api
```

## Authentication

All endpoints (except `/auth/register` and `/auth/login`) require a Bearer token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Response Format

### Success Response
```json
{
  "data": { /* resource data */ },
  "message": "Success message"
}
```

### Error Response
```json
{
  "message": "Error description",
  "status": 400
}
```

---

## 🔐 Authentication Endpoints

### Register User
**POST** `/auth/register`

Create a new user account.

**Request Body:**
```json
{
  "email": "user@gym.com",
  "password": "securepassword",
  "role": "member"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "634f5a8e1b9c8a2d4e9f0a1b",
    "email": "user@gym.com"
  }
}
```

---

### Login User
**POST** `/auth/login`

Authenticate user and get JWT token.

**Request Body:**
```json
{
  "email": "admin@gym.com",
  "password": "admin123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "634f5a8e1b9c8a2d4e9f0a1b",
    "email": "admin@gym.com",
    "role": "admin"
  }
}
```

---

### Get Current User
**GET** `/auth/me`

Retrieve current authenticated user profile.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "_id": "634f5a8e1b9c8a2d4e9f0a1b",
  "email": "admin@gym.com",
  "role": {
    "_id": "634f5a8e1b9c8a2d4e9f0a1c",
    "name": "admin",
    "permissions": {
      "canManageMembers": true,
      "canManageTrainers": true,
      "canManageSchedules": true,
      "canProcessPayments": true,
      "canViewReports": true
    }
  },
  "profile": {
    "firstName": "Admin",
    "lastName": "User",
    "phone": "1234567890"
  }
}
```

---

## 👥 Members Endpoints

### Get All Members
**GET** `/members`

Retrieve list of all members.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
[
  {
    "_id": "634f5a8e1b9c8a2d4e9f0a2a",
    "user": {
      "_id": "634f5a8e1b9c8a2d4e9f0a1b",
      "email": "member1@gym.com",
      "profile": {
        "firstName": "Alice",
        "lastName": "Johnson"
      }
    },
    "dateOfBirth": "1990-05-20T00:00:00.000Z",
    "gender": "female",
    "membershipStatus": "active",
    "joinDate": "2024-01-15T00:00:00.000Z",
    "subscription": {
      "_id": "634f5a8e1b9c8a2d4e9f0a2b",
      "plan": "premium",
      "price": 99.99
    },
    "metrics": {
      "height": 165,
      "weight": 65,
      "bodyFat": 22
    }
  }
]
```

---

### Get Member by ID
**GET** `/members/:id`

Retrieve specific member details.

**URL Parameters:**
- `id` (string, required) - Member ID

**Response:**
```json
{
  "_id": "634f5a8e1b9c8a2d4e9f0a2a",
  "user": { /* user object */ },
  "dateOfBirth": "1990-05-20T00:00:00.000Z",
  "gender": "female",
  "membershipStatus": "active",
  "trainers": [ /* array of trainer objects */ ]
}
```

---

### Create Member
**POST** `/members`

Create a new member (Admin only).

**Headers:**
```
Authorization: Bearer <admin_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "user": "634f5a8e1b9c8a2d4e9f0a1b",
  "dateOfBirth": "1990-05-20",
  "gender": "female",
  "address": "123 Main St, City, State 12345",
  "emergencyContact": {
    "name": "Emergency Contact",
    "phone": "5555555555"
  }
}
```

**Response:** (201 Created)
```json
{
  "_id": "634f5a8e1b9c8a2d4e9f0a2a",
  "user": { /* user object */ },
  "membershipStatus": "active",
  "joinDate": "2024-01-15T10:30:00.000Z"
}
```

---

### Update Member
**PUT** `/members/:id`

Update member information (Admin only).

**URL Parameters:**
- `id` (string, required) - Member ID

**Request Body:**
```json
{
  "membershipStatus": "active",
  "metrics": {
    "height": 170,
    "weight": 70,
    "bodyFat": 20
  }
}
```

**Response:**
```json
{
  "_id": "634f5a8e1b9c8a2d4e9f0a2a",
  /* updated member object */
}
```

---

### Delete Member
**DELETE** `/members/:id`

Remove a member (Admin only).

**URL Parameters:**
- `id` (string, required) - Member ID

**Response:**
```json
{
  "message": "Member deleted"
}
```

---

### Assign Trainer to Member
**POST** `/members/assign-trainer`

Add a trainer to member's trainers list (Admin only).

**Request Body:**
```json
{
  "memberId": "634f5a8e1b9c8a2d4e9f0a2a",
  "trainerId": "634f5a8e1b9c8a2d4e9f0a3a"
}
```

**Response:**
```json
{
  "_id": "634f5a8e1b9c8a2d4e9f0a2a",
  "trainers": [
    {
      "_id": "634f5a8e1b9c8a2d4e9f0a3a",
      "user": { /* trainer user info */ }
    }
  ]
}
```

---

## 🏋️ Trainers Endpoints

### Get All Trainers
**GET** `/trainers`

Retrieve list of all trainers.

**Response:**
```json
[
  {
    "_id": "634f5a8e1b9c8a2d4e9f0a3a",
    "user": {
      "email": "trainer1@gym.com",
      "profile": {
        "firstName": "John",
        "lastName": "Smith"
      }
    },
    "specialization": ["strength", "cardio"],
    "certification": {
      "name": "NASM Certified Personal Trainer",
      "expiryDate": "2025-01-15"
    },
    "hourlyRate": 50,
    "rating": 4.8,
    "isActive": true
  }
]
```

---

### Get Trainer by ID
**GET** `/trainers/:id`

Retrieve specific trainer details.

---

### Create Trainer
**POST** `/trainers`

Create a new trainer (Admin only).

**Request Body:**
```json
{
  "user": "634f5a8e1b9c8a2d4e9f0a1b",
  "specialization": ["strength", "cardio"],
  "certification": {
    "name": "NASM Certified",
    "issuedDate": "2020-01-15",
    "expiryDate": "2025-01-15"
  },
  "hourlyRate": 50,
  "availability": {
    "monday": { "start": "08:00", "end": "18:00" },
    "tuesday": { "start": "08:00", "end": "18:00" }
  }
}
```

---

### Update Trainer
**PUT** `/trainers/:id`

Update trainer information (Admin only).

---

### Delete Trainer
**DELETE** `/trainers/:id`

Remove a trainer (Admin only).

---

## 📅 Schedules Endpoints

### Get All Schedules
**GET** `/schedules`

Retrieve all training schedules.

**Response:**
```json
[
  {
    "_id": "634f5a8e1b9c8a2d4e9f0a4a",
    "member": {
      "_id": "634f5a8e1b9c8a2d4e9f0a2a",
      "user": { "email": "member1@gym.com" }
    },
    "trainer": {
      "_id": "634f5a8e1b9c8a2d4e9f0a3a",
      "user": { "email": "trainer1@gym.com" }
    },
    "sessionDate": "2024-01-20T10:00:00.000Z",
    "startTime": "10:00",
    "endTime": "11:00",
    "sessionType": "one-on-one",
    "duration": 60,
    "status": "scheduled"
  }
]
```

---

### Get Member's Schedules
**GET** `/schedules/member/:memberId`

Get training sessions for a specific member.

---

### Get Trainer's Schedules
**GET** `/schedules/trainer/:trainerId`

Get training sessions for a specific trainer.

---

### Create Schedule
**POST** `/schedules`

Create a new training session.

**Request Body:**
```json
{
  "member": "634f5a8e1b9c8a2d4e9f0a2a",
  "trainer": "634f5a8e1b9c8a2d4e9f0a3a",
  "sessionDate": "2024-01-20",
  "startTime": "10:00",
  "endTime": "11:00",
  "sessionType": "one-on-one",
  "duration": 60
}
```

---

### Update Schedule
**PUT** `/schedules/:id`

Update schedule information (Admin or Trainer only).

**Request Body:**
```json
{
  "status": "completed",
  "notes": "Good session, discussed goals"
}
```

---

### Cancel Schedule
**PUT** `/schedules/:id/cancel`

Cancel a training session.

**Response:**
```json
{
  "_id": "634f5a8e1b9c8a2d4e9f0a4a",
  "status": "cancelled"
}
```

---

## 💳 Payments Endpoints

### Get All Payments
**GET** `/payments`

Retrieve all payments (Admin only).

**Response:**
```json
[
  {
    "_id": "634f5a8e1b9c8a2d4e9f0a5a",
    "member": { /* member object */ },
    "subscription": { /* subscription object */ },
    "amount": 99.99,
    "paymentMethod": "credit_card",
    "paymentDate": "2024-01-15T10:00:00.000Z",
    "status": "completed",
    "invoiceNumber": "INV-1705316400000",
    "transactionId": "txn_12345"
  }
]
```

---

### Get Member's Payments
**GET** `/payments/member/:memberId`

Get payment history for a specific member.

---

### Create Payment
**POST** `/payments`

Process a new payment.

**Request Body:**
```json
{
  "member": "634f5a8e1b9c8a2d4e9f0a2a",
  "subscription": "634f5a8e1b9c8a2d4e9f0a2b",
  "amount": 99.99,
  "paymentMethod": "credit_card",
  "description": "Premium subscription renewal"
}
```

**Response:** (201 Created)
```json
{
  "_id": "634f5a8e1b9c8a2d4e9f0a5a",
  "status": "completed",
  "invoiceNumber": "INV-1705316400000"
}
```

---

### Update Payment Status
**PUT** `/payments/:id/status`

Update payment status (Admin only).

**Request Body:**
```json
{
  "status": "completed"
}
```

**Valid Statuses:** `pending`, `completed`, `failed`, `refunded`

---

### Refund Payment
**POST** `/payments/:id/refund`

Process a refund (Admin only).

**Response:**
```json
{
  "_id": "634f5a8e1b9c8a2d4e9f0a5a",
  "status": "refunded"
}
```

---

## 🎟️ Subscriptions

Subscriptions are managed through members and payments. They track membership plans.

**Plans Available:**
- `basic` - $29.99/month
- `standard` - $49.99/month
- `premium` - $99.99/month

**Subscription Status:**
- `active` - Currently subscribed
- `inactive` - Cancelled/Expired
- `cancelled` - Explicitly cancelled

---

## 🔑 Roles and Permissions

### Admin
- Manage all members, trainers
- Process payments
- View all schedules
- Cancel/modify schedules
- Create/update/delete all resources

### Trainer
- View assigned members
- Update own schedule
- View own payment records
- Cannot manage members or other trainers

### Member
- View own profile
- View own schedules
- View own payment history
- Cannot manage other members

---

## Error Codes

| Code | Message | Solution |
|------|---------|----------|
| 400 | Bad Request | Check request format and required fields |
| 401 | Unauthorized | Provide valid JWT token |
| 403 | Forbidden | User role doesn't have permission |
| 404 | Not Found | Resource doesn't exist |
| 500 | Internal Server Error | Server error, check backend logs |

---

## Rate Limiting

Currently not implemented. Recommended for production:
- 100 requests per minute per IP
- 1000 requests per hour per user

---

## Testing with cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@gym.com","password":"test123","role":"member"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@gym.com","password":"admin123"}'

# Get Members (with token)
curl -X GET http://localhost:5000/api/members \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"

# Create Member
curl -X POST http://localhost:5000/api/members \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{"user":"USER_ID","gender":"male"}'
```

---

## Pagination

Not currently implemented. Future enhancement:
```
GET /members?page=1&limit=10
```

---

## Filtering & Sorting

Not currently implemented. Future enhancement:
```
GET /members?status=active&sort=joinDate
```

---

For implementation examples, see [CLIENT_SETUP.md](CLIENT_SETUP.md)
