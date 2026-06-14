const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const rateLimiter = require('./middleware/rateLimiter');

const app = express();
app.use(express.json());
app.use(rateLimiter);

// CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

const AUTH_URL = process.env.AUTH_SERVICE_URL || 'http://localhost:3001';
const QUEST_URL = process.env.QUEST_SERVICE_URL || 'http://localhost:3002';
const RANKING_URL = process.env.RANKING_SERVICE_URL || 'http://localhost:3003';

// Proxy Pattern: Gateway routes to internal services
const proxyOptions = (target) => ({
  target,
  changeOrigin: true,
  on: {
    error: (err, req, res) => {
      console.error('Proxy error:', err.message);
      res.status(503).json({ error: 'Service temporarily unavailable' });
    }
  }
});

app.get('/health', (req, res) => res.json({
  status: 'ok',
  service: 'api-gateway',
  services: { auth: AUTH_URL, quest: QUEST_URL, ranking: RANKING_URL }
}));

app.use('/api/auth', createProxyMiddleware(proxyOptions(AUTH_URL)));
app.use('/api/quests', createProxyMiddleware({ ...proxyOptions(QUEST_URL), pathRewrite: { '^/api/quests': '/quests' } }));
app.use('/api/ranking', createProxyMiddleware({ ...proxyOptions(RANKING_URL), pathRewrite: { '^/api/ranking': '/ranking' } }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API Gateway running on port ${PORT}`));
module.exports = app;
