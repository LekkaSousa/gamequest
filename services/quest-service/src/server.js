const express = require('express');
const InMemoryQuestRepository = require('./infrastructure/database/InMemoryQuestRepository');
const InMemoryPlayerQuestRepository = require('./infrastructure/database/InMemoryPlayerQuestRepository');
const ListQuestsUseCase = require('./domain/use-cases/ListQuestsUseCase');
const StartQuestUseCase = require('./domain/use-cases/StartQuestUseCase');
const CompleteQuestUseCase = require('./domain/use-cases/CompleteQuestUseCase');
const GetPlayerQuestsUseCase = require('./domain/use-cases/GetPlayerQuestsUseCase');
const QuestController = require('./application/controllers/QuestController');
const authMiddleware = require('./application/middleware/authMiddleware');

const questRepository = new InMemoryQuestRepository();
const playerQuestRepository = new InMemoryPlayerQuestRepository();

const listQuestsUseCase = new ListQuestsUseCase(questRepository);
const startQuestUseCase = new StartQuestUseCase(questRepository, playerQuestRepository);
const completeQuestUseCase = new CompleteQuestUseCase(questRepository, playerQuestRepository);
const getPlayerQuestsUseCase = new GetPlayerQuestsUseCase(playerQuestRepository, questRepository);

const questController = new QuestController(listQuestsUseCase, startQuestUseCase, completeQuestUseCase, getPlayerQuestsUseCase);

const app = express();
app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

app.get('/health', (req, res) => res.json({ status: 'ok', service: 'quest-service' }));
app.get('/quests', authMiddleware, (req, res) => questController.list(req, res));
app.post('/quests/start', authMiddleware, (req, res) => questController.start(req, res));
app.post('/quests/complete', authMiddleware, (req, res) => questController.complete(req, res));
app.get('/quests/my', authMiddleware, (req, res) => questController.getMyQuests(req, res));

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`Quest Service running on port ${PORT}`));
module.exports = app;
