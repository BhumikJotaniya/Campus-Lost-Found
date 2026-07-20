# Campus Lost & Found

A full-stack MERN application that lets college students report items they've
lost or found on campus, browse and search reports, and manage their own
posts.

**Stack:** MongoDB · Express.js · React (Vite) · Node.js, with JWT
authentication and bcrypt password hashing.

---

## 1. Project structure

```
campus-lost-found/
├── client/                # React (Vite) frontend
│   ├── src/
│   │   ├── components/    # Navbar, Footer, ItemCard, forms, etc.
│   │   ├── pages/         # Home, Login, Register, Browse, MyPosts, etc.
│   │   ├── services/      # Axios API calls (auth, items)
│   │   ├── context/       # AuthContext, NotificationContext
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── server/                # Express backend
│   ├── config/db.js       # MongoDB connection
│   ├── controllers/       # Route handler logic
│   ├── middleware/        # JWT auth + error handling
│   ├── models/            # User.js, Item.js (Mongoose schemas)
│   ├── routes/             # authRoutes.js, itemRoutes.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
└── README.md
```

---

## 2. Prerequisites

- **Node.js** v18 or later (v20+ recommended) and npm
- **MongoDB** — either:
  - installed and running locally, **or**
  - a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) cluster

---

## 3. MongoDB setup

### Option A — Local MongoDB

1. Install MongoDB Community Server for your OS from
   https://www.mongodb.com/try/download/community
2. Start the MongoDB service:
   - macOS (Homebrew): `brew services start mongodb-community`
   - Linux: `sudo systemctl start mongod`
   - Windows: MongoDB usually installs as a service and starts automatically
3. Your connection string will be:
   ```
   mongodb://127.0.0.1:27017/campus-lost-found
   ```

### Option B — MongoDB Atlas (cloud, no local install)

1. Create a free cluster at MongoDB Atlas.
2. Under **Database Access**, create a database user with a username and password.
3. Under **Network Access**, add your current IP (or `0.0.0.0/0` for development only).
4. Click **Connect → Drivers**, copy the connection string, and replace
   `<username>`, `<password>`, and add a database name, e.g.:
   ```
   mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/campus-lost-found?retryWrites=true&w=majority
   ```

You'll paste whichever string you use into `server/.env` as `MONGO_URI` (see next section).

---

## 4. Installation

Clone or unzip the project, then install dependencies for both apps:

```bash
# From the project root

# Backend
cd server
npm install

# Frontend (in a new terminal, or after cd ../client)
cd ../client
npm install
```

---

## 5. Environment variables

### Backend — `server/.env`

Copy the example file and fill in your own values:

```bash
cd server
cp .env.example .env
```

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/campus-lost-found
JWT_SECRET=replace_this_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Generate a strong `JWT_SECRET` with:
```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

### Frontend — `client/.env`

```bash
cd client
cp .env.example .env
```

```env
VITE_API_URL=http://localhost:5000/api
```

**Never commit your `.env` files** — they're already excluded in `.gitignore`.

---

## 6. Running the app locally

Open two terminals.

**Terminal 1 — start the backend:**
```bash
cd server
npm run dev
# Server running on http://localhost:5000
```

**Terminal 2 — start the frontend:**
```bash
cd client
npm run dev
# Vite dev server on http://localhost:5173
```

Then open **http://localhost:5173** in your browser.

> If you don't have `nodemon` installed and prefer not to use `npm run dev`,
> you can start the backend with `npm start` instead (no auto-reload).

---

## 7. Main user flow (what to test)

1. **Register** a new account on `/register`
2. **Login** on `/login`
3. **Report Lost/Found Item** via the navbar or homepage buttons
4. **Browse Items** on `/browse`, try the search bar and Lost/Found + category filters
5. **View Item Details** by clicking "View details" on any card
6. **My Posts** — view items you've posted, **edit**, **delete**, or **mark as resolved**
7. **Logout** from the navbar

---

## 8. API reference

**Auth**
| Method | Endpoint             | Access  | Description              |
|--------|-----------------------|---------|--------------------------|
| POST   | `/api/auth/register`  | Public  | Create a new account     |
| POST   | `/api/auth/login`     | Public  | Log in, returns JWT      |
| GET    | `/api/auth/me`        | Private | Get current user profile |

**Items**
| Method | Endpoint               | Access  | Description                                  |
|--------|-------------------------|---------|-----------------------------------------------|
| GET    | `/api/items`            | Public  | List items — supports `?search=&type=&category=` |
| GET    | `/api/items/:id`        | Public  | Get a single item                             |
| POST   | `/api/items`            | Private | Create a new item report                      |
| PUT    | `/api/items/:id`        | Private | Update an item (owner only)                   |
| DELETE | `/api/items/:id`        | Private | Delete an item (owner only)                   |
| GET    | `/api/items/my-posts`   | Private | List items posted by the logged-in user       |

All private routes require an `Authorization: Bearer <token>` header. The
token is issued on register/login and stored client-side in `localStorage`.

---

## 9. Troubleshooting

- **`bcrypt` fails to install / build errors:** `bcrypt` uses native
  bindings. If you hit compilation issues (especially on Windows without
  build tools), you can swap it for the pure-JS `bcryptjs` package instead:
  ```bash
  npm uninstall bcrypt
  npm install bcryptjs
  ```
  Then change `require('bcrypt')` to `require('bcryptjs')` in
  `server/models/User.js` — the API (`genSalt`, `hash`, `compare`) is identical.
- **CORS errors in the browser console:** confirm `CLIENT_URL` in
  `server/.env` matches the URL your frontend actually runs on.
- **"MongoDB connection error":** make sure MongoDB is running locally, or
  that your Atlas connection string, database user, and network access
  (IP allowlist) are correct.
- **401 errors on protected pages right after login:** check that
  `VITE_API_URL` in `client/.env` points to the correct backend port.

---

## 10. Notes on this MVP

Image uploads use a plain image URL field rather than file storage, to keep
the MVP simple. Real-time chat, AI-based matching, maps, and admin dashboards
are intentionally out of scope, per the project brief.
