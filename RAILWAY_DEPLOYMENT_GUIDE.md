# 🚂 Deploying Loren Event to Railway

This guide walks you through deploying the **Loren Event** full-stack application (React Storefront + Express API Backend) to [Railway](https://railway.app) in just a few minutes.

---

## ⚡ What was configured for Railway

Your project is now set up as a **unified full-stack deployment**:
1. **Express Server (`server/index.js`)**:
   - Handles all REST API routes under `/api/v1` (inquiries, showcase events, health checks).
   - Serves the compiled production React client (`dist/`) directly.
   - Listens on `process.env.PORT` on `0.0.0.0` (required by Railway).
2. **Persistent Store (`server/db.js`)**:
   - Initialized with seed inquiries and showcase designs.
   - Stores data to `server/data/store.json` with in-memory caching and fallback.
3. **Railway Config (`railway.json` & `Procfile`)**:
   - Automatically runs `npm run build` during the build phase.
   - Starts the server with `npm start` (`node server/index.js`).
   - Configures `/health` as Railway's health check probe.

---

## 🚀 Step-by-Step Deployment Options

### Option 1: Deploy via GitHub (Recommended)

1. **Commit and push your changes**:
   ```bash
   git add .
   git commit -m "Add Express backend and Railway deployment configuration"
   git push origin main
   ```

2. **Open Railway Dashboard**:
   - Go to [railway.app](https://railway.app) and sign in.
   - Click **"New Project"** -> **"Deploy from GitHub repo"**.
   - Select your `loren-event` repository.

3. **Railway Auto-Detection**:
   - Railway will automatically read `railway.json` and `package.json`.
   - It will run `npm install`, then `npm run build`, and launch `npm start`.

4. **Generate Public Domain**:
   - In your Railway project, click on your service.
   - Go to the **Settings** tab.
   - Scroll to **Networking** and click **"Generate Domain"** (e.g. `loren-event-production.up.railway.app`).

5. **Done!**:
   - Open your generated domain to see the live site.
   - Inquiries submitted through the website or admin dashboard will now hit your live Railway backend!

---

### Option 2: Deploy using Railway CLI

If you have the Railway CLI installed:

```bash
# 1. Install Railway CLI (if not already installed)
npm i -g @railway/cli

# 2. Login to Railway
railway login

# 3. Link or create project
railway init

# 4. Deploy directly from your machine
railway up
```

---

## ⚙️ Environment Variables (Optional)

In Railway's **Variables** tab for your service, you can optionally configure:

| Variable | Default Value | Description |
|---|---|---|
| `PORT` | *(Provided by Railway)* | The port the server listens on (Railway supplies this automatically). |
| `NODE_ENV` | `production` | Running environment mode. |
| `API_KEY` | `loren_live_sec_99a8b1c2` | Secret key for admin authorization header. |
| `DATA_DIR` | `./server/data` | Directory where `store.json` is saved. Can point to a Railway persistent volume mount path (e.g. `/data`). |

---

## 💾 Optional: Persistent Storage on Railway

If you want the database (`store.json`) to persist across container redeployments:
1. In your Railway service view, click **"+ New"** -> **"Volume"**.
2. Mount the volume to `/app/server/data`.
3. In service **Variables**, set:
   `DATA_DIR=/app/server/data`

---

## 🩺 Available Endpoints

- **Health Check**: `GET /health` or `GET /api/v1/health`
- **List Inquiries**: `GET /api/v1/inquiries` (supports `?status=...&occasion=...`)
- **Submit Inquiry**: `POST /api/v1/inquiries`
- **Update Inquiry Status**: `PATCH /api/v1/inquiries/:id/status`
- **Update Inquiry Quote**: `PATCH /api/v1/inquiries/:id/quote`
- **Delete Inquiry**: `DELETE /api/v1/inquiries/:id`
- **Showcase Events**: `GET /api/v1/events`
- **Add Showcase Event**: `POST /api/v1/events`
- **Update Showcase Event**: `PUT /api/v1/events/:id`
- **Delete Showcase Event**: `DELETE /api/v1/events/:id`
- **Export Data**: `GET /api/v1/export`
- **Import Data**: `POST /api/v1/import`
