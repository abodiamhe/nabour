# 🐦 Nabour — Full Stack SSR Social Platform

![License](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/node-%3E%3D18-blue)
![Build](https://img.shields.io/badge/build-passing-brightgreen)
![PRs](https://img.shields.io/badge/PRs-welcome-orange)
![Status](https://img.shields.io/badge/status-active-success)

A production-ready **Twitter-like social media application** built with a modern JavaScript stack, featuring **server-side rendering (SSR)**, scalable architecture, and real-world user interaction features.

> Designed to demonstrate full-stack engineering skills: authentication, SSR, API design, and production deployment workflows.

---

## 🔗 Live Demo

👉 https://coming-soon.com

---

## 📸 Screenshots

<!-- Coming soon -->

### 🏠 Home Feed

![Home Feed](./screenshots/home.png)

### 👤 User Profile

![Profile](./screenshots/profile.png)

### 📝 Post & Comments

![Post](./screenshots/post.png)

---

## 🧠 Key Highlights

- ⚡ Server-Side Rendering (SSR) for performance & SEO
- 🔐 Secure authentication system
- 🧩 Clean client/server separation
- 📦 Production-ready Webpack build pipeline
  <!-- * ☁️ Cloud deployment ready (Render, Docker, Kubernetes) coming soon -->
  <!-- Future microservices migration -->

---

## 🚀 Core Features

### 👤 User System

- Register / Login
- Profile management (bio, avatar)
- Delete account

### 📝 Content System

- Create, delete posts
- Comment on posts
- Like / unlike posts

### 🤝 Social Graph

- Follow / unfollow users
- View followers & following
- Discover users

---

## 🏗️ Architecture Overview

```id="y6n5j0"
Client (React) → bundle.js → Browser (Hydration)
Server (Node/Express) → server.generated.js → SSR HTML
```

---

## 🛠️ Tech Stack

### Frontend

- React (SSR-compatible)
- Webpack
- Babel

### Backend

- Node.js
- Express.js
- MongoDB

### Dev & Build Tools

- Webpack (client + server bundling)
- Nodemon
- Cross-env
- Rimraf

---

## 📡 API Overview

### 🔐 Auth Routes

```http id="n8wh9s"
POST   /api/auth/login
GET    /api/auth/logout
```

### 👤 User Routes

```http id="w1v3d2"
POST   /api/users
GET   /api/users
GET    /api/users/:id
PUT    /api/users/:id
DELETE /api/users/:id
PUT    /api/users/follow
PUT    /api/users/unfollow
GET    /api/users/findpeople/:userId
```

### 📝 Post Routes

```http id="t7n0km"
POST   /api/posts/new/:userId
GET    /api/posts/feed/:userId
GET    /api/posts/:userId
PUT    /api/posts/like
PUT    /api/posts/unlike
PUT    /api/posts/comment
PUT    /api/posts/uncomment
DELETE /api/posts/:postId
```

---

## 📦 Build & Run

### Install

```bash id="j6rpxf"
npm install
```

### Build (Production)

```bash id="txuhcq"
npm run build
```

### Start Server

```bash id="f8v3an"
npm start
```

---

## ⚙️ Environment Variables

```env id="f3x9kt"
NODE_ENV=production
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret
```

---

## 📁 Project Structure

```id="q4u3sl"
client/         # React frontend
config/         # Hold the configuration content
server/         # Express backend (SSR logic)
dist/           # Production build output
<!-- screenshots/    # UI images for README -->
```

---

## 🔥 What This Project Demonstrates

- Full-stack MERN application development
- Server-Side Rendering (SSR)
- RESTful API design
- Authentication & authorization
- Production build systems using Webpack
- Scalable architecture for cloud deployment

---

## 🚀 Deployment

Ready for:

- Render / Railway
- Docker containerization
- Kubernetes (AKS-ready structure)

---

## 📌 Future Improvements

- Real-time notifications (WebSockets)
- Image uploads (Cloudinary / S3)
- Infinite scrolling
- Messaging system
- Trending algorithm

---

## 👨‍💻 Author

**Abodiamhe**
Full Stack JavaScript Developer

---

## 📄 License

MIT License
