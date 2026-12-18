# Portfolio Backend (Node.js + Express + MongoDB)

REST API powering Harsh Singh's portfolio and hidden `/admin` management console.

## Features
- **JWT Authentication** (`bcryptjs` password hashing + `express-rate-limit` brute-force protection on login)
- **Full CRUD** for:
  - `Projects` (`/api/projects`) — with image upload (stored in MongoDB) or external URL
  - `Skills` (`/api/skills`) — categorized with icon key & color
  - `Experience` (`/api/experiences`) — timeline entries with bullet points & tags
  - `Certificates` (`/api/certificates`) — with image upload or external URL
- **Single Active Resume** (`/api/resume`) — schema-enforced singleton (`key: "active"`) so only **one** PDF exists at a time; uploading a new PDF atomically replaces the previous one.
- **Public Bootstrap API**: `GET /api/portfolio`
- **Media & Resume Streaming**: `GET /api/media/:id`, `GET /api/resume/download` (`?inline=1` for preview)

## Setup Instructions

1. **Install dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Create `.env` from `.env.example`**
   ```bash
   copy .env.example .env
   ```
   Fill in:
   - `MONGODB_URI` — your MongoDB Atlas or local MongoDB connection string
   - `JWT_SECRET` — a strong random secret (32+ characters)
   - `ADMIN_EMAIL` — your admin login email
   - `ADMIN_PASSWORD` — your strong admin login password
   - `CLIENT_URL` — your frontend URL(s), comma-separated (e.g. `http://localhost:5173,https://your-portfolio.vercel.app`)

3. **Seed initial portfolio data & create admin account**
   ```bash
   npm run seed
   ```
   This creates your admin user and imports all existing projects, skills, experiences, certificates, and `Harsh_Resume.pdf` into MongoDB (safe to re-run — skips already-populated collections).

4. **Run the backend**
   ```bash
   npm run dev     # development (auto-restart)
   npm start       # production
   ```

5. **Run the frontend (`frontend/`)**
   Create `frontend/.env` if deploying separately (in local dev Vite proxies `/api` to `http://localhost:5000` automatically):
   ```env
   VITE_API_URL=http://localhost:5000
   ```
   Then run `npm run dev`.

6. **Accessing the Admin Panel**
   - There is **no link** to the admin panel anywhere on the public site.
   - Open directly via URL: `http://localhost:5173/admin` (or `https://your-domain.com/admin`).
   - Sign in with the `ADMIN_EMAIL` and `ADMIN_PASSWORD` you configured.
   - You can change your password anytime from the **Security** tab inside `/admin`.
