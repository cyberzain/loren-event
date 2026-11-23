# 🚂 Deploying Loren Event to Railway

This guide walks you through deploying the **Loren Event** full-stack application (React Storefront + Express API Backend with MongoDB & JWT Admin Dashboard) to [Railway](https://railway.app).

---

## 🔐 Default Administrator Login

| Detail | Value |
|---|---|
| **Admin Login Route** | `/admin/login` |
| **Admin Dashboard** | `/admin/dashboard` |
| **Default Email** | `admin@lorenevent.com` |
| **Default Password** | `admin123` |

*(You can change your password and profile name anytime from the **Studio Settings** tab inside the Admin Dashboard).*

---

## ⚡ What is Configured

Your project is configured as a **unified production full-stack deployment**:
1. **Express Server (`server/index.js`)**:
   - Handles all REST API routes under `/api/v1` (Auth, Inquiries, Services, Testimonials, Showcases, Homepage CMS, Settings, Image Uploads).
   - Serves the compiled production React client (`dist/`) directly with Single-Page Application (SPA) routing for `/admin/login` and `/admin/dashboard`.
   - Listens on `0.0.0.0` and `process.env.PORT` (automatically provided by Railway).
2. **Hybrid Database Layer (`server/db.js`)**:
   - **MongoDB Support**: Connects automatically when `MONGODB_URI` is provided.
   - **Persistent File Fallback**: Automatically persists to `server/data/store.json` if MongoDB is not configured or during offline development.
3. **Railway Config (`railway.json` & `Procfile`)**:
   - Automatically runs `npm run build` during the build phase.
   - Starts the server with `npm start` (`node server/index.js`).
   - Configures `/health` as Railway's health check probe.

---

## 🚀 Step-by-Step Deployment

### Option 1: Deploy via GitHub (Recommended)

1. **Commit and push your changes**:
   ```bash
   git add .
   git commit -m "Professional website upgrade with secure admin dashboard"
   git push origin main
   ```

2. **Open Railway Dashboard**:
   - Go to [railway.app](https://railway.app) and sign in.
   - Click **"New Project"** -> **"Deploy from GitHub repo"**.
   - Select your `loren-event` repository.

3. **Railway Auto-Detection**:
   - Railway reads `railway.json` and `package.json`.
   - It runs `npm install`, then `npm run build`, and launches `npm start`.

4. **Generate Public Domain**:
   - In your Railway project, click on your service.
   - Go to the **Settings** tab.
   - Under **Networking**, click **"Generate Domain"** (e.g. `loren-event-production.up.railway.app`).

5. **Done!**:
   - Visit `https://your-domain.up.railway.app/` for the public storefront.
   - Visit `https://your-domain.up.railway.app/admin/login` for the admin portal.

---

### Option 2: Deploy using Railway CLI

```bash
npm i -g @railway/cli
railway login
railway init
railway up
```

---

## ⚙️ Environment Variables (Optional)

In Railway's **Variables** tab for your service:

| Variable | Default Value | Description |
|---|---|---|
| `PORT` | *(Provided by Railway)* | The port the server listens on (Railway supplies this automatically). |
| `NODE_ENV` | `production` | Environment mode. |
| `JWT_SECRET` | *(Auto-generated default)* | Secret key for signing admin authentication tokens. |
| `MONGODB_URI` | *(Optional)* | MongoDB connection string (e.g. `mongodb+srv://...`). If omitted, uses high-speed persistent file storage. |
| `CLOUDINARY_CLOUD_NAME` | *(Optional)* | Cloudinary cloud name for cloud image hosting. |
| `DATA_DIR` | `./server/data` | Directory where `store.json` is saved when using file fallback. |

---

## 💾 Optional: Persistent Storage Volume on Railway

If using the persistent file database without MongoDB:
1. In Railway service view, click **"+ New"** -> **"Volume"**.
2. Mount the volume to `/app/server/data`.
3. In service **Variables**, set:
   `DATA_DIR=/app/server/data`

---

## 🩺 Available API Endpoints

- **Health Check**: `GET /health` or `GET /api/v1/health`
- **Admin Auth**: `POST /api/v1/auth/login`, `GET /api/v1/auth/me`, `POST /api/v1/auth/change-password`, `POST /api/v1/auth/forgot-password`
- **Enquiries**: `GET /api/v1/inquiries`, `POST /api/v1/inquiries`, `PATCH /api/v1/inquiries/:id/status`, `PATCH /api/v1/inquiries/:id/quote`, `DELETE /api/v1/inquiries/:id`
- **Services**: `GET /api/v1/services`, `POST /api/v1/services`, `PUT /api/v1/services/:id`, `DELETE /api/v1/services/:id`
- **Showcases**: `GET /api/v1/events`, `POST /api/v1/events`, `PUT /api/v1/events/:id`, `DELETE /api/v1/events/:id`
- **Testimonials**: `GET /api/v1/testimonials`, `POST /api/v1/testimonials`, `PUT /api/v1/testimonials/:id`, `DELETE /api/v1/testimonials/:id`
- **Homepage CMS**: `GET /api/v1/content`, `PUT /api/v1/content`, `POST /api/v1/content/reset`
- **Settings**: `GET /api/v1/settings`, `PUT /api/v1/settings`
- **Dashboard Stats**: `GET /api/v1/admin/stats`
- **Upload Image**: `POST /api/v1/upload`
