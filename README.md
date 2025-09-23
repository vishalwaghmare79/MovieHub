# 🎬 MovieHub – Recommendation Board

A full-stack movie recommendation board where users can browse, vote and comment on movies.  
Built with **React + Vite + Tailwind CSS** on the frontend and **Node.js + Express + MongoDB** on the backend.

---

## 🚀 Live Links

- **Frontend:** [https://movie-hub-vishal.netlify.app/](https://movie-hub-vishal.netlify.app/)  
- **Backend (Render):** [https://moviehub-yyln.onrender.com](https://moviehub-yyln.onrender.com)

---

## 🔑 Demo Credentials

For testing the admin dashboard, you can use:

- **Admin Email:** `admin2@example.com`  
- **Password:** `Password@123`  

*(Log in with these credentials to access admin-only features like deleting movies and comments.)*

---

## 🖥️ Local Development

### Backend
```bash
cd backend
npm install
npm run dev   # or npm start
````

The backend will run at: **[http://localhost:5000](http://localhost:5000)**

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will run at: **[http://localhost:5173](http://localhost:5173)**

---

## 🔗 API Routes

Base URL: **[http://localhost:5000](http://localhost:5000)**

### Admin Routes (`/api/v1/admin`)

| Method | Endpoint       | Description                  |
| ------ | -------------- | ---------------------------- |
| GET    | `/leaderboard` | Fetch top movies leaderboard |
| DELETE | `/movies/:id`  | Delete a movie (admin only)  |

---

### Auth Routes (`/api/v1/auth`)

| Method | Endpoint    | Description                     |
| ------ | ----------- | ------------------------------- |
| POST   | `/register` | Register a new user             |
| POST   | `/login`    | Log in a user                   |
| POST   | `/me`       | Get current logged-in user info |

---

### Comments Routes (`/api/v1/comments`)

| Method | Endpoint                | Description              |
| ------ | ----------------------- | ------------------------ |
| POST   | `/add-comment/:movieId` | Add a comment to a movie |
| PUT    | `/edit-comment/:id`     | Edit an existing comment |
| DELETE | `/delete-comment/:id`   | Delete a comment         |

---

### Movie Routes (`/api/v1/movie`)

| Method | Endpoint     | Description                |
| ------ | ------------ | -------------------------- |
| GET    | `/getMovies` | Fetch all movies           |
| GET    | `/:movieId`  | Fetch a single movie by ID |
| POST   | `/addMovie`  | Add a new movie            |

---

### Votes Routes (`/api/v1/votes`)

| Method | Endpoint | Description               |
| ------ | -------- | ------------------------- |
| POST   | `/`      | Submit a vote for a movie |

---

### Other

| Method | Endpoint | Description          |
| ------ | -------- | -------------------- |
| GET    | `/`      | Backend health check |

---

## 📝 Features

* User authentication (register/login)
* Browse movies & see leaderboard
* Add, edit and delete comments
* Vote for movies
* Admin dashboard for movie & comment moderation

---

## 🛠️ Tech Stack

* **Frontend:** React, Vite, Redux-toolkit, Tailwind CSS
* **Backend:** Node.js, Express.js, MongoDB, JWT
* **Hosting:** Netlify (frontend), Render (backend)

---

## 📦 Installation Summary

1. Clone the repo:

   ```bash
   git clone https://github.com/vishalwaghmare79/MovieHub.git
   cd MovieHub
   ```
2. Configure your environment variables in `backend/.env` (MongoDB URI, JWT secret, etc.).
3. Start backend & frontend as shown above.
4. Visit **[http://localhost:5173](http://localhost:5173)** for the app.

---

## 🖋️ Author

**Vishal Waghmare** – [GitHub](https://github.com/vishalwaghmare79)
