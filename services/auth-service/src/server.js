const express = require('express');
const InMemoryPlayerRepository = require('./infrastructure/database/InMemoryPlayerRepository');
const RegisterPlayerUseCase = require('./domain/use-cases/RegisterPlayerUseCase');
const LoginPlayerUseCase = require('./domain/use-cases/LoginPlayerUseCase');
const GetProfileUseCase = require('./domain/use-cases/GetProfileUseCase');
const AuthController = require('./application/controllers/AuthController');
const authMiddleware = require('./application/middleware/authMiddleware');

// Dependency Injection - Inversion of Control (SOLID-D)
const playerRepository = new InMemoryPlayerRepository();
const registerUseCase = new RegisterPlayerUseCase(playerRepository);
const loginUseCase = new LoginPlayerUseCase(playerRepository);
const getProfileUseCase = new GetProfileUseCase(playerRepository);
const authController = new AuthController(registerUseCase, loginUseCase, getProfileUseCase);

const app = express();
app.use(express.json());

// CORS for cross-service communication
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

app.get('/health', (req, res) => res.json({ status: 'ok', service: 'auth-service' }));
app.post('/auth/register', (req, res) => authController.register(req, res));
app.post('/auth/login', (req, res) => authController.login(req, res));
app.get('/auth/profile', authMiddleware, (req, res) => authController.getProfile(req, res));

// Internal endpoint called by other services to validate token
app.get('/auth/validate', authMiddleware, (req, res) => {
  res.json({ valid: true, player: req.player });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Auth Service running on port ${PORT}`));

module.exports = app;
