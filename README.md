<!-- Strong README for GYM-SYSTEM -->
# GYM-SYSTEM

Comprehensive Gym Management System — full-stack scaffold with an Express + MongoDB backend and a React frontend. Designed for managing members, trainers, schedules, subscriptions, and payments.

---

## Quick Overview

- Backend: Node.js, Express, Mongoose (MongoDB)
- Frontend: React, React Router, Axios
- Auth: JWT-based authentication with role-based access control (Admin / Trainer / Member)
- Includes: Mongoose models, controllers, routes, middleware, seed script, and a minimal React app demonstrating authentication and protected routes.

---

## Features

- User registration and login (JWT)
- Role-based permissions (admin/trainer/member)
- Member & Trainer CRUD
- Schedule management (sessions, cancellations)
- Subscription & basic payment records (payment controller stubbed for gateway integration)
- Seed script to create initial roles and demo users

---

## Getting Started (Quick)

Prerequisites
- Node.js 14+
- npm
- MongoDB (local or Atlas)

1) Install server dependencies

```powershell
cd "d:\PORJECTS\Gym System\server"
npm install
```

2) Configure environment (create `.env` in `server/`)

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/gym_management
JWT_SECRET=change_this_to_a_strong_secret
NODE_ENV=development
```

3) Seed database (optional but recommended)

```powershell
npm run seed
```

4) Start server (dev)

```powershell
npm run dev
```

5) Start client (in a new terminal)

```powershell
cd "d:\PORJECTS\Gym System\client"
npm install
npm start
```

---

## Environment / Deployment Notes

- For production, use a secure `JWT_SECRET` and TLS (HTTPS).
- You can use MongoDB Atlas by replacing `MONGODB_URI` with the provided connection string.
- For payments, configure `STRIPE_KEY` (or other gateway) in `.env` and implement webhook endpoints.

---

## Example API

- `POST /api/auth/login` — Login; returns `{ token }`.
- `GET /api/auth/me` — Get current user (requires `Authorization: Bearer <token>`).
- `GET /api/members` — List members (protected).

Refer to `server/src/routes` for a full list of endpoints.

---

## SQL Alternative

This project uses MongoDB/Mongoose. If you want SQL (Postgres/MySQL) I can produce Sequelize models and SQL DDL. Example table mappings:

- `users`, `roles`, `user_roles`, `members`, `trainers`, `schedules`, `payments`, `subscriptions`

---

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes, add tests
4. Submit a pull request with a clear description

---

## License

ISC

---

If you want, I will push this local project to your GitHub repo `https://github.com/macamisp/GYM-SYSTEM.git`. Say `Push to GitHub` and I will attempt to commit and push (you may be prompted for credentials if not already configured on this machine). I can also create a release ZIP instead if you prefer.
