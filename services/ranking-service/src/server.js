const express = require('express');
const InMemoryRankingRepository = require('./infrastructure/database/InMemoryRankingRepository');
const GetRankingUseCase = require('./domain/use-cases/GetRankingUseCase');
const UpdateScoreUseCase = require('./domain/use-cases/UpdateScoreUseCase');
const RankingController = require('./application/controllers/RankingController');
const authMiddleware = require('./application/middleware/authMiddleware');

const rankingRepository = new InMemoryRankingRepository();
const getRankingUseCase = new GetRankingUseCase(rankingRepository);
const updateScoreUseCase = new UpdateScoreUseCase(rankingRepository);
const rankingController = new RankingController(getRankingUseCase, updateScoreUseCase);

const app = express();
app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

app.get('/health', (req, res) => res.json({ status: 'ok', service: 'ranking-service' }));
app.get('/ranking', authMiddleware, (req, res) => rankingController.getRanking(req, res));
app.post('/ranking/update', (req, res) => rankingController.updateScore(req, res)); // internal call

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => console.log(`Ranking Service running on port ${PORT}`));
module.exports = app;
