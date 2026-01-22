# Node.js Express Core (Scalable Architecture)

---

## 🚀 Features

- Clean Architecture (Controller / Service / Repository)
- Modular structure (1 feature = 1 module)
- Auto-load routes
- Centralized error handling

---

## 📁 Project Structure
src/
├── app.js
├── server.js
│
├── config/
│   ├── index.js
│   └── env.js
│
├── core/
│   ├── logger/
│   │   └── index.js
│   ├── errors/
│   │   ├── AppError.js
│   │   └── errorHandler.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── requestLogger.js
│   └── database/
│       └── index.js
│
├── modules/
│   ├── user/
│   │   ├── user.route.js
│   │   ├── user.controller.js
│   │   ├── user.service.js
│   │   └── user.repo.js
│   │
│   └── auth/
│       ├── auth.route.js
│       ├── auth.controller.js
│       └── auth.service.js
│
├── routes.js
└── utils/

---

## 📁 Flopw
Request
 ↓
Middleware
 ↓
Route
 ↓
Controller
 ↓
Service
 ↓
Repository

## Setup
npm init -y
npm install

## test
curl http://localhost:3000/api/user