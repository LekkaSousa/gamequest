
const requests = new Map();
const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 100;

const rateLimiter = (req, res, next) => {
  const ip = req.ip || req.connection.remoteAddress;
  const now = Date.now();
  
  if (!requests.has(ip)) {
    requests.set(ip, []);
  }
  const timestamps = requests.get(ip).filter(t => now - t < WINDOW_MS);
  
  if (timestamps.length >= MAX_REQUESTS) {
    return res.status(429).json({ error: 'Too many requests' });
  }
  
  timestamps.push(now);
  requests.set(ip, timestamps);
  next();
};

module.exports = rateLimiter;
