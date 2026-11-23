import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { initDatabase } from './db.js';
import { apiRouter } from './routes/api.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const HOST = '0.0.0.0';

// Initialize persistent storage
initDatabase();

// CORS configuration (allow all origins or Railway frontend)
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body parsing middleware
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));

// Request logging middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    if (!req.path.startsWith('/assets/')) {
      console.log(`[${new Date().toISOString().substring(11, 19)}] ${req.method} ${req.path} -> ${res.statusCode} (${duration}ms)`);
    }
  });
  next();
});

// Root health check endpoint (essential for Railway health check verification)
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'loren-event-backend',
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/v1', apiRouter);
app.use('/api', apiRouter);

// Static frontend serving (for hosting single-service full-stack on Railway)
const distPath = path.join(__dirname, '../dist');
const indexHtmlPath = path.join(distPath, 'index.html');

if (fs.existsSync(distPath) && fs.existsSync(indexHtmlPath)) {
  console.log(`[Frontend] Serving built frontend from ${distPath}`);
  app.use(express.static(distPath));

  // SPA fallback: return index.html for non-API client GET routes
  app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api')) {
      return res.sendFile(indexHtmlPath);
    }
    next();
  });
} else {
  console.log('[Frontend] dist/ folder not found. Running in standalone API mode.');
  app.get('/', (req, res) => {
    res.json({
      message: '✨ Loren Event Backend API is running!',
      health: '/health',
      endpoints: {
        inquiries: '/api/v1/inquiries',
        events: '/api/v1/events',
        health: '/api/v1/health'
      },
      note: 'Run "npm run build" to build and serve the React storefront here as well.'
    });
  });
}

// Global 404 handler for unmatched API routes
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Endpoint not found', path: req.originalUrl });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('[Error]', err);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

// Start listening
app.listen(PORT, HOST, () => {
  console.log('========================================================');
  console.log(` ✨ Loren Event Server running on http://${HOST}:${PORT}`);
  console.log(` 🩺 Health check available at: http://${HOST}:${PORT}/health`);
  console.log(` 📦 API Base URL: http://${HOST}:${PORT}/api/v1`);
  console.log('========================================================');
});
